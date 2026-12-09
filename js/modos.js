/* Modos de mapa y carga de datos complementarios de EuskalAtlas */
(function () {
    "use strict";

    window.modoMapa = "todo";
    window.dantzak = [];
    window.egutegia = [];

    const textosModo = {
        eu: {sinDanzas:"Oraindik ez dago dantzen erregistrorik dokumentatuta.", egutegia:"Oraindik ez dago dokumentatutako datarik."},
        es: {sinDanzas:"Todavía no hay registros de danzas documentados.", egutegia:"Todavía no hay fechas documentadas."},
        en: {sinDanzas:"There are no documented dance records yet.", egutegia:"There are no documented dates yet."},
        fr: {sinDanzas:"Aucune danse n’est encore documentée.", egutegia:"Aucune date n’est encore documentée."}
    };

    function idiomaActual() {
        return (window.idioma || document.documentElement.lang || "eu").toLowerCase().slice(0,2);
    }
    function texto(clave) {
        const lang = textosModo[idiomaActual()] ? idiomaActual() : "eu";
        return textosModo[lang][clave];
    }
    async function cargarJsonVacioSeguro(ruta) {
        try {
            const respuesta = await fetch(ruta, {cache:"no-cache"});
            if (!respuesta.ok) throw new Error("HTTP " + respuesta.status);
            const raw = (await respuesta.text()).trim();
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.eventos) ? parsed.eventos : []);
        } catch (error) {
            console.warn("No se pudo cargar " + ruta + "; se tratará como una lista vacía.", error);
            return [];
        }
    }

    function pintarCalendario() {
        const contenedor = document.getElementById("listaProximasFechas");
        if (!contenedor) return;
        contenedor.replaceChildren();
        if (!window.egutegia.length) {
            const p = document.createElement("p");
            p.className = "egutegiaVacio";
            p.textContent = texto("egutegia");
            contenedor.appendChild(p);
            return;
        }
        window.egutegia.forEach(evento => {
            const item = document.createElement("article");
            item.className = "egutegiaEvento";
            const titulo = document.createElement("strong");
            titulo.textContent = evento.titulo || evento.nombre || evento.evento || "Ekitaldia";
            item.appendChild(titulo);
            const detalle = [evento.fecha, evento.municipio || evento.herria, evento.descripcion].filter(Boolean).join(" · ");
            if (detalle) {
                const p = document.createElement("p");
                p.textContent = detalle;
                item.appendChild(p);
            }
            contenedor.appendChild(item);
        });
    }

    function modoDanzasVacio() {
        if (window.capaMunicipios) {
            window.capaMunicipios.eachLayer(layer => layer.setStyle({
                color:"#8c8c8c", weight:1, fillColor:"#efefef", fillOpacity:0.65
            }));
        }
        ["totalRegistros","totalMunicipios","totalNumenes"].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.textContent = "0";
        });
        const lista = document.getElementById("listaMunicipios");
        const vacio = document.getElementById("sinResultados");
        if (lista) { lista.innerHTML = ""; lista.style.display = "none"; }
        if (vacio) {
            vacio.classList.remove("oculto");
            const h = vacio.querySelector("h2");
            const p = vacio.querySelectorAll("p");
            if (h) h.textContent = "Dantzak";
            if (p[0]) p[0].textContent = texto("sinDanzas");
            if (p[1]) p[1].textContent = "";
        }
        const leyendaEl = document.querySelector(".info.legend");
        if (leyendaEl) leyendaEl.innerHTML = "<h2>Erreferentziak</h2><div><span style='background:#efefef'></span>0</div>";
        const status = document.getElementById("avisoSinResultados");
        if (status) status.textContent = texto("sinDanzas");
    }

    function actualizarVisibilidadFiltros() {
        const danza = window.modoMapa === "danzas";
        ["abrirCategorias","abrirNumenes","abrirBibliografia","abrirFichaNumenes"].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.hidden = danza;
        });
        const mito = document.getElementById("btnFiltroMitologia");
        const dantza = document.getElementById("btnFiltroDantzak");
        if (mito) { mito.classList.toggle("activo", window.modoMapa === "mitologia"); mito.setAttribute("aria-pressed", String(window.modoMapa === "mitologia")); }
        if (dantza) { dantza.classList.toggle("activo", danza); dantza.setAttribute("aria-pressed", String(danza)); }
        document.querySelectorAll("[data-modo-mapa]").forEach(btn => {
            const active = btn.dataset.modoMapa === window.modoMapa;
            btn.classList.toggle("activa", active);
            btn.setAttribute("aria-pressed", String(active));
            if (btn.classList.contains("nav-enlace")) btn.classList.toggle("activo", active);
        });
        const titulo = document.querySelector("#panelResultados h3 span");
        const ayuda = document.querySelector("#panelResultados h3 small");
        if (danza) {
            if (titulo) titulo.textContent = "Dantzak";
            if (ayuda) ayuda.textContent = "Dantzen erregistroak";
        } else {
            if (titulo) titulo.textContent = "Udalerriak";
            if (ayuda) ayuda.textContent = "Aukeratu udalerri bat mapan handitzeko.";
        }
    }

    function cambiarModo(modo) {
        window.modoMapa = modo;
        actualizarVisibilidadFiltros();
        if (modo === "danzas") {
            modoDanzasVacio();
        } else if (typeof window.actualizarMapaOriginal === "function") {
            window.actualizarMapaOriginal();
        } else if (typeof window.actualizarMapa === "function") {
            window.actualizarMapa();
        }
    }

    document.addEventListener("DOMContentLoaded", async () => {
        [window.dantzak, window.egutegia] = await Promise.all([
            cargarJsonVacioSeguro("datos/dantzak.json"),
            cargarJsonVacioSeguro("datos/egutegia.json")
        ]);
        pintarCalendario();

        document.querySelectorAll("[data-modo-mapa]").forEach(btn =>
            btn.addEventListener("click", () => cambiarModo(btn.dataset.modoMapa))
        );
        const btnMito = document.getElementById("btnFiltroMitologia");
        const btnDanza = document.getElementById("btnFiltroDantzak");
        if (btnMito) btnMito.addEventListener("click", () => cambiarModo(window.modoMapa === "mitologia" ? "todo" : "mitologia"));
        if (btnDanza) btnDanza.addEventListener("click", () => cambiarModo(window.modoMapa === "danzas" ? "todo" : "danzas"));

        const reset = document.getElementById("restablecerFiltros");
        if (reset) reset.addEventListener("click", () => {
            if (window.modoMapa === "danzas") cambiarModo("danzas");
        });
        actualizarVisibilidadFiltros();
    });

    // Conservamos intacto el filtrado mitológico existente y lo usamos en Todo/Mitología.
    if (typeof window.actualizarMapa === "function" && !window.actualizarMapaOriginal) {
        window.actualizarMapaOriginal = window.actualizarMapa;
        window.actualizarMapa = function () {
            if (window.modoMapa === "danzas") modoDanzasVacio();
            else window.actualizarMapaOriginal();
        };
    }
})();
