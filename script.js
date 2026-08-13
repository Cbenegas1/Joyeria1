function consultar(modelo) {
  const telefono = "595XXXXXXXXX";
  const mensaje = encodeURIComponent("Hola, quiero consultar por el " + modelo + " del catálogo de Pietra Pregiata.");
  window.open("https://wa.me/" + telefono + "?text=" + mensaje, "_blank");
}
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    // CAMBIO: Aumentamos a 1200 ms (1.2 segundos) de espera
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 1200);
  }
});