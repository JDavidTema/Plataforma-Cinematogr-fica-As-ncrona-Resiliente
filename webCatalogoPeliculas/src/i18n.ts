import type { Categoria } from "./entities/Categoria.js";

export type Idioma = "es" | "en";

export interface Textos {
  readonly subtitulo: string;
  readonly tabCatalogo: string;
  readonly tabFavoritos: string;
  readonly buscarPlaceholder: string;
  readonly todas: string;
  readonly vacioTitulo: string;
  readonly vacioFavoritos: string;
  readonly vacioCategoria: string;
  readonly dirigidaPor: string;
  readonly agregarFav: string;
  readonly enFav: string;
  readonly meGusta: string;
  readonly posterDe: string;
  readonly footer: string;
  readonly categorias: Record<Categoria, string>;
}

export const TRADUCCIONES: Record<Idioma, Textos> = {
  es: {
    subtitulo: "Tu catálogo de películas, categoría por categoría",
    tabCatalogo: "Catálogo",
    tabFavoritos: "Favoritos",
    buscarPlaceholder: "Buscar película por título…",
    todas: "Todas",
    vacioTitulo: "No hay películas que coincidan.",
    vacioFavoritos: "Marca películas con el corazón para verlas aquí.",
    vacioCategoria: "Prueba con otra categoría o término de búsqueda.",
    dirigidaPor: "Dirigida por",
    agregarFav: "Agregar a favoritos",
    enFav: "En tus favoritos",
    meGusta: "Me gusta",
    posterDe: "Póster de",
    footer: "CINE REEL · CATÁLOGO PERSONAL · Imágenes vía Wikipedia",
    categorias: { "Acción": "Acción", "Comedia": "Comedia", "Drama": "Drama", "Ciencia Ficción": "Ciencia Ficción", "Terror": "Terror" },
  },
  en: {
    subtitulo: "Your movie catalog, category by category",
    tabCatalogo: "Catalog",
    tabFavoritos: "Favorites",
    buscarPlaceholder: "Search movie by title…",
    todas: "All",
    vacioTitulo: "No movies match.",
    vacioFavoritos: "Heart a movie to see it here.",
    vacioCategoria: "Try another category or search term.",
    dirigidaPor: "Directed by",
    agregarFav: "Add to favorites",
    enFav: "In your favorites",
    meGusta: "Like",
    posterDe: "Poster of",
    footer: "CINE REEL · PERSONAL CATALOG · Images via Wikipedia",
    categorias: { "Acción": "Action", "Comedia": "Comedy", "Drama": "Drama", "Ciencia Ficción": "Science Fiction", "Terror": "Horror" },
  },
};

export function etiquetaCategoria(idioma: Idioma, cat: Categoria | "Todas"): string {
  const t = TRADUCCIONES[idioma];
  return cat === "Todas" ? t.todas : t.categorias[cat];
}
