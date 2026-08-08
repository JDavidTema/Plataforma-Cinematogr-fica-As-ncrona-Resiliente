/**
 * Entidad de dominio: Película. Ya saneada — nunca contiene valores
 * ausentes ni corruptos (para eso están los DTOs + mappers).
 */
export interface Movie {
  id: number;
  titulo: string;
  anio: number;
  categoria: string;
  director: string;
  sinopsis: string;
}
