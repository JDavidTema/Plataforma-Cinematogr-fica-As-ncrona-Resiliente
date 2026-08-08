/**
 * Mapper adaptador puro: transforma el DTO crudo (potencialmente
 * incompleto) del endpoint de Catálogo en una entidad `Movie` 100%
 * saneada, lista para la UI. Ninguna función aquí tiene efectos
 * secundarios ni conoce el DOM — son funciones puras testeables.
 */

import type { Movie } from "../entities/Movie.js";
import type { PeliculaRawDTO } from "../dtos/PeliculaRawDTO.js";

/** Valores de negocio por defecto cuando la red entrega datos ausentes o corruptos. */
const VALORES_POR_DEFECTO: Readonly<Movie> = Object.freeze({
  id: 0,
  titulo: "Título no disponible",
  anio: new Date().getFullYear(),
  categoria: "Drama",
  director: "Director desconocido",
  sinopsis: "Sinopsis no disponible por el momento."
});

/** Saca un valor válido de un campo potencialmente null/undefined del DTO crudo. */
function saneado<T>(valor: T | null | undefined, porDefecto: T): T {
  return valor === null || valor === undefined ? porDefecto : valor;
}

/**
 * Mapea un DTO crudo (que puede venir incompleto o corrupto desde la
 * red) a una entidad `Movie` completamente saneada.
 */
export function mapearPelicula(raw: PeliculaRawDTO): Movie {
  return {
    id: saneado(raw.id, VALORES_POR_DEFECTO.id),
    titulo: saneado(raw.titulo, VALORES_POR_DEFECTO.titulo),
    anio: saneado(raw.anio, VALORES_POR_DEFECTO.anio),
    categoria: saneado(raw.categoria, VALORES_POR_DEFECTO.categoria),
    director: saneado(raw.director, VALORES_POR_DEFECTO.director),
    sinopsis: saneado(raw.sinopsis, VALORES_POR_DEFECTO.sinopsis)
  };
}

export function mapearPeliculas(rawLista: PeliculaRawDTO[]): Movie[] {
  return rawLista.map(mapearPelicula);
}

/**
 * Esquema seguro de ACTUALIZACIÓN PARCIAL: usamos `Pick` para restringir
 * qué campos de `Movie` pueden editarse en caliente (nunca el `id`, por
 * ejemplo), y `Partial` para permitir que el llamador solo mande los
 * campos que realmente cambiaron.
 */
export type ActualizacionPelicula = Partial<Pick<Movie, "titulo" | "anio" | "categoria" | "sinopsis" | "director">>;

/**
 * Aplica una actualización parcial saneada sobre una película existente.
 * Cualquier campo ausente o nulo en `cambios` se ignora — nunca se
 * pisa un dato bueno con uno corrupto.
 */
export function aplicarActualizacionParcial(pelicula: Movie, cambios: ActualizacionPelicula): Movie {
  return {
    ...pelicula,
    titulo: saneado(cambios.titulo, pelicula.titulo),
    anio: saneado(cambios.anio, pelicula.anio),
    categoria: saneado(cambios.categoria, pelicula.categoria),
    sinopsis: saneado(cambios.sinopsis, pelicula.sinopsis),
    director: saneado(cambios.director, pelicula.director)
  };
}

/**
 * Payload de creación: todo lo que se necesita para dar de alta una
 * película nueva EXCEPTO el `id` (ese lo asigna el catálogo). Usamos
 * `Omit` para expresar justamente esa exclusión sin duplicar la forma
 * de `Movie` a mano.
 */
export type NuevaPeliculaDTO = Omit<Movie, "id">;

export function crearPeliculaConId(datos: NuevaPeliculaDTO, id: number): Movie {
  return { ...datos, id };
}
