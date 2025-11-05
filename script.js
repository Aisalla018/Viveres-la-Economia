// Aquí podrías luego agregar funciones como botones interactivos
console.log("Bienvenido a Víveres La Economía");
function scrollProductos() {
  document.getElementById('productos-scroll').scrollBy({ left: 300, behavior: 'smooth' });
}

function scrollProductosIzquierda() {
  document.getElementById('productos-scroll').scrollBy({ left: -300, behavior: 'smooth' });
}

function actualizarFlechas() {
  const contenedor = document.getElementById('productos-scroll');
  const btnIzquierda = document.getElementById('flecha-izquierda');
  const btnDerecha = document.getElementById('flecha-derecha');
  const maxScroll = contenedor.scrollWidth - contenedor.clientWidth;

  btnIzquierda.style.display = contenedor.scrollLeft > 5 ? 'block' : 'none';
  btnDerecha.style.display = contenedor.scrollLeft < maxScroll - 5 ? 'block' : 'none';
}

window.addEventListener('DOMContentLoaded', () => {
  const contenedor = document.getElementById('productos-scroll');
  contenedor.addEventListener('scroll', actualizarFlechas);
  window.addEventListener('resize', actualizarFlechas);
  actualizarFlechas();
});

const circle = new google.maps.Circle({
  strokeColor: "#FF0000",
  strokeOpacity: 0.8,
  strokeWeight: 2,
  fillColor: "#FF0000",
  fillOpacity: 0.35,
  map,
  center: { lat: -0.10525071887760985, lng: -78.40173695582679 },
  radius: 20,
});

