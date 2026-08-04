/**
 * document.getElementById devuelve `HTMLElement | null`. El script original
 * lo usaba directamente como si nunca pudiera fallar (null implícito
 * silenciado). Este helper obliga a declarar el tipo esperado y lanza un
 * error claro en desarrollo si el id no existe en el HTML, en vez de
 * fallar más adelante con un "Cannot read properties of null".
 */
export declare function requerirElemento<T extends HTMLElement>(id: string): T;
//# sourceMappingURL=dom.d.ts.map