/**
 * Módulo de servicios: simula 3 endpoints de backend independientes.
 * Emiten DTOs CRUDOS (`PeliculaRawDTO`, `ResenasRawDTO`,
 * `AnunciosRawDTO`) — nunca entidades de dominio saneadas. El
 * saneamiento ocurre en los mappers, nunca aquí.
 *
 * `controlSimulacion` se expone para forzar un fallo en vivo desde la
 * consola del navegador durante el screencast:
 *   controlSimulacion.forzarFalloResenas = true;
 *   recargarServicios();
 */
import { PELICULAS } from "../data/peliculas.js";
export const controlSimulacion = {
    forzarFalloResenas: false,
    forzarFalloAnuncios: false
};
function esperar(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
/**
 * Simula "caos real" de red: a veces el payload de una película llega
 * con campos ausentes o corruptos. Es responsabilidad del mapper
 * (no de la UI) sanear esto antes de que llegue a pantalla.
 */
function corromperAlAzar(pelicula) {
    if (Math.random() >= 0.15)
        return pelicula; // 85% de las veces llega íntegra
    const clon = { ...pelicula };
    const campoAEliminar = ["categoria", "director", "sinopsis", "anio"][Math.floor(Math.random() * 4)];
    clon[campoAEliminar] = null;
    return clon;
}
export async function endpointCatalogo() {
    await esperar(500 + Math.random() * 400);
    console.log("%c[Catálogo] Servicio respondió correctamente", "color:#4caf50");
    return PELICULAS.map((p) => corromperAlAzar({ ...p }));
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
