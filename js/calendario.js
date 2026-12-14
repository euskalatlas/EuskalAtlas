/* EuskalAtlas - calendario lateral alimentado por datos/egutegia.json */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const monthTitle=$("calendarioMes"), weekdayContainer=$("calendarioDiasSemana"), daysContainer=$("calendarioDias");
  const previousButton=$("mesAnterior"), nextButton=$("mesSiguiente"), calendar=$("calendarioLateral");
  const eventsTitle=$("fechasSenaladasTitulo"), eventsList=$("listaFechasSenaladas"), eventsPanel=$("fechasSenaladas");
  if(!monthTitle||!weekdayContainer||!daysContainer||!previousButton||!nextButton)return;
  const today=new Date(); today.setHours(0,0,0,0);
  let visibleMonth=new Date(today.getFullYear(),today.getMonth(),1), events=[];
  const words={
    eu:{calendar:"Egutegia",days:"Hileko egunak",previous:"Aurreko hilabetea",next:"Hurrengo hilabetea",today:"Gaur",events:"Data bereziak",noEvents:"Hilabete honetan ez dago data berezirik erregistratuta.",weekdays:["AL","AS","AZ","OG","OR","LR","IG"],months:["Urtarrila","Otsaila","Martxoa","Apirila","Maiatza","Ekaina","Uztaila","Abuztua","Iraila","Urria","Azaroa","Abendua"],eventMonths:["Urtarrilak","Otsailak","Martxoak","Apirilak","Maiatzak","Ekainak","Uztailak","Abuztuak","Irailak","Urriak","Azaroak","Abenduak"]},
    es:{calendar:"Calendario",days:"Días del mes",previous:"Mes anterior",next:"Mes siguiente",today:"Hoy",events:"Fechas señaladas",noEvents:"No hay fechas señaladas registradas para este mes.",weekdays:["LU","MA","MI","JU","VI","SÁ","DO"],months:["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],eventMonths:["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"]},
    en:{calendar:"Calendar",days:"Days of the month",previous:"Previous month",next:"Next month",today:"Today",events:"Key dates",noEvents:"There are no key dates recorded for this month.",weekdays:["MO","TU","WE","TH","FR","SA","SU"],months:["January","February","March","April","May","June","July","August","September","October","November","December"],eventMonths:["January","February","March","April","May","June","July","August","September","October","November","December"]},
    fr:{calendar:"Calendrier",days:"Jours du mois",previous:"Mois précédent",next:"Mois suivant",today:"Aujourd’hui",events:"Dates à retenir",noEvents:"Aucune date particulière n’est enregistrée pour ce mois.",weekdays:["LU","MA","ME","JE","VE","SA","DI"],months:["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"],eventMonths:["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"]}
  };
  const currentLanguage=()=>{const l=(typeof idioma==="string"?idioma:document.documentElement.lang||"eu").slice(0,2).toLowerCase();return words[l]?l:"eu";};
  const nameOf=e=>e.nombres?.[currentLanguage()]||e.titulo||"";
  const appliesYear=e=>Array.isArray(e.anos)&&e.anos.includes(visibleMonth.getFullYear());
  const appliesMonth=e=>Array.isArray(e.meses)&&e.meses.includes(visibleMonth.getMonth()+1);
  const appliesDay=(e,d)=>Number.isInteger(Number(e.dia_inicio))&&d>=Number(e.dia_inicio)&&d<=Number(e.dia_fin??e.dia_inicio);
  function syncPanelHeight(){
    if(!calendar||!eventsPanel)return;
    if(window.matchMedia("(max-width:1050px)").matches){eventsPanel.style.height="auto";eventsPanel.style.maxHeight="none";return;}
    const h=Math.round(calendar.getBoundingClientRect().height);
    if(h>0){eventsPanel.style.height=h+"px";eventsPanel.style.maxHeight=h+"px";}
  }
  function renderEvents(lang,t){
    if(!eventsTitle||!eventsList)return;
    eventsTitle.textContent=t.events; eventsList.replaceChildren();
    const y=visibleMonth.getFullYear(),m=visibleMonth.getMonth();
    const monthEvents=events.filter(e=>appliesYear(e)&&appliesMonth(e)).sort((a,b)=>Number(a.dia_inicio)-Number(b.dia_inicio)||nameOf(a).localeCompare(nameOf(b),lang));
    if(!monthEvents.length){const li=document.createElement("li");li.className="sinFechas";li.textContent=t.noEvents;eventsList.appendChild(li);return;}
    // Agrupar una misma festividad que se celebra en varios territorios para evitar filas duplicadas.
    const grouped=new Map();
    monthEvents.forEach(e=>{
      const key=[e.dia_inicio,e.dia_fin??e.dia_inicio,nameOf(e)].join("|");
      if(!grouped.has(key))grouped.set(key,{event:e,territories:new Set(),official:false});
      const g=grouped.get(key);(e.territorios||[]).forEach(v=>g.territories.add(v));
      if(e.festivo===true)g.official=true;
    });
    [...grouped.values()].forEach(({event:e,territories,official})=>{
      const li=document.createElement("li"),date=document.createElement("time"),name=document.createElement("span"),place=document.createElement("small");
      const start=Number(e.dia_inicio),end=Number(e.dia_fin??start);
      let dateText=e.dia||"";
      if(Number.isFinite(start)){
        if(lang==="eu")dateText=`${t.eventMonths[m]} ${start}${end!==start?`–${end}`:""}`;
        else if(lang==="es")dateText=`${start}${end!==start?`–${end}`:""} de ${t.eventMonths[m]}`;
        else dateText=`${start}${end!==start?`–${end}`:""} ${t.eventMonths[m]}`;
      }
      date.dateTime=Number.isFinite(start)?`${y}-${String(m+1).padStart(2,"0")}-${String(start).padStart(2,"0")}`:"";
      date.textContent=dateText;name.textContent=nameOf(e);
      place.textContent=[...territories].join(" · ");
      li.className=official?"fechaFestivo":"fechaCultural";
      li.append(date,name);if(place.textContent)li.append(place);eventsList.appendChild(li);
    });
  }
  function renderCalendar(){
    const lang=currentLanguage(),t=words[lang],y=visibleMonth.getFullYear(),m=visibleMonth.getMonth();
    calendar?.setAttribute("aria-label",t.calendar);daysContainer.setAttribute("aria-label",t.days);
    previousButton.setAttribute("aria-label",t.previous);nextButton.setAttribute("aria-label",t.next);
    let todayButton=$("volverMesActual");
    if(!todayButton){todayButton=document.createElement("button");todayButton.id="volverMesActual";todayButton.type="button";todayButton.className="calendarioHoy";todayButton.addEventListener("click",()=>{const n=new Date();visibleMonth=new Date(n.getFullYear(),n.getMonth(),1);renderCalendar();});nextButton.parentElement.appendChild(todayButton);}
    todayButton.textContent=t.today;todayButton.setAttribute("aria-label",t.today);todayButton.title=t.today;todayButton.hidden=false;
    // Formato natural del mes y año según el idioma.
    // Evita además que el CSS capitalice palabras como "de" en castellano.
    monthTitle.style.textTransform = "none";
    const monthName = lang === "en" ? t.months[m] : t.months[m].toLocaleLowerCase(
      lang === "eu" ? "eu-ES" : lang === "es" ? "es-ES" : "fr-FR"
    );
    monthTitle.textContent = lang === "eu"
      ? `${y}ko ${monthName}`
      : lang === "es"
        ? `${monthName} de ${y}`
        : `${monthName} ${y}`;
    weekdayContainer.replaceChildren();weekdayContainer.setAttribute("role","row");
    t.weekdays.forEach(label=>{const h=document.createElement("span");h.setAttribute("role","columnheader");h.textContent=label;h.setAttribute("aria-label",label);weekdayContainer.appendChild(h);});
    daysContainer.replaceChildren();daysContainer.setAttribute("role","rowgroup");
    const offset=(new Date(y,m,1).getDay()+6)%7,count=new Date(y,m+1,0).getDate();
    const cells=Array(offset).fill(null).concat(Array.from({length:count},(_,i)=>i+1));while(cells.length%7)cells.push(null);
    for(let i=0;i<cells.length;i+=7){
      const week=document.createElement("div");week.className="calendarioSemana";week.setAttribute("role","row");
      cells.slice(i,i+7).forEach(d=>{
        const cell=document.createElement("span");cell.className="calendarioDia";
        if(d===null){cell.setAttribute("role","presentation");cell.setAttribute("aria-hidden","true");}
        else{
          cell.textContent=String(d);cell.setAttribute("role","gridcell");
          const date=new Date(y,m,d),isToday=date.getTime()===today.getTime();
          const matches=events.filter(e=>appliesYear(e)&&appliesMonth(e)&&appliesDay(e,d));
          if(matches.length){cell.classList.add("diaConEvento");if(matches.some(e=>e.festivo===true||e.tipo!=="cultural"))cell.classList.add("festivo");cell.title=matches.map(nameOf).join(" · ");cell.setAttribute("aria-label",`${date.toLocaleDateString(lang==="eu"?"eu-ES":lang==="es"?"es-ES":lang==="fr"?"fr-FR":"en-GB",{dateStyle:"full"})}: ${cell.title}`);}
          if(isToday){cell.classList.add("hoy");cell.setAttribute("aria-current","date");}
        }
        week.appendChild(cell);
      });daysContainer.appendChild(week);
    }
    renderEvents(lang,t);requestAnimationFrame(syncPanelHeight);
  }
  previousButton.addEventListener("click",()=>{visibleMonth=new Date(visibleMonth.getFullYear(),visibleMonth.getMonth()-1,1);renderCalendar();});
  nextButton.addEventListener("click",()=>{visibleMonth=new Date(visibleMonth.getFullYear(),visibleMonth.getMonth()+1,1);renderCalendar();});
  window.actualizarCalendarioIdioma=renderCalendar;
  if(window.ResizeObserver&&calendar){new ResizeObserver(syncPanelHeight).observe(calendar);}window.addEventListener("resize",syncPanelHeight);
  async function init(){
    try{const response=await fetch("datos/egutegia.json",{cache:"no-cache"});if(!response.ok)throw new Error(`HTTP ${response.status}`);const data=await response.json();events=Array.isArray(data)?data:(data.eventos||[]);}
    catch(error){console.error("No se pudo cargar datos/egutegia.json",error);events=[];}
    renderCalendar();
  }
  if(window.MutationObserver)new MutationObserver(renderCalendar).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  init();
})();
