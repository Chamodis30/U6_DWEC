/*
 * Ejercicio 8: Centro de avisos.
 * Gestiona notificaciones mediante eventos personalizados.
 */

// Seleccionamos los elementos del HTML.
const modulos = document.getElementById("modulos");
const contador = document.getElementById("contador");
const avisos = document.getElementById("avisos");
const primera = document.getElementById("primera");
const lector = document.getElementById("lector");
const silenciar = document.getElementById("silenciar");

// Variables para controlar los avisos.
let totalAvisos = 0;
let controlador = null;

/**
 * Registra los consumidores de los eventos personalizados.
 * @param {AbortSignal} signal Señal para cancelar los eventos.
 */
function registrarConsumidores(signal) {
  // Consumidor 1: actualiza el contador de avisos.
  document.addEventListener(
    "aviso:nuevo",
    (evento) => {
      totalAvisos++;
      contador.textContent = totalAvisos;
    },
    { signal },
  );

  // Consumidor 2: añade el aviso a la lista.
  document.addEventListener(
    "aviso:nuevo",
    (evento) => {
      // Creamos un nuevo elemento de lista.
      const li = document.createElement("li");

      // Obtenemos los datos del evento.
      const datos = evento.detail;

      // Mostramos el contenido del aviso.
      li.textContent =
        datos.tipo + ": " + datos.texto + " (" + datos.hora + ")";

      // Añadimos el aviso al principio de la lista.
      avisos.prepend(li);
    },
    { signal },
  );

  // Consumidor 3: anuncia el aviso mediante aria-live.
  document.addEventListener(
    "aviso:nuevo",
    (evento) => {
      lector.textContent = evento.detail.texto;
    },
    { signal },
  );

  // Consumidor adicional: muestra el aviso de primera vez.
  document.addEventListener(
    "aviso:nuevo",
    () => {
      primera.hidden = false;
    },
    { once: true, signal },
  );
}

/**
 * Registra un controlador nuevo para escuchar avisos.
 */
function activarAvisos() {
  // Creamos un nuevo AbortController.
  controlador = new AbortController();

  // Registramos los consumidores con su señal.
  registrarConsumidores(controlador.signal);

  // Actualizamos el texto del botón.
  silenciar.textContent = "Silenciar avisos";
}

/**
 * Gestiona los clics de los módulos mediante delegación.
 */
modulos.addEventListener("click", (evento) => {
  // Buscamos el botón pulsado.
  const boton = evento.target.closest("button");

  // Comprobamos que pertenece al contenedor.
  if (!boton || !modulos.contains(boton)) {
    return;
  }

  // Creamos el evento personalizado.
  const aviso = new CustomEvent("aviso:nuevo", {
    // Permitimos que el evento llegue hasta document.
    bubbles: true,

    // Enviamos la información del aviso.
    detail: {
      tipo: boton.dataset.tipo,
      texto: boton.dataset.texto,
      hora: new Date().toLocaleTimeString("es-ES"),
    },
  });

  // Lanzamos el evento desde el botón.
  boton.dispatchEvent(aviso);
});

/**
 * Silencia o reactiva las notificaciones.
 */
silenciar.addEventListener("click", () => {
  // Si existe un controlador, cancelamos sus eventos.
  if (controlador) {
    controlador.abort();
    controlador = null;

    silenciar.textContent = "Reactivar avisos";
  } else {
    // Volvemos a registrar los consumidores.
    activarAvisos();
  }
});

// Activamos los avisos al iniciar la página.
activarAvisos();
