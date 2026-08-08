import type { AnuncioPromocional } from "../entities/AnuncioPromocional.js";
import type { AnunciosRawDTO } from "../dtos/AnunciosRawDTO.js";

const VALOR_POR_DEFECTO: Readonly<AnuncioPromocional> = Object.freeze({
  banner: "🎬 Bienvenido a Cine Reel"
});

function saneado<T>(valor: T | null | undefined, porDefecto: T): T {
  return valor === null || valor === undefined ? porDefecto : valor;
}

export function mapearAnuncio(raw: AnunciosRawDTO): AnuncioPromocional {
  return {
    banner: saneado(raw.banner, VALOR_POR_DEFECTO.banner)
  };
}
