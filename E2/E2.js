/*
 * Ejercicio 2: Panel de eventos del lienzo
 * Muestra información sobre los eventos del ratón y teclado.
 */

// Elementos del HTML.
const lienzo = document.getElementById("lienzo");
const tipo = document.getElementById("tipo");
const ventana = document.getElementById("ventana");
const posicionLienzo = document.getElementById("lienzo-pos");
const tecla = document.getElementById("tecla");
const formulario = document.getElementById("buscar");
const mensaje = document.getElementById("mensaje");

/**
 * Muestra el tipo de evento y las coordenadas del ratón.
 * @param {MouseEvent} evento Evento del ratón.
 */
function mostrarPosicion(evento) {
  // Mostramos el tipo de evento que se ha producido.
  tipo.textContent = evento.type;

  // clientX y clientY son coordenadas respecto a la ventana.
  ventana.textContent = `${evento.clientX}, ${evento.clientY}`;

  // offsetX y offsetY son coordenadas dentro del elemento.
  posicionLienzo.textContent = `${evento.offsetX}, ${evento.offsetY}`;
}

// Al mover el ratón, actualizamos las posiciones.
lienzo.addEventListener("mousemove", mostrarPosicion);

// Con doble clic alternamos el resaltado.
lienzo.addEventListener("dblclick", () => {
  lienzo.classList.toggle("resaltado");
  tipo.textContent = "dblclick";
});

// Detectamos Alt + clic.
lienzo.addEventListener("click", (evento) => {
  if (evento.altKey) {
    tipo.textContent = "Alt + clic";
  }
});

// Detectamos las teclas pulsadas.
document.addEventListener("keydown", (evento) => {
  // Si se está escribiendo en el buscador, no hacemos nada.
  if (evento.target.tagName === "INPUT") {
    return;
  }

  // Escape limpia la información del panel.
  if (evento.key === "Escape") {
    tipo.textContent = "—";
    ventana.textContent = "—";
    posicionLienzo.textContent = "—";
    tecla.textContent = "—";
    mensaje.textContent = "";
    return;
  }

  // Mostramos el nombre y el código de la tecla.
  tecla.textContent = `${evento.key} / ${evento.code}`;
});

// Evitamos que el formulario recargue la página.
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  // Obtenemos el texto y quitamos espacios al principio y al final.
  const busqueda = formulario.elements.q.value.trim();

  // Mostramos qué buscaríamos.
  mensaje.textContent = `Buscarías: ${busqueda}`;
});
