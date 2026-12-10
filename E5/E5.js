/*
 * Ejercicio 5: Películas favoritas
 * Permite añadir, marcar como favoritas, ordenar y eliminar películas.
 */

// Elementos principales.
const listaPeliculas = document.getElementById("peliculas");
const formularioPeli = document.getElementById("form-peli");
const tituloPeli = document.getElementById("titulo");
const contadorFavoritas = document.getElementById("favoritas");

/**
 * Actualiza el número de películas favoritas.
 */
function actualizarFavoritas() {
  // Contamos los elementos que tienen la clase fav.
  const favoritas = listaPeliculas.querySelectorAll("li.fav");

  contadorFavoritas.textContent = favoritas.length;
}

// Un único manejador controla todos los botones de la lista.
listaPeliculas.addEventListener("click", (evento) => {
  // Buscamos el botón que se ha pulsado.
  const boton = evento.target.closest("[data-accion]");

  // Si no se ha pulsado un botón válido, salimos.
  if (!boton || !listaPeliculas.contains(boton)) {
    return;
  }

  // Obtenemos la película a la que pertenece el botón.
  const pelicula = boton.closest("li");

  // Leemos la acción desde data-accion.
  const accion = boton.dataset.accion;

  // Acción para marcar o desmarcar como favorita.
  if (accion === "favorita") {
    pelicula.classList.toggle("fav");

    // Actualizamos el estado accesible del botón.
    const esFavorita = pelicula.classList.contains("fav");

    boton.setAttribute("aria-pressed", esFavorita);

    actualizarFavoritas();
  }

  // Acción para subir una película una posición.
  else if (accion === "subir") {
    // Comprobamos que no sea la primera película.
    const anterior = pelicula.previousElementSibling;

    if (anterior) {
      // Colocamos la película antes de la anterior.
      anterior.before(pelicula);

      // Devolvemos el foco al botón.
      boton.focus();
    }
  }

  // Acción para eliminar una película.
  else if (accion === "quitar") {
    pelicula.remove();

    // Actualizamos el contador después de eliminar.
    actualizarFavoritas();
  }
});

// Controlamos el formulario para añadir películas.
formularioPeli.addEventListener("submit", (evento) => {
  // Evitamos que se recargue la página.
  evento.preventDefault();

  // Recogemos el título y quitamos espacios sobrantes.
  const titulo = tituloPeli.value.trim();

  // No añadimos películas sin título.
  if (titulo === "") {
    tituloPeli.focus();
    return;
  }

  // Creamos el elemento principal de la película.
  const nuevaPelicula = document.createElement("li");

  // Creamos el nombre de la película.
  const texto = document.createElement("span");
  texto.textContent = titulo;

  // Creamos el botón para marcar como favorita.
  const botonFavorita = document.createElement("button");
  botonFavorita.type = "button";
  botonFavorita.dataset.accion = "favorita";
  botonFavorita.setAttribute("aria-pressed", "false");
  botonFavorita.textContent = "Favorita";

  // Creamos el botón para subir la película.
  const botonSubir = document.createElement("button");
  botonSubir.type = "button";
  botonSubir.dataset.accion = "subir";
  botonSubir.setAttribute("aria-label", `Subir ${titulo}`);
  botonSubir.textContent = "↑";

  // Creamos el botón para eliminar la película.
  const botonQuitar = document.createElement("button");
  botonQuitar.type = "button";
  botonQuitar.dataset.accion = "quitar";
  botonQuitar.setAttribute("aria-label", `Quitar ${titulo}`);
  botonQuitar.textContent = "✕";

  // Añadimos todos los elementos a la nueva película.
  nuevaPelicula.append(texto, botonFavorita, botonSubir, botonQuitar);

  // Añadimos la película al final de la lista.
  listaPeliculas.appendChild(nuevaPelicula);

  // Limpiamos el campo para introducir otra película.
  formularioPeli.reset();

  // Devolvemos el foco al campo de texto.
  tituloPeli.focus();

  // Actualizamos el contador.
  actualizarFavoritas();
});

// Contamos las favoritas que ya aparecen al cargar la página.
actualizarFavoritas();
