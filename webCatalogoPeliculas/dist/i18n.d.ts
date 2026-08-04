import type { Categoria } from "./entities/Categoria.js";
export type Idioma = "es" | "en";
export interface Textos {
    readonly subtitulo: string;
    readonly tabCatalogo: string;
    readonly tabFavoritos: string;
    readonly buscarPlaceholder: string;
    readonly todas: string;
    readonly vacioTitulo: string;
    readonly vacioFavoritos: string;
    readonly vacioCategoria: string;
    readonly dirigidaPor: string;
    readonly agregarFav: string;
    readonly enFav: string;
    readonly meGusta: string;
    readonly posterDe: string;
    readonly footer: string;
    readonly categorias: Record<Categoria, string>;
}
export declare const TRADUCCIONES: Record<Idioma, Textos>;
export declare function etiquetaCategoria(idioma: Idioma, cat: Categoria | "Todas"): string;
//# sourceMappingURL=i18n.d.ts.map