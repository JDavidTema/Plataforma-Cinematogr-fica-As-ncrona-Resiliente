import type { Idioma } from "./i18n.js";
import type { Categoria } from "./entities/Categoria.js";
import type { Pelicula } from "./entities/Pelicula.js";
export type Vista = "catalogo" | "favoritos";
export type CategoriaFiltro = Categoria | "Todas";
export interface EstadoApp {
    idioma: Idioma;
    categoriaActiva: CategoriaFiltro;
    vistaActiva: Vista;
    termino: string;
    favoritos: Set<number>;
    peliculaActualModal: Pelicula | null;
}
export declare function crearEstadoInicial(): EstadoApp;
//# sourceMappingURL=state.d.ts.map