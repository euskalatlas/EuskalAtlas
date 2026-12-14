const botonMunicipios = document.getElementById("abrirMunicipios");
const modalMunicipios = document.getElementById("modalMunicipios");
const listaMunicipios = document.getElementById("listaMunicipiosModal");
const inputBuscarMunicipio = document.getElementById("buscarMunicipio");
const cerrarMunicipios = document.getElementById("cerrarMunicipios");

let municipios = [];

// Esperar a que carguen los datos de mitología y danzas.
const esperaMunicipios = setInterval(async () => {
    if (!mitologia.length) return;
    clearInterval(esperaMunicipios);

    let municipiosDanzas = [];
    try {
        const response = await fetch("datos/dantzak.json");
        if (response.ok) {
            const rows = await response.json();
            municipiosDanzas = rows.map(r => r.municipio).filter(Boolean);
        }
    } catch (error) {
        console.warn("No se pudieron cargar los municipios de danzas", error);
    }

    municipios = [...new Set([
        ...mitologia.map(r => r.municipio).filter(Boolean),
        ...municipiosDanzas
    ].map(m => m.trim()).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b, "es", {sensitivity:"base"}));

    pintarMunicipios();
}, 100);

function pintarMunicipios(filtro = "") {

    listaMunicipios.innerHTML = "";

    municipios
        .filter(municipio =>
            municipio.toLowerCase().includes(filtro.toLowerCase())
        )
        .forEach(municipio => {

            const item = document.createElement("a");

            item.className = "municipio-item";

            item.href = `municipio.html?municipio=${encodeURIComponent(municipio)}`;

            item.textContent = municipio;

            listaMunicipios.appendChild(item);

        });

}

// Abrir modal
botonMunicipios.onclick = () => {



    modalMunicipios.classList.remove("oculto");

    inputBuscarMunicipio.value = "";

    pintarMunicipios();

};

// Cerrar modal
cerrarMunicipios.onclick = () => {

    modalMunicipios.classList.add("oculto");

};

// Buscar
inputBuscarMunicipio.oninput = () => {

    pintarMunicipios(inputBuscarMunicipio.value);

};
inputBuscarMunicipio.addEventListener("keydown", function(e){

    if(e.key !== "Enter") return;

    e.preventDefault();

    const primerResultado =
        listaMunicipios.querySelector("a");

    if(primerResultado){

        primerResultado.click();

    }

});