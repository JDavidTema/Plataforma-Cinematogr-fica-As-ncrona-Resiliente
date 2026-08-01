/**
 * Módulo de pósters: intenta traer una imagen real desde la API pública
 * de Wikipedia. Si falla (o no la usas), la UI cae de forma automática
 * al póster ilustrado con gradiente + ícono — nunca rompe el render.
 *
 * Este módulo es opcional para los requerimientos del laboratorio; se
 * deja aislado a propósito para mostrar bajo acoplamiento entre módulos.
 */

const posterCache = {}; // caché simple propia de este módulo (closure de archivo)

export async function obtenerPoster(pelicula) {
  if (posterCache[pelicula.id]) return posterCache[pelicula.id];
  posterCache[pelicula.id] = { estado: "cargando", url: null };

  try {
    const busqueda = encodeURIComponent(`${pelicula.titulo} ${pelicula.anio} film`);
    const url = `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${busqueda}&gsrlimit=1&prop=pageimages&piprop=original`;
    const res = await fetch(url);
    const data = await res.json();
    const paginas = data.query && data.query.pages;
    const pagina = paginas ? Object.values(paginas)[0] : null;

    if (pagina && pagina.original && pagina.original.source) {
      posterCache[pelicula.id] = { estado: "ok", url: pagina.original.source };
    } else {
      posterCache[pelicula.id] = { estado: "error", url: null };
    }
  } catch (err) {
    posterCache[pelicula.id] = { estado: "error", url: null };
  }

  return posterCache[pelicula.id];
}

export function posterEnCache(id) {
  return posterCache[id] || null;
}
