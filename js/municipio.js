const parametros = new URLSearchParams(window.location.search);
const municipio = parametros.get("municipio");

function escaparMunicipio(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, caracter => ({
        "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
    })[caracter]);
}

// Dantzak desaktibatuta aldi baterako udalerrien fitxetan.
 // Datuak eta bistaratze-kodea gordetzen dira, gero berriz aktibatzeko.
const DANZAS_VISIBLES_EN_FICHA_MUNICIPIO = false;

function cargarMunicipioCompleto() {
    if (!mitologia.length) {
        setTimeout(cargarMunicipioCompleto, 100);
        return;
    }

    const contenido = document.getElementById("contenido");
    const mitologiaMunicipio = mitologia.filter(r =>
        (r.municipio || "").trim().toLocaleLowerCase() === (municipio || "").trim().toLocaleLowerCase()
    );

    if (!DANZAS_VISIBLES_EN_FICHA_MUNICIPIO) {
        pintarFichaMunicipio(contenido, mitologiaMunicipio, []);
        return;
    }

    fetch("datos/dantzak.json")
        .then(response => response.ok ? response.json() : [])
        .catch(() => [])
        .then(dantzak => pintarFichaMunicipio(contenido, mitologiaMunicipio, Array.isArray(dantzak) ? dantzak.filter(r =>
            (r.municipio || "").trim().toLocaleLowerCase() === (municipio || "").trim().toLocaleLowerCase()
        ) : []));
}

function pintarFichaMunicipio(contenido, registrosMitologia, registrosDantzak) {
    const provincia = registrosMitologia[0]?.provincia || registrosDantzak[0]?.provincia || "";
    const numenes = [...new Set(registrosMitologia.map(r => (r.numen || "").trim()).filter(Boolean))]
        .sort((a,b) => a.localeCompare(b, idioma || "es", {sensitivity:"base"}));
    const danzas = [...new Set(registrosDantzak.map(r => (r.dantza || "").trim()).filter(Boolean))]
        .sort((a,b) => a.localeCompare(b, idioma || "es", {sensitivity:"base"}));
    const bibliografia = [...new Set([
        ...registrosMitologia.map(r => (r.fuente || "").trim()),
        ...registrosDantzak.map(r => (r.fuente || "").trim())
    ].filter(Boolean))].sort((a,b) => a.localeCompare(b, idioma || "es", {sensitivity:"base"}));

    document.getElementById("tituloCabecera").textContent = municipio || "";
    document.getElementById("subtituloCabecera").textContent = provincia;
    document.title = `${municipio || "Municipio"} | EuskalAtlas`;
    const descripcion = `${municipio || "Este municipio"} reúne referencias documentadas de mitología y danzas vascas en EuskalAtlas.`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta=document.createElement("meta"); meta.name="description"; document.head.appendChild(meta); }
    meta.content = descripcion;
    const schema = {
        "@context":"https://schema.org", "@type":"Article",
        "headline":municipio || "Municipio", "description":descripcion,
        "url":window.location.href, "mainEntityOfPage":window.location.href,
        "inLanguage":idioma, "author":{"@type":"Organization","name":"EuskalAtlas"},
        "publisher":{"@type":"Organization","name":"EuskalAtlas","url":"https://euskalatlas.com"}
    };
    const schemaNode=document.getElementById("schema-jsonld");
    if(schemaNode) schemaNode.textContent=JSON.stringify(schema);

    const volver=document.querySelector(".volver-atras");
    if(volver){
        volver.textContent=interfaz[idioma].volver;
        volver.onclick=function(e){e.preventDefault();if(history.length>1)history.back();else location.href="index.html";};
    }

    if (!registrosMitologia.length && !registrosDantzak.length) {
        contenido.innerHTML = `<div class="contenido"><div class="sin-datos"><h3>${escaparMunicipio(interfaz[idioma].sinReferencias || "Sin referencias")}</h3></div></div>`;
        return;
    }

    const tituloMitologia = ({eu:"Izaki mitologikoak dokumentatuta",es:"Seres mitológicos documentados",en:"Documented mythological beings",fr:"Êtres mythologiques documentés"})[idioma] || "Seres mitológicos documentados";
    const tituloDanzas = ({eu:"Dantzak dokumentatuta",es:"Danzas documentadas",en:"Documented dances",fr:"Danses documentées"})[idioma] || "Danzas documentadas";
    const tituloBibliografia = interfaz[idioma].bibliografia || "Bibliografía";
    const sinDatos = ({eu:"Ez dago erregistrorik.",es:"No hay registros.",en:"No records.",fr:"Aucun enregistrement."})[idioma] || "No hay registros.";

    const listaSeres = numenes.length
        ? numenes.map(n => `<a class="numen" href="numen.html?numen=${encodeURIComponent(n)}">${escaparMunicipio(n)}</a>`).join("")
        : `<p>${sinDatos}</p>`;
    const listaDanzas = danzas.length
        ? danzas.map(d => `<a class="numen" href="dantza.html?dantza=${encodeURIComponent(d)}&municipio=${encodeURIComponent(municipio)}">${escaparMunicipio(d)}</a>`).join("")
        : `<p>${sinDatos}</p>`;
    const listaBibliografia = bibliografia.map(f => `<li>${escaparMunicipio(f)}</li>`).join("");

    contenido.innerHTML = `
      <div class="contenido">
        <div class="resumen">
          <div class="tarjeta">
            <img src="imagenes/iconos/ser-mitologico.webp" class="icono-tarjeta" alt="">
            <div><div class="numero">${numenes.length}</div><div class="texto">${tituloMitologia}</div></div>
          </div>
          ${DANZAS_VISIBLES_EN_FICHA_MUNICIPIO ? `
          <div class="tarjeta">
            <img src="imagenes/iconos/danzas.webp" class="icono-tarjeta" alt="">
            <div><div class="numero">${danzas.length}</div><div class="texto">${tituloDanzas}</div></div>
          </div>` : ""}
          <div class="tarjeta">
            <img src="imagenes/iconos/bibliografia.webp" class="icono-tarjeta" alt="">
            <div><div class="numero">${bibliografia.length}</div><div class="texto">${tituloBibliografia}</div></div>
          </div>
        </div>
        <div class="informacion">
          <div class="municipioDosColumnas">
            <section class="bloque">
              <h3>${tituloMitologia}</h3>
              <div class="lista-numenes">${listaSeres}</div>
            </section>
            ${DANZAS_VISIBLES_EN_FICHA_MUNICIPIO ? `
            <section class="bloque">
              <h3>${tituloDanzas}</h3>
              <div class="lista-numenes">${listaDanzas}</div>
            </section>` : ""}
          </div>
          <section class="bloque bloqueBibliografia">
            <h3>${tituloBibliografia}</h3>
            <ul class="bibliografia">${listaBibliografia}</ul>
          </section>
        </div>
      </div>
    `;

    if (typeof gtag === "function") {
        gtag("event", "abrir_municipio", {municipio_nombre:municipio, municipio_provincia:provincia, idioma:idioma});
    }
}

window.cargarMunicipio = cargarMunicipioCompleto;
cargarMunicipioCompleto();
