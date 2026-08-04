import type { Pelicula } from "./entities/Pelicula.js";
import { sinopsisDe } from "./entities/Pelicula.js";
import { CATEGORIAS } from "./entities/Categoria.js";
import type { CategoriaFiltro } from "./state.js";
import { crearEstadoInicial } from "./state.js";
import { CATALOGO_DTO, SINOPSIS_EN_DTO } from "./data/CatalogoRaw.js";
import { mapCatalogoDTOToEntities } from "./mappers/PeliculaMapper.js";
import { PosterService } from "./services/PosterService.js";
import { TRADUCCIONES, etiquetaCategoria } from "./i18n.js";
import { svgIconoGenero, ESTILOS } from "./ui/estilos.js";
import { requerirElemento } from "./ui/dom.js";

/* ---------------- Datos saneados (DTO crudo -> entidad, vía mapper) ---------------- */
const PELICULAS: readonly Pelicula[] = mapCatalogoDTOToEntities(CATALOGO_DTO, SINOPSIS_EN_DTO);

const posterService = new PosterService();
const estado = crearEstadoInicial();

/* ---------------- Sprocket strips ---------------- */
function pintarSprockets(id: string): void {
  const cont = requerirElemento<HTMLElement>(id);
  for (let i = 0; i < 24; i++) {
    const s = document.createElement("span");
    cont.appendChild(s);
  }
}
pintarSprockets("strip-top");
pintarSprockets("strip-bottom");

/* ---------------- Referencias DOM ---------------- */
const contFiltros = requerirElemento<HTMLElement>("filtros");
const langSwitch = requerirElemento<HTMLElement>("lang-switch");
const inputBuscador = requerirElemento<HTMLInputElement>("buscador");
const grid = requerirElemento<HTMLElement>("grid");
const vacio = requerirElemento<HTMLElement>("vacio");
const vacioSub = requerirElemento<HTMLElement>("vacio-sub");
const numFav = requerirElemento<HTMLElement>("num-fav");
const overlay = requerirElemento<HTMLElement>("overlay");
const modalPoster = requerirElemento<HTMLElement>("modal-poster");
const modalGenero = requerirElemento<HTMLElement>("modal-genero");
const modalTitulo = requerirElemento<HTMLElement>("modal-titulo");
const modalMeta = requerirElemento<HTMLElement>("modal-meta");
const modalSinopsis = requerirElemento<HTMLElement>("modal-sinopsis");
const modalLike = requerirElemento<HTMLElement>("modal-like");
const modalLikeTexto = requerirElemento<HTMLElement>("modal-like-texto");

function T() {
  return TRADUCCIONES[estado.idioma];
}

/* ---------------- Render filtros de categoría ---------------- */
(["Todas", ...CATEGORIAS] as const satisfies readonly CategoriaFiltro[]).forEach((cat) => {
  const btn = document.createElement("button");
  btn.className = "btn-filtro" + (cat === "Todas" ? " activo" : "");
  btn.textContent = etiquetaCategoria(estado.idioma, cat);
  btn.dataset["categoria"] = cat;
  btn.addEventListener("click", () => {
    estado.categoriaActiva = cat;
    document.querySelectorAll<HTMLButtonElement>(".btn-filtro").forEach((b) => {
      b.classList.toggle("activo", b.dataset["categoria"] === cat);
    });
    render();
  });
  contFiltros.appendChild(btn);
});

/* ---------------- Switch de idioma ---------------- */
langSwitch.addEventListener("click", () => {
  estado.idioma = estado.idioma === "es" ? "en" : "es";
  langSwitch.querySelectorAll<HTMLElement>("span").forEach((s) => {
    s.classList.toggle("activo", s.dataset["val"] === estado.idioma);
  });
  aplicarIdioma();
  render();
});

