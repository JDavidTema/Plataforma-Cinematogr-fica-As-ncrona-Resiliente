const VALOR_POR_DEFECTO = Object.freeze({
    banner: "🎬 Bienvenido a Cine Reel"
});
function saneado(valor, porDefecto) {
    return valor === null || valor === undefined ? porDefecto : valor;
}
export function mapearAnuncio(raw) {
    return {
        banner: saneado(raw.banner, VALOR_POR_DEFECTO.banner)
    };
}
