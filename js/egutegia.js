(() => {
"use strict";
const $=id=>document.getElementById(id);
const tr={
eu:{months:["Urtarrila","Otsaila","Martxoa","Apirila","Maiatza","Ekaina","Uztaila","Abuztua","Iraila","Urria","Azaroa","Abendua"],days:["Al","Ar","Az","Og","Or","Lr","Ig"],events:"Hilabete honetako data garrantzitsuak",today:"Gaur",legend:"Dokumentatutako ospakizunak dituzten egunak",none:"Hilabete honetan ez dago data dokumentaturik.",period:"Data aldakorrak eta urteko aldiak",periodText:"Iturriek egun zehatzik ematen ez dutenean, ospakizunak hilabete edo aldi gisa erakusten dira.",fixed:"Urteko data finkoa",variable:"Urteko data aldakorra",annual:"Urteko aldia",approx:"Urteko gutxi gorabeherako data"},
es:{months:["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],days:["Lu","Ma","Mi","Ju","Vi","Sá","Do"],events:"Fechas importantes de este mes",today:"Hoy",legend:"Días con celebraciones documentadas",none:"No hay fechas documentadas para este mes.",period:"Fechas variables y periodos anuales",periodText:"Cuando las fuentes no indican un día concreto, las celebraciones se muestran como periodos.",fixed:"Fecha fija anual",variable:"Fecha variable anual",annual:"Periodo anual",approx:"Fecha anual aproximada"},
en:{months:["January","February","March","April","May","June","July","August","September","October","November","December"],days:["Mo","Tu","We","Th","Fr","Sa","Su"],events:"Important dates this month",today:"Today",legend:"Days with documented celebrations",none:"No documented dates this month.",period:"Variable dates and annual periods",periodText:"When sources do not specify an exact day, celebrations are shown as periods.",fixed:"Annual fixed date",variable:"Annual variable date",annual:"Annual period",approx:"Approximate annual date"},
fr:{months:["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"],days:["Lu","Ma","Me","Je","Ve","Sa","Di"],events:"Dates importantes de ce mois",today:"Aujourd’hui",legend:"Jours avec des célébrations documentées",none:"Aucune date documentée ce mois-ci.",period:"Dates variables et périodes annuelles",periodText:"Lorsque les sources ne précisent pas de jour exact, les célébrations sont présentées comme des périodes.",fixed:"Date annuelle fixe",variable:"Date annuelle variable",annual:"Période annuelle",approx:"Date annuelle approximative"}
};
let events=[];
let cursor=new Date(new Date().getFullYear(),new Date().getMonth(),1);
let botonMesActual=null;
const lang=()=>tr[document.documentElement.lang]||tr.eu;
const monthOf=e=>Array.isArray(e.meses)?e.meses:[];
const isMonth=(e,m)=>monthOf(e).includes(m+1);
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
function translateDate(raw){
 if(document.documentElement.lang!=="eu")return raw||"";
 return (raw||"").replace(/Domingo de Carnaval/gi,"Inauterietako igandea").replace(/Martes de Carnaval/gi,"Inauterietako asteartea").replace(/Domingo de Pascua/gi,"Pazko-igandea").replace(/Viernes Santo/gi,"Ostiral Santua").replace(/Jueves de Corpus/gi,"Corpus osteguna").replace(/Domingos de verano/gi,"Udako igandeak").replace(/Primer domingo/gi,"Lehen igandea").replace(/Primer sábado/gi,"Lehen larunbata").replace(/Primer fin de semana/gi,"Lehen asteburua").replace(/Último fin de semana/gi,"Azken asteburua").replace(/Fechas variables/gi,"Data aldakorrak").replace(/Alrededor del/gi,"... inguruan");
}
function typeName(type){const t=lang();if(/variable/i.test(type||""))return t.variable;if(/periodo/i.test(type||""))return t.annual;if(/aproximada/i.test(type||""))return t.approx;return t.fixed}
function title(e){
 const eu={
 "Santa Ageda / Agate Deuna":"Santa Ageda / Agate Deuna",
 "Zortziko de Altsasu – Santa Águeda":"Altsasuko Zortzikoa – Santa Ageda",
 "Maskaradak de Zuberoa":"Zuberoako Maskaradak",
 "Kaskarotak – Carnaval":"Kaskarotak – Inauteriak",
 "Olentzero y Mari Domingi":"Olentzero eta Mari Domingi",
 "Santo Tomás":"San Tomas eguna",
 "Solsticio de invierno":"Neguko solstizioa",
 "Solsticio de verano":"Udako solstizioa",
 "Alarde de Hondarribia":"Hondarribiko Alardea",
 "Alarde del Moro y danzas de troqueo":"Moroaren Alardea eta trokeo-dantzak",
 "Danza de San Roque":"San Roke dantza",
 "Danza de arcos – Virgen Blanca":"Andre Maria Zuriaren arku-dantza",
 "Danzantes de Elciego":"Eltziegoko dantzariak",
 "Danzas de Agramonteses y Beaumonteses":"Agramondarren eta Beaumontarren dantzak",
 "Danzas de El Carmen":"Karmengo dantzak",
 "Danzas de Nuestra Señora de Arrate":"Arrateko Amaren dantzak",
 "Danzas de Nuestra Señora de Muskilda":"Muskildako Amaren dantzak",
 "Danzas de San Juan":"San Joan dantzak",
 "Danzas de San Lorenzo":"San Lorentzo dantzak",
 "Día de las Ánimas / Arimen Eguna":"Arimen Eguna",
 "Carnaval de Mundaka":"Mundakako Inauteriak",
 "Tamborrada de San Sebastián":"Donostiako Danborrada",
 "Todos los Santos":"Domu Santu eguna",
 "Salida del Ángel de Aralar":"Aralarko Aingeruaren irteera",
 "Urteberri – cuestación de Año Nuevo":"Urteberri – urteberriko eskea",
 "Urtezahar – cuestación de fin de año":"Urtezahar – urte amaierako eskea",
 "Danzas de Nuestra Señora de Muskilda":"Muskildako Amaren dantzak"
 };
 return document.documentElement.lang==="eu"?(eu[e.titulo]||e.titulo):(e.titulo||"");
}
function prepararBotonMesActual(){
 const controles=document.querySelector(".hilabeteKontrola");
 if(!controles)return;
 const botonSiguiente=$("hurrengoHilabetea");
 if(!botonMesActual){
  botonMesActual=el("button","egutegiaGaurBotoia",lang().today);
  botonMesActual.type="button";
  botonMesActual.addEventListener("click",()=>{
   const ahora=new Date();
   cursor=new Date(ahora.getFullYear(),ahora.getMonth(),1);
   render();
  });
 }
 botonMesActual.textContent=lang().today;
 if(botonSiguiente&&botonSiguiente.parentElement===controles){
  controles.insertBefore(botonMesActual,botonSiguiente);
 }else if(!botonMesActual.isConnected){
  controles.append(botonMesActual);
 }
}
function render(){
 const t=lang(), y=cursor.getFullYear(),m=cursor.getMonth();
  prepararBotonMesActual();
 $("egutegiaIzenburua").textContent=({eu:"Euskal kultur egutegia",es:"Calendario cultural vasco",en:"Basque cultural calendar",fr:"Calendrier culturel basque"}[document.documentElement.lang]||"Euskal kultur egutegia");
 $("egutegiaAzpititulua").textContent=({eu:"Euskal Herriko ospakizunak, dantzak eta ohiturak",es:"Celebraciones, danzas y tradiciones de Euskal Herria",en:"Celebrations, dances and traditions of the Basque Country",fr:"Célébrations, danses et traditions du Pays basque"}[document.documentElement.lang]||"");
 $("hilabeteIzenburua").textContent=`${t.months[m]} ${y}`;
 $("hilabeteIzenburua").style.textTransform="none";
  if(botonMesActual){
   const orain=new Date();
   const hilabeteAktuala=cursor.getFullYear()===orain.getFullYear()&&cursor.getMonth()===orain.getMonth();
   botonMesActual.hidden=hilabeteAktuala;
   botonMesActual.setAttribute("aria-label",t.today);
  }
 $("hilabetekoIzenburua").textContent=t.events;
 $("legendakoTestua").textContent=t.legend;
 $("aldakorrakIzenburua").textContent=t.period;
 $("aldakorrakTestua").textContent=t.periodText;
 $("astekoEgunak").replaceChildren(...t.days.map(d=>el("div","",d)));
 const first=new Date(y,m,1),offset=(first.getDay()+6)%7,days=new Date(y,m+1,0).getDate();
 const grid=$("egutegiaEgunak");grid.replaceChildren();
 const count=Math.ceil((offset+days)/7)*7;
 for(let i=0;i<count;i++){
  const n=i-offset+1,inside=n>=1&&n<=days,day=inside?n:(n<1?new Date(y,m,0).getDate()+n:n-days);
  const cell=el("div","egun"+(!inside?" besteHilabete":""));
  const num=el("span","egunZenbakia",String(day));cell.append(num);
  const matches=inside?events.filter(e=>isMonth(e,m)&&Number.isFinite(Number(e.dia_inicio))&&day>=Number(e.dia_inicio)&&day<=Number(e.dia_fin||e.dia_inicio)):[];
  if(matches.length){cell.classList.add("badagoEkitaldia");cell.append(el("span","ekitaldiMarka"));cell.title=matches.map(e=>title(e)).join(" · ")}
  if(inside&&new Date(y,m,day).toDateString()===new Date().toDateString())cell.classList.add("gaur");
  grid.append(cell);
 }
 const monthEvents=events.filter(e=>isMonth(e,m));
 const list=$("hilabetekoZerrenda");list.replaceChildren();
 if(!monthEvents.length)list.append(el("p","egutegiaAldakorra",t.none));
 monthEvents.forEach(e=>{
  const card=el("article","egutegiaEkitaldia");
  const date=translateDate(e.dia)||"";
  card.append(el("strong","",title(e)));
  card.append(el("p","",date));
  const place=[e.municipio,e.territorio].filter(Boolean).join(" · ");
  if(place)card.append(el("p","",place));
  card.append(el("span","dataMota",typeName(e.tipo_fecha)));
  list.append(card);
 });
 const variable=$("aldakorrakZerrenda");variable.replaceChildren();
 events.filter(e=>!monthOf(e).length||!Number.isFinite(Number(e.dia_inicio))).forEach(e=>{
  if(!isMonth(e,m)&&monthOf(e).length)return;
  const item=el("div","egutegiaAldakorra");
  item.textContent=[title(e),translateDate(e.dia),e.municipio,e.territorio].filter(Boolean).join(" · ");
  variable.append(item);
 });
}
async function init(){
 try{const r=await fetch("datos/egutegia.json",{cache:"no-cache"});if(!r.ok)throw Error(r.status);const data=await r.json();events=Array.isArray(data)?data:(data.eventos||[])}
 catch(e){console.error("Egutegia ezin izan da kargatu",e);events=[]}
 render();
}
$("aurrekoHilabetea").addEventListener("click",()=>{cursor=new Date(cursor.getFullYear(),cursor.getMonth()-1,1);render()});
$("hurrengoHilabetea").addEventListener("click",()=>{cursor=new Date(cursor.getFullYear(),cursor.getMonth()+1,1);render()});
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
init();
})();