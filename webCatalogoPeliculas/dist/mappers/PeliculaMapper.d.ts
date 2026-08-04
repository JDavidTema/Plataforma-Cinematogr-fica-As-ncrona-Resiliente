import type { PeliculaDTO } from "../dtos/PeliculaDTO.js";
import type { SinopsisEnDTO } from "../dtos/SinopsisEnDTO.js";
import type { Pelicula } from "../entities/Pelicula.js";
/**
 * Mapper adaptador puro: no muta nada, no hace I/O, no lanza excepciones
 * de red. Toma los dos payloads crudos (catálogo + sinopsis EN) y produce
 * una entidad Pelicula lista para la interfaz gráfica.
 *
 * Sanea explícitamente:
 * - categoria: si el payload trae una categoría desconocida, se rechaza
 *   en vez de dejarla pasar como string libre.
 * - sinopsisEn: si falta la traducción, se usa un valor por defecto en
 *   vez de dejar `undefined` viajando hasta el DOM.
 */
export declare function mapPeliculaDTOToEntity(dto: PeliculaDTO, sinopsisEn: SinopsisEnDTO): Pelicula;
export declare function mapCatalogoDTOToEntities(catalogo: readonly PeliculaDTO[], sinopsisEn: SinopsisEnDTO): Pelicula[];
//# sourceMappingURL=PeliculaMapper.d.ts.map