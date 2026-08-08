import type { FalloServicio } from "../services/orquestador.js";
import type { ResumenResenas } from "../entities/ResumenResenas.js";
import type { AnuncioPromocional } from "../entities/AnuncioPromocional.js";

export function mostrarFallos(contenedor: HTMLElement, fallos: FalloServicio[]): void {
  contenedor.innerHTML = "";
  if (!fallos || fallos.length === 0) return;

  fallos.forEach((fallo) => {
    const aviso = document.createElement("div");
    aviso.className = "aviso-fallo" + (fallo.critico ? " critico" : "");
    aviso.innerHTML = `
      <span>⚠️ <strong>${fallo.servicio}</strong> no disponible ahora mismo — el resto de la app sigue funcionando.</span>
      <button aria-label="Cerrar aviso">✕</button>
    `;
    aviso.querySelector("button")?.addEventListener("click", () => aviso.remove());
    contenedor.appendChild(aviso);
  });
}

export function mostrarBannerAnuncio(contenedor: HTMLElement, anuncios: AnuncioPromocional | null): void {
  contenedor.innerHTML = "";
  if (!anuncios || !anuncios.banner) return;
  const banner = document.createElement("div");
  banner.className = "banner-anuncio";
  banner.textContent = anuncios.banner;
  contenedor.appendChild(banner);
}

export function mostrarBannerResenas(contenedor: HTMLElement, resenas: ResumenResenas | null): void {
  contenedor.innerHTML = "";
  if (!resenas) return;
  const banner = document.createElement("div");
  banner.className = "banner-resenas";
  banner.textContent = `⭐ ${resenas.promedioEstrellas} de promedio · ${resenas.totalResenas.toLocaleString()} reseñas de usuarios`;
  contenedor.appendChild(banner);
}
