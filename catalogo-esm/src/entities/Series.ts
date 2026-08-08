/**
 * Entidad de dominio: Serie. Existe para demostrar que
 * `DataCatalogManager<T>` es genuinamente genérico — no está
 * conectada a la interfaz gráfica todavía, solo a la demo de consola
 * en `main.ts` (ver README, sección de screencast).
 */
export interface Series {
  id: number;
  titulo: string;
  temporadas: number;
  categoria: string;
  creador: string;
  sinopsis: string;
}
