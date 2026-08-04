import type { Categoria } from "../entities/Categoria.js";
export type NombreIcono = "flame" | "mask" | "curtain" | "planet" | "moon";
export interface EstiloCategoria {
    readonly grad: string;
    readonly icon: NombreIcono;
}
export declare const ESTILOS: Record<Categoria, EstiloCategoria>;
export declare const ICONOS: Record<NombreIcono, string>;
export declare function svgIconoGenero(categoria: Categoria): string;
//# sourceMappingURL=estilos.d.ts.map