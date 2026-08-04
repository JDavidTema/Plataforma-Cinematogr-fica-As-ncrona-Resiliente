/**
 * Entidad de dominio: las cinco categorías válidas del catálogo.
 * Se modela como union type (no como string suelto) para que el compilador
 * rechace en tiempo de compilación cualquier categoría mal escrita.
 */
export type Categoria =
  | "Acción"
  | "Comedia"
  | "Drama"
  | "Ciencia Ficción"
  | "Terror";

export const CATEGORIAS: readonly Categoria[] = [
  "Acción",
  "Comedia",
  "Drama",
  "Ciencia Ficción",
  "Terror",
];

export function esCategoriaValida(valor: string): valor is Categoria {
  return (CATEGORIAS as readonly string[]).includes(valor);
}
