import { TRADUCCIONES, SINOPSIS_EN } from "../data/traducciones.js";
let idioma = "es";
export function obtenerIdioma() {
    return idioma;
}
export function alternarIdioma() {
    idioma = idioma === "es" ? "en" : "es";
    return idioma;
}
export function T() {
    return TRADUCCIONES[idioma];
}
export function etiquetaCategoria(categoria) {
    return categoria === "Todas" ? T().todas : (T().categorias[categoria] ?? categoria);
}
export function sinopsisDe(pelicula) {
    return idioma === "en" ? (SINOPSIS_EN[pelicula.id] ?? pelicula.sinopsis) : pelicula.sinopsis;
}
