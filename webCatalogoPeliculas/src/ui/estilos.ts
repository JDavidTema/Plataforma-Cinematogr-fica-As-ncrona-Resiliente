import type { Categoria } from "../entities/Categoria.js";

export type NombreIcono = "flame" | "mask" | "curtain" | "planet" | "moon";

export interface EstiloCategoria {
  readonly grad: string;
  readonly icon: NombreIcono;
}

export const ESTILOS: Record<Categoria, EstiloCategoria> = {
  "Acción": { grad: "linear-gradient(145deg,#7a2333,#3b0f18)", icon: "flame" },
  "Comedia": { grad: "linear-gradient(145deg,#d4a12f,#7a5410)", icon: "mask" },
  "Drama": { grad: "linear-gradient(145deg,#3b4a5a,#161e26)", icon: "curtain" },
  "Ciencia Ficción": { grad: "linear-gradient(145deg,#215c78,#0e1a3a)", icon: "planet" },
  "Terror": { grad: "linear-gradient(145deg,#3a1440,#0c0710)", icon: "moon" },
};

export const ICONOS: Record<NombreIcono, string> = {
  flame: `<path d="M32 4C24 16 18 22 18 34a14 14 0 0 0 28 0c0-6-3-8-5-12 1 6-2 8-4 8-3 0-4-3-3-6-4 3-7 8-7 14a6 6 0 0 0 12 0" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  mask: `<circle cx="20" cy="30" r="14" stroke="white" stroke-width="2.5" fill="none"/><circle cx="44" cy="30" r="14" stroke="white" stroke-width="2.5" fill="none"/><path d="M14 24c2-2 5-2 7 0M39 24c2-2 5-2 7 0" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M16 34c2 4 6 6 8 6M40 34c-2 4-6 6-8 6" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  curtain: `<path d="M8 6h48v6H8zM10 12c4 10 4 30 0 46M54 12c-4 10-4 30 0 46M22 12c3 12 3 32 0 46M42 12c-3 12-3 32 0 46M32 12c2 14 2 32 0 46" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  planet: `<circle cx="32" cy="30" r="12" stroke="white" stroke-width="2.5" fill="none"/><ellipse cx="32" cy="30" rx="24" ry="7" stroke="white" stroke-width="2.5" fill="none" transform="rotate(-18 32 30)"/>`,
  moon: `<path d="M40 8a24 24 0 1 0 16 38A20 20 0 0 1 40 8z" stroke="white" stroke-width="2.5" fill="none" stroke-linejoin="round"/><circle cx="18" cy="16" r="1.6" fill="white"/><circle cx="10" cy="30" r="1" fill="white"/><circle cx="14" cy="44" r="1.3" fill="white"/>`,
};

export function svgIconoGenero(categoria: Categoria): string {
  const estilo = ESTILOS[categoria];
  return `<svg class="icono-genero" viewBox="0 0 64 64">${ICONOS[estilo.icon]}</svg>`;
}
