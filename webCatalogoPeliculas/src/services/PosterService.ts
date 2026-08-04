import type { PosterApiResponseDTO } from "../dtos/PosterApiDTO.js";
import type { Poster } from "../entities/Poster.js";
import type { Pelicula } from "../entities/Pelicula.js";
import { mapPosterApiResponseToEntity } from "../mappers/PosterMapper.js";
import { POSTER_CARGANDO, POSTER_ERROR } from "../entities/Poster.js";

/**
 * Endpoint 3 en vivo: API gratuita de MediaWiki (Wikipedia), sin API key.
 * Antes el `await res.json()` devolvía `any` implícito y se navegaba
 * (data.query.pages...) sin ninguna garantía de forma. Ahora el payload
 * se tipa como PosterApiResponseDTO desde el momento en que sale del
 * fetch, y solo el mapper decide cómo interpretarlo.
 */
async function obtenerPosterCrudo(
  pelicula: Pelicula
): Promise<PosterApiResponseDTO> {
  const busqueda = encodeURIComponent(`${pelicula.titulo} ${pelicula.anio} film`);
  const url =
    `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*` +
    `&generator=search&gsrsearch=${busqueda}&gsrlimit=1&prop=pageimages&piprop=original`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Wikipedia API respondió con estado ${res.status}`);
  }
  return (await res.json()) as PosterApiResponseDTO;
}

export class PosterService {
  private readonly cache = new Map<number, Poster>();

  obtenerDesdeCache(id: number): Poster | undefined {
    return this.cache.get(id);
  }

  async obtenerPoster(pelicula: Pelicula): Promise<Poster> {
    const enCache = this.cache.get(pelicula.id);
    if (enCache) return enCache;

    this.cache.set(pelicula.id, POSTER_CARGANDO);
    try {
      const crudo = await obtenerPosterCrudo(pelicula);
      const poster = mapPosterApiResponseToEntity(crudo);
      this.cache.set(pelicula.id, poster);
      return poster;
    } catch {
      this.cache.set(pelicula.id, POSTER_ERROR);
      return POSTER_ERROR;
    }
  }
}
