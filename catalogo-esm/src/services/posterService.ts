/**
 * Módulo de pósters: usa la API REST pública de Wikipedia
 * (`/api/rest_v1/page/summary/`) — a diferencia de la "Action API"
 * (`/w/api.php`), este endpoint fue diseñado explícitamente por
 * Wikimedia para ser consumido desde el navegador de terceros, sin
 * clave y con CORS habilitado por defecto.
 *
 * Si falla (o no la usas), la UI cae automáticamente al póster
 * ilustrado con gradiente + ícono — nunca rompe el render. Este
 * módulo es opcional para los requerimientos del laboratorio; se deja
 * aislado a propósito para mostrar bajo acoplamiento entre módulos.
 */

import type { PosterRawDTO } from "../dtos/PosterRawDTO.js";
import { mapearPoster, type Poster } from "../mappers/posterMapper.js";
import type { Movie } from "../entities/Movie.js";

export type EstadoPoster =
  | { estado: "cargando"; url: null }
  | { estado: "ok"; url: string }
  | { estado: "error"; url: null };

const posterCache = new Map<number, EstadoPoster>();

export async function obtenerPoster(pelicula: Movie): Promise<EstadoPoster> {
  const enCache = posterCache.get(pelicula.id);
  if (enCache) return enCache;

  posterCache.set(pelicula.id, { estado: "cargando", url: null });

  try {
    const tituloArticulo = encodeURIComponent(`${pelicula.titulo} (film)`.replace(/ /g, "_"));
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${tituloArticulo}`;
    const res = await fetch(url);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const raw = (await res.json()) as PosterRawDTO;
    const poster: Poster | null = mapearPoster(raw);

    const resultado: EstadoPoster = poster ? { estado: "ok", url: poster.url } : { estado: "error", url: null };
    posterCache.set(pelicula.id, resultado);
    return resultado;
  } catch {
    const resultado: EstadoPoster = { estado: "error", url: null };
    posterCache.set(pelicula.id, resultado);
    return resultado;
  }
}

export function posterEnCache(id: number): EstadoPoster | undefined {
  return posterCache.get(id);
}
