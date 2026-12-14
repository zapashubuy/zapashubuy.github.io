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
cloud.saveCatalog=(items,settings,progress)=>save(items,loaded?{...settings,bazarDic12:true,ropaInicialV4:true,verano26:true,modaVeranoV2:true,modaVeranoV3:true}:settings,progress);
})();

;
(async () => {
  "use strict";
  const adminUser = window.ZapasHubAdmin ? await window.ZapasHubAdmin.ready : null;
  if (!adminUser) return;
async function revista(lista,leer,numero="091049180"){
 if(!/^09\d{7}$/.test(numero))numero="091049180";
 const obj=[null,"<</Type/Catalog/Pages 2 0 R>>",""],pages=[];
 const add=s=>obj.push(s)-1;
 for(const f of ["Helvetica-Bold","Times-Italic","Helvetica"]) add("<</Type/Font/Subtype/Type1/BaseFont/"+f+"/Encoding/WinAnsiEncoding>>");
 const clean=s=>String(s).replace(/[^\x20-\xff]/g," ").replace(/[\\()]/g,"\\  if (!adminUser) return;");
 const stream=(head,data)=>"<<"+head+"/Length "+data.length+">>\nstream\n"+data+"\nendstream";

 const cat=lista[0].subcategory.toLowerCase(),titulo=cat[0].toUpperCase()+cat.slice(1);
 const ink=({damas:".29 .075 .16",hombres:".045 .15 .24","niñas":".42 .15 .26","niños":".02 .25 .25"})[cat];
 const hero=lista.find(x=>x.id===({damas:"moda26-D04",hombres:"moda26-H01","niñas":"moda26-G02","niños":"moda26-N01"})[cat])||lista[0];
 const cache=new Map();
 for(const [index,p] of [hero,...lista].entries()){
 const imgs=p.images.filter(i=>i.src);
 let k=0;
 while(k<imgs.length){
 const cover=index===0;
 const count=cover?1:Math.min(3,imgs.length-k===4?2:imgs.length-k);
 const group=imgs.slice(k,k+count),refs=[];
 let c="";
 function rect(color,x,y,w,h){c+=color+" rg "+[x,y,w,h].join(" ")+" re f\n"}
 function t(f,n,x,y,s,max=354,color=ink){c+=color+" rg BT /F"+f+" "+Math.min(n,max/(Math.max(1,String(s).length)*.58)).toFixed(2)+" Tf "+x+" "+y+" Td ("+clean(s)+") Tj ET\n"}
 async function photo(i,x,y,w,h,fill=false){
 const src=group[i].src;
 if(!cache.has(src)){
 const [a,b,data]=await leer(src);
 cache.set(src,[a,b,add(stream("/Type/XObject/Subtype/Image/Width "+a+"/Height "+b+"/BitsPerComponent 8/ColorSpace/DeviceRGB/Filter/DCTDecode",data))]);
 }
 const [a,b,id]=cache.get(src),s=(fill?Math.max:Math.min)(w/a,h/b),u=a*s,v=b*s;
 refs.push("/I"+i+" "+id+" 0 R");
 c+="q "+[x,y,w,h].join(" ")+" re W n "+[u,0,0,v,x+(w-u)/2,y+(h-v)*(fill?.86:.5)].join(" ")+" cm /I"+i+" Do Q\n";
 }
 const white="1 1 1",paper=".986 .976 .958";
 rect(paper,0,0,400,560);
 if(cover){
 rect(ink,0,0,400,560);
 await photo(0,111,92,289,400,true);
 t(1,18,18,522,"ZapasHub.uy",175,white);
 t(1,10,248,525,"URUGUAY    /    2026",138,white);
 t(1,10,15,461,"VERANO",87,white);
 t(2,69,14,392,({damas:"01",hombres:"02","niñas":"03","niños":"04"})[cat],90,white);
 t(3,10,16,207,"COLECCIÓN",89,white);
 t(1,11,16,188,lista.length+" modelos",92,white);
 rect(paper,0,82,259,88);
 t(2,56,14,106,titulo,235);
 t(1,15,16,43,"WhatsApp  "+numero,365,white);
 }else{
 t(1,14,18,531,"ZapasHub.uy");t(1,10,226,533,titulo.toUpperCase()+"    /    VERANO",150);
 rect(ink,18,514,364,1);
 t(2,31,18,478,p.name,360);
 t(3,11,19,456,group.map(i=>i.color).filter(Boolean).join("   /   "),358);
 const layouts=[[],[[18,125,364,314]],[[18,125,179,314],[203,125,179,314]],[[18,125,221,314],[245,285,137,154],[245,125,137,154]],[[18,285,179,154],[203,285,179,154],[18,125,179,154],[203,125,179,154]]];
 for(let j=0;j<count;j++)await photo(j,...layouts[count][j]);
 rect(ink,18,110,364,.6);
 t(1,13,18,88,p.sizes?.length?"Talles    "+p.sizes.join("   ·   "):"Talle a confirmar",230);
 t(1,14,255,88,Number(p.price)>0?"$ "+Number(p.price).toLocaleString("es-UY")+" UYU":"Precio a confirmar",126);
 if(p.id==="moda26-D18" && p.sizes?.join()==="M,L,XL")t(3,10,18,71,"Cintura aprox. del short     M 78 cm    /    L 84 cm    /    XL 92 cm");
 else t(3,10,18,71,"Confirmá disponibilidad por color y talle.");
 t(1,11,18,46,"MODELO   "+String(index).padStart(2,"0"),148);
 t(3,9,18,32,"Pág. "+String(pages.length+1).padStart(2,"0")+"    /    "+titulo);
 rect(ink,190,29,192,35);t(1,14,208,41,"WhatsApp  "+numero,162,white);
 }
 const link="https://wa.me/598"+numero.slice(1)+"?text="+encodeURIComponent("Hola, ¿qué talles y colores tienen de "+p.name+"? https://zapashubuy.github.io/#producto-"+p.id+"?variante="+k).replace(/\(/g,"%28").replace(/\)/g,"%29");
 const anno=add("<</Type/Annot/Subtype/Link/Rect[0 25 400 560]/Border[0 0 0]/A<</S/URI/URI("+link+")>>>>");
 const redes=[["Facebook","https://www.facebook.com/profile.php?id=61596710272960"],["Instagram","https://www.instagram.com/zapashub.uy/"],["TikTok","https://www.tiktok.com/@ZapasHub"]];
 const taps=redes.map(([nombre,url],j)=>{
 const x=[18,151,295][j];
 t(1,11,x,9,nombre,90,cover?white:ink);
 return add("<</Type/Annot/Subtype/Link/Rect["+x+" 1 "+(x+86)+" 24]/Border[0 0 0]/A<</S/URI/URI("+url+")>>>>")+" 0 R";
 });
 const body=add(stream("",c));
 pages.push(add("<</Type/Page/Parent 2 0 R/MediaBox[0 0 400 560]/Resources<</Font<</F1 3 0 R/F2 4 0 R/F3 5 0 R>>/XObject<<"+refs.join(" ")+">>>>/Contents "+body+" 0 R/Annots["+anno+" 0 R "+taps.join(" ")+"]>>")+" 0 R");
 k+=cover?imgs.length:count;
 }}
 if(!pages.length)throw Error("Sin modelos");
 obj[2]="<</Type/Pages/Count "+pages.length+"/Kids["+pages.join(" ")+"]>>";
 let out="%PDF-1.4\n",xref="xref\n0 "+obj.length+"\n0000000000 65535 f \n";
 for(let i=1;i<obj.length;i++){xref+=String(out.length).padStart(10,"0")+" 00000 n \n";out+=i+" 0 obj\n"+obj[i]+"\nendobj\n"}
 out+=xref+"trailer\n<</Size "+obj.length+"/Root 1 0 R>>\nstartxref\n"+out.length+"\n%%EOF\n";
 return (()=>{const buf=new Uint8Array(out.length);for(let j=0;j<out.length;j++)buf[j]=out.charCodeAt(j);return buf})();
}


async function descargarRevista(catalog,button,numero){
 const old=button.textContent;
 button.disabled=true;button.textContent="Preparando revista…";
 try{
 const list=catalog.filter(p=>p.published && p.category==="clothing" && String(p.subcategory||"").toLowerCase().trim()===button.dataset.revista && p.images?.length);
 const renderPhoto=async src=>{
 const img=new Image();
 img.crossOrigin="anonymous";
 img.src=src;
 await img.decode();
 const canvas=document.createElement("canvas"),s=Math.min(1,1300/Math.max(img.naturalWidth,img.naturalHeight));
 canvas.width=Math.round(img.naturalWidth*s);canvas.height=Math.round(img.naturalHeight*s);
 const ctx=canvas.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
 return [canvas.width,canvas.height,atob(canvas.toDataURL("image/jpeg",.9).split(",")[1])];
 };
 const images=new Map();
 const queue=[...new Set(list.flatMap(p=>p.images.map(i=>i.src).filter(Boolean)))];
 let done=0;
 async function next(){
 while(queue.length){
   const src=queue.shift();
   images.set(src,await renderPhoto(src));
   button.textContent="Preparando "+(++done)+" fotos…";
 }
 }
 await Promise.all(Array.from({length:4},next));
 const data=await revista(list,src=>images.get(src),numero);
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([data],{type:"application/pdf"}));
 a.download="ZapasHub-"+button.dataset.revista+".pdf";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 }catch(e){console.error(e);alert("No se pudo generar la revista. Verificá que haya modelos publicados con fotos accesibles.");}
 finally{button.disabled=false;button.textContent=old}
};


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
  let sharedBazarSaved=false;
  let hasPendingLocalChanges = false;

  try { hasPendingLocalChanges = localStorage.getItem(PENDING_KEY) === "1"; } catch {}

  try {
    const shared = await cloud.readAdminCatalog();
    if (shared) {
      sharedBazarSaved=!!shared.settings?.bazarDic12;
      if(sharedBazarSaved)settings.bazarDic12=true;
      if (!hasPendingLocalChanges) {
        if (Array.isArray(shared.catalog)) catalog = shared.catalog;
        if (shared.settings && typeof shared.settings === "object") settings = shared.settings;
      } else {
        if (!settings.ropaInicialV4 && !catalog.some(p=>p.category==="clothing") && Array.isArray(shared.catalog)) {
          catalog.unshift(...shared.catalog.filter(p=>p.category==="clothing" && !catalog.some(q=>q.id===p.id)));
        }
        if(Array.isArray(shared.catalog))for(const item of shared.catalog.filter(p=>p.category==="bazaar")){
          if(!catalog.some(q=>q.id===item.id || (q.category==="bazaar" && q.name===item.name)))catalog.push(item);
        }
        const status = document.getElementById("saveStatus");
        if (status) status.textContent = "Hay cambios pendientes guardados en este dispositivo. Revisalos y presiona Guardar para enviarlos a la tienda.";
      }
    }
  } catch (error) {
    console.error("No se pudo cargar el catálogo compartido:", error);
    const status = document.getElementById("saveStatus");
    if (status) status.textContent = "No se pudo cargar el catálogo de la nube. Revisá la conexión.";
  }

  if(!settings.bazarDic12 && !sharedBazarSaved){
    const entradas=[{"id":"bazar26-68","name":"Cuatriciclo infantil musical","category":"bazaar","subcategory":"Otros","published":false,"featured":false,"brand":"","source":"admin","gender":"unisex","sizes":[],"price":null,"images":[{"src":"verano26/bazar68.jpg","color":"Rojo y azul"}]},{"id":"bazar26-69","name":"Monopatín infantil de tres ruedas","category":"bazaar","subcategory":"Otros","published":false,"featured":false,"brand":"","source":"admin","gender":"unisex","sizes":[],"price":null,"images":[{"src":"verano26/bazar69.jpg","color":"Varios colores"}]},{"id":"bazar26-70","name":"Triciclo infantil rojo con respaldo","category":"bazaar","subcategory":"Otros","published":false,"featured":false,"brand":"","source":"admin","gender":"unisex","sizes":[],"price":null,"images":[{"src":"verano26/bazar70.jpg","color":"Rojo"}]},{"id":"bazar26-71","name":"Triciclo infantil azul con canasto","category":"bazaar","subcategory":"Otros","published":false,"featured":false,"brand":"","source":"admin","gender":"unisex","sizes":[],"price":null,"images":[{"src":"verano26/bazar71.jpg","color":"Azul"}]},{"id":"bazar26-72","name":"Funda elástica para silla","category":"bazaar","subcategory":"Otros","published":false,"featured":false,"brand":"","source":"admin","gender":"unisex","sizes":[],"price":null,"images":[{"src":"verano26/bazar72.jpg","color":"Gris"}]}];
    catalog.unshift(...entradas.filter(p=>!catalog.some(q=>q.id===p.id || (q.category==="bazaar" && String(q.name).trim().toLowerCase()===p.name.toLowerCase()))));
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
        ...saved,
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
  const panel = document.createElement("section");
  panel.className = "admin-toolbar";
  panel.setAttribute("aria-label","Revistas de ropa");
  panel.innerHTML = '<strong>Revistas de ropa</strong><span style="flex-basis:100%">Solo se incluyen prendas publicadas con fotos.</span>';
  for(const name of ["Damas","Hombres","Niñas","Niños"]){
    const button=document.createElement("button");
    button.type="button";
    button.className="btn btn-solid";
    button.dataset.revista=name.toLowerCase();
    button.textContent=name+" · PDF";
    button.onclick=async()=>{
      if(!$("#storePhone").reportValidity())return;
      collectForm();
      await descargarRevista(catalog,button,$("#storePhone").value.trim());
    };
    panel.append(button);
  }
  $(".admin-toolbar").after(panel);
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




