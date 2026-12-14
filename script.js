(() => {
  "use strict";
  const phone = () => /^09\d{7}$/.test(settings.storePhone) ? String(settings.storePhone) : "091049180";
  const CATALOG_KEY = "zapashub-catalogo-v1";
  const SELECTION_KEY = "zapashub-selection-v1";
  const SETTINGS_KEY = "zapashub-settings-v1";
  const $ = (selector) => document.querySelector(selector);
  function setCatalogLoadingMessage(message, hidden = false) {
    const status = $("#catalogLoadStatus");
    if (!status) return;
    status.textContent = message;
    status.hidden = hidden;
  }
  let catalog = [];
  let currentProduct = null;
  let currentImage = 0;
  let selection = loadSelection();
  let settings = window.ZAPASHUB_SETTINGS || {};
  let searchTerm = "";
  let browseMode = "featured";

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }
  function loadSelection() {
    try {
      const saved = JSON.parse(localStorage.getItem(SELECTION_KEY) || "[]");
      return new Set(Array.isArray(saved) ? saved.map(String) : []);
    } catch { return new Set(); }
  }
  function loadSettings() {
    const defaults = window.ZAPASHUB_SETTINGS || {};
    return {
      storePhone: defaults.storePhone,
      promoEnabled: defaults.promoEnabled ?? false,
      promoTitle: defaults.promoTitle ?? "",
      promoText: defaults.promoText ?? "",
      paymentMethods: Array.isArray(defaults.paymentMethods) ? defaults.paymentMethods : []
    };
  }
  function renderSettings() {
    const footerPhone = $("#footerPhone");
    if(footerPhone){footerPhone.href="https://wa.me/598"+phone().slice(1);footerPhone.textContent="WhatsApp "+phone();}
    $("#askWhatsApp").textContent = "WhatsApp " + phone();
    const banner = $("#promoBanner");
    const title = String(settings.promoTitle || "").trim();
    const text = String(settings.promoText || "").trim();
    banner.hidden = !settings.promoEnabled || !(title || text);
    $("#promoTitle").textContent = title;
    $("#promoText").textContent = text;
    const methods = settings.paymentMethods.map((method) => String(method).trim()).filter(Boolean);
    $("#paymentSection").hidden = methods.length === 0;
    $("#paymentList").innerHTML = methods.map((method) => {
      const icon = /visa|mastercard|oca|tarjeta|cr[eé]dito|d[eé]bito/i.test(method) ? "💳" :
        /transfer|banco/i.test(method) ? "🏦" : /mercado|billetera|wallet/i.test(method) ? "📱" :
          /efectivo/i.test(method) ? "💵" : "✓";
      return '<span class="payment-option"><span aria-hidden="true">' + icon + '</span>' + escapeHtml(method) + '</span>';
    }).join("");
  }
  function productLink(product, imageIndex = null) {
    const url = new URL(location.href);
    const images = imagesOf(product);
    const hasVariant = Number.isInteger(imageIndex) && images.length > 1;
    url.hash = "producto-" + encodeURIComponent(product.id) +
      (hasVariant ? "?variante=" + imageIndex : "");
    return url.href;
  }
  function updateSelectionButton() {
    const button = $("#saveSelection");
    if (!button || !currentProduct) return;
    const selected = selection.has(String(currentProduct.id));
    button.textContent = selected ? "Quitar de Mi selección" : "Agregar a Mi selección";
    button.setAttribute("aria-pressed", String(selected));
  }
  function renderSelection() {
    const products = [...selection].map((id) => catalog.find((product) => String(product.id) === id)).filter(Boolean);
    const section = $("#mi-seleccion");
    const nav = $("#selectionNav");
    section.hidden = products.length === 0;
    nav.hidden = products.length === 0;
    $("#selectionCount").textContent = String(products.length);
    $("#selectionGrid").innerHTML = products.map((product) => {
      const first = imagesOf(product)[0];
      const photo = first
        ? '<img src="' + escapeHtml(first.src) + '" alt="' + escapeHtml(product.name) + '" loading="lazy">'
        : '<span class="selection-no-photo">Foto pendiente</span>';
      return '<article class="card selection-card" id="seleccion-' + escapeHtml(product.id) + '">' +
        '<button class="card-img" type="button" data-open="' + escapeHtml(product.id) + '" aria-label="Ampliar fotos de ' + escapeHtml(product.name) + '">' +
        photo + (imagesOf(product).length > 1 ? '<span class="photo-count">' + imagesOf(product).length + ' fotos</span>' : "") + '</button>' +
        '<div class="card-body"><span class="brand">' + escapeHtml(product.brand || "ZapasHub") + '</span>' +
        '<h3 class="name">' + escapeHtml(product.name) + '</h3><span class="price">' + escapeHtml(productPrice(product)) + '</span>' +
        '<div class="selection-actions"><button class="add" type="button" data-open="' + escapeHtml(product.id) + '">Ver fotos y consultar</button>' +
        '<button class="remove-selection" type="button" data-remove-selection="' + escapeHtml(product.id) + '">Quitar</button>' +
        '<button class="share-selection" type="button" data-share="' + escapeHtml(product.id) + '">Compartir</button></div></div></article>';
    }).join("");
  }
  function saveSelection() {
    try { localStorage.setItem(SELECTION_KEY, JSON.stringify([...selection])); }
    catch { alert("No se pudo guardar Mi selección en este navegador."); }
    renderSelection();
    updateSelectionButton();
  }
  async function shareProduct(product, imageIndex = null) {
    if (!product) return;
    const variant = Number.isInteger(imageIndex) ? selectedVariantLabel(product, imageIndex) : "";
    const url = productLink(product, imageIndex);
    const data = {
      title: "ZapasHub | " + product.name + (variant ? " | " + variant : ""),
      text: "Mirá este modelo de ZapasHub: " + product.name + (variant ? " - " + variant : ""),
      url
    };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        alert("Enlace del producto copiado. Ya podés compartirlo.");
        return;
      }
    } catch (error) { if (error && error.name === "AbortError") return; }
    window.prompt("Copiá este enlace para compartir el producto:", url);
  }
  function imagesOf(product) {
    return Array.isArray(product.images) ? product.images.filter((image) => image && image.src) : [];
  }
  function selectedVariantLabel(product, imageIndex) {
    const images = imagesOf(product);
    if (images.length < 2) return "";
    const index = Math.max(0, Math.min(Math.trunc(Number(imageIndex) || 0), images.length - 1));
    const label = String(images[index].color || "").trim();
    return label || ("Foto " + (index + 1) + " de " + images.length);
  }
  function productPrice(product) {
    return Number.isFinite(Number(product.price)) && product.price !== null && product.price !== ""
      ? "$" + Number(product.price).toLocaleString("es-UY") : "Consultar precio";
  }
  function cardMarkup(product) {
    const images = imagesOf(product);
    const first = images[0];
    const image = first ? '<img src="' + escapeHtml(first.src) + '" alt="' + escapeHtml(product.name) + '" loading="lazy">' : "";
    const badge = product.category === "kids" ? "Niños" : (product.featured ? "Destacada" : "");
    const sizeText = product.category === "clothing" && product.sizes?.length ? "Talles: " + escapeHtml(product.sizes.join(" · ")) : "Consultá disponibilidad de talles";
    return '<article class="card" id="producto-' + escapeHtml(product.id) + '">' +
      '<button class="card-img" type="button" data-open="' + escapeHtml(product.id) + '" aria-label="Ver ' + escapeHtml(product.name) + '">' +
      image + (badge ? '<span class="badge">' + badge + '</span>' : "") +
      (images.length > 1 ? '<span class="photo-count">' + images.length + ' fotos</span>' : "") +
      '</button><div class="card-body"><span class="brand">' + escapeHtml(product.brand || "ZapasHub") + '</span>' +
      '<h3 class="name">' + escapeHtml(product.name) + '</h3><span class="price">' + escapeHtml(productPrice(product)) + '</span>' +
      '<p class="card-size">' + sizeText + '</p><div class="card-actions"><button class="add" type="button" data-open="' + escapeHtml(product.id) + '">Ver y consultar</button>' +
      '<button class="share-selection" type="button" data-share="' + escapeHtml(product.id) + '">Compartir</button></div></div></article>';
  }
  function publishedProducts(category) {
    return catalog.filter((product) => product.published && product.category === category);
  }
  function renderFeatured() {
    const products = catalog.filter((product) => product.published && ["adult", "women"].includes(product.category) && product.featured);
    $("#featuredGrid").innerHTML = products.map(cardMarkup).join("");
    $("#featuredEmpty").hidden = products.length > 0;
  }
  function renderAdults() {
    const products = publishedProducts("adult").filter((product) => product.gender !== "mujer").slice().sort((a, b) =>
      String(a.brand || "").localeCompare(String(b.brand || ""), "es") || String(a.name || "").localeCompare(String(b.name || ""), "es")
    );
    $("#adultGrid").innerHTML = products.map(cardMarkup).join("");
    $("#adultEmpty").hidden = products.length > 0;
  }
  function renderWomen() {
    const products = catalog.filter((product) => product.published &&
      (product.category === "women" || (product.category === "adult" && product.gender === "mujer"))
    ).slice().sort((a, b) => String(a.brand || "").localeCompare(String(b.brand || ""), "es") ||
      String(a.name || "").localeCompare(String(b.name || ""), "es"));
    $("#womenGrid").innerHTML = products.map(cardMarkup).join("");
    $("#womenEmpty").hidden = products.length > 0;
  }
  function renderKids() {
    const products = publishedProducts("kids");
    $("#kidsGrid").innerHTML = products.map(cardMarkup).join("");
    $("#kidsEmpty").hidden = products.length > 0;
  }
  const departmentFilters = { ropa: "all", bazar: "all" };
  let showcaseIndex = 0;
  function renderDepartment(category, gridId, emptyId, filter) {
    const products = catalog.filter((p) => p.published && p.category === category && (filter === "all" || normalizeSearch(p.subcategory) === normalizeSearch(filter)));
    $("#" + gridId).innerHTML = products.map(cardMarkup).join("");
    $("#" + emptyId).hidden = products.length > 0;
  }
  function renderDepartments() {
    renderDepartment("clothing", "clothingGrid", "clothingEmpty", departmentFilters.ropa);
    renderDepartment("bazaar", "bazaarGrid", "bazaarEmpty", departmentFilters.bazar);
  }
  function renderShowcase() {
    const published = catalog.filter((product) => product.published && imagesOf(product).some((image) => String(image.src || "").trim()));
    const prioritized = [
      ...published.filter((product) => product.featured),
      ...published.filter((product) => !product.featured)
    ];
    const selectedProducts = prioritized.slice(0, 6);
    const slides = selectedProducts.map((product) => ({ product, image: imagesOf(product)[0] }));
    if (settings.promoEnabled && slides.length) slides.unshift({ ...slides[0], promo: true });
    showcaseIndex %= Math.max(1, slides.length);
    const track = $("#showcaseTrack");
    if (!slides.length) {
      track.innerHTML = '<div class="showcase-empty"><span>ZAPASHUB · NOVEDADES</span><h2>Zapatillas, ropa y bazar</h2><p>Fotos de tus productos publicados aparecerán aquí.</p></div>';
      $("#showcaseDots").innerHTML = "";
      return;
    }
    track.innerHTML = slides.map(({ product, image, promo }, i) =>
      '<article class="showcase-slide' + (i === showcaseIndex ? " active" : "") + '" aria-hidden="' + String(i !== showcaseIndex) + '">' +
      '<img class="showcase-image" src="' + escapeHtml(image.src) + '" alt="" aria-hidden="true" loading="eager" decoding="async">' +
      '<div class="showcase-copy"><span>' + escapeHtml(promo ? "OFERTA DESTACADA" : (product.subcategory || "ZAPASHUB")) + '</span><h2>' +
      escapeHtml(promo ? (settings.promoTitle || "Oferta de la semana") : product.name) + '</h2><p>' +
      escapeHtml(promo ? (settings.promoText || "") : productPrice(product)) + '</p><button type="button" class="btn btn-light" data-showcase-product="' +
      escapeHtml(product.id) + '">Ver producto</button></div></article>'
    ).join("");
    track.querySelectorAll(".showcase-image").forEach((image) => {
      image.addEventListener("error", () => image.classList.add("is-unavailable"), { once: true });
    });
    $("#showcaseDots").innerHTML = slides.map((_, i) =>
      '<button type="button" class="showcase-dot' + (i === showcaseIndex ? " active" : "") +
      '" data-showcase-index="' + i + '" aria-label="Mostrar imagen ' + (i + 1) +
      '" aria-current="' + String(i === showcaseIndex) + '"></button>'
    ).join("");
  }
    function moveShowcase(step) {
    const total = $("#showcaseTrack").querySelectorAll(".showcase-slide").length;
    if (!total) return;
    showcaseIndex = (showcaseIndex + step + total) % total;
    renderShowcase();
  }
  function render() { renderFeatured(); renderWomen(); renderAdults(); renderKids(); renderDepartments(); renderShowcase(); }

  function normalizeSearch(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }
  function applyBrowseMode() {
    const showFeatured = browseMode === "featured" || browseMode === "all";
    $("#destacados").hidden = !showFeatured;
    $("#mujeres").hidden = !["all", "women"].includes(browseMode);
    $("#adultos").hidden = !["all", "men"].includes(browseMode);
    $("#ninos").hidden = !["all", "kids"].includes(browseMode);
  }
  function renderSearch() {
    const active = Boolean(searchTerm);
    const resultsSection = $("#searchResults");
    resultsSection.hidden = !active;
    if (active) {
      $("#destacados").hidden = true;
      $("#mujeres").hidden = true;
      $("#adultos").hidden = true;
      $("#ninos").hidden = true;
      $("#ropa").hidden = true;
      $("#bazar").hidden = true;
    } else {
      applyBrowseMode();
    }
    $("#clearProductSearch").hidden = !active;
    const status = $("#searchStatus");
    status.hidden = !active;
    if (!active) {
      status.textContent = "";
      return;
    }
    const matches = catalog.filter((product) => {
      if (!product.published) return false;
      const category = product.category === "kids" ? "ninos niños infantil" : product.category === "women" ? "mujeres mujer sandalias" : product.category === "clothing" ? "ropa " + (product.subcategory || "") : product.category === "bazaar" ? "bazar tecnología perfumes termos fundas " + (product.subcategory || "") : "adultos";
      const searchable = normalizeSearch([product.name, product.brand, product.gender, product.subcategory, category].join(" "));
      return searchTerm.split(/\s+/).every((term) => searchable.includes(term));
    });
    $("#searchGrid").innerHTML = matches.map(cardMarkup).join("");
    $("#searchResultsTitle").textContent = matches.length === 1 ? "1 modelo encontrado" : matches.length + " modelos encontrados";
    $("#searchEmpty").hidden = matches.length > 0;
    status.textContent = matches.length === 1 ? "Encontramos 1 modelo." : "Encontramos " + matches.length + " modelos.";
  }
  document.querySelectorAll("[data-department-filter]").forEach((button) => button.addEventListener("click", () => {
    const key = button.dataset.departmentFilter; departmentFilters[key] = button.dataset.value;
    document.querySelectorAll('[data-department-filter="' + key + '"]').forEach((item) => { const active = item === button; item.classList.toggle("active", active); item.setAttribute("aria-pressed", String(active)); }); renderDepartments();
  }));
  $("#showcaseTrack").addEventListener("click", (event) => { const button = event.target.closest("[data-showcase-product]"); if (button) openProduct(button.dataset.showcaseProduct); });
  $("#showcaseDots").addEventListener("click", (event) => { const button = event.target.closest("[data-showcase-index]"); if (button) { showcaseIndex = Number(button.dataset.showcaseIndex); renderShowcase(); } });
  $(".showcase-prev").addEventListener("click", () => moveShowcase(-1)); $(".showcase-next").addEventListener("click", () => moveShowcase(1)); window.setInterval(() => moveShowcase(1), 5000);
  $("#productSearch").addEventListener("input", (event) => {
    searchTerm = normalizeSearch(event.target.value);
    renderSearch();
  });
  $("#clearProductSearch").addEventListener("click", () => {
    $("#productSearch").value = "";
    searchTerm = "";
    renderSearch();
    $("#productSearch").focus();
  });

  function selectBrowseMode(mode) {
    browseMode = mode;
    const activeChip = $("#storeQuickFilters [data-view=\"" + mode + "\"]");
    $("#storeQuickFilters").querySelectorAll("[data-view]").forEach((chip) => {
      const selected = chip === activeChip;
      chip.classList.toggle("active", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
    renderSearch();
    if (!searchTerm) {
      const target = mode === "featured" ? "#destacados" : mode === "all" || mode === "women" ? "#mujeres" : mode === "kids" ? "#ninos" : "#adultos";
      document.querySelector(target).scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  $("#storeQuickFilters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-view]");
    if (button) selectBrowseMode(button.dataset.view);
  });
  document.querySelector(".hero-actions").addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const modes = { "#mujeres": "women", "#adultos": "men", "#ninos": "kids" };
    if (modes[link.getAttribute("href")]) {
      event.preventDefault();
      selectBrowseMode(modes[link.getAttribute("href")]);
    }
  });
  document.querySelector(".topbar nav").addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const modes = { "#destacados": "featured", "#mujeres": "women", "#adultos": "men", "#ninos": "kids" };
    if (modes[link.getAttribute("href")]) {
      event.preventDefault();
      selectBrowseMode(modes[link.getAttribute("href")]);
    }
  });


  function renderModalImage() {
    const images = imagesOf(currentProduct);
    if (!images.length) {
      $("#modalImage").removeAttribute("src");
      $("#modalImage").alt = "Imagen pendiente";
      $("#galleryCount").textContent = "";
      return;
    }
    currentImage = (currentImage + images.length) % images.length;
    $("#modalImage").src = images[currentImage].src;
    $("#modalImage").alt = currentProduct.name + (images[currentImage].color ? ", " + images[currentImage].color : "");
    $("#galleryCount").textContent = images.length > 1 ? (currentImage + 1) + " / " + images.length : "";
    $("#galleryPrev").hidden = images.length < 2;
    $("#galleryNext").hidden = images.length < 2;
  }
  function openProduct(id, imageIndex = 0) {
    currentProduct = catalog.find((product) => String(product.id) === String(id));
    if (!currentProduct) return;
    const images = imagesOf(currentProduct);
    currentImage = images.length ? Math.max(0, Math.min(Math.trunc(Number(imageIndex) || 0), images.length - 1)) : 0;
    $("#modalBrand").textContent = currentProduct.brand || "ZapasHub";
    $("#modalTitle").textContent = currentProduct.name;
    $("#modalPrice").textContent = productPrice(currentProduct);
    $("#modalSizesLabel").textContent = "Los talles se informan por modelo. Consultá disponibilidad antes de confirmar.";
    const ropa = currentProduct.category === "clothing";
    const options = ropa && Array.isArray(currentProduct.sizes) ? currentProduct.sizes : [];
    const input = $("#modalSize");
    input.inputMode = ropa ? "text" : "numeric";
    input.placeholder = ropa ? "Escribí tu talle" : "Ej.: 40";
    input.value = options.length===1 && options[0]==="Único" ? "Único" : "";
    if(options.length) $("#modalSizesLabel").textContent = "Talles: "+options.join(" · ")+ (currentProduct.id==="moda26-D18" && options.join()==="M,L,XL" ? ". Cintura aprox. del short: M 78 cm, L 84 cm, XL 92 cm." : ". Confirmá disponibilidad por color.");
    
    const colorBlock = $("#modalColorBlock");
    if (images.length > 1) {
      colorBlock.hidden = false;
      $("#modalColors").innerHTML = images.map((image, index) =>
        '<button type="button" class="swatch ' + (index === currentImage ? "active" : "") + '" data-image-index="' + index +
        '" aria-label="' + escapeHtml(image.color || ("Foto " + (index + 1))) + '" title="' +
        escapeHtml(image.color || ("Foto " + (index + 1))) + '">' +
        escapeHtml(image.color || String(index + 1)) + '</button>'
      ).join("");
    } else {
      colorBlock.hidden = true;
      $("#modalColors").innerHTML = "";
    }
    $("#modalQuestion").value = "";
    renderModalImage();
    updateSelectionButton();
    $("#productModal").hidden = false;
    document.body.classList.add("modal-open");
    $("#closeModal").focus();
  }
  function closeModal() {
    $("#productModal").hidden = true;
    document.body.classList.remove("modal-open");
    currentProduct = null;
  }
  document.addEventListener("click", (event) => {
    const share = event.target.closest("[data-share]");
    if (share) { event.preventDefault(); event.stopPropagation(); shareProduct(catalog.find((product) => String(product.id) === share.dataset.share)); return; }
    const remove = event.target.closest("[data-remove-selection]");
    if (remove) { selection.delete(String(remove.dataset.removeSelection)); saveSelection(); return; }
    const trigger = event.target.closest("[data-open]");
    if (trigger) openProduct(trigger.dataset.open);
    if (event.target.closest("[data-close-modal]")) closeModal();
  });
  $("#closeModal").addEventListener("click", closeModal);
  $("#saveSelection").addEventListener("click", () => {
    if (!currentProduct) return;
    const id = String(currentProduct.id);
    if (selection.has(id)) selection.delete(id); else selection.add(id);
    saveSelection();
  });
  $("#shareProduct").addEventListener("click", () => shareProduct(currentProduct, currentImage));
  $("#galleryPrev").addEventListener("click", () => { currentImage--; renderModalImage(); });
  $("#galleryNext").addEventListener("click", () => { currentImage++; renderModalImage(); });
  $("#modalColors").addEventListener("click", (event) => {
    const button = event.target.closest("[data-image-index]");
    if (!button) return;
    currentImage = Number(button.dataset.imageIndex);
    $("#modalColors").querySelectorAll(".swatch").forEach((swatch) => swatch.classList.toggle("active", swatch === button));
    renderModalImage();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !$("#productModal").hidden) closeModal();
    if (!currentProduct || $("#productModal").hidden) return;
    if (event.key === "ArrowRight") { currentImage++; renderModalImage(); }
    if (event.key === "ArrowLeft") { currentImage--; renderModalImage(); }
  });
  $("#askWhatsApp").addEventListener("click", () => {
    if (!currentProduct) return;
    const size = $("#modalSize").value.trim();
    const question = $("#modalQuestion").value.trim();
    const variant = selectedVariantLabel(currentProduct, currentImage);
    const directLink = productLink(currentProduct, currentImage);
    const text = [
      "Hola, me interesa este modelo de ZapasHub.",
      "Modelo: " + (currentProduct.brand ? currentProduct.brand + " " : "") + currentProduct.name + ".",
      variant ? "Color o variante elegida: " + variant + "." : "",
      size ? "Busco talle: " + size + "." : "Quiero consultar los talles disponibles.",
      question ? "Mi pregunta: " + question : "",
      "Enlace directo al modelo y variante: " + directLink
    ].filter(Boolean).join("\n");
    window.open("https://wa.me/" + "598" + phone().slice(1) + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  });
  $("#year").textContent = new Date().getFullYear();
  function openFromProductLink() {
    if (!location.hash.startsWith("#producto-")) return;
    const raw = location.hash.slice("#producto-".length);
    const queryStart = raw.indexOf("?");
    const encodedId = queryStart < 0 ? raw : raw.slice(0, queryStart);
    const query = queryStart < 0 ? "" : raw.slice(queryStart + 1);
    const requestedVariant = new URLSearchParams(query).get("variante");
    const variantIndex = requestedVariant === null ? 0 : Number(requestedVariant);
    const targetId = decodeURIComponent(encodedId);
    const product = catalog.find((item) => String(item.id) === targetId);
    if (product) openProduct(targetId, Number.isInteger(variantIndex) ? variantIndex : 0);
    else {
      const card = document.getElementById("producto-" + targetId);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
  async function loadSharedCatalog() {
    const cloud = window.ZapasHubCloud;
    if (!cloud || !cloud.configured) {
      setCatalogLoadingMessage("No se pudo conectar al catalogo actualizado. Recarga para volver a intentar.");
      return;
    }
    try {
      const shared = await cloud.readPublicCatalog();
      if (!shared || !Array.isArray(shared.catalog)) throw new Error("El catalogo compartido no contiene una lista de modelos.");
      catalog = shared.catalog;
      document.querySelectorAll("[data-revista]").forEach(button=>{
        button.hidden=!window.descargarRevista || !catalog.some(p=>p.published && p.category==="clothing" && String(p.subcategory||"").toLowerCase().trim()===button.dataset.revista && p.images?.length);
        button.onclick=()=>window.descargarRevista(catalog,button,phone());
      });
      settings = shared.settings && typeof shared.settings === "object"
        ? shared.settings
        : (window.ZAPASHUB_SETTINGS || {});
      renderSettings();
      renderSelection();
      render();
      renderSearch();
      openFromProductLink();
      setCatalogLoadingMessage("", true);
    } catch (error) {
      console.error("No se pudo cargar el catalogo actualizado:", error);
      setCatalogLoadingMessage("No se pudo cargar el catalogo actualizado. Recarga para volver a intentar.");
    }
  }
  window.addEventListener("hashchange", () => window.setTimeout(openFromProductLink, 0));
  loadSharedCatalog();
  if (location.hash.startsWith("#producto-")) window.setTimeout(openFromProductLink, 150);
})();


