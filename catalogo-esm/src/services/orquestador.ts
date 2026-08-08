/**
 * Módulo de orquestación: consume los 3 servicios simulados EN
 * PARALELO con `Promise.allSettled`, y pasa cada payload crudo por su
 * mapper correspondiente antes de entregarlo — la UI nunca ve un DTO
 * crudo, solo entidades saneadas.
 */

import { endpointCatalogo, endpointResenas, endpointAnuncios } from "./backendSimulado.js";
import { mapearPeliculas } from "../mappers/peliculaMapper.js";
import { mapearResenas } from "../mappers/resenasMapper.js";
import { mapearAnuncio } from "../mappers/anuncioMapper.js";
import type { Movie } from "../entities/Movie.js";
import type { ResumenResenas } from "../entities/ResumenResenas.js";
import type { AnuncioPromocional } from "../entities/AnuncioPromocional.js";

export interface FalloServicio {
  servicio: string;
  motivo: string;
  critico: boolean;
}

export interface ResultadoCarga {
  peliculas: Movie[];
  resenas: ResumenResenas | null;
  anuncios: AnuncioPromocional | null;
  fallos: FalloServicio[];
}

export async function cargarDatosIniciales(): Promise<ResultadoCarga> {
  const inicio = performance.now();

  const resultados = await Promise.allSettled([
    endpointCatalogo(),
    endpointResenas(),
    endpointAnuncios()
  ]);

  const [catalogo, resenas, anuncios] = resultados;

  const salida: ResultadoCarga = {
    peliculas: [],
    resenas: null,
    anuncios: null,
    fallos: []
  };

  if (catalogo.status === "fulfilled") {
    // Aquí es donde el mapper sanea cualquier payload corrupto que haya llegado.
    salida.peliculas = mapearPeliculas(catalogo.value);
  } else {
    salida.fallos.push({ servicio: "Catálogo de Películas", motivo: catalogo.reason.message, critico: true });
  }

  if (resenas.status === "fulfilled") {
    salida.resenas = mapearResenas(resenas.value);
  } else {
    salida.fallos.push({ servicio: "Reseñas de Usuarios", motivo: resenas.reason.message, critico: false });
  }

  if (anuncios.status === "fulfilled") {
    salida.anuncios = mapearAnuncio(anuncios.value);
  } else {
    salida.fallos.push({ servicio: "Anuncios Promocionales", motivo: anuncios.reason.message, critico: false });
  }

  const duracion = Math.round(performance.now() - inicio);
  const exitosos = resultados.filter((r) => r.status === "fulfilled").length;
  console.log(
    `%c[Orquestador] Promise.allSettled resuelto en ${duracion}ms · ${exitosos}/3 servicios OK`,
    "color:#d4a12f;font-weight:bold"
  );

  return salida;
}
