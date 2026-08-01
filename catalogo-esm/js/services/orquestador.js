/**
 * Módulo de orquestación: consume los 3 servicios simulados EN PARALELO
 * usando Promise.allSettled, para que el fallo de un servicio secundario
 * (Reseñas o Anuncios) nunca tumbe el catálogo principal.
 */

import { endpointCatalogo, endpointResenas, endpointAnuncios } from "./backendSimulado.js";

export async function cargarDatosIniciales() {
  const inicio = performance.now();

  const resultados = await Promise.allSettled([
    endpointCatalogo(),
    endpointResenas(),
    endpointAnuncios()
  ]);

  const [catalogo, resenas, anuncios] = resultados;

  const salida = {
    peliculas: [],
    resenas: null,
    anuncios: null,
    fallos: [] // lista de servicios que fallaron, para mostrar aviso no bloqueante en la UI
  };

  if (catalogo.status === "fulfilled") {
    salida.peliculas = catalogo.value;
  } else {
    // El catálogo es el único servicio crítico: si este falla, sí lo reportamos como grave.
    salida.fallos.push({ servicio: "Catálogo de Películas", motivo: catalogo.reason.message, critico: true });
  }

  if (resenas.status === "fulfilled") {
    salida.resenas = resenas.value;
  } else {
    salida.fallos.push({ servicio: "Reseñas de Usuarios", motivo: resenas.reason.message, critico: false });
  }

  if (anuncios.status === "fulfilled") {
    salida.anuncios = anuncios.value;
  } else {
    salida.fallos.push({ servicio: "Anuncios Promocionales", motivo: anuncios.reason.message, critico: false });
  }

  const duracion = Math.round(performance.now() - inicio);
  console.log(
    `%c[Orquestador] Promise.allSettled resuelto en ${duracion}ms · ` +
    `${resultados.filter(r => r.status === "fulfilled").length}/3 servicios OK`,
    "color:#d4a12f;font-weight:bold"
  );

  return salida;
}
