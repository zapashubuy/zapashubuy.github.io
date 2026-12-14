(async () => {
  "use strict";
  const adminUser = window.ZapasHubAdmin ? await window.ZapasHubAdmin.ready : null;
  if (!adminUser) return;
  const cloud = window.ZapasHubCloud;
  const STORAGE_KEY = "zapashub-catalogo-v1";
  const SETTINGS_KEY = "zapashub-settings-v1";
  const PENDING_KEY = "zapashub-catalogo-pendiente-v1";
  const PAGE_SIZE = 24;
  const base = Array.isArray(window.ZAPASHUB_CATALOG) ? window.ZAPASHUB_CATALOG : [];
  const $ = (selector) => document.querySelector(selector);
  let catalog = load();
  let settings = loadSettings();
  let customSequence = 1;
  let currentPage = 0;
  let autoSaveTimer = 0;
  let pendingCloudSaves = 0;
  let saveVersion = 0;
  let hasPendingLocalChanges = false;

  try { hasPendingLocalChanges = localStorage.getItem(PENDING_KEY) === "1"; } catch {}

  try {
    const shared = await cloud.readAdminCatalog();
    if (shared) {
      if (!hasPendingLocalChanges) {
        if (Array.isArray(shared.catalog)) catalog = shared.catalog;
        if (shared.settings && typeof shared.settings === "object") settings = shared.settings;
      } else {
        const status = document.getElementById("saveStatus");
        if (status) status.textContent = "Hay cambios pendientes guardados en este dispositivo. Revisalos y presiona Guardar para enviarlos a la tienda.";
      }
    }
  } catch (error) {
    console.error("No se pudo cargar el catálogo compartido:", error);
    const status = document.getElementById("saveStatus");
    if (status) status.textContent = "No se pudo cargar el catálogo de la nube. Revisá la conexión.";
  }

  function load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved && JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : JSON.parse(JSON.stringify(base));
    } catch { return JSON.parse(JSON.stringify(base)); }
  }
  function loadSettings() {
    const defaults = window.ZAPASHUB_SETTINGS || {};
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null") || {};
      return {
        storePhone: saved.storePhone || defaults.storePhone || "091049180",
        promoEnabled: saved.promoEnabled ?? defaults.promoEnabled ?? false,
        promoTitle: saved.promoTitle ?? defaults.promoTitle ?? "",
        promoText: saved.promoText ?? defaults.promoText ?? "",
        paymentMethods: Array.isArray(saved.paymentMethods) ? saved.paymentMethods :
          (Array.isArray(defaults.paymentMethods) ? defaults.paymentMethods : [])
      };
    } catch {
      return { promoEnabled: defaults.promoEnabled || false, promoTitle: defaults.promoTitle || "",
        promoText: defaults.promoText || "", paymentMethods: Array.isArray(defaults.paymentMethods) ? defaults.paymentMethods : [] };
    }
  }
  function collectSettings() {
    settings = {
      ...settings,
      storePhone: $("#storePhone").value.trim(),
      promoEnabled: $("#promoEnabled").checked,
      promoTitle: $("#promoTitle").value.trim(),
      promoText: $("#promoText").value.trim(),
      paymentMethods: $("#paymentMethods").value.split(/\r?\n/).map((value) => value.trim()).filter(Boolean)
    };
  }
  function renderSettingsForm() {
    $("#storePhone").value = settings.storePhone || "091049180";
    $("#promoEnabled").checked = Boolean(settings.promoEnabled);
    $("#promoTitle").value = settings.promoTitle || "";
    $("#promoText").value = settings.promoText || "";
    $("#paymentMethods").value = (settings.paymentMethods || []).join("\n");
  }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }
  function imagesOf(product) {
    return Array.isArray(product.images) ? product.images.filter((image) => image && image.src) : [];
  }
  function imageLines(product) {
    return imagesOf(product).map((image, index) => (image.color || "") + "|" +
      (String(image.src).startsWith("data:") ? "@integrada:" + index : image.src)).join("\n");
  }
  function categoryOptions(selected) {
    return [["adult","Adultos"],["women","Mujeres"],["kids","Niños"],["clothing","Ropa"],["bazaar","Bazar"]].map((entry) =>
      '<option value="' + entry[0] + '"' + (selected === entry[0] ? " selected" : "") + '>' + entry[1] + '</option>'
    ).join("");
  }
  function genderOptions(selected) {
    return [["unisex","Unisex"],["hombre","Hombre"],["mujer","Mujer"],["kids","Niños"]].map((entry) =>
      '<option value="' + entry[0] + '"' + (selected === entry[0] ? " selected" : "") + '>' + entry[1] + '</option>'
    ).join("");
  }
  function card(product) {
    const image = imagesOf(product)[0];
    const sizes = Array.isArray(product.sizes) ? product.sizes.join(", ") : "";
    const isDraft = !product.published;
    return '<article class="admin-product" data-product="' + esc(product.id) + '">' +
      (image ? '<img class="admin-thumb" src="' + esc(image.src) + '" alt="">' : '<div class="admin-thumb"></div>') +
      '<div class="admin-fields">' +
      '<label>Nombre del modelo<input data-field="name" value="' + esc(product.name) + '"></label>' +
      '<label>Marca<input data-field="brand" value="' + esc(product.brand) + '"></label>' +
      '<label>Sección<select data-field="category">' + categoryOptions(product.category) + '</select></label>' +
      '<label>Tipo de producto<input data-field="subcategory" value="' + esc(product.subcategory || "") + '" placeholder="Deportes, Damas, Tecnología…"></label>' +
      '<label>Género<select data-field="gender">' + genderOptions(product.gender) + '</select></label>' +
      '<label>Precio (opcional)<input data-field="price" type="number" min="0" step="1" value="' + esc(product.price == null ? "" : product.price) + '" placeholder="Consultar"></label>' +
      '<label>Talles separados por coma<input data-field="sizes" value="' + esc(sizes) + '" placeholder="34, 35, 36"></label>' +
      '<label class="wide">Fotos (una por línea: color|ruta)<textarea data-field="images" rows="2" spellcheck="false">' + esc(imageLines(product)) + '</textarea></label>' +
      '<label class="wide">Agregar fotos desde el dispositivo<input data-upload type="file" accept="image/*" multiple></label>' +
      '<small class="wide">Las fotos se reducen y se integran al catálogo al agregarlas. Después exportá para publicar.</small>' +
      '<div class="admin-checks">' +
      '<label><input data-field="published" type="checkbox"' + (product.published ? " checked" : "") + '> Visible en la tienda</label>' +
      '<label><input data-field="featured" type="checkbox"' + (product.featured ? " checked" : "") + '> Destacada en portada</label>' +
      (product.needsReview ? '<span class="review-tag">Revisar nombre y fotos</span>' : "") +
      '<button class="admin-danger" type="button" data-delete>Quitar modelo</button>' +
      '<span class="admin-id">ID: ' + esc(product.id) + (isDraft ? " · Borrador" : " · Publicado") + '</span>' +
      '</div></div></article>';
  }
  function filtered() {
    const search = $("#searchProducts").value.trim().toLowerCase();
    const category = $("#filterCategory").value;
    const status = $("#filterStatus").value;
    return catalog.filter((product) => {
      const matchesText = !search || (product.name + " " + product.brand).toLowerCase().includes(search);
      const matchesCategory = category === "all" || product.category === category;
      const matchesStatus = status === "all" || (status === "published" ? product.published : !product.published);
      return matchesText && matchesCategory && matchesStatus;
    });
  }
  function render() {
    const matches = filtered();
    const pageCount = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
    currentPage = Math.min(currentPage, pageCount - 1);
    const start = currentPage * PAGE_SIZE;
    const products = matches.slice(start, start + PAGE_SIZE);
    $("#adminList").innerHTML = products.map(card).join("");
    const drafts = catalog.filter((product) => !product.published).length;
    const published = catalog.length - drafts;
    const counts = { all: catalog.length, published, drafts };
    Object.entries(counts).forEach(([key, value]) => {
      const counter = $("#adminStatusTabs [data-count=" + key + "]");
      if (counter) counter.textContent = String(value);
    });
    $("#adminStatusTabs").querySelectorAll("[data-status]").forEach((tab) => {
      const selected = tab.dataset.status === $("#filterStatus").value;
      tab.classList.toggle("active", selected);
      tab.setAttribute("aria-pressed", String(selected));
    });
    $("#adminSummary").textContent = matches.length + " modelos coinciden en esta vista; podés editar todos los que aparecen aquí.";
    $("#adminPageInfo").textContent = matches.length ? "Página " + (currentPage + 1) + " de " + pageCount + " | " + (start + 1) + " a " + Math.min(start + PAGE_SIZE, matches.length) + " de " + matches.length : "0 modelos";
    $("#adminPrev").disabled = currentPage === 0;
    $("#adminNext").disabled = currentPage >= pageCount - 1;
    $("#adminPagination").hidden = matches.length <= PAGE_SIZE;
    if (!products.length) $("#adminList").innerHTML = '<p class="admin-empty">No hay modelos con esos filtros.</p>';
  }
  function parseSizes(value) {
    return value.split(",").map((part) => part.trim()).filter(Boolean).map((part) => {
      const n = Number(part);
      return Number.isFinite(n) && String(n) === part ? n : part;
    });
  }
  function parseImages(value, existingImages) {
    return value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => {
      const split = line.indexOf("|");
      const color = split < 0 ? "" : line.slice(0, split).trim();
      const src = split < 0 ? line : line.slice(split + 1).trim();
      const integrated = src.match(/^@integrada:(\d+)$/);
      return integrated && existingImages[Number(integrated[1])]
        ? { color, src: existingImages[Number(integrated[1])].src }
        : { color, src };
    }).filter((image) => image.src);
  }
  function collectForm() {
    document.querySelectorAll(".admin-product").forEach((node) => {
      const product = catalog.find((item) => String(item.id) === node.dataset.product);
      if (!product) return;
      const field = (name) => node.querySelector('[data-field="' + name + '"]');
      product.name = field("name").value.trim() || "Modelo sin nombre";
      product.brand = field("brand").value.trim() || "Por identificar";
      product.category = field("category").value;
      product.subcategory = field("subcategory").value.trim();
      product.gender = field("gender").value;
      product.price = field("price").value === "" ? null : Number(field("price").value);
      product.sizes = parseSizes(field("sizes").value);
      product.images = parseImages(field("images").value, product.images || []);
      product.published = field("published").checked;
      product.featured = field("featured").checked;
      if (product.category === "kids") product.gender = "kids";
      if (product.category === "women") product.gender = "mujer";
      product.needsReview = false;
    });
  }
  function setSaveStatus(message, failed) {
    const status = $("#saveStatus");
    if (!status) return;
    status.textContent = message;
    status.dataset.state = failed ? "error" : "saved";
  }
  function describeSaveError(error) {
    console.error("Error al guardar el catalogo de ZapasHub:", error);
    const code = String(error?.code || "");
    const httpStatus = Number(error?.status || error?.statusCode || 0);
    const detail = String(error?.message || "").trim();
    if (code === "PGRST202" || code === "42883" || /bucket.*not found/i.test(detail)) {
      return "Falta aplicar la actualizacion de almacenamiento de ZapasHub en Supabase. Abri el archivo supabase-migration-storage.sql del repositorio y ejecutalo una vez en SQL Editor.";
    }
    if (httpStatus === 540 || code === "540") {
      return "Supabase pauso el proyecto. Entra al panel y elige Resume project; despues vuelve a guardar.";
    }
    if (code === "57014") {
      return "Supabase cancelo la operacion por tardar demasiado. La actualizacion de almacenamiento separa las fotos del catalogo para evitar este limite.";
    }
    if (httpStatus === 401 || code === "401") {
      return "La sesion de administrador vencio. Cierra sesion, ingresa de nuevo y guarda el modelo.";
    }
    if (httpStatus === 403 || code === "42501") {
      return "Supabase rechazo el permiso para guardar. Verifica que la sesion sea zapashub.uy@gmail.com y que se haya ejecutado supabase-setup.sql en este proyecto.";
    }
    if (httpStatus === 404 || code === "42P01" || code === "PGRST205") {
      return "No se encuentra la tabla store_state en Supabase. Hay que ejecutar supabase-setup.sql en el proyecto conectado a la tienda.";
    }
    if (httpStatus >= 500) {
      return "Supabase respondio con un error del proyecto (HTTP " + httpStatus + "). Revisa si el proyecto esta activo y vuelve a intentar.";
    }
    const reason = [code && ("codigo " + code), detail && detail.slice(0, 180)].filter(Boolean).join(": ");
    return reason
      ? "La nube rechazo el guardado (" + reason + "). Revisa el proyecto Supabase y vuelve a intentar."
      : "No se pudo contactar a Supabase. Revisa en el panel si el proyecto esta activo y vuelve a intentar.";
  }
  let lastSaveErrorMessage = "";
  let lastLocalSaveSucceeded = false;
  async function save(showMessage, redraw = true) {
    if (!$("#storePhone").reportValidity()) return false;
    collectForm();
    collectSettings();
    const currentSaveVersion = ++saveVersion;
    const snapshot = JSON.parse(JSON.stringify(catalog));
    const snapshotSettings = JSON.parse(JSON.stringify(settings));
    const snapshotText = JSON.stringify(snapshot);
    lastSaveErrorMessage = "";
    lastLocalSaveSucceeded = false;
    try {
      localStorage.setItem(STORAGE_KEY, snapshotText);
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(snapshotSettings));
      localStorage.setItem(PENDING_KEY, "1");
      hasPendingLocalChanges = true;
      lastLocalSaveSucceeded = true;
    } catch (storageError) {
      console.warn("La copia local del catalogo no pudo actualizarse; se intentara guardar en la nube.", storageError);
    }
    try {
      if (redraw) render();
      setSaveStatus(lastLocalSaveSucceeded
        ? "Guardando cambios para todos..."
        : "El almacenamiento local esta lleno; guardando el catalogo en la nube...", false);
      pendingCloudSaves++;
      const savedCatalog = await cloud.saveCatalog(snapshot, snapshotSettings, (uploaded, total) => {
        setSaveStatus("Preparando fotos para el catalogo (" + uploaded + "/" + total + ")...", false);
      });
      const snapshotById = new Map(snapshot.map((product) => [String(product.id), product]));
      const savedById = new Map(savedCatalog.map((product) => [String(product.id), product]));
      catalog.forEach((currentProduct) => {
        const sourceProduct = snapshotById.get(String(currentProduct.id));
        const savedProduct = savedById.get(String(currentProduct.id));
        if (!sourceProduct || !savedProduct || !Array.isArray(currentProduct.images)) return;
        currentProduct.images.forEach((image, index) => {
          const sourceImage = sourceProduct.images?.[index];
          const savedImage = savedProduct.images?.[index];
          if (image && sourceImage && savedImage && image.src === sourceImage.src) image.src = savedImage.src;
        });
      });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(catalog));
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
        if (currentSaveVersion === saveVersion) {
          localStorage.removeItem(PENDING_KEY);
          hasPendingLocalChanges = false;
        }
      } catch (storageError) {
        try {
          localStorage.removeItem(STORAGE_KEY);
          localStorage.removeItem(SETTINGS_KEY);
          if (currentSaveVersion === saveVersion) {
            localStorage.removeItem(PENDING_KEY);
            hasPendingLocalChanges = false;
          }
        } catch (storageCleanupError) {
          console.warn("No se pudo liberar la copia local grande del catalogo.", storageCleanupError);
        }
      }
      const successMessage = lastLocalSaveSucceeded
        ? "Cambios guardados. Ya se ven desde la tienda publica."
        : "Cambios guardados en la nube. Se libero la copia local grande del navegador.";
      setSaveStatus(successMessage, false);
      if (showMessage) alert(lastLocalSaveSucceeded
        ? "Cambios guardados para todos los clientes."
        : "Cambios guardados en la nube. Se libero la copia local grande del navegador.");
      return true;
    } catch (error) {
      const message = describeSaveError(error);
      lastSaveErrorMessage = message;
      setSaveStatus(message, true);
      if (showMessage) alert(message);
      return false;
    } finally {
      if (pendingCloudSaves > 0) pendingCloudSaves--;
    }
  }
  function scheduleAutoSave() {
    window.clearTimeout(autoSaveTimer);
    setSaveStatus("Guardando cambios…", false);
    autoSaveTimer = window.setTimeout(() => save(false, false), 350);
  }
  function download(filename, content, type) {
    const blob = new Blob([content], { type: type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function encodeUploadedImage(file) {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    return canvas.toDataURL("image/webp", 0.82);
  }
  $("#adminList").addEventListener("change", async (event) => {
    const input = event.target.closest("[data-upload]");
    if (!input || !input.files || !input.files.length) return;
    const node = input.closest("[data-product]");
    collectForm();
    const product = catalog.find((item) => String(item.id) === node.dataset.product);
    if (!product) return;
    try {
      const uploaded = await Promise.all([...input.files].filter((file) => file.type.startsWith("image/")).map(async (file) => ({
        color: file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "), src: await encodeUploadedImage(file)
      })));
      if (!uploaded.length) throw new Error("Seleccioná archivos de imagen.");
      product.images = [...imagesOf(product), ...uploaded];
      node.querySelector('[data-field="images"]').value = imageLines(product);
      if (!await save(false)) return;
      alert(uploaded.length + " foto(s) agregada(s) a " + product.name + ".");
    } catch {
      alert("No pude procesar esas fotos. Probá con JPG, PNG o WebP.");
    }
    input.value = "";
  });
  $("#adminList").addEventListener("input", scheduleAutoSave);
  $("#adminList").addEventListener("change", scheduleAutoSave);
  $("#adminList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete]");
    if (!button) return;
    const node = button.closest("[data-product]");
    if (!window.confirm("\u00bfQuer\u00e9s quitar este modelo del cat\u00e1logo?")) return;
    collectForm();
    catalog = catalog.filter((product) => String(product.id) !== node.dataset.product);
    save(false, false);
    render();
  });
  ["searchProducts","filterCategory"].forEach((id) => {
    $("#" + id).addEventListener(id === "searchProducts" ? "input" : "change", () => {
      collectForm();
      currentPage = 0;
      render();
    });
  });
  $("#adminStatusTabs").addEventListener("click", (event) => {
    const tab = event.target.closest("[data-status]");
    if (!tab) return;
    collectForm();
    $("#filterStatus").value = tab.dataset.status;
    currentPage = 0;
    render();
  });
  $("#adminPrev").addEventListener("click", () => { collectForm(); currentPage = Math.max(0, currentPage - 1); render(); });
  $("#adminNext").addEventListener("click", () => { collectForm(); currentPage++; render(); });
  $("#saveCatalog").addEventListener("click", () => save(true));
  $("#saveCatalogBottom").addEventListener("click", () => save(true));
  ["storePhone", "promoEnabled", "promoTitle", "promoText", "paymentMethods"].forEach((id) => {
    const control = $("#" + id);
    control.addEventListener("input", scheduleAutoSave);
    control.addEventListener("change", scheduleAutoSave);
  });
  $("#saveSettings").addEventListener("click", async () => {
    if (await save(false)) alert("WhatsApp, oferta y formas de pago guardados para todos los clientes.");
  });
  $("#exportCatalog").addEventListener("click", async () => {
    if (!await save(false)) return;
    const source = "window.ZAPASHUB_CATALOG = " + JSON.stringify(catalog) + ";\n" +
      "window.ZAPASHUB_SETTINGS = " + JSON.stringify(settings) + ";\n";
    download("catalogo.js", source, "text/javascript;charset=utf-8");
    alert("Se descargó catalogo.js como respaldo. Los cambios ya se guardaron en el catálogo compartido.");
  });
  $("#exportBackup").addEventListener("click", async () => {
    if (!await save(false)) return;
    download("zapashub-catalogo-respaldo.json", JSON.stringify({ catalog, settings }, null, 2), "application/json;charset=utf-8");
  });
  $("#importBackup").addEventListener("change", async (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const importedCatalog = Array.isArray(parsed) ? parsed : parsed && parsed.catalog;
      if (!Array.isArray(importedCatalog)) throw new Error("El respaldo no contiene una lista de productos.");
      catalog = importedCatalog;
      if (!Array.isArray(parsed) && parsed.settings && typeof parsed.settings === "object") settings = parsed.settings;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(catalog));
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      renderSettingsForm();
      render();
      if (await save(false)) alert("Respaldo importado y guardado en el catálogo compartido.");
    } catch {
      alert("No pude leer ese respaldo JSON.");
    }
    event.target.value = "";
  });
  const createDialog = $("#productCreateDialog");
  const createForm = $("#productCreateForm");
  $("#addProduct").addEventListener("click", () => {
    collectForm();
    createForm.reset();
    $("#createProductStatus").textContent = "";
    createDialog.showModal();
    createForm.elements.name.focus();
  });
  createDialog.addEventListener("click", (event) => {
    if (event.target === createDialog || event.target.closest("[data-close-create]")) createDialog.close();
  });
  createForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submit = createForm.querySelector('[type="submit"]');
    const status = $("#createProductStatus");
    const data = new FormData(createForm);
    const name = String(data.get("name") || "").trim();
    if (!name) { createForm.elements.name.focus(); return; }
    submit.disabled = true;
    status.textContent = "Preparando el modelo y sus fotos…";
    try {
      const imageFiles = [...(createForm.elements.images.files || [])].filter((file) => file.type.startsWith("image/"));
      const images = await Promise.all(imageFiles.map(async (file) => ({
        color: file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
        src: await encodeUploadedImage(file)
      })));
      const category = String(data.get("category") || "adult");
      const product = {
        id: "nuevo-" + Date.now() + "-" + (customSequence++),
        name,
        brand: String(data.get("brand") || "").trim(),
        category,
        subcategory: String(data.get("subcategory") || "").trim(),
        gender: category === "kids" ? "kids" : category === "women" ? "mujer" : "unisex",
        price: String(data.get("price") || "").trim() === "" ? null : Number(data.get("price")),
        sizes: parseSizes(String(data.get("sizes") || "")),
        images,
        published: createForm.elements.published.checked,
        featured: createForm.elements.featured.checked,
        source: "admin",
        needsReview: false
      };
      catalog.unshift(product);
      $("#filterCategory").value = category;
      $("#filterStatus").value = "all";
      $("#searchProducts").value = "";
      currentPage = 0;
      render();
      status.textContent = "Guardando en el catálogo compartido…";
      const saved = await save(false, false);
      if (!saved) {
        render();
        const errorMessage = lastSaveErrorMessage || "No se pudo completar el guardado.";
        status.textContent = (lastLocalSaveSucceeded
          ? "El modelo quedó conservado en este dispositivo, pero todavía no aparece en la tienda pública. "
          : "El modelo sigue visible, pero la copia local esta llena; no cierres esta pestaña hasta confirmar el guardado. ") + errorMessage;
        return;
      }
      createDialog.close();
      alert("Modelo guardado en el catálogo compartido." + (product.published ? " Ya aparece en la tienda." : " Quedó como borrador."));
    } catch (error) {
      console.error("No se pudo agregar el modelo:", error);
      status.textContent = "No se pudo procesar alguna foto. Probá con JPG, PNG o WebP.";
    } finally {
      submit.disabled = false;
    }
  });
  window.addEventListener("beforeunload", (event) => {
    if (!autoSaveTimer && pendingCloudSaves === 0) return;
    collectForm();
    collectSettings();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(catalog));
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      localStorage.setItem(PENDING_KEY, "1");
    } catch (storageError) {
      console.warn("No se pudieron respaldar localmente los cambios pendientes.", storageError);
    }
    event.preventDefault();
    event.returnValue = "";
  });
  renderSettingsForm();
  render();
})();




