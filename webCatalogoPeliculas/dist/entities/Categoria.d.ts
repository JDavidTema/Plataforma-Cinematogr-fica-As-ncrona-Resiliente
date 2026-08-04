/**
 * Entidad de dominio: las cinco categorías válidas del catálogo.
 * Se modela como union type (no como string suelto) para que el compilador
 * rechace en tiempo de compilación cualquier categoría mal escrita.
 */
export type Categoria = "Acción" | "Comedia" | "Drama" | "Ciencia Ficción" | "Terror";
export declare const CATEGORIAS: readonly Categoria[];
export declare function esCategoriaValida(valor: string): valor is Categoria;
//# sourceMappingURL=Categoria.d.ts.map