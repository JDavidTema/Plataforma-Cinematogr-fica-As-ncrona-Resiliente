import { TRADUCCIONES, SINOPSIS_EN, type Idioma, type Traduccion } from "../data/traducciones.js";
import type { Movie } from "../entities/Movie.js";

let idioma: Idioma = "es";

export function obtenerIdioma(): Idioma {
  return idioma;
}

export function alternarIdioma(): Idioma {
  idioma = idioma === "es" ? "en" : "es";
  return idioma;
}

export function T(): Traduccion {
  return TRADUCCIONES[idioma];
}

export function etiquetaCategoria(categoria: string): string {
  return categoria === "Todas" ? T().todas : (T().categorias[categoria] ?? categoria);
}

export function sinopsisDe(pelicula: Movie): string {
  return idioma === "en" ? (SINOPSIS_EN[pelicula.id] ?? pelicula.sinopsis) : pelicula.sinopsis;
}
