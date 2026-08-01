/**
 * Módulo de modal: encapsula toda la lógica de apertura/cierre y
 * pintado del detalle de una película. Se comunica con el resto de
 * la app únicamente mediante los callbacks recibidos en el constructor.
 */

import { ESTILOS } from "../data/peliculas.js";
import { T, etiquetaCategoria, sinopsisDe } from "./idioma.js";
import { svgIconoGenero, cargarPosterEnFondo } from "./render.js";
import { posterEnCache } from "../services/posterService.js";

export function crearControladorModal({ favoritos, onToggleLike, onSincronizarTarjeta }) {
  const overlay = document.getElementById("overlay");
  const modalPoster = document.getElementById("modal-poster");
  const modalGenero = document.getElementById("modal-genero");
  const modalTitulo = document.getElementById("modal-titulo");
  const modalMeta = document.getElementById("modal-meta");
  const modalSinopsis = document.getElementById("modal-sinopsis");
  const modalLike = document.getElementById("modal-like");
  const modalLikeTexto = document.getElementById("modal-like-texto");

  let peliculaActual = null;

  function actualizarBotonLike() {
    const liked = favoritos.has(peliculaActual.id);
    modalLike.classList.toggle("liked", liked);
    modalLikeTexto.textContent = liked ? T().enFav : T().agregarFav;
  }

  function abrir(pelicula) {
    peliculaActual = pelicula;
    const estilo = ESTILOS[pelicula.categoria];

    modalPoster.style.background = estilo.grad;
    modalPoster.innerHTML = `${svgIconoGenero(pelicula.categoria)}<img data-poster-id="${pelicula.id}" alt="${T().posterDe} ${pelicula.titulo}">`;

    const cache = posterEnCache(pelicula.id);
    if (cache && cache.estado === "ok") {
      const img = modalPoster.querySelector("img");
      img.src = cache.url;
      img.classList.add("cargada");
    } else {
      cargarPosterEnFondo(pelicula);
    }

    modalGenero.textContent = etiquetaCategoria(pelicula.categoria);
    modalTitulo.textContent = pelicula.titulo;
    modalMeta.innerHTML = `<strong>${pelicula.anio}</strong> &nbsp;·&nbsp; ${T().dirigidaPor} <strong>${pelicula.director}</strong>`;
    modalSinopsis.textContent = sinopsisDe(pelicula);
    actualizarBotonLike();

    overlay.style.display = "flex";
    requestAnimationFrame(() => overlay.classList.add("abierto"));
    document.body.style.overflow = "hidden";
  }

  function cerrar() {
    overlay.classList.remove("abierto");
    document.body.style.overflow = "";
    peliculaActual = null;
    setTimeout(() => {
      if (!overlay.classList.contains("abierto")) overlay.style.display = "none";
    }, 220);
  }

  document.getElementById("btn-cerrar").addEventListener("click", cerrar);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) cerrar(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(); });

  modalLike.addEventListener("click", () => {
    if (!peliculaActual) return;
    onToggleLike(peliculaActual.id);
    actualizarBotonLike();
    onSincronizarTarjeta(peliculaActual.id);
  });

  return {
    abrir,
    cerrar,
    refrescarTextos() {
      if (peliculaActual) abrir(peliculaActual);
    }
  };
}
