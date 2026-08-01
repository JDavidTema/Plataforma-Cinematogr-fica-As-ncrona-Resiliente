/**
 * Módulo de idioma: mantiene el idioma activo en un closure de módulo
 * y expone helpers de traducción usados por el resto de la UI.
 */

import { TRADUCCIONES, SINOPSIS_EN } from "../data/traducciones.js";

let idioma = "es"; // estado privado del módulo

export function obtenerIdioma() {
  return idioma;
}

export function alternarIdioma() {
  idioma = idioma === "es" ? "en" : "es";
  return idioma;
}

export function T() {
  return TRADUCCIONES[idioma];
}

export function etiquetaCategoria(categoria) {
  return categoria === "Todas" ? T().todas : T().categorias[categoria];
}

export function sinopsisDe(pelicula) {
  return idioma === "en" ? SINOPSIS_EN[pelicula.id] : pelicula.sinopsis;
}
