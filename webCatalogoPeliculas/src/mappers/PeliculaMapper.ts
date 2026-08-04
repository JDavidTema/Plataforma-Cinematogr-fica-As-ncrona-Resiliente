import type { PeliculaDTO } from "../dtos/PeliculaDTO.js";
import type { SinopsisEnDTO } from "../dtos/SinopsisEnDTO.js";
import type { Pelicula } from "../entities/Pelicula.js";
import { esCategoriaValida } from "../entities/Categoria.js";

const SINOPSIS_EN_NO_DISPONIBLE = "Synopsis not available.";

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
export function mapPeliculaDTOToEntity(
  dto: PeliculaDTO,
  sinopsisEn: SinopsisEnDTO
): Pelicula {
  if (!esCategoriaValida(dto.categoria)) {
    throw new Error(
      `Categoría desconocida "${dto.categoria}" para la película id=${dto.id}`
    );
  }

  return {
    id: dto.id,
    titulo: dto.titulo,
    anio: dto.anio,
    categoria: dto.categoria,
    director: dto.director,
    sinopsisEs: dto.sinopsis,
    sinopsisEn: sinopsisEn[dto.id] ?? SINOPSIS_EN_NO_DISPONIBLE,
  };
}

export function mapCatalogoDTOToEntities(
  catalogo: readonly PeliculaDTO[],
  sinopsisEn: SinopsisEnDTO
): Pelicula[] {
  return catalogo.map((dto) => mapPeliculaDTOToEntity(dto, sinopsisEn));
}
