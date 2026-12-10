/*
 * Ejercicio 6: Autoguardado de apuntes.
 * Cuenta las pulsaciones y guarda el texto automáticamente.
 */

// Seleccionamos los elementos del HTML.
const apuntes = document.getElementById("apuntes");
const guardarYa = document.getElementById("guardar-ya");
const nInput = document.getElementById("n-input");
const nGuardados = document.getElementById("n-guardados");
const estado = document.getElementById("estado");

// Variables para controlar el autoguardado.
let temporizador = null;
let pulsaciones = 0;
let guardados = 0;
let ultimoTextoGuardado = "";

/**
 * Guarda el contenido si ha cambiado desde el último guardado.
 */
function guardar() {
  // Cancelamos el temporizador pendiente.
  clearTimeout(temporizador);
  temporizador = null;

  // Obtenemos el texto actual.
  const texto = apuntes.value;

  // Evitamos contar guardados si no hay cambios.
  if (texto === ultimoTextoGuardado) {
    estado.textContent = "Sin cambios pendientes";
    return;
  }

  // Actualizamos el último texto guardado.
  ultimoTextoGuardado = texto;

  // Aumentamos el contador de guardados.
  guardados++;
  nGuardados.textContent = guardados;

  // Mostramos la hora del guardado.
  const hora = new Date().toLocaleTimeString("es-ES");
  estado.textContent = "Guardado a las " + hora;
}

/**
 * Detecta los cambios realizados en el textarea.
 */
apuntes.addEventListener("input", () => {
  // Contamos cada pulsación.
  pulsaciones++;
  nInput.textContent = pulsaciones;

  // Avisamos de que existen cambios pendientes.
  estado.textContent = "Cambios sin guardar...";

  // Cancelamos el temporizador anterior.
  clearTimeout(temporizador);

  // Guardamos cuando pasan 800 ms sin escribir.
  temporizador = setTimeout(guardar, 800);
});

/**
 * Guarda inmediatamente y cancela el temporizador.
 */
guardarYa.addEventListener("click", () => {
  // Cancelamos el guardado automático pendiente.
  clearTimeout(temporizador);

  // Ejecutamos el guardado inmediatamente.
  guardar();
});
