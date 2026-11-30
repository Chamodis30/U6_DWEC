/*
 * Ejercicio 3: El recorrido en un menú
 * Muestra por qué elementos pasa un evento de clic.
 */

// Elementos principales del menú.
const menu = document.getElementById("menu");
const lista = document.getElementById("lista");
const item = document.getElementById("item");
const enlace = document.getElementById("enlace");

// Casillas para controlar la propagación.
const capturar = document.getElementById("capturar");
const parar = document.getElementById("parar");

// Elementos para mostrar y limpiar el registro.
const registro = document.getElementById("registro");
const limpiar = document.getElementById("limpiar");

/**
 * Añade una línea al registro del recorrido del evento.
 * @param {string} texto Información que se mostrará.
 */
function anotar(texto) {
  // Creamos un elemento de lista para mostrar la información.
  const linea = document.createElement("li");

  // Usamos textContent para escribir el texto de forma segura.
  linea.textContent = texto;

  // Añadimos la línea al registro.
  registro.appendChild(linea);
}

/**
 * Muestra la información del evento y permite detenerlo en el item.
 * @param {Event} evento Evento de clic.
 */
function mostrarEvento(evento) {
  // eventPhase indica la fase en la que se encuentra el evento.
  let fase = "desconocida";

  if (evento.eventPhase === Event.CAPTURING_PHASE) {
    fase = "captura";
  } else if (evento.eventPhase === Event.BUBBLING_PHASE) {
    fase = "burbujeo";
  } else if (evento.eventPhase === Event.AT_TARGET) {
    fase = "objetivo";
  }

  // currentTarget es el elemento que tiene el manejador.
  // target es el elemento donde se produjo el clic.
  anotar(
    `currentTarget: ${evento.currentTarget.id} | ` +
      `target: ${evento.target.id} | fase: ${fase}`,
  );

  // Si la casilla está marcada, cortamos la propagación en item.
  if (evento.currentTarget === item && parar.checked) {
    evento.stopPropagation();

    // Indicamos que se ha detenido el recorrido.
    anotar("Propagación detenida en item.");
  }
}

// Registramos los manejadores de burbujeo.
const elementos = [enlace, item, lista, menu];

elementos.forEach((elemento) => {
  elemento.addEventListener("click", (evento) => {
    // El enlace no debe navegar a otra página.
    if (elemento === enlace) {
      evento.preventDefault();
    }

    mostrarEvento(evento);
  });
});

// Registramos un manejador de captura en el menú.
menu.addEventListener(
  "click",
  (evento) => {
    // Solo anotamos la captura si la casilla está marcada.
    if (capturar.checked) {
      anotar(
        `currentTarget: menu | target: ${evento.target.id} | fase: captura`,
      );
    }
  },
  { capture: true },
);

// Limpiamos el registro.
limpiar.addEventListener("click", () => {
  registro.textContent = "";
});
