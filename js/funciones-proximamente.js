/* Aviso temporal solo para la ficha individual de danzas, aún en desarrollo. */
(() => {
  const button = document.getElementById("abrirFichaDanzas");
  const toast = document.getElementById("mensajeProximamente");
  const toastText = document.getElementById("textoProximamente");
  const close = document.getElementById("cerrarAvisoProximamente");
  const messages = { eu:"Dantzen fitxa indibiduala prestatzen ari gara.", es:"La ficha individual de danzas todavía está en preparación.", en:"Individual dance records are still being prepared.", fr:"Les fiches individuelles des danses sont encore en préparation." };
  const current = () => messages[(document.documentElement.lang || "eu").slice(0,2)] || messages.eu;
  button?.addEventListener("click", event => { event.preventDefault(); if (!toast || !toastText) return; toastText.textContent=current(); toast.hidden=false; close?.focus(); });
  close?.addEventListener("click", () => { if (toast) toast.hidden=true; });
})();
