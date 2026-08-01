/**
 * Módulo de caché: función constructora que devuelve un objeto con un
 * método para filtrar películas por categoría.
 *
 * La variable `cache` vive dentro del closure creado por
 * `crearFiltradorPeliculas` — es completamente privada, nadie fuera de
 * este módulo puede leerla ni modificarla directamente.
 *
 * Regla de negocio a demostrar en el screencast:
 *   1ra vez que se filtra "Acción"  -> no existe en caché -> se dispara
 *      la promesa asíncrona simulada (con latencia) y el resultado se guarda.
 *   2da vez que se filtra "Acción"  -> ya existe en caché -> se devuelve
 *      de inmediato, SIN volver a llamar la promesa asíncrona.
 */

export function crearFiltradorPeliculas(peliculas) {
  const cache = {}; // <- estado privado encapsulado por el closure

  function simularConsultaAsincrona(categoria) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const resultado = categoria === "Todas"
          ? peliculas
          : peliculas.filter((p) => p.categoria === categoria);
        resolve(resultado);
      }, 700); // latencia simulada de un backend real
    });
  }

  return {
    /**
     * Filtra las películas por categoría, usando caché en memoria.
     * @param {string} categoria
     * @returns {Promise<{datos: Array, desdeCache: boolean}>}
     */
    async filtrarPorCategoria(categoria) {
      if (Object.prototype.hasOwnProperty.call(cache, categoria)) {
        console.log(
          `%c[Caché] "${categoria}" servida desde memoria — 0ms, sin llamar al backend`,
          "color:#4caf50;font-weight:bold"
        );
        return { datos: cache[categoria], desdeCache: true };
      }

      console.log(`%c[Backend] Solicitando "${categoria}" al servicio simulado…`, "color:#d4a12f");
      const datos = await simularConsultaAsincrona(categoria);
      cache[categoria] = datos;
      return { datos, desdeCache: false };
    },

    /** Utilidad de depuración: qué categorías están cacheadas ahora mismo. */
    categoriasEnCache() {
      return Object.keys(cache);
    },

    /** Permite limpiar la caché manualmente (por ejemplo, si cambia el catálogo). */
    limpiarCache() {
      Object.keys(cache).forEach((clave) => delete cache[clave]);
    }
  };
}
