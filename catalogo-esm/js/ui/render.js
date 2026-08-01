/**
 * Módulo de renderizado: construye las tarjetas de película y la
 * grilla. No sabe nada de caché ni de servicios — solo recibe datos
 * y funciones callback (inyección de dependencias simple).
 */

import { ESTILOS, ICONOS } from "../data/peliculas.js";
import { etiquetaCategoria, T } from "./idioma.js";
import { obtenerPoster, posterEnCache } from "../services/posterService.js";

function svgIconoGenero(categoria) {
  const estilo = ESTILOS[categoria];
  return `<svg class="icono-genero" viewBox="0 0 64 64">${ICONOS[estilo.icon]}</svg>`;
}

function aplicarPosterATodosLosNodos(id, url) {
  document.querySelectorAll(`[data-poster-id="${id}"]`).forEach((img) => {
    img.src = url;
    img.onload = () => img.classList.add("cargada");
  });
}

function cargarPosterEnFondo(pelicula) {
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

export function crearTarjeta(pelicula, { favoritos, onToggleLike, onAbrirModal }) {
  const estilo = ESTILOS[pelicula.categoria];
  const liked = favoritos.has(pelicula.id);

  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="poster" style="background:${estilo.grad}">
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

  card.querySelector(".btn-like").addEventListener("click", (e) => {
    e.stopPropagation();
    onToggleLike(pelicula.id);
    e.currentTarget.classList.toggle("liked", favoritos.has(pelicula.id));
  });

  card.addEventListener("click", () => onAbrirModal(pelicula));

  const cacheExistente = posterEnCache(pelicula.id);
  if (cacheExistente && cacheExistente.estado === "ok") {
    const img = card.querySelector("img");
    img.src = cacheExistente.url;
    img.classList.add("cargada");
  } else {
    cargarPosterEnFondo(pelicula);
  }

  return card;
}

export function renderGrid(grid, vacio, lista, deps) {
  grid.innerHTML = "";

  const vacioTitulo = document.getElementById("vacio-titulo");
  const vacioSub = document.getElementById("vacio-sub");

  if (lista.length === 0) {
    vacio.style.display = "block";
    vacioTitulo.textContent = T().vacioTitulo;
    vacioSub.textContent = deps.vistaActiva === "favoritos" ? T().vacioFavoritos : T().vacioCategoria;
  } else {
    vacio.style.display = "none";
  }

  lista.forEach((p) => grid.appendChild(crearTarjeta(p, deps)));
}

export { svgIconoGenero, cargarPosterEnFondo };
