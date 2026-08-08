/**
 * DTO crudo: representa exactamente lo que el "backend" de Catálogo
 * podría devolver por la red — incluyendo payloads incompletos o
 * corruptos (todos los campos son opcionales/nullable a propósito).
 * NUNCA se usa directamente en la UI; siempre pasa primero por el
 * mapper correspondiente.
 */
export interface PeliculaRawDTO {
  id?: number | null;
  titulo?: string | null;
  anio?: number | null;
  categoria?: string | null;
  director?: string | null;
  sinopsis?: string | null;
}
