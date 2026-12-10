/*
 * Ejercicio 7: Preguntas frecuentes en acordeón.
 * Permite abrir y cerrar preguntas y navegar mediante teclado.
 */

// Seleccionamos el contenedor y la casilla.
const faq = document.getElementById("faq");
const soloUna = document.getElementById("solo-una");

// Guardamos todos los botones de preguntas.
const botones = Array.from(faq.querySelectorAll(".faq-boton"));

/**
 * Abre o cierra una pregunta del acordeón.
 * @param {HTMLButtonElement} boton Botón seleccionado.
 */
function alternarPregunta(boton) {
  // Comprobamos si la pregunta está abierta.
  const abierta = boton.getAttribute("aria-expanded") === "true";

  // Si vamos a abrirla y solo se permite una,
  // cerramos las demás preguntas.
  if (!abierta && soloUna.checked) {
    botones.forEach((otroBoton) => {
      // Cerramos cada pregunta.
      otroBoton.setAttribute("aria-expanded", "false");

      // Ocultamos su panel correspondiente.
      const id = otroBoton.getAttribute("aria-controls");
      document.getElementById(id).hidden = true;
    });
  }

  // Cambiamos el estado de la pregunta seleccionada.
  boton.setAttribute("aria-expanded", String(!abierta));

  // Buscamos el panel asociado.
  const panelId = boton.getAttribute("aria-controls");
  const panel = document.getElementById(panelId);

  // Mostramos u ocultamos la respuesta.
  panel.hidden = abierta;
}

/**
 * Gestiona los clics mediante delegación de eventos.
 */
faq.addEventListener("click", (evento) => {
  // Buscamos el botón de pregunta más cercano.
  const boton = evento.target.closest(".faq-boton");

  // Si el clic no pertenece a una pregunta, salimos.
  if (!boton || !faq.contains(boton)) {
    return;
  }

  // Abrimos o cerramos la pregunta.
  alternarPregunta(boton);
});

/**
 * Permite navegar entre preguntas utilizando el teclado.
 */
faq.addEventListener("keydown", (evento) => {
  // Comprobamos que estamos sobre un botón de pregunta.
  const boton = evento.target.closest(".faq-boton");

  if (!boton) {
    return;
  }

  // Obtenemos la posición de la pregunta actual.
  const indice = botones.indexOf(boton);

  // Calculamos la siguiente posición según la tecla.
  let siguiente = indice;

  switch (evento.key) {
    case "ArrowDown":
      siguiente = (indice + 1) % botones.length;
      break;

    case "ArrowUp":
      siguiente = (indice - 1 + botones.length) % botones.length;
      break;

    case "Home":
      siguiente = 0;
      break;

    case "End":
      siguiente = botones.length - 1;
      break;

    default:
      return;
  }

  // Evitamos el comportamiento predeterminado del teclado.
  evento.preventDefault();

  // Movemos el foco al botón correspondiente.
  botones[siguiente].focus();
});
