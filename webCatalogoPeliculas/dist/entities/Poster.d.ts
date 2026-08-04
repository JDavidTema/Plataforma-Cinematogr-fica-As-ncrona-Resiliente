export type EstadoPoster = "cargando" | "ok" | "error";
/**
 * Entidad de dominio "Poster". Sustituye al objeto crudo { estado, url }
 * que antes viajaba sin tipar por todo el módulo posterCache.
 */
export interface Poster {
    readonly estado: EstadoPoster;
    readonly url: string | null;
}
export declare const POSTER_CARGANDO: Poster;
export declare const POSTER_ERROR: Poster;
//# sourceMappingURL=Poster.d.ts.map