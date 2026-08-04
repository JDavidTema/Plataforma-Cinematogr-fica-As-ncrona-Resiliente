import type { PosterApiResponseDTO } from "../dtos/PosterApiDTO.js";
import type { Poster } from "../entities/Poster.js";

/**
 * Mapper adaptador puro: convierte la respuesta cruda (y profundamente
 * opcional) de la API de MediaWiki en una entidad Poster con estado
 * explícito. Nunca lanza: si algo falta en la cadena de opcionales,
 * simplemente resuelve en estado "error".
 */
export function mapPosterApiResponseToEntity(
  raw: PosterApiResponseDTO
): Poster {
  const pages = raw.query?.pages;
  const primeraPagina = pages ? Object.values(pages)[0] : undefined;
  const url = primeraPagina?.original?.source;

  if (url) {
    return { estado: "ok", url };
  }
  return { estado: "error", url: null };
}
