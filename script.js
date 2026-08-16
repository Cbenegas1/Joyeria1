// Mostrar animación de carga y entrada de la página
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  
  // Oculta el preloader tras un breve tiempo
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 1000);
  }

  // Activa la animación suave de entrada del cuerpo
  document.body.classList.add('loaded');
});

// Función para abrir la consulta directa por WhatsApp
function consultar(modelo) {
  const telefono = "595900000000"; // Reemplaza con tu número de WhatsApp real (con código de país)
  const mensaje = encodeURIComponent(`¡Hola! Me encantó el ${modelo} de Plata Italiana. ¿Tienen disponibilidad?`);
  window.open(`https://wa.me/${telefono}?text=${mensaje}`, '_blank');
}
