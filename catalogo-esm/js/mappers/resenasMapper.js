const VALORES_POR_DEFECTO = Object.freeze({
    totalResenas: 0,
    promedioEstrellas: 0
});
function saneado(valor, porDefecto) {
    return valor === null || valor === undefined ? porDefecto : valor;
}
export function mapearResenas(raw) {
    return {
        totalResenas: saneado(raw.totalResenas, VALORES_POR_DEFECTO.totalResenas),
        promedioEstrellas: saneado(raw.promedioEstrellas, VALORES_POR_DEFECTO.promedioEstrellas)
    };
}
export function aplicarActualizacionParcial(actual, cambios) {
    return {
        totalResenas: saneado(cambios.totalResenas, actual.totalResenas),
        promedioEstrellas: saneado(cambios.promedioEstrellas, actual.promedioEstrellas)
    };
}
