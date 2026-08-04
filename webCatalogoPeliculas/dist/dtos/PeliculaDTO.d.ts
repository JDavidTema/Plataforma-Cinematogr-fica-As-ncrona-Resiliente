/**
 * DTO — Endpoint 1: catálogo de películas.
 * Modela la respuesta CRUDA tal como llega (tipos débiles, opcionales,
 * sin garantía de que "categoria" sea una Categoria válida). El mapper
 * es el único responsable de convertir esto en la entidad Pelicula.
 */
export interface PeliculaDTO {
    id: number;
    titulo: string;
    anio: number;
    categoria: string;
    director: string;
    sinopsis: string;
}
//# sourceMappingURL=PeliculaDTO.d.ts.map