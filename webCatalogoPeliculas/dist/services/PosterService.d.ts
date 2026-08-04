import type { Poster } from "../entities/Poster.js";
import type { Pelicula } from "../entities/Pelicula.js";
export declare class PosterService {
    private readonly cache;
    obtenerDesdeCache(id: number): Poster | undefined;
    obtenerPoster(pelicula: Pelicula): Promise<Poster>;
}
//# sourceMappingURL=PosterService.d.ts.map