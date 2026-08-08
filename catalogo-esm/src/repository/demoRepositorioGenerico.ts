/**
 * Demostración de que `DataCatalogManager<T>` es genuinamente
 * genérico: se instancia tres veces, una por cada tipo de entidad
 * (`Movie`, `Series`, `Documentary`), reutilizando exactamente la
 * misma clase — cero duplicación de lógica de almacenamiento/filtrado.
 *
 * Se expone en `window.demoRepositorioGenerico()` para mostrarlo en
 * vivo desde la consola durante el screencast.
 */

import { DataCatalogManager } from "./DataCatalogManager.js";
import type { Movie } from "../entities/Movie.js";
import type { Series } from "../entities/Series.js";
import type { Documentary } from "../entities/Documentary.js";

const seriesDemo: Series[] = [
  { id: 101, titulo: "Breaking Bad", temporadas: 5, categoria: "Drama", creador: "Vince Gilligan", sinopsis: "Un profesor de química se adentra en el mundo del narcotráfico." },
  { id: 102, titulo: "The Office", temporadas: 9, categoria: "Comedia", creador: "Greg Daniels", sinopsis: "El día a día absurdo de una oficina de papelería." }
];

const documentalesDemo: Documentary[] = [
  { id: 201, titulo: "Free Solo", anio: 2018, tema: "Deportes extremos", director: "Elizabeth Chai Vasarhelyi", sinopsis: "Un escalador se propone subir El Capitán sin cuerdas." },
  { id: 202, titulo: "Won't You Be My Neighbor?", anio: 2018, tema: "Biografía", director: "Morgan Neville", sinopsis: "La vida y filosofía de Fred Rogers." }
];

export function demoRepositorioGenerico(peliculasActuales: Movie[]): void {
  console.log("%c=== Demo: DataCatalogManager<T> con 3 entidades distintas ===", "color:#d4a12f;font-weight:bold");

  const repoPeliculas = new DataCatalogManager<Movie>();
  repoPeliculas.agregarTodos(peliculasActuales);

  const repoSeries = new DataCatalogManager<Series>();
  repoSeries.agregarTodos(seriesDemo);

  const repoDocumentales = new DataCatalogManager<Documentary>();
  repoDocumentales.agregarTodos(documentalesDemo);

  console.log(`Películas en catálogo: ${repoPeliculas.total}`);
  console.log(`Series en catálogo: ${repoSeries.total}`);
  console.log(`Documentales en catálogo: ${repoDocumentales.total}`);

  console.log(
    "%cFiltrado polimórfico (misma clase, tres tipos distintos):",
    "color:#4caf50;font-weight:bold"
  );
  console.log("Películas de Drama:", repoPeliculas.filtrar((p) => p.categoria === "Drama"));
  console.log("Series de Comedia:", repoSeries.filtrar((s) => s.categoria === "Comedia"));
  console.log("Documentales de tema 'Deportes extremos':", repoDocumentales.filtrar((d) => d.tema === "Deportes extremos"));

  const seriePrimera = repoSeries.todos()[0];
  if (seriePrimera) {
    const actualizada = repoSeries.actualizar(seriePrimera.id, { temporadas: 6 });
    console.log("Actualización parcial sobre una Serie (Partial<T>):", actualizada);
  }
}
