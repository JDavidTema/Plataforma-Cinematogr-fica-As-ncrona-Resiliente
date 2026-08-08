/**
 * Devuelve un `Poster` saneado o `null` si el DTO crudo no trae
 * ninguna imagen utilizable — nunca lanza, nunca revienta la UI.
 */
export function mapearPoster(raw) {
    const url = raw.originalimage?.source ?? raw.thumbnail?.source;
    return url ? { url } : null;
}
