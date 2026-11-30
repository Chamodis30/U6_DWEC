/*
 * Ejercicio 1: Marcador de baloncesto
 * Controla los puntos de los dos equipos y permite deshacer
 * las últimas canastas.
 */

// Estado inicial del partido.
const puntos = {
  local: 0,
  visitante: 0,
};

// Aquí guardamos las canastas para poder deshacerlas.
const historial = [];

// Elementos que necesitamos del HTML.
const marcadorLocal = document.getElementById("local");
const marcadorVisitante = document.getElementById("visitante");
const equipoLocal = document.getElementById("equipo-local");
const equipoVisitante = document.getElementById("equipo-visitante");
const botonDeshacer = document.getElementById("deshacer");
const botonReiniciar = document.getElementById("reiniciar");
const aviso = document.getElementById("aviso");

/**
 * Actualiza el marcador y muestra qué equipo va ganando.
 */
function pintar() {
  // Actualizamos los puntos que aparecen en pantalla.
  marcadorLocal.textContent = puntos.local;
  marcadorVisitante.textContent = puntos.visitante;

  // Quitamos la clase de ganador antes de volver a comprobar.
  equipoLocal.classList.remove("gana");
  equipoVisitante.classList.remove("gana");

  // Añadimos la clase al equipo que tiene más puntos.
  if (puntos.local > puntos.visitante) {
    equipoLocal.classList.add("gana");
  } else if (puntos.visitante > puntos.local) {
    equipoVisitante.classList.add("gana");
  }

  // No se puede deshacer si todavía no hay canastas.
  botonDeshacer.disabled = historial.length === 0;
}

/**
 * Registra los puntos de una canasta y la guarda en el historial.
 * @param {string} equipo Equipo que ha anotado.
 * @param {number} cantidad Puntos conseguidos.
 */
function anotar(equipo, cantidad) {
  // Guardamos la canasta para poder recuperarla al deshacer.
  historial.push({
    equipo: equipo,
    cantidad: cantidad,
  });

  // Sumamos los puntos al equipo correspondiente.
  puntos[equipo] += cantidad;

  // Mostramos un mensaje indicando lo que ha ocurrido.
  aviso.textContent = `El equipo ${equipo} suma ${cantidad} punto(s).`;

  // Actualizamos el marcador.
  pintar();
}

// Registramos los seis botones de puntuación en un solo bucle.
document.querySelectorAll("[data-puntos]").forEach((boton) => {
  boton.addEventListener("click", () => {
    // Los valores de dataset son texto, por eso los convertimos.
    const equipo = boton.dataset.equipo;
    const cantidad = Number(boton.dataset.puntos);

    anotar(equipo, cantidad);
  });
});

// Deshacemos la última canasta.
botonDeshacer.addEventListener("click", () => {
  // Sacamos la última canasta del historial.
  const ultima = historial.pop();

  // Si existe, restamos sus puntos.
  if (ultima) {
    puntos[ultima.equipo] -= ultima.cantidad;
    aviso.textContent = "Se ha deshecho la última canasta.";
  }

  pintar();
});

// Reiniciamos el partido.
botonReiniciar.addEventListener("click", () => {
  puntos.local = 0;
  puntos.visitante = 0;

  // También borramos el historial para evitar deshacer
  // canastas de un partido anterior.
  historial.length = 0;

  aviso.textContent = "Partido reiniciado.";

  pintar();
});

// Pintamos el estado inicial.
pintar();
