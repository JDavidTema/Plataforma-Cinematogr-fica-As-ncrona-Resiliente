/**
 * DTO — Endpoint 3: API pública de MediaWiki (Wikipedia) usada para
 * resolver el póster de cada película. Este es el "payload asíncrono
 * ciego" original: antes se leía con acceso libre (data.query.pages...)
 * sin ningún tipo, confiando en que la forma nunca cambiara.
 *
 * Todos los campos intermedios son opcionales a propósito: la API puede
 * no encontrar resultados, o devolver una página sin imagen.
 */
export interface PosterApiPageDTO {
    pageid?: number;
    title?: string;
    original?: {
        source?: string;
        width?: number;
        height?: number;
    };
}
export interface PosterApiResponseDTO {
    query?: {
        pages?: Record<string, PosterApiPageDTO>;
    };
}
//# sourceMappingURL=PosterApiDTO.d.ts.map