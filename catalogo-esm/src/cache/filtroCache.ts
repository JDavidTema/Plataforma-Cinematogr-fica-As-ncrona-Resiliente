import type { Movie } from "../entities/Movie.js";

export interface ResultadoFiltro {
  datos: Movie[];
  desdeCache: boolean;
}

export interface FiltradorPeliculas {
  filtrarPorCategoria(categoria: string): Promise<ResultadoFiltro>;
  categoriasEnCache(): string[];
  limpiarCache(): void;
}

/**
 * Función constructora: devuelve un objeto con un método para filtrar
 * películas por categoría. La variable `cache` vive dentro del
 * closure — es privada, nadie fuera de este módulo puede tocarla.
 */
export function crearFiltradorPeliculas(peliculas: Movie[]): FiltradorPeliculas {
  const cache: Record<string, Movie[]> = {};

  function simularConsultaAsincrona(categoria: string): Promise<Movie[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const resultado = categoria === "Todas"
          ? peliculas
          : peliculas.filter((p) => p.categoria === categoria);
        resolve(resultado);
      }, 700);
    });
  }

  return {
    async filtrarPorCategoria(categoria: string): Promise<ResultadoFiltro> {
      if (Object.prototype.hasOwnProperty.call(cache, categoria)) {
        console.log(
          `%c[Caché] "${categoria}" servida desde memoria — 0ms, sin llamar al backend`,
          "color:#4caf50;font-weight:bold"
        );
        return { datos: cache[categoria] as Movie[], desdeCache: true };
      }

      console.log(`%c[Backend] Solicitando "${categoria}" al servicio simulado…`, "color:#d4a12f");
      const datos = await simularConsultaAsincrona(categoria);
      cache[categoria] = datos;
      return { datos, desdeCache: false };
    },

    categoriasEnCache(): string[] {
      return Object.keys(cache);
    },

    limpiarCache(): void {
      Object.keys(cache).forEach((clave) => delete cache[clave]);
    }
  };
}
