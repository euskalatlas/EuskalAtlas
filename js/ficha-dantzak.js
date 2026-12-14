(() => {
  "use strict";
  const button = document.getElementById("abrirFichaDantzak");
  const modal = document.getElementById("modalFichaDantzak");
  const list = document.getElementById("listaFichaDantzak");
  const input = document.getElementById("buscarFichaDantza");
  const close = document.getElementById("cerrarFichaDantzak");
  const lang = () => document.documentElement.lang || "eu";
  const data = (d) => ({
    dance: d.dantza || "",
    municipality: d.municipio || "",
    province: d.provincia || "",
    category: d.Categoria || d.categoria || "",
    source: d.fuente || ""
  });
  let rows = [];
  const labels = {
    eu: "Ez dago dantzarik bilaketarekin bat datorrenik.",
    es: "No hay danzas que coincidan con la búsqueda.",
    en: "No dances match your search.",
    fr: "Aucune danse ne correspond à la recherche."
  };
  async function load() {
    try {
      const r = await fetch("datos/dantzak.json");
      if (!r.ok) throw new Error(r.status);
      const json = await r.json();
      rows = Array.isArray(json) ? json : [];
      render();
    } catch (e) {
      console.error("Dantzen datuak ezin izan dira kargatu", e);
      list.textContent = labels[lang()] || labels.eu;
    }
  }
  function render(query = "") {
    if (!list) return;
    list.replaceChildren();
    const q = query.toLocaleLowerCase(lang());
    const filtered = rows.filter(row => {
      const d = data(row);
      return [d.dance,d.municipality,d.province,d.category,d.source]
        .join(" ").toLocaleLowerCase(lang()).includes(q);
    });
    if (!filtered.length) {
      const p = document.createElement("p");
      p.className = "dantzaVacio";
      p.textContent = labels[lang()] || labels.eu;
      list.append(p);
      return;
    }
    filtered.forEach(row => {
      const d = data(row);
      const a = document.createElement("a");
      a.className = "municipio-item";
      a.href = `dantza.html?dantza=${encodeURIComponent(d.dance)}&municipio=${encodeURIComponent(d.municipality)}`;
      a.textContent = `${d.dance} · ${d.municipality}`;
      list.append(a);
    });
  }
  if (button && modal && list && input && close) {
    button.addEventListener("click", async () => {
      modal.classList.remove("oculto");
      input.value = "";
      if (!rows.length) await load(); else render();
      input.focus();
    });
    close.addEventListener("click", () => modal.classList.add("oculto"));
    modal.addEventListener("click", e => {
      if (e.target === modal) modal.classList.add("oculto");
    });
    input.addEventListener("input", () => render(input.value));
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        list.querySelector("a")?.click();
      }
      if (e.key === "Escape") modal.classList.add("oculto");
    });
  }
})();
