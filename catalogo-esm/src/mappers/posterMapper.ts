import type { PosterRawDTO } from "../dtos/PosterRawDTO.js";

export interface Poster {
  url: string;
}

/**
 * Devuelve un `Poster` saneado o `null` si el DTO crudo no trae
 * ninguna imagen utilizable — nunca lanza, nunca revienta la UI.
 */
export function mapearPoster(raw: PosterRawDTO): Poster | null {
  const url = raw.originalimage?.source ?? raw.thumbnail?.source;
  return url ? { url } : null;
}