function aplicarIdioma(): void {
  document.documentElement.lang = estado.idioma;
  requerirElemento<HTMLElement>("subtitulo").textContent = T().subtitulo;
  requerirElemento<HTMLElement>("tab-catalogo-texto").textContent = T().tabCatalogo;
  requerirElemento<HTMLElement>("tab-favoritos-texto").textContent = T().tabFavoritos;
  inputBuscador.placeholder = T().buscarPlaceholder;
  requerirElemento<HTMLElement>("footer-texto").textContent = T().footer;
  document.querySelectorAll<HTMLButtonElement>(".btn-filtro").forEach((b) => {
    const cat = (b.dataset["categoria"] ?? "Todas") as CategoriaFiltro;
    b.textContent = etiquetaCategoria(estado.idioma, cat);
  });
  if (estado.peliculaActualModal) actualizarBotonLikeModal(estado.peliculaActualModal);
}

/* ---------------- Tabs Catálogo / Favoritos ---------------- */
document.querySelectorAll<HTMLButtonElement>(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const vista = btn.dataset["vista"];
    if (vista !== "catalogo" && vista !== "favoritos") return;
    estado.vistaActiva = vista;
    document.querySelectorAll<HTMLButtonElement>(".tab-btn").forEach((b) => {
      b.classList.toggle("activo", b === btn);
    });
    contFiltros.style.display = estado.vistaActiva === "catalogo" ? "flex" : "none";
    render();
  });
});

/* ---------------- Buscador ---------------- */
inputBuscador.addEventListener("input", (e) => {
  estado.termino = (e.target as HTMLInputElement).value.trim().toLowerCase();
  render();
});

/* ---------------- Pósters (endpoint 3, vía PosterService) ---------------- */
function aplicarPosterATodosLosNodos(id: number, url: string): void {
  document.querySelectorAll<HTMLImageElement>(`[data-poster-id="${id}"]`).forEach((img) => {
    img.src = url;
    img.onload = () => img.classList.add("cargada");
  });
}

function cargarPosterEnFondo(pelicula: Pelicula): void {
  const cache = posterService.obtenerDesdeCache(pelicula.id);
  if (cache && cache.estado === "ok" && cache.url) {
    aplicarPosterATodosLosNodos(pelicula.id, cache.url);
    return;
  }
  if (cache && cache.estado === "cargando") return;

  posterService.obtenerPoster(pelicula).then((res) => {
    if (res.estado === "ok" && res.url) aplicarPosterATodosLosNodos(pelicula.id, res.url);
  });
}

