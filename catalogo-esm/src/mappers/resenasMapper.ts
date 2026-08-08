import type { ResumenResenas } from "../entities/ResumenResenas.js";
import type { ResenasRawDTO } from "../dtos/ResenasRawDTO.js";

const VALORES_POR_DEFECTO: Readonly<ResumenResenas> = Object.freeze({
  totalResenas: 0,
  promedioEstrellas: 0
});

function saneado<T>(valor: T | null | undefined, porDefecto: T): T {
  return valor === null || valor === undefined ? porDefecto : valor;
}

export function mapearResenas(raw: ResenasRawDTO): ResumenResenas {
  return {
    totalResenas: saneado(raw.totalResenas, VALORES_POR_DEFECTO.totalResenas),
    promedioEstrellas: saneado(raw.promedioEstrellas, VALORES_POR_DEFECTO.promedioEstrellas)
  };
}

/** Actualización parcial seguras del resumen de reseñas (por si llega un refresco incompleto). */
export type ActualizacionResenas = Partial<ResumenResenas>;

export function aplicarActualizacionParcial(actual: ResumenResenas, cambios: ActualizacionResenas): ResumenResenas {
  return {
    totalResenas: saneado(cambios.totalResenas, actual.totalResenas),
    promedioEstrellas: saneado(cambios.promedioEstrellas, actual.promedioEstrellas)
  };
}
