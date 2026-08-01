/**
 * Módulo de servicios: simula 3 endpoints de backend independientes,
 * cada uno con su propia latencia de red simulada.
 *
 * - endpointCatalogo   -> servicio CRÍTICO, siempre resuelve.
 * - endpointResenas    -> servicio secundario, puede fallar aleatoriamente.
 * - endpointAnuncios   -> servicio secundario, puede fallar aleatoriamente.
 *
 * `controlSimulacion` se expone para poder forzar un fallo en vivo desde
 * la consola del navegador (útil para el screencast del laboratorio):
 *
 *   controlSimulacion.forzarFalloResenas = true;
 *   controlSimulacion.forzarFalloAnuncios = true;
 */

import { PELICULAS } from "../data/peliculas.js";

export const controlSimulacion = {
  forzarFalloResenas: false,
  forzarFalloAnuncios: false
};

function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function endpointCatalogo() {
  await esperar(500 + Math.random() * 400);
  console.log("%c[Catálogo] Servicio respondió correctamente", "color:#4caf50");
  return PELICULAS;
}

export async function endpointResenas() {
  await esperar(600 + Math.random() * 600);
  const debeFallar = controlSimulacion.forzarFalloResenas || Math.random() < 0.45;
  if (debeFallar) {
    console.log("%c[Reseñas] Servicio caído (simulado)", "color:#e0435a");
    throw new Error("Servicio de Reseñas de Usuarios no disponible (timeout simulado)");
  }
  console.log("%c[Reseñas] Servicio respondió correctamente", "color:#4caf50");
  return { totalResenas: 1345, promedioEstrellas: 4.2 };
}

export async function endpointAnuncios() {
  await esperar(400 + Math.random() * 700);
  const debeFallar = controlSimulacion.forzarFalloAnuncios || Math.random() < 0.45;
  if (debeFallar) {
    console.log("%c[Anuncios] Servicio caído (simulado)", "color:#e0435a");
    throw new Error("Servicio de Anuncios Promocionales no disponible (error 500 simulado)");
  }
  console.log("%c[Anuncios] Servicio respondió correctamente", "color:#4caf50");
  return { banner: "🎬 2x1 en funciones nocturnas este fin de semana" };
}
