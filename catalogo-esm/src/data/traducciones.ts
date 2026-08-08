export const SINOPSIS_EN: Readonly<Record<number, string>> = {
  1:  "A near-nonstop chase across a post-apocalyptic wasteland, led by a warrior who defies a tyrant.",
  2:  "A retired hitman is pulled back into the underworld after a deeply personal attack.",
  3:  "An off-duty cop gets trapped in a skyscraper seized by armed intruders on Christmas Eve.",
  4:  "An undercover agent races against the clock to stop a stolen weapon from reaching the wrong hands.",
  5:  "Two inseparable friends stumble through one chaotic night before graduation pulls them apart.",
  6:  "An eccentric hotel concierge and his young apprentice get swept into a theft and a murder inquiry.",
  7:  "A weather reporter finds himself reliving the same day over and over in a small town.",
  8:  "Wedding planning unravels into rivalry and increasingly absurd situations among a group of friends.",
  9:  "A wrongly convicted man builds a quiet friendship and hope inside a maximum-security prison.",
  10: "One kind-hearted man's life becomes intertwined with decades of American history.",
  11: "A young man's rise inside a crime family seals the fate of everyone around him.",
  12: "A brilliant mathematician grapples with his own mind while holding onto his career and family.",
  13: "A group of explorers travels through a wormhole in search of a new home for humanity.",
  14: "A disturbing discovery sends an agent digging into a secret that could change everything.",
  15: "A programmer discovers the reality he knows is actually a simulation run by machines.",
  16: "A linguist is recruited to communicate with alien visitors before a global conflict erupts.",
  17: "A husband-and-wife paranormal investigator team helps a family haunted by a dark presence.",
  18: "After the grandmother's death, a family starts uncovering unsettling secrets buried in their past.",
  19: "A family must live in complete silence to avoid being hunted by creatures drawn to sound.",
  20: "A visit to his girlfriend's family home turns into a nightmare full of unsettling secrets."
};

export interface Traduccion {
  subtitulo: string;
  tabCatalogo: string;
  tabFavoritos: string;
  buscarPlaceholder: string;
  todas: string;
  vacioTitulo: string;
  vacioFavoritos: string;
  vacioCategoria: string;
  dirigidaPor: string;
  agregarFav: string;
  enFav: string;
  meGusta: string;
  posterDe: string;
  footer: string;
  cargando: string;
  categorias: Record<string, string>;
}

export type Idioma = "es" | "en";

export const TRADUCCIONES: Record<Idioma, Traduccion> = {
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
    footer: "CINE REEL · CATÁLOGO PERSONAL · TypeScript estricto + ESM",
    cargando: "Cargando catálogo…",
    categorias: { "Acción":"Acción", "Comedia":"Comedia", "Drama":"Drama", "Ciencia Ficción":"Ciencia Ficción", "Terror":"Terror" }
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
    footer: "CINE REEL · PERSONAL CATALOG · Strict TypeScript + ESM",
    cargando: "Loading catalog…",
    categorias: { "Acción":"Action", "Comedia":"Comedy", "Drama":"Drama", "Ciencia Ficción":"Science Fiction", "Terror":"Horror" }
  }
};
