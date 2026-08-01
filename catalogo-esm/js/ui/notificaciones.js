/**
 * Módulo de notificaciones: muestra avisos no bloqueantes cuando un
 * servicio secundario (Reseñas / Anuncios) falló, sin interrumpir
 * la experiencia del catálogo principal.
 */

export function mostrarFallos(contenedor, fallos) {
  contenedor.innerHTML = "";
  if (!fallos || fallos.length === 0) return;

  fallos.forEach((fallo) => {
    const aviso = document.createElement("div");
    aviso.className = "aviso-fallo" + (fallo.critico ? " critico" : "");
    aviso.innerHTML = `
      <span>⚠️ <strong>${fallo.servicio}</strong> no disponible ahora mismo — el resto de la app sigue funcionando.</span>
      <button aria-label="Cerrar aviso">✕</button>
    `;
    aviso.querySelector("button").addEventListener("click", () => aviso.remove());
    contenedor.appendChild(aviso);
  });
}

export function mostrarBannerAnuncio(contenedor, anuncios) {
  contenedor.innerHTML = "";
  if (!anuncios || !anuncios.banner) return;
  const banner = document.createElement("div");
  banner.className = "banner-anuncio";
  banner.textContent = anuncios.banner;
  contenedor.appendChild(banner);
}

export function mostrarBannerResenas(contenedor, resenas) {
  contenedor.innerHTML = "";
  if (!resenas) return;
  const banner = document.createElement("div");
  banner.className = "banner-resenas";
  banner.textContent = `⭐ ${resenas.promedioEstrellas} de promedio · ${resenas.totalResenas.toLocaleString()} reseñas de usuarios`;
  contenedor.appendChild(banner);
}
