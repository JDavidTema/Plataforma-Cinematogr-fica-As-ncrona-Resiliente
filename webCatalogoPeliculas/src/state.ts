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

export function crearEstadoInicial(): EstadoApp {
  return {
    idioma: "es",
    categoriaActiva: "Todas",
    vistaActiva: "catalogo",
    termino: "",
    favoritos: new Set<number>(),
    peliculaActualModal: null,
  };
}
