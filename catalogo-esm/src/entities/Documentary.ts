/**
 * Entidad de dominio: Documental. Igual que `Series`, existe para la
 * demostración de polimorfismo del repositorio genérico.
 */
export interface Documentary {
  id: number;
  titulo: string;
  anio: number;
  tema: string;
  director: string;
  sinopsis: string;
}
