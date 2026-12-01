(() => {
  "use strict";
  const config = window.ZAPASHUB_CLOUD || {};
  const configured = /^https:\/\//.test(config.url || "") &&
    !String(config.url).includes("PEGA_AQUI") &&
    Boolean(config.publishableKey) && !String(config.publishableKey).includes("PEGA_AQUI");

  if (!configured || !window.supabase || !window.supabase.createClient) {
    window.ZapasHubCloud = { configured: false };
    return;
  }

  const client = window.supabase.createClient(config.url, config.publishableKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  const STORAGE_BUCKET = "zapashub-images";
  let writeQueue = Promise.resolve();

  async function prepareCatalogImages(catalog, onProgress) {
    const prepared = JSON.parse(JSON.stringify(catalog));
    const pending = [];
    prepared.forEach((product) => {
      if (!Array.isArray(product.images)) return;
      product.images.forEach((image, index) => {
        if (image && typeof image.src === "string" && image.src.startsWith("data:")) {
          pending.push({ product, image, index });
        }
      });
    });

    let completed = 0;
    for (let offset = 0; offset < pending.length; offset += 3) {
      const group = pending.slice(offset, offset + 3);
      await Promise.all(group.map(async ({ product, image, index }) => {
        const blob = await fetch(image.src).then((response) => response.blob());
        const contentType = blob.type || "image/webp";
        const extension = contentType === "image/png" ? "png" : contentType === "image/jpeg" ? "jpg" : "webp";
        const safeId = String(product.id || "modelo").replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 80);
        const nonce = Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
        const path = "catalog/" + safeId + "/" + index + "-" + nonce + "." + extension;
        const { error } = await client.storage.from(STORAGE_BUCKET).upload(path, blob, {
          cacheControl: "31536000",
          contentType,
          upsert: false
        });
        if (error) throw error;
        image.src = client.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;
        completed++;
        if (onProgress) onProgress(completed, pending.length);
      }));
    }
    return prepared;
  }

  window.ZapasHubCloud = {
    configured: true,
    client,
    async readPublicCatalog() {
      const { data, error } = await client.rpc("get_public_store_state");
      if (error) throw error;
      return data || null;
    },
    async readAdminCatalog() {
      const result = await client.rpc("get_admin_store_state");
      if (!result.error) return result.data || null;
      if (result.error.code !== "PGRST202" && result.error.code !== "42883") throw result.error;
      const { data, error } = await client.from("store_state")
        .select("catalog, settings").eq("id", 1).maybeSingle();
      if (error) throw error;
      return data || null;
    },
    saveCatalog(catalog, settings, onProgress) {
      const write = async () => {
        const preparedCatalog = await prepareCatalogImages(catalog, onProgress);
        const { error } = await client.rpc("save_admin_store_state", {
          p_catalog: preparedCatalog,
          p_settings: settings
        });
        if (error) throw error;
        return preparedCatalog;
      };
      writeQueue = writeQueue.then(write, write);
      return writeQueue;
    }
  };
})();