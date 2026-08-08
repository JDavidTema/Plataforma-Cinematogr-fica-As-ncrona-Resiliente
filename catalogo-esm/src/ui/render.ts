import { ESTILOS, ICONOS } from "../data/peliculas.js";
import { etiquetaCategoria, T } from "./idioma.js";
import { obtenerPoster, posterEnCache } from "../services/posterService.js";
import type { Movie } from "../entities/Movie.js";

export interface DependenciasRender {
  favoritos: Set<number>;
  onToggleLike: (id: number) => void;
  onAbrirModal: (pelicula: Movie) => void;
  vistaActiva: "catalogo" | "favoritos";
}

export function svgIconoGenero(categoria: string): string {
  const estilo = ESTILOS[categoria];
  if (!estilo) return "";
  return `<svg class="icono-genero" viewBox="0 0 64 64">${ICONOS[estilo.icon]}</svg>`;
}

function aplicarPosterATodosLosNodos(id: number, url: string): void {
  document.querySelectorAll<HTMLImageElement>(`[data-poster-id="${id}"]`).forEach((img) => {
    img.src = url;
    img.onload = () => img.classList.add("cargada");
  });
}

export function cargarPosterEnFondo(pelicula: Movie): void {
  const cache = posterEnCache(pelicula.id);
  if (cache && cache.estado === "ok") {
    aplicarPosterATodosLosNodos(pelicula.id, cache.url);
    return;
  }
  if (cache && cache.estado === "cargando") return;
  obtenerPoster(pelicula).then((res) => {
    if (res.estado === "ok") aplicarPosterATodosLosNodos(pelicula.id, res.url);
  });
}

export function crearTarjeta(pelicula: Movie, deps: DependenciasRender): HTMLDivElement {
  const estilo = ESTILOS[pelicula.categoria];
  const fondo = estilo ? estilo.grad : "linear-gradient(145deg,#333,#111)";
  const liked = deps.favoritos.has(pelicula.id);

  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="poster" style="background:${fondo}">
      <span class="anio-tag">${pelicula.anio}</span>
      <button class="btn-like${liked ? " liked" : ""}" aria-label="${T().meGusta} ${pelicula.titulo}" data-id="${pelicula.id}">
        <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-10-9.2C.5 8.4 2.3 5 6 5c2.1 0 3.6 1.2 6 3.6C14.4 6.2 15.9 5 18 5c3.7 0 5.5 3.4 4 6.8-2.5 4.6-10 9.2-10 9.2z"/></svg>
      </button>
      ${svgIconoGenero(pelicula.categoria)}
      <img data-poster-id="${pelicula.id}" alt="${T().posterDe} ${pelicula.titulo}">
    </div>
    <div class="info">
      <h3>${pelicula.titulo}</h3>
      <div class="genero">${etiquetaCategoria(pelicula.categoria)}</div>
    </div>
  `;

  const btnLike = card.querySelector<HTMLButtonElement>(".btn-like");
  btnLike?.addEventListener("click", (e) => {
    e.stopPropagation();
    deps.onToggleLike(pelicula.id);
    btnLike.classList.toggle("liked", deps.favoritos.has(pelicula.id));
  });

  card.addEventListener("click", () => deps.onAbrirModal(pelicula));

  const cacheExistente = posterEnCache(pelicula.id);
  const img = card.querySelector<HTMLImageElement>("img");
  if (cacheExistente && cacheExistente.estado === "ok" && img) {
    img.src = cacheExistente.url;
    img.classList.add("cargada");
  } else {
    cargarPosterEnFondo(pelicula);
  }

  return card;
}

export function renderGrid(grid: HTMLElement, vacio: HTMLElement, lista: Movie[], deps: DependenciasRender): void {
  grid.innerHTML = "";

  const vacioTitulo = document.getElementById("vacio-titulo");
  const vacioSub = document.getElementById("vacio-sub");

  if (lista.length === 0) {
    vacio.style.display = "block";
    if (vacioTitulo) vacioTitulo.textContent = T().vacioTitulo;
    if (vacioSub) vacioSub.textContent = deps.vistaActiva === "favoritos" ? T().vacioFavoritos : T().vacioCategoria;
  } else {
    vacio.style.display = "none";
  }

  lista.forEach((p) => grid.appendChild(crearTarjeta(p, deps)));
}
