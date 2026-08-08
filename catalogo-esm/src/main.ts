/**
 * Punto de entrada de la aplicación (composition root). Importa y
 * conecta: datos, servicios simulados, orquestador (Promise.allSettled),
 * DTOs + mappers, caché por closures, repositorio genérico, y la UI.
 */

import { CATEGORIAS } from "./data/peliculas.js";
import { cargarDatosIniciales } from "./services/orquestador.js";
import { controlSimulacion } from "./services/backendSimulado.js";
import { crearFiltradorPeliculas, type FiltradorPeliculas } from "./cache/filtroCache.js";
import { obtenerIdioma, alternarIdioma, T, etiquetaCategoria } from "./ui/idioma.js";
import { renderGrid } from "./ui/render.js";
import { crearControladorModal, type ControladorModal } from "./ui/modal.js";
import { mostrarFallos, mostrarBannerAnuncio, mostrarBannerResenas } from "./ui/notificaciones.js";
import { pintarSprockets } from "./ui/sprockets.js";
import { demoRepositorioGenerico } from "./repository/demoRepositorioGenerico.js";
import type { Movie } from "./entities/Movie.js";

/** Augmentación de `Window` para las funciones que se exponen a la consola en el screencast. */
declare global {
  interface Window {
    controlSimulacion: typeof controlSimulacion;
    recargarServicios: () => Promise<unknown>;
    filtrador: FiltradorPeliculas;
    demoRepositorioGenerico: () => void;
  }
}

window.controlSimulacion = controlSimulacion;

pintarSprockets("strip-top");
pintarSprockets("strip-bottom");

const favoritos = new Set<number>();

function requerido<E extends HTMLElement = HTMLElement>(id: string): E {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Elemento #${id} no encontrado en el DOM`);
  return el as E;
}

const el = {
  grid: requerido("grid"),
  vacio: requerido("vacio"),
  filtros: requerido("filtros"),
  buscador: requerido<HTMLInputElement>("buscador"),
  avisos: requerido("avisos"),
  bannerAnuncio: requerido("banner-anuncio"),
  bannerResenas: requerido("banner-resenas"),
  numFav: requerido("num-fav"),
  pantallaCarga: requerido("pantalla-carga"),
  langSwitch: requerido("lang-switch")
};

let categoriaActiva = "Todas";
let vistaActiva: "catalogo" | "favoritos" = "catalogo";
let termino = "";
let listaCompleta: Movie[] = [];
let filtrador: FiltradorPeliculas | null = null;
let modal: ControladorModal | null = null;

function toggleFavorito(id: number): void {
  if (favoritos.has(id)) favoritos.delete(id);
  else favoritos.add(id);
  el.numFav.textContent = String(favoritos.size);
}

function sincronizarTarjeta(id: number): void {
  const btn = document.querySelector<HTMLButtonElement>(`.btn-like[data-id="${id}"]`);
  if (btn) btn.classList.toggle("liked", favoritos.has(id));
  if (vistaActiva === "favoritos") void actualizarVista();
}

async function actualizarVista(): Promise<void> {
  let lista: Movie[];

  if (vistaActiva === "favoritos") {
    lista = listaCompleta.filter((p) => favoritos.has(p.id));
  } else if (filtrador) {
    const resultado = await filtrador.filtrarPorCategoria(categoriaActiva);
    lista = resultado.datos;
  } else {
    lista = [];
  }

  if (termino) {
    lista = lista.filter((p) => p.titulo.toLowerCase().includes(termino));
  }

  renderGrid(el.grid, el.vacio, lista, {
    favoritos,
    onToggleLike: toggleFavorito,
    onAbrirModal: (p) => modal?.abrir(p),
    vistaActiva
  });
}

function construirFiltros(): void {
  el.filtros.innerHTML = "";
  ["Todas", ...CATEGORIAS].forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "btn-filtro" + (cat === "Todas" ? " activo" : "");
    btn.textContent = etiquetaCategoria(cat);
    btn.dataset.categoria = cat;
    btn.addEventListener("click", () => {
      categoriaActiva = cat;
      document.querySelectorAll<HTMLButtonElement>(".btn-filtro").forEach((b) => b.classList.toggle("activo", b.dataset.categoria === cat));
      void actualizarVista();
    });
    el.filtros.appendChild(btn);
  });
}

function construirTabs(): void {
  document.querySelectorAll<HTMLButtonElement>(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      vistaActiva = (btn.dataset.vista as "catalogo" | "favoritos") ?? "catalogo";
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("activo", b === btn));
      el.filtros.style.display = vistaActiva === "catalogo" ? "flex" : "none";
      void actualizarVista();
    });
  });
}

function construirBuscador(): void {
  el.buscador.placeholder = T().buscarPlaceholder;
  el.buscador.addEventListener("input", (e) => {
    termino = (e.target as HTMLInputElement).value.trim().toLowerCase();
    void actualizarVista();
  });
}

function aplicarTextosIdioma(): void {
  document.documentElement.lang = obtenerIdioma();
  requerido("subtitulo").textContent = T().subtitulo;
  requerido("tab-catalogo-texto").textContent = T().tabCatalogo;
  requerido("tab-favoritos-texto").textContent = T().tabFavoritos;
  el.buscador.placeholder = T().buscarPlaceholder;
  requerido("footer-texto").textContent = T().footer;
  document.querySelectorAll<HTMLButtonElement>(".btn-filtro").forEach((b) => {
    b.textContent = etiquetaCategoria(b.dataset.categoria ?? "Todas");
  });
}

function construirSwitchIdioma(): void {
  el.langSwitch.addEventListener("click", () => {
    const nuevo = alternarIdioma();
    el.langSwitch.querySelectorAll<HTMLSpanElement>("span").forEach((s) => s.classList.toggle("activo", s.dataset.val === nuevo));
    aplicarTextosIdioma();
    modal?.refrescarTextos();
    void actualizarVista();
  });
}

async function recargarServicios(): Promise<unknown> {
  console.log("%c[main] Re-disparando Promise.allSettled…", "color:#d4a12f");
  const datos = await cargarDatosIniciales();
  mostrarFallos(el.avisos, datos.fallos.filter((f) => !f.critico));
  mostrarBannerResenas(el.bannerResenas, datos.resenas);
  mostrarBannerAnuncio(el.bannerAnuncio, datos.anuncios);
  return datos;
}
window.recargarServicios = recargarServicios;
window.demoRepositorioGenerico = () => demoRepositorioGenerico(listaCompleta);

async function iniciar(): Promise<void> {
  el.pantallaCarga.style.display = "flex";

  const datos = await cargarDatosIniciales();

  el.pantallaCarga.style.display = "none";

  mostrarFallos(el.avisos, datos.fallos.filter((f) => !f.critico));
  mostrarBannerResenas(el.bannerResenas, datos.resenas);
  mostrarBannerAnuncio(el.bannerAnuncio, datos.anuncios);

  if (datos.peliculas.length === 0) {
    el.grid.innerHTML = `<p style="text-align:center;padding:60px;color:var(--cream-dim)">${T().vacioTitulo}</p>`;
    return;
  }

  listaCompleta = datos.peliculas;
  filtrador = crearFiltradorPeliculas(listaCompleta);
  window.filtrador = filtrador;

  modal = crearControladorModal({
    favoritos,
    onToggleLike: toggleFavorito,
    onSincronizarTarjeta: sincronizarTarjeta
  });

  construirFiltros();
  construirTabs();
  construirBuscador();
  construirSwitchIdioma();

  await actualizarVista();
}

void iniciar();
