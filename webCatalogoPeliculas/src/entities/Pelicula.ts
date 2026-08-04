import type { Categoria } from "./Categoria.js";

/**
 * Entidad de dominio "Película".
 * Representa el modelo YA saneado que consume la interfaz gráfica.
 * Nunca se construye directamente desde un endpoint: siempre llega
 * a través de un mapper (ver /mappers/PeliculaMapper.ts).
 */
export interface Pelicula {
  readonly id: number;
  readonly titulo: string;
  readonly anio: number;
  readonly categoria: Categoria;
  readonly director: string;
  readonly sinopsisEs: string;
  readonly sinopsisEn: string;
}

export function sinopsisDe(pelicula: Pelicula, idioma: "es" | "en"): string {
  return idioma === "en" ? pelicula.sinopsisEn : pelicula.sinopsisEs;
}
