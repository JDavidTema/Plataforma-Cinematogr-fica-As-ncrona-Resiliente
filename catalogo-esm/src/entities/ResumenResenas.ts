/**
 * Entidad de dominio: resumen de reseñas de usuarios para el catálogo
 * (no es una colección por id, es un agregado único por carga).
 */
export interface ResumenResenas {
  totalResenas: number;
  promedioEstrellas: number;
}
