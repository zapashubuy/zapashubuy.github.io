(()=>{
const verano = [
 ["Vestido halter",1100,[],["Negro, amarillo, blanco y rojo"]],
 ["Short falda de encaje",950,["Único"],["Blanco","Negro","Vista posterior","Detalle del encaje"]],
 ["Bikinis estampadas",650,["M","G"],["Naranja y azul","Tonos tierra","Multicolor"]],
 ["Bermuda negra",1300,["36 al 48"],["Negro"]],
 ["Pantalón flare",750,["P","M","G","GG"],["Azul, negro y gris"]]
];
let foto=0;
const modelos=verano.map(([name,price,sizes,colors],i)=>({id:"verano26-"+(i+1),name,price,sizes,category:"clothing",subcategory:"damas",gender:"mujer",brand:"",published:true,featured:false,source:"admin",needsReview:false,images:colors.map(color=>({color,src:"verano26/f"+foto+++".svg"}))}));
async function revista(lista,leer){
 const obj=[null,"<</Type/Catalog/Pages 2 0 R>>",""],pages=[];
 const add=s=>obj.push(s)-1;
 for(const f of ["Helvetica-Bold","Times-Italic","Helvetica"]) add("<</Type/Font/Subtype/Type1/BaseFont/"+f+"/Encoding/WinAnsiEncoding>>");
 const clean=s=>String(s).replace(/[^\x20-\xff]/g," ").replace(/[\\()]/g,"\\$&");
 const stream=(head,data)=>"<<"+head+"/Length "+data.length+">>\nstream\n"+data+"\nendstream";
 for(const p of lista){
 const imgs=p.images.filter(i=>i.src);
 for(let k=0;k<imgs.length;k+=2){
 const group=imgs.slice(k,k+2),refs=[];
 let c=".988 .977 .958 rg 0 0 400 560 re f\n.27 .08 .15 rg 20 509 360 1 re f\n";
 function t(f,n,x,y,s,max=360){c+="BT /F"+f+" "+Math.min(n,max/(Math.max(1,String(s).length)*.58)).toFixed(2)+" Tf "+x+" "+y+" Td ("+clean(s)+") Tj ET\n"}
 t(1,16,20,526,"ZapasHub.uy");t(1,10,249,529,"VERANO   /   DAMAS");
 t(2,31,20,472,p.name);t(3,13,20,449,group.map(i=>i.color).filter(Boolean).join("   /   "));
 let dims=await Promise.all(group.map(i=>leer(i.src)));
 let width=group.length===1?360:177;
 dims.forEach(([w,h,b],j)=>{
 let scale=Math.min(width/w,303/h),a=w*scale,d=h*scale;
 refs.push("/I"+j+" "+add(stream("/Type/XObject/Subtype/Image/Width "+w+"/Height "+h+"/BitsPerComponent 8/ColorSpace/DeviceRGB/Filter/DCTDecode",b))+" 0 R");
 c+="q "+a+" 0 0 "+d+" "+(20+j*183+(width-a)/2)+" "+(280-d/2)+" cm /I"+j+" Do Q\n";
 });
 t(1,15,20,101,p.sizes?.length?"Talles   /   "+p.sizes.join("   ·   "):"Consultá tu talle por WhatsApp");
 t(1,28,20,52,p.price?"$ "+Number(p.price).toLocaleString("es-UY"):"Consultar",155);t(3,10,21,31,"PESOS URUGUAYOS");
 c+="192 38 188 42 re f\n1 1 1 rg ";t(1,12,210,55,"Consultar por WhatsApp");
 c+=".27 .08 .15 rg ";t(3,9,20,13,"Confirmá talle y color antes de reservar.");t(1,10,353,13,String(pages.length+1).padStart(2,"0"));
 const link="https://wa.me/59891049180?text="+encodeURIComponent("Hola, ¿qué talles y colores tienen de "+p.name+"? https://zapashubuy.github.io/#producto-"+p.id+"?variante="+k).replace(/\(/g,"%28").replace(/\)/g,"%29");
 const anno=add("<</Type/Annot/Subtype/Link/Rect[192 38 380 80]/Border[0 0 0]/A<</S/URI/URI("+link+")>>>>");
 const body=add(stream("",c));
 pages.push(add("<</Type/Page/Parent 2 0 R/MediaBox[0 0 400 560]/Resources<</Font<</F1 3 0 R/F2 4 0 R/F3 5 0 R>>/XObject<<"+refs.join(" ")+">>>>/Contents "+body+" 0 R/Annots["+anno+" 0 R]>>")+" 0 R");
 }}
 if(!pages.length)throw Error("Sin modelos");
 obj[2]="<</Type/Pages/Count "+pages.length+"/Kids["+pages.join(" ")+"]>>";
 let out="%PDF-1.4\n",xref="xref\n0 "+obj.length+"\n0000000000 65535 f \n";
 for(let i=1;i<obj.length;i++){xref+=String(out.length).padStart(10,"0")+" 00000 n \n";out+=i+" 0 obj\n"+obj[i]+"\nendobj\n"}
 out+=xref+"trailer\n<</Size "+obj.length+"/Root 1 0 R>>\nstartxref\n"+out.length+"\n%%EOF\n";
 return Uint8Array.from(out,ch=>ch.charCodeAt(0));
}

const cloud=window.ZapasHubCloud;
if(!cloud?.configured)return;
let loaded=false;
for(const key of ["readAdminCatalog","readPublicCatalog"]){
 const read=cloud[key].bind(cloud);
 cloud[key]=async function(){
 const state=await read();
 if(!Array.isArray(state?.catalog))return state;
 loaded=true;
 if(!state.settings?.verano26 && !state.catalog.some(p=>String(p.id).startsWith("verano26-"))){
 const names=new Set(state.catalog.filter(p=>p.category==="clothing").map(p=>String(p.name).trim().toLowerCase()));
 state.catalog.unshift(...modelos.filter(p=>!names.has(p.name.toLowerCase())).map(p=>structuredClone(p)));
 }
 return state;
 };
}
const save=cloud.saveCatalog.bind(cloud);
cloud.saveCatalog=(items,settings,progress)=>save(items,loaded?{...settings,verano26:true}:settings,progress);
window.descargarRevista=async function(catalog,button){
 const old=button.textContent;
 button.disabled=true;button.textContent="Preparando revista…";
 try{
 const list=catalog.filter(p=>p.published && p.category==="clothing" && String(p.id).startsWith("verano26-") && p.images?.length);
 const data=await revista(list,async src=>{
 const img=new Image();
 img.crossOrigin="anonymous";
 img.src=src;
 await img.decode();
 const canvas=document.createElement("canvas"),s=Math.min(1,1300/Math.max(img.naturalWidth,img.naturalHeight));
 canvas.width=Math.round(img.naturalWidth*s);canvas.height=Math.round(img.naturalHeight*s);
 const ctx=canvas.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
 return [canvas.width,canvas.height,atob(canvas.toDataURL("image/jpeg",.9).split(",")[1])];
 });
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([data],{type:"application/pdf"}));
 a.download="Revista-ZapasHub.pdf";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 }catch(e){console.error(e);alert("No se pudo generar la revista. Verificá que haya modelos publicados con fotos accesibles.");}
 finally{button.disabled=false;button.textContent=old}
};
})();