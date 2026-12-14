(() => {
  "use strict";
  const params = new URLSearchParams(location.search);
  const danceName = params.get("dantza") || "";
  const municipality = params.get("municipio") || "";
  const main = document.getElementById("contenidoDantza");
  const status = document.getElementById("estadoDantza");
  const lang = () => document.documentElement.lang || "eu";
  const labels = {
    eu: {loading:"Dantzen datuak kargatzen...",title:"Dantzaren fitxa",place:"Herria",province:"Lurraldea",category:"Kategoria",sources:"Iturriak",empty:"Ez da dantza hori aurkitu.",back:"Atlasera itzuli"},
    es: {loading:"Cargando los datos de las danzas...",title:"Ficha de danza",place:"Municipio",province:"Provincia",category:"Categoría",sources:"Fuentes",empty:"No se ha encontrado esa danza.",back:"Volver al atlas"},
    en: {loading:"Loading dance data...",title:"Dance record",place:"Municipality",province:"Territory",category:"Category",sources:"Sources",empty:"Dance not found.",back:"Back to atlas"},
    fr: {loading:"Chargement des dansées...",title:"Fiche de danse",place:"Commune",province:"Territoire",category:"Catégorie",sources:"Sources",empty:"Danse introuvable.",back:"Retour à l'atlas"}
  };
  const t = () => labels[lang()] || labels.eu;
  function field(label, value) {
    if (!value) return;
    const div = document.createElement("div");
    div.className = "dantzaCampo";
    const strong = document.createElement("strong");
    strong.textContent = label;
    const p = document.createElement("p");
    p.textContent = value;
    div.append(strong,p);
    return div;
  }
  async function init() {
    if (!main) return;
    try {
      const response = await fetch("datos/dantzak.json");
      if (!response.ok) throw new Error(response.status);
      const rows = await response.json();
      const match = rows.find(row =>
        (row.dantza || "") === danceName &&
        (row.municipio || "") === municipality
      );
      if (!match) {
        status.textContent = t().empty;
        return;
      }
      main.replaceChildren();
      const article = document.createElement("article");
      article.className = "dantzaFicha";
      const h2 = document.createElement("h2");
      h2.textContent = match.dantza;
      article.append(h2);
      [field(t().place, match.municipio),
       field(t().province, match.provincia),
       field(t().category, match.Categoria || match.categoria),
       field(t().sources, match.fuente)].filter(Boolean).forEach(node => article.append(node));
      const back = document.createElement("a");
      back.className = "egutegiaAtzera";
      back.href = "index.html#mapa";
      back.textContent = "← " + t().back;
      article.append(back);
      main.append(article);
    } catch (error) {
      console.error(error);
      status.textContent = t().empty;
    }
  }
  init();
})();
