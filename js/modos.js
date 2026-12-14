/* EuskalAtlas - selector de los tres modos del mapa y filtros compartidos */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const state = { mode: "mitologia", dances: [], selectedDances: [] };
  const norm = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const lang = () => document.documentElement.lang || "eu";
  const labels = {
    eu: { myth:"Izaki mitologikoak", dances:"Dantzak", danceRecords:"Dantzak", danceTypes:"Dantza motak", municipalities:"Udalerriak", dancePlaces:"Dantza-erregistroak dituzten udalerriak", danceHelp:"Aukeratu udalerri bat mapan dantza-erregistroak ikusteko.", sources:"Bibliografia", empty:"Ez dago hautatutako iragazkiekin bat datorren dantza-erregistrorik.", noData:"Ez dago dantza-erregistrorik udalerri honetan.", seeFile:"Dantzaren fitxa ikusi", search:"Bilatu dantzak...", modal:"Hautatu dantzak", noDances:"Ez dago dantzarik eskuragarri.", modalDescription:"Hautatu dantza bat edo gehiago mapa iragazteko.", selectAll:"Hautatu guztiak", deselectAll:"Garbitu hautapena", accept:"Onartu", allDances:"Dantza guztiak", records:"Erregistroak", noResults:"Ez da emaitzarik aurkitu" },
    es: { myth:"Seres mitológicos", dances:"Danzas", danceRecords:"Danzas", danceTypes:"Tipos de danzas", municipalities:"Municipios", dancePlaces:"Municipios con danzas documentadas", danceHelp:"Selecciona un municipio en el mapa para consultar sus danzas.", sources:"Bibliografía", empty:"No hay registros de danzas con los filtros seleccionados.", noData:"No hay registros de danzas en este municipio.", seeFile:"Ver ficha de danza", search:"Buscar danzas...", modal:"Seleccionar danzas", noDances:"No hay danzas disponibles", modalDescription:"Selecciona una o varias danzas para filtrar el mapa.", selectAll:"Seleccionar todas", deselectAll:"Deseleccionar todas", accept:"Aceptar", allDances:"Todas las danzas", records:"Registros", noResults:"No hay resultados" },
    en: { myth:"Mythological beings", dances:"Dances", danceRecords:"Dances", danceTypes:"Dance types", municipalities:"Municipalities", dancePlaces:"Municipalities with documented dances", danceHelp:"Select a municipality on the map to see its dances.", sources:"Bibliography", empty:"No dance records match the selected filters.", noData:"There are no dance records for this municipality.", seeFile:"View dance record", search:"Search dances...", modal:"Select dances", noDances:"No dances available", modalDescription:"Select one or more dances to filter the map.", selectAll:"Select all", deselectAll:"Deselect all", accept:"Accept", allDances:"All dances", records:"Records", noResults:"No results" },
    fr: { myth:"Êtres mythologiques", dances:"Danses", danceRecords:"Danses", danceTypes:"Types de danses", municipalities:"Communes", dancePlaces:"Communes avec des danses documentées", danceHelp:"Sélectionnez une commune sur la carte pour consulter ses danses.", sources:"Bibliographie", empty:"Aucune danse ne correspond aux filtres sélectionnés.", noData:"Aucune danse n’est documentée dans cette commune.", seeFile:"Voir la fiche de danse", search:"Rechercher des danses...", modal:"Sélectionner les danses", noDances:"Aucune danse disponible", modalDescription:"Sélectionnez une ou plusieurs danses pour filtrer la carte.", selectAll:"Tout sélectionner", deselectAll:"Tout désélectionner", accept:"Valider", allDances:"Toutes les danses", records:"Enregistrements", noResults:"Aucun résultat" }
  };
  const t = () => labels[lang()] || labels.eu;
  const data = row => ({ province:row.provincia || "", municipality:row.municipio || "", dance:row.dantza || "", category:row.Categoria || row.categoria || "", source:row.fuente || "", author:row.autor || "" });
  const mythRows = () => typeof mitologia !== "undefined" && Array.isArray(mitologia) ? mitologia : [];
  const sourceParts = row => String(data(row).source).split(/[;；]/).map(s=>s.trim()).filter(Boolean);
  // Autores y publicaciones identificables en las referencias de danzas.
  // Los títulos completos se conservan en "fuente"; aquí solo se extraen
  // nombres de autor o el nombre de la revista para el filtro.
  const danceAuthorRules = [
    [/\bdantzariak\b/i, "Dantzariak"],
    [/\bi\.?\s*irigoyen\b/i, "I. Irigoyen"],
    [/\be\.?\s*jorda\b/i, "E. Jorda"],
    [/\bf\.?\s*arrar[aá]s\s*soto\b/i, "F. Arrarás Soto"],
    [/\bg\.?\s*de\s*barandiar[aá]n\b/i, "G. de Barandiaran"],
    [/\bgpo\.?\s*udaberri\b/i, "Gpo. Udaberri"],
    [/\bj\.?\s*a\.?\s*urbeltz\b/i, "J.A. Urbeltz"],
    [/\bj\.?\s*i\.?\s*iztueta\b/i, "J.I. Iztueta"],
    [/\bj\.?\s*m[ªa]\.?\s*jimeno\b/i, "J.Mª Jimeno"],
    [/\bj\.?\s*ramos\b/i, "J. Ramos"],
    [/\bj\.?\s*caro(?:\s*baroja)?\b/i, "J. Caro Baroja"],
    [/\blarramendi\b/i, "Larramendi"],
    [/\bm\.?\s*aramburu\b/i, "M. Aramburu"],
    [/\bm\.?\s*izeta\b/i, "M. Izeta"],
    [/\btili[ñn]o\b/i, "Tiliño"]
  ];
  function danceAuthors(row) {
    const raw = [data(row).author, ...sourceParts(row)].filter(Boolean).join("; ");
    return unique(danceAuthorRules.filter(([pattern]) => pattern.test(raw)).map(([,name]) => name));
  }
  const unique = values => [...new Set(values.filter(Boolean))].sort((a,b)=>a.localeCompare(b, lang(), {sensitivity:"base"}));
  function categoryLabel(value) {
    if (value === "Danzas tradicionales") {
      return ({eu:"Dantza tradizionalak",es:"Danzas tradicionales",en:"Traditional dances",fr:"Danses traditionnelles"})[lang()] || value;
    }
    return value;
  }
  function categoriesForMode() {
    const values=[];
    if(state.mode !== "danzas") mythRows().forEach(r=>values.push(r.Categoria));
    if(state.mode !== "mitologia") state.dances.forEach(r=>values.push(data(r).category));
    return unique(values);
  }
  function bibliographyForMode() {
    const values=[];
    if(state.mode !== "danzas") mythRows().forEach(r=>values.push(r.autor));
    if(state.mode !== "mitologia") state.dances.forEach(r=>values.push(...danceAuthors(r)));
    return unique(values);
  }
  function provinceAllowed(row) {
    const selected = typeof provinciasSeleccionadas !== "undefined" ? provinciasSeleccionadas : [];
    return !selected.length || selected.includes(data(row).province);
  }
  function categoryAllowed(row) {
    const selected = typeof categoriasSeleccionadas !== "undefined" ? categoriasSeleccionadas : [];
    return !selected.length || selected.includes(data(row).category);
  }
  function bibliographyAllowed(row) {
    const selected = typeof autoresSeleccionados !== "undefined" ? autoresSeleccionados : [];
    if (!selected.length) return true;
    const available = danceAuthors(row);
    return selected.some(value => available.includes(value));
  }
  function danceAllowed(row) {
    const selected = state.selectedDances;
    return !selected.length || selected.includes(data(row).dance);
  }
  function filteredDances(ignore = "") {
    return state.dances.filter(row => provinceAllowed(row) && (ignore === "category" || categoryAllowed(row)) && (ignore === "bibliography" || bibliographyAllowed(row)) && (ignore === "dance" || danceAllowed(row)));
  }
  function palette(n, mode) {
    if (!n) return "#f0f0f0";
    const palettes = { myth:["#f169b9", "#c52e81", "#6e073b", "#3b0219"], dance:["#ffd08a", "#f39a35", "#d96a16", "#8e3b08"], both:["#d9b8ef", "#ad78d4", "#7d42ad", "#4b1d70"] };
    const p = palettes[mode];
    return n === 1 ? p[0] : n <= 3 ? p[1] : n <= 6 ? p[2] : p[3];
  }
  function municipalityName(layer) {
    const p = layer.feature?.properties || {};
    return p.iz_ofizial || p.municipio || p.name || p.NOMBRE || p.nom || p.NAME_2 || "";
  }
  function mythCount(name) {
    if (typeof buscarMunicipio !== "function" || typeof aplicarFiltros !== "function") return 0;
    try { return aplicarFiltros(buscarMunicipio(name)).length; } catch (_) { return 0; }
  }
  function paint() {
    if (typeof capaMunicipios === "undefined" || !capaMunicipios) return;
    const counts = new Map();
    filteredDances().forEach(row => { const key=norm(data(row).municipality); if(key) counts.set(key,(counts.get(key)||0)+1); });
    capaMunicipios.eachLayer(layer => {
      const name=municipalityName(layer), m=state.mode === "danzas" ? 0 : mythCount(name), d=state.mode === "mitologia" ? 0 : (counts.get(norm(name))||0);
      const count=state.mode === "mitologia" ? m : state.mode === "danzas" ? d : m+d;
      const mode=state.mode === "mitologia" ? "myth" : state.mode === "danzas" ? "dance" : "both";
      layer.setStyle({color:"#626262",weight:1,fillColor:palette(count,mode),fillOpacity:count?0.86:0.48});
    });
    updateLegend();
  }
  function updateLegend() {
    const box=typeof leyenda !== "undefined" && leyenda.getContainer ? leyenda.getContainer() : document.querySelector(".info.legend");
    if(!box) return;
    const mode=state.mode === "mitologia" ? "myth" : state.mode === "danzas" ? "dance" : "both";
    const title=lang()==="es"?"Referencias":lang()==="en"?"References":lang()==="fr"?"Références":"Erreferentziak";
    box.innerHTML=`<h2>${title}</h2>${[0,1,2,4,7].map((n,i)=>`<div><span style="background:${palette(n,mode)}"></span>${["0","1","2–3","4–6","7+"][i]}</div>`).join("")}`;
  }
  function filteredMythRows() {
    const rows = mythRows();
    if (typeof aplicarFiltros === "function") {
      try { return aplicarFiltros(rows) || []; } catch (_) {}
    }
    return rows;
  }
  function municipalityGroups(rows, municipalityOf) {
    const groups = new Map();
    rows.forEach(row => {
      const name = municipalityOf(row);
      if (name) groups.set(name, (groups.get(name) || 0) + 1);
    });
    return groups;
  }
  function renderMunicipalityList(container, groups) {
    if (!container) return;
    // filtros.js puede ocultar #listaMunicipios cuando no hay registros de mitología.
    // Al reutilizar ese contenedor para el modo Dantzak, hay que volver a mostrarlo.
    container.hidden = false;
    container.style.display = "";
    container.replaceChildren();
    [...groups].sort((a,b)=>a[0].localeCompare(b[0], lang(), {sensitivity:"base"})).forEach(([name,count])=>{
      const line=document.createElement("div"),link=document.createElement("span");
      link.textContent=`${name} (${count})`;link.style.cursor="pointer";
      link.addEventListener("click",()=>zoomMunicipality(name));line.append(link);container.append(line);
    });
  }
  function updateDanceResults() {
    // Modo temporal: la interfaz de danzas permanece oculta aunque otra rutina
    // intente volver a mostrar las tarjetas o columnas.
    ["tarjetaDanzas","columnaDanzas","tituloListaDanzas","abrirDanzas","abrirFichaDanzas","btnFiltroDantzak","modalDanzasFiltro"].forEach(id => {
      const el = $(id);
      if (el) { el.hidden = true; el.style.setProperty("display","none","important"); el.setAttribute("aria-hidden","true"); }
    });
    const danceRows = filteredDances();
    const mythRowsFiltered = filteredMythRows();
    const danceGroups = municipalityGroups(danceRows, r => data(r).municipality);
    const mythGroups = municipalityGroups(mythRowsFiltered, r => r.municipio || r.Municipio || r.udalerria || "");
    const danceNames = new Set(danceRows.map(row => data(row).dance).filter(Boolean));
    const mythNames = new Set(mythRowsFiltered.map(row => String(row.numen || "").trim()).filter(Boolean));
    const both = state.mode === "todo";
    const danceOnly = state.mode === "danzas";
    const mythOnly = state.mode === "mitologia";

    show("columnaSeres", true);
    show("columnaDanzas", false);
    show("tarjetaNumenes", true);
    show("tarjetaDanzas", false);
    const innerMythTitle = $("tituloListaSeres");
    if (innerMythTitle) {
      innerMythTitle.hidden = true;
      innerMythTitle.style.display = "none";
      innerMythTitle.setAttribute("aria-hidden", "true");
    }
    ["tarjetaDanzas","columnaDanzas","abrirDanzas","abrirFichaDanzas","btnFiltroDantzak"].forEach(id=>show(id,false));

    const union = new Set([...mythGroups.keys(), ...danceGroups.keys()].map(norm));
    const visibleRows = mythOnly ? mythRowsFiltered : danceOnly ? danceRows : [...mythRowsFiltered, ...danceRows];
    const visibleGroups = mythOnly ? mythGroups : danceOnly ? danceGroups : null;

    if (both) {
      renderMunicipalityList($("listaMunicipios"), mythGroups);
      renderMunicipalityList($("listaMunicipiosDanzas"), danceGroups);
      if ($("totalRegistros")) $("totalRegistros").textContent = mythRowsFiltered.length + danceRows.length;
      if ($("totalMunicipios")) $("totalMunicipios").textContent = union.size;
      if ($("totalNumenes")) $("totalNumenes").textContent = mythNames.size;
      if ($("totalDanzas")) $("totalDanzas").textContent = danceNames.size;
    } else {
      renderMunicipalityList($("listaMunicipios"), visibleGroups || new Map());
      if ($("totalRegistros")) $("totalRegistros").textContent = visibleRows.length;
      if ($("totalMunicipios")) $("totalMunicipios").textContent = (visibleGroups || new Map()).size;
      if (mythOnly && $("totalNumenes")) $("totalNumenes").textContent = mythNames.size;
      if (danceOnly && $("totalDanzas")) $("totalDanzas").textContent = danceNames.size;
    }

    const recordCount = both ? mythRowsFiltered.length + danceRows.length : visibleRows.length;
    const municipalityCount = both ? union.size : (visibleGroups || new Map()).size;
    const announcement = $("avisoResultados");
    if (announcement) {
      const labels = {
        eu:`Emaitzak eguneratu dira. ${recordCount} erregistro, ${municipalityCount} udalerri.`,
        es:`Resultados actualizados. ${recordCount} registros, ${municipalityCount} municipios.`,
        en:`Results updated. ${recordCount} records, ${municipalityCount} municipalities.`,
        fr:`Résultats mis à jour. ${recordCount} enregistrements, ${municipalityCount} communes.`
      };
      announcement.textContent = labels[lang()] || labels.eu;
    }
    const recordCard = $("tarjetaRegistros");
    if (recordCard) recordCard.setAttribute("aria-label", `${recordCount} ${t().records}`);
    const municipalityCard = $("tarjetaMunicipios");
    if (municipalityCard) municipalityCard.setAttribute("aria-label", `${municipalityCount} ${t().municipalities}`);

    const recordLabel = $("tarjetaRegistros")?.querySelector("small");
    if (recordLabel) recordLabel.textContent = t().records;
    const municipalityLabel = $("tarjetaMunicipios")?.querySelector("small");
    if (municipalityLabel) municipalityLabel.textContent = t().municipalities;
    const mythLabel = $("tarjetaNumenes")?.querySelector("small");
    if (mythLabel) mythLabel.textContent = t().myth;
    const danceLabel = $("etiquetaDanzas");
    if (danceLabel) danceLabel.textContent = t().dances;

    const mythTitle = $("tituloListaSeres");
    const danceTitle = $("tituloListaDanzas");
    const mythTitleText = t().myth + (lang()==="es" ? " documentados" : lang()==="en" ? " documented" : lang()==="fr" ? " documentés" : " dokumentatuak");
    const danceTitleText = lang()==="eu" ? "Dantza-erregistroak dituzten udalerriak" : t().dances + (lang()==="es" ? " documentadas" : lang()==="en" ? " documented" : lang()==="fr" ? " documentées" : "");
    if (mythTitle) mythTitle.textContent = danceOnly ? danceTitleText : mythTitleText;
    if (danceTitle) danceTitle.textContent = danceTitleText;

    const heading = $("panelResultados")?.querySelector("h3 span");
    const help = $("panelResultados")?.querySelector("h3 small");
    const headingText = mythOnly
      ? ({eu:"Izaki mitologikoak dituzten udalerriak",es:"Municipios con seres mitológicos",en:"Municipalities with mythological beings",fr:"Communes avec des êtres mythologiques"}[lang()] || "Izaki mitologikoak dituzten udalerriak")
      : both
        ? ({eu:"Erregistroak dituzten udalerriak",es:"Municipios con registros",en:"Municipalities with records",fr:"Communes avec des références"}[lang()] || "Erregistroak dituzten udalerriak")
        : t().dancePlaces;
    if (heading) heading.textContent = headingText;
    if (help) help.textContent = both
      ? ({eu:"Mitologia eta dantza-erregistroak zutabe bereizietan agertzen dira.",es:"Los registros de mitología y danzas aparecen en columnas separadas.",en:"Mythology and dance records are shown in separate columns.",fr:"Les références mythologiques et de danse apparaissent dans des colonnes séparées."}[lang()])
      : danceOnly ? t().danceHelp
      : ({eu:"Udalerri bakoitzeko izaki mitologiko dokumentatuak agertzen dira.",es:"Se muestran los seres mitológicos documentados en cada municipio.",en:"Documented mythological beings are shown for each municipality.",fr:"Les êtres mythologiques documentés dans chaque commune sont affichés."}[lang()]);

    const empty = $("sinResultados");
    if (empty) {
      const noRows = visibleRows.length === 0;
      empty.classList.toggle("oculto", !noRows);
      const h = empty.querySelector("h2"), p = empty.querySelector("p");
      if (h) h.textContent = t().noResults;
      if (p) p.textContent = danceOnly ? t().empty : ({eu:"Ez dago hautatutako iragazkiekin bat datorren erregistrorik.",es:"No hay registros con los filtros seleccionados.",en:"No records match the selected filters.",fr:"Aucun enregistrement ne correspond aux filtres sélectionnés."}[lang()]);
    }
  }
  function zoomMunicipality(name) {
    if(typeof capaMunicipios === "undefined" || !capaMunicipios || !window.mapa)return;
    capaMunicipios.eachLayer(layer=>{if(norm(municipalityName(layer))===norm(name)){window.mapa.fitBounds(layer.getBounds(),{maxZoom:11});layer.fire("click");}});
  }
  function installDancePopup() {
    if (!window.mapa || window.mapa.__eaModePopup) return;
    window.mapa.__eaModePopup = true;

    window.mapa.on("popupopen", event => {
      const layer = event.popup?._source;
      const name = layer ? municipalityName(layer) : "";
      const box = event.popup.getElement()?.querySelector(".leaflet-popup-content");
      if (!name || !box) return;

      const myth = state.mode === "danzas" ? [] : filteredMythRows().filter(row => norm(row.municipio || row.Municipio || row.udalerria) === norm(name));
      const dances = state.mode === "mitologia" ? [] : filteredDances().filter(row => norm(data(row).municipality) === norm(name));
      const province = (myth[0]?.provincia || dances[0]?.provincia || "");
      const uniqueMyth = unique(myth.map(row => row.numen || ""));
      const uniqueDances = unique(dances.map(row => data(row).dance));
      const sources = unique([...myth, ...dances].flatMap(sourceParts));

      box.replaceChildren();
      const wrap = document.createElement("div");
      wrap.className = "popup-municipio";

      const header = document.createElement("div");
      header.className = "popup-header";
      const img = document.createElement("img");
      img.src = "imagenes/iconos/municipio.webp";
      img.className = "popup-icono";
      img.alt = "";
      const info = document.createElement("div");
      info.className = "popup-info";
      const title = document.createElement("div");
      title.className = "popup-titulo";
      title.textContent = name;
      const prov = document.createElement("div");
      prov.className = "popup-provincia";
      prov.textContent = province;
      info.append(title, prov);
      header.append(img, info);
      wrap.append(header);

      const sep = document.createElement("div");
      sep.className = "popup-separador";
      wrap.append(sep);

      const stats = document.createElement("div");
      stats.className = "popup-estadisticas";
      const addStat = (iconSrc, count, label) => {
        const card = document.createElement("div");
        card.className = "popup-card";
        const icon = document.createElement("img");
        icon.src = iconSrc;
        icon.className = "popup-card-icono";
        icon.alt = "";
        const content = document.createElement("div");
        const number = document.createElement("span");
        number.className = "popup-numero";
        number.textContent = count;
        const small = document.createElement("small");
        small.textContent = label;
        content.append(number, small);
        card.append(icon, content);
        stats.append(card);
      };
      if (state.mode !== "danzas") addStat("imagenes/iconos/ser-mitologico.webp", uniqueMyth.length, t().myth);
      if (state.mode !== "mitologia") addStat("imagenes/iconos/danzas.webp", uniqueDances.length, t().dances);
      addStat("imagenes/iconos/bibliografia.webp", sources.length, t().sources);
      wrap.append(stats);

      const addSection = (heading, values, hrefFor, emptyText) => {
        if (!values.length) return;
        const divider = document.createElement("div");
        divider.className = "popup-separador";
        wrap.append(divider);
        const section = document.createElement("section");
        section.className = "popup-lista-contenedor";
        const subtitle = document.createElement("div");
        subtitle.className = "popup-subtitulo";
        subtitle.textContent = heading;
        const list = document.createElement("div");
        list.className = "popup-lista";
        values.forEach(value => {
          const a = document.createElement("a");
          a.className = "popup-numen";
          a.href = hrefFor(value);
          a.textContent = value;
          list.append(a);
        });
        section.append(subtitle, list);
        wrap.append(section);
      };

      if (state.mode !== "danzas") {
        addSection(t().myth, uniqueMyth, value => `numen.html?numen=${encodeURIComponent(value)}`);
      }
      if (state.mode !== "mitologia") {
        addSection(t().dances, uniqueDances, value => `dantza.html?dantza=${encodeURIComponent(value)}&municipio=${encodeURIComponent(name)}`);
      }

      if (!myth.length && !dances.length) {
        const p = document.createElement("p");
        p.textContent = t().noData;
        wrap.append(p);
      }

      const footer = document.createElement("a");
      footer.className = "popup-ficha";
      footer.href = `municipio.html?municipio=${encodeURIComponent(name)}`;
      footer.textContent = (lang()==="es" ? "Ver ficha completa" : lang()==="en" ? "Open full record" : lang()==="fr" ? "Voir la fiche complète" : "Fitxa osoa ikusi") + " →";
      wrap.append(footer);

      box.append(wrap);
      event.popup.update();
    });
  }
  function updateButtons(){[["todo","btnFiltroAmbos"],["mitologia","btnFiltroMitologia"],["danzas","btnFiltroDantzak"]].forEach(([mode,id])=>{const b=$(id);if(!b)return;const active=state.mode===mode;b.classList.toggle("activo",active);b.setAttribute("aria-pressed",String(active));});}
  function show(id,visible){
    const el=$(id);
    if(!el)return;
    el.hidden=!visible;
    el.style.display=visible?"":"none";
    if(visible) el.removeAttribute("aria-hidden");
    else el.setAttribute("aria-hidden","true");
  }
  function selectionWasAll(values, allValues){return !values.length || (allValues.length>0 && allValues.every(v=>values.includes(v)) && values.length===allValues.length);}
  function setMode(mode){
    const oldCategories=categoriesForMode(),oldBibliography=bibliographyForMode();
    const categoriesWereAll=selectionWasAll(typeof categoriasSeleccionadas !== "undefined" ? categoriasSeleccionadas : [],oldCategories);
    const bibliographyWasAll=selectionWasAll(typeof autoresSeleccionados !== "undefined" ? autoresSeleccionados : [],oldBibliography);
    state.mode="mitologia";window.modoMapa=state.mode;
    const newCategories=categoriesForMode(),newBibliography=bibliographyForMode();
    if(categoriesWereAll && typeof categoriasSeleccionadas !== "undefined")categoriasSeleccionadas=[...newCategories];
    if(bibliographyWasAll && typeof autoresSeleccionados !== "undefined")autoresSeleccionados=[...newBibliography];
    updateButtons();
    const myth=state.mode!=="danzas",dance=state.mode!=="mitologia";
    show("abrirCategorias",true);show("abrirNumenes",myth);show("abrirDanzas",dance);show("abrirFichaNumenes",myth);show("abrirFichaDanzas",dance);show("abrirBibliografia",true);
    ["abrirDanzas","abrirFichaDanzas"].forEach(id=>{const b=$(id);if(b){b.classList.remove("accionDesactivada");b.disabled=false;b.removeAttribute("aria-disabled");b.removeAttribute("aria-describedby");}});
    show("tarjetaDanzas",false);
    show("columnaDanzas",false);
    show("columnaSeres",true);
    if(typeof capaMunicipios !== "undefined" && capaMunicipios && typeof window.actualizarMapa==="function")window.actualizarMapa();
    updateDanceResults();
    if(typeof window.actualizarListaCategorias==="function")window.actualizarListaCategorias();if(typeof window.actualizarListaBibliografias==="function")window.actualizarListaBibliografias();
    updateCategorySummary();updateBibliographySummary();paint();
  }
  function updateCategorySummary(){if(typeof window.actualizarResumenCategorias==="function")window.actualizarResumenCategorias();}
  function updateBibliographySummary(){if(typeof window.actualizarResumenBibliografias==="function")window.actualizarResumenBibliografias();}
  function renderDanceChoices(){
    const list=$("listaDanzasFiltro");if(!list)return;list.replaceChildren();
    const all=unique(filteredDances("dance").map(r=>data(r).dance));
    all.forEach(name=>{const row=document.createElement("div"),label=document.createElement("label"),input=document.createElement("input");input.type="checkbox";input.value=name;input.checked=state.selectedDances.includes(name);label.append(input,document.createTextNode(" "+name));row.append(label);list.append(row);});
    if(!all.length){const p=document.createElement("p");p.textContent=t().noDances;list.append(p);}
  }
  function openDanceModal(){renderDanceChoices();const search=$("buscarDanzaFiltro");if(search)search.value="";$("modalDanzasFiltro")?.classList.remove("oculto");}
  function initDanceModal(){
    const setModalTexts = () => {
      const title=$("tituloModalDanzasFiltro");
      const desc=$("descripcionModalDanzasFiltro");
      const input=$("buscarDanzaFiltro");
      const searchLabel=$("etiquetaBuscarDanzaFiltro");
      const all=$("seleccionarTodasDanzasFiltro");
      const clear=$("limpiarDanzasFiltro");
      const accept=$("cerrarDanzasFiltro");
      const closeX=$("cerrarDanzasFiltroX");
      if(title)title.textContent=t().modal;
      if(closeX)closeX.setAttribute("aria-label", ({eu:"Itxi",es:"Cerrar",en:"Close",fr:"Fermer"})[lang()] || "Close");
      if(desc)desc.textContent=t().modalDescription;
      if(input)input.placeholder=t().search;
      if(searchLabel)searchLabel.textContent=t().search;
      if(all)all.textContent=t().selectAll;
      if(clear)clear.textContent=t().deselectAll;
      if(accept)accept.textContent=t().accept;
    };
    const closeDanceModal = () => $("modalDanzasFiltro")?.classList.add("oculto");
    $("abrirDanzas")?.addEventListener("click",openDanceModal);
    $("cerrarDanzasFiltroX")?.addEventListener("click",closeDanceModal);
    $("seleccionarTodasDanzasFiltro")?.addEventListener("click",()=>document.querySelectorAll("#listaDanzasFiltro input").forEach(i=>i.checked=true));
    $("limpiarDanzasFiltro")?.addEventListener("click",()=>document.querySelectorAll("#listaDanzasFiltro input").forEach(i=>i.checked=false));
    $("cerrarDanzasFiltro")?.addEventListener("click",()=>{
      state.selectedDances=[...document.querySelectorAll("#listaDanzasFiltro input:checked")].map(i=>i.value);
      const summary=$("textoDanzasFiltro");
      if(summary)summary.textContent=state.selectedDances.length?`${state.selectedDances.length} ${t().dances}`:t().allDances;
      closeDanceModal();
      paint();updateDanceResults();
    });
    $("buscarDanzaFiltro")?.addEventListener("input",e=>{const q=norm(e.target.value);document.querySelectorAll("#listaDanzasFiltro > div").forEach(el=>el.hidden=!norm(el.textContent).includes(q));});
    $("modalDanzasFiltro")?.addEventListener("click",e=>{if(e.target===$("modalDanzasFiltro"))closeDanceModal();});
    $("modalDanzasFiltro")?.addEventListener("keydown",e=>{if(e.key==="Escape")closeDanceModal();});
    setModalTexts();
    window.EA_updateDanceModalLanguage=setModalTexts;
  }
  function installDynamicFilterLists(){
    window.EA_getMode=()=>state.mode;window.EA_getDanceRows=()=>state.dances.slice();window.EA_getDanceCategories=()=>unique(state.dances.map(r=>data(r).category));window.EA_getDanceSources=()=>unique(state.dances.flatMap(danceAuthors));window.EA_getCategoriesForMode=categoriesForMode;window.EA_getBibliographyForMode=bibliographyForMode;
    const originalCategories=window.actualizarListaCategorias;
    window.actualizarListaCategorias=function(){
      if(state.mode==="mitologia" || !$("listaCategorias")){if(originalCategories)originalCategories();return;}
      const box=$("listaCategorias");box.replaceChildren();const all=categoriesForMode();const available=new Set();
      if(state.mode!=="danzas")mythRows().forEach(r=>{if(r.Categoria)available.add(r.Categoria);});
      if(state.mode!=="mitologia")filteredDances("category").forEach(r=>{if(data(r).category)available.add(data(r).category);});
      all.forEach(value=>{const row=document.createElement("div"),label=document.createElement("label"),input=document.createElement("input");input.type="checkbox";input.value=value;input.checked=(typeof categoriasSeleccionadas !== "undefined" ? categoriasSeleccionadas : []).includes(value);input.disabled=!available.has(value);label.append(input,document.createTextNode(" "+categoryLabel(value)));row.append(label);box.append(row);});
    };
    const originalBibliography=window.actualizarListaBibliografias;
    window.actualizarListaBibliografias=function(){
      if(state.mode==="mitologia" || !$("listaBibliografias")){if(originalBibliography)originalBibliography();return;}
      const box=$("listaBibliografias");box.replaceChildren();const all=bibliographyForMode();const available=new Set();
      if(state.mode!=="danzas")mythRows().forEach(r=>{if(r.autor)available.add(r.autor);});
      if(state.mode!=="mitologia")filteredDances("bibliography").forEach(r=>danceAuthors(r).forEach(s=>available.add(s)));
      all.forEach(value=>{const row=document.createElement("div"),label=document.createElement("label"),input=document.createElement("input");input.type="checkbox";input.value=value;input.checked=(typeof autoresSeleccionados !== "undefined" ? autoresSeleccionados : []).includes(value);input.disabled=!available.has(value);label.append(input,document.createTextNode(" "+value));row.append(label);box.append(row);});
    };
  }
  async function init(){
    // Modo temporal de EuskalAtlas: solo mitología.
    // El código y los datos de danzas se conservan en este archivo para reactivarlos más adelante,
    // pero no se cargan ni se muestran mientras esta bandera permanezca desactivada.
    const DANTZAK_AKTIBATU = false;
    if (!DANTZAK_AKTIBATU) {
      state.mode = "mitologia";
      window.modoMapa = "mitologia";
      ["tarjetaDanzas","columnaDanzas","tituloListaDanzas","abrirDanzas","abrirFichaDanzas","btnFiltroDantzak","modalDanzasFiltro","totalDanzas"].forEach(id => {
        const el = $(id);
        if (el) { el.hidden = true; el.style.setProperty("display", "none", "important"); el.setAttribute("aria-hidden", "true"); }
      });
      document.querySelectorAll(".selectorModosMapa").forEach(el => { el.hidden = true; el.style.setProperty("display", "none", "important"); });
      return;
    }
    try{const response=await fetch("datos/dantzak.json");if(!response.ok)throw Error(response.status);state.dances=await response.json();}catch(error){console.error("No se pudieron cargar las danzas",error);state.dances=[];}
    await new Promise(resolve=>{let tries=0;const timer=setInterval(()=>{tries++;if(mythRows().length||tries>=100){clearInterval(timer);resolve();}},50);});
    installDynamicFilterLists();initDanceModal();
    window.EA_resetSharedFilters = () => { state.selectedDances = []; };
    window.actualizarModoMapa = () => "mitologia";
    installDancePopup();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
