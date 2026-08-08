import { ESTILOS } from "../data/peliculas.js";
import { T, etiquetaCategoria, sinopsisDe } from "./idioma.js";
import { svgIconoGenero, cargarPosterEnFondo } from "./render.js";
import { posterEnCache } from "../services/posterService.js";
import type { Movie } from "../entities/Movie.js";

export interface DependenciasModal {
  favoritos: Set<number>;
  onToggleLike: (id: number) => void;
  onSincronizarTarjeta: (id: number) => void;
}

export interface ControladorModal {
  abrir(pelicula: Movie): void;
  cerrar(): void;
  refrescarTextos(): void;
}

function requerido<E extends HTMLElement = HTMLElement>(id: string): E {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Elemento #${id} no encontrado en el DOM`);
  return el as E;
}

export function crearControladorModal({ favoritos, onToggleLike, onSincronizarTarjeta }: DependenciasModal): ControladorModal {
  const overlay = requerido("overlay");
  const modalPoster = requerido("modal-poster");
  const modalGenero = requerido("modal-genero");
  const modalTitulo = requerido("modal-titulo");
  const modalMeta = requerido("modal-meta");
  const modalSinopsis = requerido("modal-sinopsis");
  const modalLike = requerido<HTMLButtonElement>("modal-like");
  const modalLikeTexto = requerido("modal-like-texto");

  let peliculaActual: Movie | null = null;

  function actualizarBotonLike(): void {
    if (!peliculaActual) return;
    const liked = favoritos.has(peliculaActual.id);
    modalLike.classList.toggle("liked", liked);
    modalLikeTexto.textContent = liked ? T().enFav : T().agregarFav;
  }

  function abrir(pelicula: Movie): void {
    peliculaActual = pelicula;
    const estilo = ESTILOS[pelicula.categoria];
    const fondo = estilo ? estilo.grad : "linear-gradient(145deg,#333,#111)";

    modalPoster.style.background = fondo;
    modalPoster.innerHTML = `${svgIconoGenero(pelicula.categoria)}<img data-poster-id="${pelicula.id}" alt="${T().posterDe} ${pelicula.titulo}">`;

    const cache = posterEnCache(pelicula.id);
    const img = modalPoster.querySelector<HTMLImageElement>("img");
    if (cache && cache.estado === "ok" && img) {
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

  function cerrar(): void {
    overlay.classList.remove("abierto");
    document.body.style.overflow = "";
    peliculaActual = null;
    setTimeout(() => {
      if (!overlay.classList.contains("abierto")) overlay.style.display = "none";
    }, 220);
  }

  requerido("btn-cerrar").addEventListener("click", cerrar);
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
