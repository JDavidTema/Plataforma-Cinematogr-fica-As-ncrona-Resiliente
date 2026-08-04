/**
 * document.getElementById devuelve `HTMLElement | null`. El script original
 * lo usaba directamente como si nunca pudiera fallar (null implícito
 * silenciado). Este helper obliga a declarar el tipo esperado y lanza un
 * error claro en desarrollo si el id no existe en el HTML, en vez de
 * fallar más adelante con un "Cannot read properties of null".
 */
export function requerirElemento(id) {
    const el = document.getElementById(id);
    if (!el) {
        throw new Error(`No se encontró el elemento con id="${id}" en el HTML.`);
    }
    return el;
}
//# sourceMappingURL=dom.js.map