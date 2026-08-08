/**
 * DTO crudo de la respuesta del endpoint de pósters (Wikipedia REST
 * Summary API). El artículo puede no tener imagen, o el título puede
 * no encontrar página — por eso todo es opcional.
 */
export interface PosterRawDTO {
  title?: string;
  originalimage?: { source?: string; width?: number; height?: number };
  thumbnail?: { source?: string; width?: number; height?: number };
}