/* ---------------- Render grid ---------------- */
function crearTarjeta(pelicula: Pelicula): HTMLElement {
  const liked = estado.favoritos.has(pelicula.id);

  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="poster" style="background:${ESTILOS[pelicula.categoria].grad}">
      <span class="anio-tag">${pelicula.anio}</span>
      <button class="btn-like${liked ? " liked" : ""}" aria-label="${T().meGusta} ${pelicula.titulo}" data-id="${pelicula.id}">
        <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-10-9.2C.5 8.4 2.3 5 6 5c2.1 0 3.6 1.2 6 3.6C14.4 6.2 15.9 5 18 5c3.7 0 5.5 3.4 4 6.8-2.5 4.6-10 9.2-10 9.2z"/></svg>
      </button>
      ${svgIconoGenero(pelicula.categoria)}
      <img data-poster-id="${pelicula.id}" alt="${T().posterDe} ${pelicula.titulo}">
    </div>
    <div class="info">
      <h3>${pelicula.titulo}</h3>
      <div class="genero">${etiquetaCategoria(estado.idioma, pelicula.categoria)}</div>
    </div>
  `;

  const botonLike = card.querySelector<HTMLButtonElement>(".btn-like");
  botonLike?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleFavorito(pelicula.id);
    botonLike.classList.toggle("liked", estado.favoritos.has(pelicula.id));
  });

  card.addEventListener("click", () => abrirModal(pelicula));

  const cacheExistente = posterService.obtenerDesdeCache(pelicula.id);
  const img = card.querySelector<HTMLImageElement>("img");
  if (cacheExistente && cacheExistente.estado === "ok" && cacheExistente.url && img) {
    img.src = cacheExistente.url;
    img.classList.add("cargada");
  } else {
    cargarPosterEnFondo(pelicula);
  }

  return card;
}

function toggleFavorito(id: number): void {
  if (estado.favoritos.has(id)) estado.favoritos.delete(id);
  else estado.favoritos.add(id);
  numFav.textContent = String(estado.favoritos.size);
}

function obtenerListaFiltrada(): Pelicula[] {
  let lista =
    estado.vistaActiva === "favoritos"
      ? PELICULAS.filter((p) => estado.favoritos.has(p.id))
      : estado.categoriaActiva === "Todas"
        ? [...PELICULAS]
        : PELICULAS.filter((p) => p.categoria === estado.categoriaActiva);

  if (estado.termino) {
    const termino = estado.termino;
    lista = lista.filter((p) => p.titulo.toLowerCase().includes(termino));
  }
  return lista;
}

function render(): void {
  grid.innerHTML = "";
  const lista = obtenerListaFiltrada();

  if (lista.length === 0) {
    vacio.style.display = "block";
    requerirElemento<HTMLElement>("vacio-titulo").textContent = T().vacioTitulo;
    vacioSub.textContent = estado.vistaActiva === "favoritos" ? T().vacioFavoritos : T().vacioCategoria;
  } else {
    vacio.style.display = "none";
  }

  lista.forEach((p) => grid.appendChild(crearTarjeta(p)));
}

/* ---------------- Modal ---------------- */
function actualizarBotonLikeModal(pelicula: Pelicula): void {
  const liked = estado.favoritos.has(pelicula.id);
  modalLike.classList.toggle("liked", liked);
  modalLikeTexto.textContent = liked ? T().enFav : T().agregarFav;
}

function abrirModal(pelicula: Pelicula): void {
  estado.peliculaActualModal = pelicula;

  modalPoster.innerHTML = `${svgIconoGenero(pelicula.categoria)}<img data-poster-id="${pelicula.id}" alt="${T().posterDe} ${pelicula.titulo}">`;

  const cache = posterService.obtenerDesdeCache(pelicula.id);
  const img = modalPoster.querySelector<HTMLImageElement>("img");
  if (cache && cache.estado === "ok" && cache.url && img) {
    img.src = cache.url;
    img.classList.add("cargada");
  } else {
    cargarPosterEnFondo(pelicula);
  }

  modalGenero.textContent = etiquetaCategoria(estado.idioma, pelicula.categoria);
  modalTitulo.textContent = pelicula.titulo;
  modalMeta.innerHTML = `<strong>${pelicula.anio}</strong> &nbsp;·&nbsp; ${T().dirigidaPor} <strong>${pelicula.director}</strong>`;
  modalSinopsis.textContent = sinopsisDe(pelicula, estado.idioma);
  actualizarBotonLikeModal(pelicula);

  overlay.style.display = "flex";
  requestAnimationFrame(() => overlay.classList.add("abierto"));
  document.body.style.overflow = "hidden";
}

function cerrarModal(): void {
  overlay.classList.remove("abierto");
  document.body.style.overflow = "";
  estado.peliculaActualModal = null;
  setTimeout(() => {
    if (!overlay.classList.contains("abierto")) overlay.style.display = "none";
  }, 220);
}

requerirElemento<HTMLElement>("btn-cerrar").addEventListener("click", cerrarModal);
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) cerrarModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cerrarModal();
});

modalLike.addEventListener("click", () => {
  const pelicula = estado.peliculaActualModal;
  if (!pelicula) return;
  toggleFavorito(pelicula.id);
  actualizarBotonLikeModal(pelicula);
  const btnTarjeta = document.querySelector<HTMLButtonElement>(`.btn-like[data-id="${pelicula.id}"]`);
  if (btnTarjeta) btnTarjeta.classList.toggle("liked", estado.favoritos.has(pelicula.id));
  if (estado.vistaActiva === "favoritos") render();
});

render();
