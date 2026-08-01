/**
 * Punto de entrada de la aplicación. Importa y conecta los módulos:
 * datos, servicios simulados, orquestador (Promise.allSettled), caché
 * por closures, y la capa de UI. No contiene lógica de negocio propia,
 * solo orquesta llamadas entre módulos (composition root).
 */

import { CATEGORIAS } from "./data/peliculas.js";
import { cargarDatosIniciales } from "./services/orquestador.js";
import { controlSimulacion } from "./services/backendSimulado.js";
import { crearFiltradorPeliculas } from "./cache/filtroCache.js";
import { obtenerIdioma, alternarIdioma, T, etiquetaCategoria } from "./ui/idioma.js";
import { renderGrid } from "./ui/render.js";
import { crearControladorModal } from "./ui/modal.js";
import { mostrarFallos, mostrarBannerAnuncio, mostrarBannerResenas } from "./ui/notificaciones.js";
import { pintarSprockets } from "./ui/sprockets.js";

// Se expone en window a propósito: así se puede forzar un fallo de un
// endpoint secundario EN VIVO desde la consola del navegador durante el
// screencast, por ejemplo:  controlSimulacion.forzarFalloAnuncios = true
window.controlSimulacion = controlSimulacion;

pintarSprockets("strip-top");
pintarSprockets("strip-bottom");

const favoritos = new Set();

const el = {
  grid: document.getElementById("grid"),
  vacio: document.getElementById("vacio"),
  filtros: document.getElementById("filtros"),
  buscador: document.getElementById("buscador"),
  avisos: document.getElementById("avisos"),
  bannerAnuncio: document.getElementById("banner-anuncio"),
  bannerResenas: document.getElementById("banner-resenas"),
  numFav: document.getElementById("num-fav"),
  pantallaCarga: document.getElementById("pantalla-carga"),
  langSwitch: document.getElementById("lang-switch")
};

let categoriaActiva = "Todas";
let vistaActiva = "catalogo";
let termino = "";
let listaCompleta = [];
let filtrador = null;
let modal = null;

function toggleFavorito(id) {
  if (favoritos.has(id)) favoritos.delete(id);
  else favoritos.add(id);
  el.numFav.textContent = favoritos.size;
}

function sincronizarTarjeta(id) {
  const btn = document.querySelector(`.btn-like[data-id="${id}"]`);
  if (btn) btn.classList.toggle("liked", favoritos.has(id));
  if (vistaActiva === "favoritos") actualizarVista();
}

async function actualizarVista() {
  let lista;

  if (vistaActiva === "favoritos") {
    lista = listaCompleta.filter((p) => favoritos.has(p.id));
  } else {
    // Requerimiento 2 en acción: 1ra vez dispara la promesa simulada,
    // 2da vez con la misma categoría responde desde caché al instante.
    const resultado = await filtrador.filtrarPorCategoria(categoriaActiva);
    lista = resultado.datos;
  }

  if (termino) {
    lista = lista.filter((p) => p.titulo.toLowerCase().includes(termino));
  }

  renderGrid(el.grid, el.vacio, lista, {
    favoritos,
    onToggleLike: toggleFavorito,
    onAbrirModal: (p) => modal.abrir(p),
    vistaActiva
  });
}

function construirFiltros() {
  el.filtros.innerHTML = "";
  ["Todas", ...CATEGORIAS].forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "btn-filtro" + (cat === "Todas" ? " activo" : "");
    btn.textContent = etiquetaCategoria(cat);
    btn.dataset.categoria = cat;
    btn.addEventListener("click", async () => {
      categoriaActiva = cat;
      document.querySelectorAll(".btn-filtro").forEach((b) => b.classList.toggle("activo", b.dataset.categoria === cat));
      await actualizarVista();
    });
    el.filtros.appendChild(btn);
  });
}

function construirTabs() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      vistaActiva = btn.dataset.vista;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("activo", b === btn));
      el.filtros.style.display = vistaActiva === "catalogo" ? "flex" : "none";
      await actualizarVista();
    });
  });
}

function construirBuscador() {
  el.buscador.placeholder = T().buscarPlaceholder;
  el.buscador.addEventListener("input", async (e) => {
    termino = e.target.value.trim().toLowerCase();
    await actualizarVista();
  });
}

function aplicarTextosIdioma() {
  document.documentElement.lang = obtenerIdioma();
  document.getElementById("subtitulo").textContent = T().subtitulo;
  document.getElementById("tab-catalogo-texto").textContent = T().tabCatalogo;
  document.getElementById("tab-favoritos-texto").textContent = T().tabFavoritos;
  el.buscador.placeholder = T().buscarPlaceholder;
  document.getElementById("footer-texto").textContent = T().footer;
  document.querySelectorAll(".btn-filtro").forEach((b) => (b.textContent = etiquetaCategoria(b.dataset.categoria)));
}

function construirSwitchIdioma() {
  el.langSwitch.addEventListener("click", async () => {
    const nuevo = alternarIdioma();
    el.langSwitch.querySelectorAll("span").forEach((s) => s.classList.toggle("activo", s.dataset.val === nuevo));
    aplicarTextosIdioma();
    if (modal) modal.refrescarTextos();
    await actualizarVista();
  });
}

// Se expone para poder re-disparar Promise.allSettled DESDE LA CONSOLA,
// sin recargar la página (recargar reiniciaría controlSimulacion a sus
// valores por defecto). Uso durante el screencast:
//   controlSimulacion.forzarFalloAnuncios = true
//   recargarServicios()
async function recargarServicios() {
  console.log("%c[main] Re-disparando Promise.allSettled…", "color:#d4a12f");
  const datos = await cargarDatosIniciales();
  mostrarFallos(el.avisos, datos.fallos.filter((f) => !f.critico));
  mostrarBannerResenas(el.bannerResenas, datos.resenas);
  mostrarBannerAnuncio(el.bannerAnuncio, datos.anuncios);
  return datos;
}
window.recargarServicios = recargarServicios;

async function iniciar() {
  el.pantallaCarga.style.display = "flex";

  // Requerimiento 1 en acción: 3 servicios en paralelo, resiliente a fallos.
  // El resultado de cada uno (éxito o fallo) queda registrado en consola
  // por el propio orquestador/servicios simulados.
  const datos = await cargarDatosIniciales();

  el.pantallaCarga.style.display = "none";

  mostrarFallos(el.avisos, datos.fallos.filter((f) => !f.critico));
  mostrarBannerResenas(el.bannerResenas, datos.resenas);
  mostrarBannerAnuncio(el.bannerAnuncio, datos.anuncios);

  if (datos.peliculas.length === 0) {
    // Solo pasaría si el servicio CRÍTICO (Catálogo) también falló.
    el.grid.innerHTML = `<p style="text-align:center;padding:60px;color:var(--cream-dim)">${T().vacioTitulo}</p>`;
    return;
  }

  listaCompleta = datos.peliculas;
  filtrador = crearFiltradorPeliculas(listaCompleta);
  window.filtrador = filtrador; // para inspeccionar cache en consola durante el screencast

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

iniciar();
