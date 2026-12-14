(()=>{
const modelos=[{"id":"verano26-1","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido halter","price":1100,"sizes":[],"images":[{"src":"verano26/d010.svg","color":"Negro, amarillo, blanco y rojo"}]},{"id":"moda26-D02","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido con volados","price":990,"sizes":[],"images":[{"src":"verano26/d020.svg","color":"Negro"},{"src":"verano26/d021.svg","color":"Rojo"},{"src":"verano26/d022.svg","color":"Rojo · detalle"},{"src":"verano26/d023.svg","color":"Celeste"},{"src":"verano26/d024.svg","color":"Chocolate"},{"src":"verano26/d025.svg","color":"Blanco"}]},{"id":"moda26-D03","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido corto drapeado","price":990,"sizes":[],"images":[{"src":"verano26/d030.svg","color":"Rosa"},{"src":"verano26/d031.svg","color":"Chocolate"},{"src":"verano26/d032.svg","color":"Verde, blanco y beige"},{"src":"verano26/d033.svg","color":"Celeste · espalda"},{"src":"verano26/d034.svg","color":"Celeste"}]},{"id":"moda26-D04","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido strapless","price":1100,"sizes":["36 al 42"],"images":[{"src":"verano26/d040.svg","color":"Rojo"},{"src":"verano26/d041.svg","color":"Blanco"},{"src":"verano26/d042.svg","color":"Rosa"},{"src":"verano26/d043.svg","color":"Verde"},{"src":"verano26/d044.svg","color":"Celeste"}]},{"id":"moda26-D05","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido largo con aberturas","price":990,"sizes":[],"images":[{"src":"verano26/d050.svg","color":"Negro"},{"src":"verano26/d051.svg","color":"Bordó"},{"src":"verano26/d052.svg","color":"Blanco"},{"src":"verano26/d053.svg","color":"Rojo"},{"src":"verano26/d054.svg","color":"Chocolate"}]},{"id":"moda26-D06","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido de breteles","price":799,"sizes":["Único"],"images":[{"src":"verano26/d060.svg","color":"Rojo, negro y natural"}]},{"id":"moda26-D07","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido con espalda cruzada","price":720,"sizes":["Único"],"images":[{"src":"verano26/d070.svg","color":"Rojo"},{"src":"verano26/d071.svg","color":"Espalda"},{"src":"verano26/d072.svg","color":"Frunce lateral"},{"src":"verano26/d073.svg","color":"Negro y rojo"},{"src":"verano26/d074.svg","color":"Textura"},{"src":"verano26/d075.svg","color":"Tiras cruzadas"},{"src":"verano26/d076.svg","color":"Detalle del tejido"}]},{"id":"moda26-D08","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido con brillo · 22131","price":null,"sizes":[],"images":[{"src":"verano26/d080.svg","color":"Bordó"},{"src":"verano26/d081.svg","color":"Blanco"},{"src":"verano26/d082.svg","color":"Negro"},{"src":"verano26/d083.svg","color":"Beige"}]},{"id":"moda26-D09","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido con brillo · 22130","price":null,"sizes":[],"images":[{"src":"verano26/d090.svg","color":"Blanco"},{"src":"verano26/d091.svg","color":"Bordó"},{"src":"verano26/d092.svg","color":"Negro"},{"src":"verano26/d093.svg","color":"Beige"}]},{"id":"moda26-D10","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Modelo halter con lazo","price":null,"sizes":[],"images":[{"src":"verano26/d100.svg","color":"Celeste"}]},{"id":"moda26-D11","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Top de lentejuelas","price":790,"sizes":[],"images":[{"src":"verano26/d110.svg","color":"Plateado"},{"src":"verano26/d111.svg","color":"Negro"},{"src":"verano26/d112.svg","color":"Plateado · frente"},{"src":"verano26/d113.svg","color":"Rojo · detalle"},{"src":"verano26/d114.svg","color":"Rojo"}]},{"id":"moda26-D12","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Blusa capa","price":950,"sizes":[],"images":[{"src":"verano26/d120.svg","color":"Chocolate"},{"src":"verano26/d121.svg","color":"Rosa"},{"src":"verano26/d122.svg","color":"Negro"},{"src":"verano26/d123.svg","color":"Blanco"},{"src":"verano26/d124.svg","color":"Rojo"}]},{"id":"moda26-D13","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Corsé de encaje","price":750,"sizes":["Único"],"images":[{"src":"verano26/d130.svg","color":"Blanco"},{"src":"verano26/d131.svg","color":"Rojo, negro y rosa"},{"src":"verano26/d133.svg","color":"Detalle de copa"},{"src":"verano26/d134.svg","color":"Detalle del encaje"}]},{"id":"moda26-D14","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Top con escote profundo","price":null,"sizes":["Único"],"images":[{"src":"verano26/d140.svg","color":"Natural"},{"src":"verano26/d141.svg","color":"Blanco"},{"src":"verano26/d142.svg","color":"Blanco · frente"},{"src":"verano26/d143.svg","color":"Encaje"},{"src":"verano26/d144.svg","color":"Negro"},{"src":"verano26/d145.svg","color":"Negro · frente"},{"src":"verano26/d146.svg","color":"Detalle negro"},{"src":"verano26/d147.svg","color":"Rojo"},{"src":"verano26/d148.svg","color":"Detalle rojo"}]},{"id":"moda26-D15","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Remera polo","price":620,"sizes":["Único"],"images":[{"src":"verano26/d150.svg","color":"Azul marino"},{"src":"verano26/d151.svg","color":"Blanco y negro"},{"src":"verano26/d152.svg","color":"Gris"},{"src":"verano26/d153.svg","color":"Detalle blanco"}]},{"id":"moda26-D16","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto con capa translúcida","price":1100,"sizes":["Único"],"images":[{"src":"verano26/d160.svg","color":"Bordó"},{"src":"verano26/d161.svg","color":"Bordó · frente"},{"src":"verano26/d162.svg","color":"Amarillo"},{"src":"verano26/d163.svg","color":"Amarillo · frente"},{"src":"verano26/d164.svg","color":"Rosa"},{"src":"verano26/d165.svg","color":"Rosa · detalle"},{"src":"verano26/d166.svg","color":"Rosa · manga"},{"src":"verano26/d167.svg","color":"Natural"},{"src":"verano26/d168.svg","color":"Blanco"},{"src":"verano26/d170.svg","color":"Bordó · detalle"},{"src":"verano26/d172.svg","color":"Bordó · perfil"}]},{"id":"moda26-D18","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Chaleco y short de broderie","price":1500,"sizes":["M","L","XL"],"images":[{"src":"verano26/d180.svg","color":"Beige"},{"src":"verano26/d181.svg","color":"Bordado"},{"src":"verano26/d182.svg","color":"Frente"},{"src":"verano26/d183.svg","color":"Escote en V"},{"src":"verano26/d184.svg","color":"Blanco · escote"},{"src":"verano26/d185.svg","color":"Blanco"}]},{"id":"moda26-D19","category":"clothing","subcategory":"niñas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto con lazo","price":890,"sizes":["12","14","16"],"images":[{"src":"verano26/d190.svg","color":"Blanco"},{"src":"verano26/d191.svg","color":"Espalda"},{"src":"verano26/a504.svg","color":"Rosa"},{"src":"verano26/a503.svg","color":"Fucsia"}]},{"id":"moda26-D20","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto con mangas amplias","price":999,"sizes":[],"images":[{"src":"verano26/d200.svg","color":"Caramelo"}]},{"id":"moda26-D21","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto de mangas transparentes","price":990,"sizes":[],"images":[{"src":"verano26/d210.svg","color":"Rojo"},{"src":"verano26/d211.svg","color":"Blanco"},{"src":"verano26/d212.svg","color":"Negro"},{"src":"verano26/d213.svg","color":"Negro · detalle"},{"src":"verano26/d214.svg","color":"Frente"},{"src":"verano26/d201.svg","color":"Negro · capa"}]},{"id":"moda26-D22","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto deportivo","price":750,"sizes":[],"images":[{"src":"verano26/d220.svg","color":"Variantes de color"}]},{"id":"moda26-D23","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido rojo con hebilla","price":990,"sizes":[],"images":[{"src":"verano26/d230.svg","color":"Rojo"}]},{"id":"verano26-2","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Short falda de encaje","price":950,"sizes":["Único"],"images":[{"src":"verano26/d240.svg","color":"Negro"},{"src":"verano26/d241.svg","color":"Rojo"},{"src":"verano26/d242.svg","color":"Rojo · detalle"},{"src":"verano26/d243.svg","color":"Negro · frente"},{"src":"verano26/d244.svg","color":"Negro · espalda"},{"src":"verano26/d245.svg","color":"Estampado"},{"src":"verano26/d246.svg","color":"Encaje estampado"},{"src":"verano26/d247.svg","color":"Blanco"},{"src":"verano26/d248.svg","color":"Blanco · frente"},{"src":"verano26/d249.svg","color":"Encaje blanco"}]},{"id":"moda26-D25","category":"clothing","subcategory":"niñas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Short falda de jean con brillo","price":850,"sizes":["8 al 16"],"images":[{"src":"verano26/d250.svg","color":"Negro"},{"src":"verano26/d251.svg","color":"Brillo"},{"src":"verano26/d252.svg","color":"Cintura"},{"src":"verano26/d253.svg","color":"Espalda"},{"src":"verano26/d254.svg","color":"Interior"}]},{"id":"moda26-D26","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Short de jean con cinturón","price":990,"sizes":[],"images":[{"src":"verano26/d260.svg","color":"Tonos claros"},{"src":"verano26/d261.svg","color":"Detalle del cinturón"}]},{"id":"verano26-4","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Bermuda negra","price":1300,"sizes":["36 al 48"],"images":[{"src":"verano26/d270.svg","color":"Negro"}]},{"id":"verano26-5","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Pantalón flare","price":750,"sizes":["P","M","G","GG"],"images":[{"src":"verano26/d280.svg","color":"Azul, negro y gris"}]},{"id":"verano26-3","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Bikinis estampadas","price":650,"sizes":["M","G"],"images":[{"src":"verano26/d290.svg","color":"Naranja y azul"},{"src":"verano26/d291.svg","color":"Tonos tierra"},{"src":"verano26/d292.svg","color":"Multicolor"}]},{"id":"moda26-H01","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Camisa de viscolino a rayas","price":null,"sizes":["P","M","G","GG"],"images":[{"src":"verano26/h01.svg","color":"Negro con rayas blancas"}]},{"id":"moda26-H02","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto Jordan sin mangas","price":null,"sizes":["M","G","GG"],"images":[{"src":"verano26/u18.svg","color":"Azul marino"},{"src":"verano26/u19.svg","color":"Celeste"},{"src":"verano26/u20.svg","color":"Gris"},{"src":"verano26/u21.svg","color":"Blanco"},{"src":"verano26/u22.svg","color":"Azul"},{"src":"verano26/u23.svg","color":"Negro"},{"src":"verano26/u24.svg","color":"Rojo"},{"src":"verano26/u25.svg","color":"Verde"},{"src":"verano26/u26.svg","color":"Beige"}]},{"id":"moda26-H03","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Remera Palm Angels","price":null,"sizes":["P","M","G","GG"],"images":[{"src":"verano26/u46.svg","color":"Chocolate"},{"src":"verano26/u53.svg","color":"Verde"},{"src":"verano26/u52.svg","color":"Azul"},{"src":"verano26/u54.svg","color":"Beige"},{"src":"verano26/u55.svg","color":"Rojo"},{"src":"verano26/u45.svg","color":"Negro"},{"src":"verano26/u56.svg","color":"Blanco"}]},{"id":"moda26-H04","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Remera Just Do It","price":null,"sizes":["P","M","G","GG"],"images":[{"src":"verano26/u47.svg","color":"Beige"},{"src":"verano26/u48.svg","color":"Azul"},{"src":"verano26/u49.svg","color":"Chocolate"},{"src":"verano26/u50.svg","color":"Negro"},{"src":"verano26/u51.svg","color":"Verde"},{"src":"verano26/u57.svg","color":"Blanco"},{"src":"verano26/u58.svg","color":"Rojo"},{"src":"verano26/u59.svg","color":"Natural"}]},{"id":"moda26-H06","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Bermudas deportivas","price":null,"sizes":["P","M","G","GG"],"images":[{"src":"verano26/u37.svg","color":"Celeste"},{"src":"verano26/u40.svg","color":"Azul y gris"},{"src":"verano26/u41.svg","color":"Tonos neutros"},{"src":"verano26/u42.svg","color":"Cintura elástica"}]},{"id":"moda26-H07","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Short Nike Pro","price":null,"sizes":[],"images":[{"src":"verano26/u43.svg","color":"Modelos y colores"}]},{"id":"moda26-N01","category":"clothing","subcategory":"niños","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto Brooklyn","price":null,"sizes":["6","8","14"],"images":[{"src":"verano26/n02.svg","color":"Celeste y azul marino"}]},{"id":"moda26-N02","category":"clothing","subcategory":"niños","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto de remera y short","price":null,"sizes":["4","6","12","14","16"],"images":[{"src":"verano26/n01.svg","color":"Gris"}]},{"id":"moda26-N03","category":"clothing","subcategory":"niños","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto deportivo Nike","price":null,"sizes":["2 al 16"],"images":[{"src":"verano26/u29.svg","color":"Azul"},{"src":"verano26/u31.svg","color":"Blanco"},{"src":"verano26/u32.svg","color":"Beige"},{"src":"verano26/u34.svg","color":"Negro"},{"src":"verano26/u35.svg","color":"Rojo"},{"src":"verano26/u33.svg","color":"Negro · detalle"},{"src":"verano26/u27.svg","color":"Variantes"},{"src":"verano26/u28.svg","color":"Colores"}]},{"id":"moda26-N04","category":"clothing","subcategory":"niños","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto con bandas","price":null,"sizes":["2 al 16"],"images":[{"src":"verano26/u30.svg","color":"Celeste"}]},{"id":"moda26-H05","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Remera y bermuda","price":null,"sizes":[],"images":[{"src":"verano26/u36.svg","color":"Blanco y gris"}]},{"id":"moda26-G01","category":"clothing","subcategory":"niñas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto de blusa y falda","price":null,"sizes":[],"images":[{"src":"verano26/a130.svg","color":"Verde y rojo"}]},{"id":"moda26-G02","category":"clothing","subcategory":"niñas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto rojo con pantalón","price":null,"sizes":["4 al 12"],"images":[{"src":"verano26/a612.svg","color":"Rojo"}]},{"id":"moda26-G03","category":"clothing","subcategory":"niñas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto de fiesta con moño","price":null,"sizes":["4 al 10"],"images":[{"color":"Rosa con lentejuelas","src":"verano26/g03.svg"}]},{"id":"moda26-G04","category":"clothing","subcategory":"niñas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Chaleco con moños y short","price":null,"sizes":["2 al 10"],"images":[{"color":"Rojo, rosa, amarillo y blanco","src":"verano26/g04.svg"}]},{"id":"moda26-H08","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto dry fit","price":null,"sizes":["P","M","G","GG"],"images":[{"color":"Gris","src":"verano26/h08.svg"}]},{"id":"moda26-N05","category":"clothing","subcategory":"niños","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto de algodón con lycra","price":null,"sizes":[10,12,14,16],"images":[{"color":"Colores surtidos","src":"verano26/n05.svg"}]}];
const cloud=window.ZapasHubCloud;
if(!cloud?.configured)return;
let loaded=false;
for(const key of ["readAdminCatalog","readPublicCatalog"]){
 const read=cloud[key].bind(cloud);
 cloud[key]=async function(){
 const state=await read();
 if(!Array.isArray(state?.catalog))return state;
 loaded=true;
 if(!state.settings?.ropaInicialV4 && !state.catalog.some(p=>p.category==="clothing")){
   state.catalog.unshift(...structuredClone(modelos.filter(p=>!state.catalog.some(q=>q.id===p.id))));
 }
 if(!state.settings?.modaVeranoV2 && !state.catalog.some(p=>String(p.id).startsWith("moda26-"))){
 const names=new Set(state.catalog.filter(p=>p.category==="clothing").map(p=>String(p.name).trim().toLowerCase()));
 const pending=[];
 for(const p of modelos){
   const prev=state.catalog.find(item=>item.id===p.id);
   if(prev){
     if(prev.images?.length && prev.images.every(i=>i.src.startsWith('verano26/f') && i.src.endsWith('.svg')))prev.images=structuredClone(p.images);
   } else if(!names.has(p.name.toLowerCase()) && !(state.settings?.verano26 && p.id.startsWith("verano26-")))pending.push(structuredClone(p));
 }
 state.catalog.unshift(...pending);
 }
 if(!state.settings?.modaVeranoV3){
 const old={"moda26-D19":["verano26/d190.svg","verano26/d191.svg"],"moda26-H01":[],"moda26-H04":["verano26/u47.svg","verano26/u48.svg","verano26/u49.svg","verano26/u50.svg","verano26/u51.svg"],"moda26-N01":[],"moda26-N02":[],"moda26-G01":[],"moda26-G02":[],"moda26-G03":[],"moda26-G04":[],"moda26-H08":[],"moda26-N05":[]};
 for(const p of modelos){
 const before=old[p.id];if(!before)continue;
 const q=state.catalog.find(a=>a.id===p.id);
 if(!q){if(key==="readPublicCatalog" && state.settings?.modaVeranoV2 && !before.length && !state.catalog.some(a=>a.name===p.name))state.catalog.push(structuredClone(p));continue}
 if(q.name!==p.name||JSON.stringify(q.images?.map(i=>i.src))!==JSON.stringify(before))continue;
 if(!before.length && q.needsReview && !q.published){q.images=structuredClone(p.images);q.published=true;q.needsReview=false}
 else if(before.length)q.images.push(...structuredClone(p.images.filter(i=>!before.includes(i.src))));
 }
 }
 return state;
 };
}
const save=cloud.saveCatalog.bind(cloud);
cloud.saveCatalog=(items,settings,progress)=>save(items,loaded?{...settings,ropaInicialV4:true,verano26:true,modaVeranoV2:true,modaVeranoV3:true}:settings,progress);
})();

;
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


