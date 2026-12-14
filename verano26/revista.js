(()=>{
const modelos=[{"id":"verano26-1","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido halter","price":1100,"sizes":[],"images":[{"src":"verano26/d010.svg","color":"Negro, amarillo, blanco y rojo"}]},{"id":"moda26-D02","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido con volados","price":990,"sizes":[],"images":[{"src":"verano26/d020.svg","color":"Negro"},{"src":"verano26/d021.svg","color":"Rojo"},{"src":"verano26/d022.svg","color":"Rojo · detalle"},{"src":"verano26/d023.svg","color":"Celeste"},{"src":"verano26/d024.svg","color":"Chocolate"},{"src":"verano26/d025.svg","color":"Blanco"}]},{"id":"moda26-D03","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido corto drapeado","price":990,"sizes":[],"images":[{"src":"verano26/d030.svg","color":"Rosa"},{"src":"verano26/d031.svg","color":"Chocolate"},{"src":"verano26/d032.svg","color":"Verde, blanco y beige"},{"src":"verano26/d033.svg","color":"Celeste · espalda"},{"src":"verano26/d034.svg","color":"Celeste"}]},{"id":"moda26-D04","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido strapless","price":1100,"sizes":["36 al 42"],"images":[{"src":"verano26/d040.svg","color":"Rojo"},{"src":"verano26/d041.svg","color":"Blanco"},{"src":"verano26/d042.svg","color":"Rosa"},{"src":"verano26/d043.svg","color":"Verde"},{"src":"verano26/d044.svg","color":"Celeste"}]},{"id":"moda26-D05","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido largo con aberturas","price":990,"sizes":[],"images":[{"src":"verano26/d050.svg","color":"Negro"},{"src":"verano26/d051.svg","color":"Bordó"},{"src":"verano26/d052.svg","color":"Blanco"},{"src":"verano26/d053.svg","color":"Rojo"},{"src":"verano26/d054.svg","color":"Chocolate"}]},{"id":"moda26-D06","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido de breteles","price":799,"sizes":["Único"],"images":[{"src":"verano26/d060.svg","color":"Rojo, negro y natural"}]},{"id":"moda26-D07","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido con espalda cruzada","price":720,"sizes":["Único"],"images":[{"src":"verano26/d070.svg","color":"Rojo"},{"src":"verano26/d071.svg","color":"Espalda"},{"src":"verano26/d072.svg","color":"Frunce lateral"},{"src":"verano26/d073.svg","color":"Negro y rojo"},{"src":"verano26/d074.svg","color":"Textura"},{"src":"verano26/d075.svg","color":"Tiras cruzadas"},{"src":"verano26/d076.svg","color":"Detalle del tejido"}]},{"id":"moda26-D08","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido con brillo · 22131","price":null,"sizes":[],"images":[{"src":"verano26/d080.svg","color":"Bordó"},{"src":"verano26/d081.svg","color":"Blanco"},{"src":"verano26/d082.svg","color":"Negro"},{"src":"verano26/d083.svg","color":"Beige"}]},{"id":"moda26-D09","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido con brillo · 22130","price":null,"sizes":[],"images":[{"src":"verano26/d090.svg","color":"Blanco"},{"src":"verano26/d091.svg","color":"Bordó"},{"src":"verano26/d092.svg","color":"Negro"},{"src":"verano26/d093.svg","color":"Beige"}]},{"id":"moda26-D10","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Modelo halter con lazo","price":null,"sizes":[],"images":[{"src":"verano26/d100.svg","color":"Celeste"}]},{"id":"moda26-D11","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Top de lentejuelas","price":790,"sizes":[],"images":[{"src":"verano26/d110.svg","color":"Plateado"},{"src":"verano26/d111.svg","color":"Negro"},{"src":"verano26/d112.svg","color":"Plateado · frente"},{"src":"verano26/d113.svg","color":"Rojo · detalle"},{"src":"verano26/d114.svg","color":"Rojo"}]},{"id":"moda26-D12","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Blusa capa","price":950,"sizes":[],"images":[{"src":"verano26/d120.svg","color":"Chocolate"},{"src":"verano26/d121.svg","color":"Rosa"},{"src":"verano26/d122.svg","color":"Negro"},{"src":"verano26/d123.svg","color":"Blanco"},{"src":"verano26/d124.svg","color":"Rojo"}]},{"id":"moda26-D13","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Corsé de encaje","price":750,"sizes":["Único"],"images":[{"src":"verano26/d130.svg","color":"Blanco"},{"src":"verano26/d131.svg","color":"Rojo, negro y rosa"},{"src":"verano26/d133.svg","color":"Detalle de copa"},{"src":"verano26/d134.svg","color":"Detalle del encaje"}]},{"id":"moda26-D14","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Top con escote profundo","price":null,"sizes":["Único"],"images":[{"src":"verano26/d140.svg","color":"Natural"},{"src":"verano26/d141.svg","color":"Blanco"},{"src":"verano26/d142.svg","color":"Blanco · frente"},{"src":"verano26/d143.svg","color":"Encaje"},{"src":"verano26/d144.svg","color":"Negro"},{"src":"verano26/d145.svg","color":"Negro · frente"},{"src":"verano26/d146.svg","color":"Detalle negro"},{"src":"verano26/d147.svg","color":"Rojo"},{"src":"verano26/d148.svg","color":"Detalle rojo"}]},{"id":"moda26-D15","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Remera polo","price":620,"sizes":["Único"],"images":[{"src":"verano26/d150.svg","color":"Azul marino"},{"src":"verano26/d151.svg","color":"Blanco y negro"},{"src":"verano26/d152.svg","color":"Gris"},{"src":"verano26/d153.svg","color":"Detalle blanco"}]},{"id":"moda26-D16","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto con capa translúcida","price":1100,"sizes":["Único"],"images":[{"src":"verano26/d160.svg","color":"Bordó"},{"src":"verano26/d161.svg","color":"Bordó · frente"},{"src":"verano26/d162.svg","color":"Amarillo"},{"src":"verano26/d163.svg","color":"Amarillo · frente"},{"src":"verano26/d164.svg","color":"Rosa"},{"src":"verano26/d165.svg","color":"Rosa · detalle"},{"src":"verano26/d166.svg","color":"Rosa · manga"},{"src":"verano26/d167.svg","color":"Natural"},{"src":"verano26/d168.svg","color":"Blanco"},{"src":"verano26/d170.svg","color":"Bordó · detalle"},{"src":"verano26/d172.svg","color":"Bordó · perfil"}]},{"id":"moda26-D18","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Chaleco y short de broderie","price":1500,"sizes":["M","L","XL"],"images":[{"src":"verano26/d180.svg","color":"Beige"},{"src":"verano26/d181.svg","color":"Bordado"},{"src":"verano26/d182.svg","color":"Frente"},{"src":"verano26/d183.svg","color":"Escote en V"},{"src":"verano26/d184.svg","color":"Blanco · escote"},{"src":"verano26/d185.svg","color":"Blanco"}]},{"id":"moda26-D19","category":"clothing","subcategory":"niñas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto con lazo","price":890,"sizes":["12","14","16"],"images":[{"src":"verano26/d190.svg","color":"Blanco"},{"src":"verano26/d191.svg","color":"Espalda"},{"src":"verano26/a504.svg","color":"Rosa"},{"src":"verano26/a503.svg","color":"Fucsia"}]},{"id":"moda26-D20","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto con mangas amplias","price":999,"sizes":[],"images":[{"src":"verano26/d200.svg","color":"Caramelo"}]},{"id":"moda26-D21","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto de mangas transparentes","price":990,"sizes":[],"images":[{"src":"verano26/d210.svg","color":"Rojo"},{"src":"verano26/d211.svg","color":"Blanco"},{"src":"verano26/d212.svg","color":"Negro"},{"src":"verano26/d213.svg","color":"Negro · detalle"},{"src":"verano26/d214.svg","color":"Frente"},{"src":"verano26/d201.svg","color":"Negro · capa"}]},{"id":"moda26-D22","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto deportivo","price":750,"sizes":[],"images":[{"src":"verano26/d220.svg","color":"Variantes de color"}]},{"id":"moda26-D23","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Vestido rojo con hebilla","price":990,"sizes":[],"images":[{"src":"verano26/d230.svg","color":"Rojo"}]},{"id":"verano26-2","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Short falda de encaje","price":950,"sizes":["Único"],"images":[{"src":"verano26/d240.svg","color":"Negro"},{"src":"verano26/d241.svg","color":"Rojo"},{"src":"verano26/d242.svg","color":"Rojo · detalle"},{"src":"verano26/d243.svg","color":"Negro · frente"},{"src":"verano26/d244.svg","color":"Negro · espalda"},{"src":"verano26/d245.svg","color":"Estampado"},{"src":"verano26/d246.svg","color":"Encaje estampado"},{"src":"verano26/d247.svg","color":"Blanco"},{"src":"verano26/d248.svg","color":"Blanco · frente"},{"src":"verano26/d249.svg","color":"Encaje blanco"}]},{"id":"moda26-D25","category":"clothing","subcategory":"niñas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Short falda de jean con brillo","price":850,"sizes":["8 al 16"],"images":[{"src":"verano26/d250.svg","color":"Negro"},{"src":"verano26/d251.svg","color":"Brillo"},{"src":"verano26/d252.svg","color":"Cintura"},{"src":"verano26/d253.svg","color":"Espalda"},{"src":"verano26/d254.svg","color":"Interior"}]},{"id":"moda26-D26","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Short de jean con cinturón","price":990,"sizes":[],"images":[{"src":"verano26/d260.svg","color":"Tonos claros"},{"src":"verano26/d261.svg","color":"Detalle del cinturón"}]},{"id":"verano26-4","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Bermuda negra","price":1300,"sizes":["36 al 48"],"images":[{"src":"verano26/d270.svg","color":"Negro"}]},{"id":"verano26-5","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Pantalón flare","price":750,"sizes":["P","M","G","GG"],"images":[{"src":"verano26/d280.svg","color":"Azul, negro y gris"}]},{"id":"verano26-3","category":"clothing","subcategory":"damas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Bikinis estampadas","price":650,"sizes":["M","G"],"images":[{"src":"verano26/d290.svg","color":"Naranja y azul"},{"src":"verano26/d291.svg","color":"Tonos tierra"},{"src":"verano26/d292.svg","color":"Multicolor"}]},{"id":"moda26-H01","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Camisa de viscolino a rayas","price":null,"sizes":["P","M","G","GG"],"images":[{"src":"verano26/h01.svg","color":"Negro con rayas blancas"}]},{"id":"moda26-H02","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto Jordan sin mangas","price":null,"sizes":["M","G","GG"],"images":[{"src":"verano26/u18.svg","color":"Azul marino"},{"src":"verano26/u19.svg","color":"Celeste"},{"src":"verano26/u20.svg","color":"Gris"},{"src":"verano26/u21.svg","color":"Blanco"},{"src":"verano26/u22.svg","color":"Azul"},{"src":"verano26/u23.svg","color":"Negro"},{"src":"verano26/u24.svg","color":"Rojo"},{"src":"verano26/u25.svg","color":"Verde"},{"src":"verano26/u26.svg","color":"Beige"}]},{"id":"moda26-H03","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Remera Palm Angels","price":null,"sizes":["P","M","G","GG"],"images":[{"src":"verano26/u46.svg","color":"Chocolate"},{"src":"verano26/u53.svg","color":"Verde"},{"src":"verano26/u52.svg","color":"Azul"},{"src":"verano26/u54.svg","color":"Beige"},{"src":"verano26/u55.svg","color":"Rojo"},{"src":"verano26/u45.svg","color":"Negro"},{"src":"verano26/u56.svg","color":"Blanco"}]},{"id":"moda26-H04","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Remera Just Do It","price":null,"sizes":["P","M","G","GG"],"images":[{"src":"verano26/u47.svg","color":"Beige"},{"src":"verano26/u48.svg","color":"Azul"},{"src":"verano26/u49.svg","color":"Chocolate"},{"src":"verano26/u50.svg","color":"Negro"},{"src":"verano26/u51.svg","color":"Verde"},{"src":"verano26/u57.svg","color":"Blanco"},{"src":"verano26/u58.svg","color":"Rojo"},{"src":"verano26/u59.svg","color":"Natural"}]},{"id":"moda26-H06","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Bermudas deportivas","price":null,"sizes":["P","M","G","GG"],"images":[{"src":"verano26/u37.svg","color":"Celeste"},{"src":"verano26/u40.svg","color":"Azul y gris"},{"src":"verano26/u41.svg","color":"Tonos neutros"},{"src":"verano26/u42.svg","color":"Cintura elástica"}]},{"id":"moda26-H07","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Short Nike Pro","price":null,"sizes":[],"images":[{"src":"verano26/u43.svg","color":"Modelos y colores"}]},{"id":"moda26-N01","category":"clothing","subcategory":"niños","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto Brooklyn","price":null,"sizes":["6","8","14"],"images":[{"src":"verano26/n02.svg","color":"Celeste y azul marino"}]},{"id":"moda26-N02","category":"clothing","subcategory":"niños","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto de remera y short","price":null,"sizes":["4","6","12","14","16"],"images":[{"src":"verano26/n01.svg","color":"Gris"}]},{"id":"moda26-N03","category":"clothing","subcategory":"niños","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto deportivo Nike","price":null,"sizes":["2 al 16"],"images":[{"src":"verano26/u29.svg","color":"Azul"},{"src":"verano26/u31.svg","color":"Blanco"},{"src":"verano26/u32.svg","color":"Beige"},{"src":"verano26/u34.svg","color":"Negro"},{"src":"verano26/u35.svg","color":"Rojo"},{"src":"verano26/u33.svg","color":"Negro · detalle"},{"src":"verano26/u27.svg","color":"Variantes"},{"src":"verano26/u28.svg","color":"Colores"}]},{"id":"moda26-N04","category":"clothing","subcategory":"niños","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto con bandas","price":null,"sizes":["2 al 16"],"images":[{"src":"verano26/u30.svg","color":"Celeste"}]},{"id":"moda26-H05","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Remera y bermuda","price":null,"sizes":[],"images":[{"src":"verano26/u36.svg","color":"Blanco y gris"}]},{"id":"moda26-G01","category":"clothing","subcategory":"niñas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto de blusa y falda","price":null,"sizes":[],"images":[{"src":"verano26/a130.svg","color":"Verde y rojo"}]},{"id":"moda26-G02","category":"clothing","subcategory":"niñas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto rojo con pantalón","price":null,"sizes":["4 al 12"],"images":[{"src":"verano26/a612.svg","color":"Rojo"}]},{"id":"moda26-G03","category":"clothing","subcategory":"niñas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto de fiesta con moño","price":null,"sizes":["4 al 10"],"images":[{"color":"Rosa con lentejuelas","src":"verano26/g03.svg"}]},{"id":"moda26-G04","category":"clothing","subcategory":"niñas","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Chaleco con moños y short","price":null,"sizes":["2 al 10"],"images":[{"color":"Rojo, rosa, amarillo y blanco","src":"verano26/g04.svg"}]},{"id":"moda26-H08","category":"clothing","subcategory":"hombres","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto dry fit","price":null,"sizes":["P","M","G","GG"],"images":[{"color":"Gris","src":"verano26/h08.svg"}]},{"id":"moda26-N05","category":"clothing","subcategory":"niños","gender":"unisex","published":true,"featured":false,"source":"admin","brand":"","name":"Conjunto de algodón con lycra","price":null,"sizes":[10,12,14,16],"images":[{"color":"Colores surtidos","src":"verano26/n05.svg"}]}];
async function revista(lista,leer,numero="091049180"){
 if(!/^09\d{7}$/.test(numero))numero="091049180";
 const obj=[null,"<</Type/Catalog/Pages 2 0 R>>",""],pages=[];
 const add=s=>obj.push(s)-1;
 for(const f of ["Helvetica-Bold","Times-Italic","Helvetica"]) add("<</Type/Font/Subtype/Type1/BaseFont/"+f+"/Encoding/WinAnsiEncoding>>");
 const clean=s=>String(s).replace(/[^\x20-\xff]/g," ").replace(/[\\()]/g,"\\$&");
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

const cloud=window.ZapasHubCloud;
if(!cloud?.configured)return;
let loaded=false;
for(const key of ["readAdminCatalog","readPublicCatalog"]){
 const read=cloud[key].bind(cloud);
 cloud[key]=async function(){
 const state=await read();
 if(!Array.isArray(state?.catalog))return state;
 loaded=true;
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
cloud.saveCatalog=(items,settings,progress)=>save(items,loaded?{...settings,verano26:true,modaVeranoV2:true,modaVeranoV3:true}:settings,progress);
window.descargarRevista=async function(catalog,button,numero){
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
})();
