/*
 * Ejercicio 4: Reserva de mesa
 * Controla un formulario para realizar reservas de restaurante.
 */

// Obtenemos los elementos del formulario.
const formulario = document.getElementById("form-reserva");
const nombre = document.getElementById("nombre");
const personas = document.getElementById("personas");
const comentario = document.getElementById("comentario");

const contador = document.getElementById("contador");
const infoMesa = document.getElementById("info-mesa");
const reservas = document.getElementById("reservas");

/**
 * Actualiza el contador de caracteres del nombre.
 */
function actualizarContador() {
  // Contamos los caracteres escritos.
  const cantidad = nombre.value.length;

  contador.textContent = cantidad;

  // A partir de 35 caracteres avisamos visualmente.
  contador.classList.toggle("limite", cantidad >= 35);
}

// Cada vez que escribimos cambia el contador.
nombre.addEventListener("input", actualizarContador);

// Actualizamos el número de comensales al cambiar la selección.
personas.addEventListener("change", () => {
  infoMesa.textContent = `Mesa para ${personas.value}`;
});

// Escape borra los comentarios.
comentario.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    comentario.value = "";
  }
});

// Cuando entramos en un campo, resaltamos su grupo.
formulario.addEventListener("focusin", (evento) => {
  const grupo = evento.target.closest(".grupo");

  if (grupo) {
    grupo.classList.add("activo");
  }
});

// Cuando salimos de un campo, quitamos el resaltado.
formulario.addEventListener("focusout", (evento) => {
  const grupo = evento.target.closest(".grupo");

  if (grupo) {
    grupo.classList.remove("activo");
  }
});

// Controlamos el envío del formulario.
formulario.addEventListener("submit", (evento) => {
  // Evitamos que la página se recargue.
  evento.preventDefault();

  // Comprobamos que el nombre no esté vacío.
  const nombreReserva = nombre.value.trim();

  if (nombreReserva === "") {
    nombre.focus();
    return;
  }

  // Recogemos los datos de la reserva.
  const numeroPersonas = personas.value;
  const comentarioReserva = comentario.value.trim();

  // Creamos un elemento para mostrar la reserva.
  const nuevaReserva = document.createElement("li");

  // Construimos el texto de la reserva.
  nuevaReserva.textContent = `[${numeroPersonas} pers.] ${nombreReserva} — ${comentarioReserva}`;

  // Añadimos la reserva a la lista.
  reservas.appendChild(nuevaReserva);

  // Limpiamos el formulario después de reservar.
  formulario.reset();

  // Volvemos a actualizar los datos iniciales.
  actualizarContador();
  infoMesa.textContent = `Mesa para ${personas.value}`;
});
