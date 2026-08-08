/**
 * Módulo de datos: catálogo base (ya saneado), categorías, estilos
 * visuales por género e íconos SVG.
 */

import type { Movie } from "../entities/Movie.js";

export const CATEGORIAS: readonly string[] = ["Acción", "Comedia", "Drama", "Ciencia Ficción", "Terror"];

export interface EstiloGenero {
  grad: string;
  icon: "flame" | "mask" | "curtain" | "planet" | "moon";
}

export const ESTILOS: Record<string, EstiloGenero> = {
  "Acción":          { grad: "linear-gradient(145deg,#7a2333,#3b0f18)", icon: "flame" },
  "Comedia":         { grad: "linear-gradient(145deg,#d4a12f,#7a5410)", icon: "mask" },
  "Drama":           { grad: "linear-gradient(145deg,#3b4a5a,#161e26)", icon: "curtain" },
  "Ciencia Ficción": { grad: "linear-gradient(145deg,#215c78,#0e1a3a)", icon: "planet" },
  "Terror":          { grad: "linear-gradient(145deg,#3a1440,#0c0710)", icon: "moon" }
};

export const ICONOS: Record<EstiloGenero["icon"], string> = {
  flame: `<path d="M32 4C24 16 18 22 18 34a14 14 0 0 0 28 0c0-6-3-8-5-12 1 6-2 8-4 8-3 0-4-3-3-6-4 3-7 8-7 14a6 6 0 0 0 12 0" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  mask: `<circle cx="20" cy="30" r="14" stroke="white" stroke-width="2.5" fill="none"/><circle cx="44" cy="30" r="14" stroke="white" stroke-width="2.5" fill="none"/><path d="M14 24c2-2 5-2 7 0M39 24c2-2 5-2 7 0" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M16 34c2 4 6 6 8 6M40 34c-2 4-6 6-8 6" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  curtain: `<path d="M8 6h48v6H8zM10 12c4 10 4 30 0 46M54 12c-4 10-4 30 0 46M22 12c3 12 3 32 0 46M42 12c-3 12-3 32 0 46M32 12c2 14 2 32 0 46" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  planet: `<circle cx="32" cy="30" r="12" stroke="white" stroke-width="2.5" fill="none"/><ellipse cx="32" cy="30" rx="24" ry="7" stroke="white" stroke-width="2.5" fill="none" transform="rotate(-18 32 30)"/>`,
  moon: `<path d="M40 8a24 24 0 1 0 16 38A20 20 0 0 1 40 8z" stroke="white" stroke-width="2.5" fill="none" stroke-linejoin="round"/><circle cx="18" cy="16" r="1.6" fill="white"/><circle cx="10" cy="30" r="1" fill="white"/><circle cx="14" cy="44" r="1.3" fill="white"/>`
};

export const PELICULAS: Movie[] = [
  { id:1,  titulo:"Mad Max: Fury Road",     anio:2015, categoria:"Acción",           director:"George Miller",       sinopsis:"Una persecución casi ininterrumpida por un desierto post-apocalíptico, protagonizada por una guerrera que desafía a un tirano." },
  { id:2,  titulo:"John Wick",              anio:2014, categoria:"Acción",           director:"Chad Stahelski",       sinopsis:"Un asesino retirado vuelve a la acción tras un ataque personal, desatando una cacería implacable por el bajo mundo criminal." },
  { id:3,  titulo:"Die Hard",               anio:1988, categoria:"Acción",           director:"John McTiernan",       sinopsis:"Un policía queda atrapado en un rascacielos tomado por un grupo armado durante una fiesta de fin de año." },
  { id:4,  titulo:"Mission: Impossible - Fallout", anio:2018, categoria:"Acción",     director:"Christopher McQuarrie",sinopsis:"Un agente encubierto corre contra el tiempo para evitar que un arma robada caiga en las manos equivocadas." },
  { id:5,  titulo:"Superbad",               anio:2007, categoria:"Comedia",          director:"Greg Mottola",         sinopsis:"Dos amigos inseparables viven una noche descontrolada antes de terminar la secundaria y tomar caminos distintos." },
  { id:6,  titulo:"The Grand Budapest Hotel", anio:2014, categoria:"Comedia",         director:"Wes Anderson",         sinopsis:"Un excéntrico conserje de hotel y su joven aprendiz se ven envueltos en un robo y una investigación por asesinato." },
  { id:7,  titulo:"Groundhog Day",          anio:1993, categoria:"Comedia",          director:"Harold Ramis",         sinopsis:"Un reportero de clima queda atrapado reviviendo el mismo día una y otra vez en un pequeño pueblo." },
  { id:8,  titulo:"Bridesmaids",            anio:2011, categoria:"Comedia",          director:"Paul Feig",            sinopsis:"La organización de una boda desata rivalidades y situaciones cada vez más absurdas entre un grupo de amigas." },
  { id:9,  titulo:"The Shawshank Redemption", anio:1994, categoria:"Drama",          director:"Frank Darabont",       sinopsis:"Un hombre condenado injustamente construye una amistad y una esperanza silenciosa dentro de una prisión." },
  { id:10, titulo:"Forrest Gump",           anio:1994, categoria:"Drama",            director:"Robert Zemeckis",      sinopsis:"La vida de un hombre de buen corazón se entrelaza con décadas de historia estadounidense." },
  { id:11, titulo:"The Godfather",          anio:1972, categoria:"Drama",            director:"Francis Ford Coppola", sinopsis:"El ascenso de un joven dentro de una familia criminal marca el destino de todos a su alrededor." },
  { id:12, titulo:"A Beautiful Mind",       anio:2001, categoria:"Drama",            director:"Ron Howard",           sinopsis:"Un brillante matemático enfrenta su propia mente mientras intenta sostener su carrera y su vida personal." },
  { id:13, titulo:"Interstellar",           anio:2014, categoria:"Ciencia Ficción",  director:"Christopher Nolan",    sinopsis:"Un grupo de exploradores viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad." },
  { id:14, titulo:"Blade Runner 2049",      anio:2017, categoria:"Ciencia Ficción",  director:"Denis Villeneuve",     sinopsis:"Un descubrimiento perturbador lleva a un agente a investigar un secreto que podría cambiarlo todo." },
  { id:15, titulo:"The Matrix",             anio:1999, categoria:"Ciencia Ficción",  director:"Lana y Lilly Wachowski", sinopsis:"Un programador descubre que la realidad que conoce es en verdad una simulación controlada por máquinas." },
  { id:16, titulo:"Arrival",                anio:2016, categoria:"Ciencia Ficción",  director:"Denis Villeneuve",     sinopsis:"Una lingüista es reclutada para comunicarse con visitantes extraterrestres antes de que estalle un conflicto global." },
  { id:17, titulo:"The Conjuring",          anio:2013, categoria:"Terror",           director:"James Wan",            sinopsis:"Un matrimonio de investigadores paranormales ayuda a una familia atormentada por una presencia oscura en su hogar." },
  { id:18, titulo:"Hereditary",             anio:2018, categoria:"Terror",           director:"Ari Aster",            sinopsis:"Tras la muerte de la abuela, una familia empieza a descubrir secretos perturbadores enterrados en su pasado." },
  { id:19, titulo:"A Quiet Place",          anio:2018, categoria:"Terror",           director:"John Krasinski",       sinopsis:"Una familia debe vivir en absoluto silencio para evitar ser cazada por criaturas que atacan cualquier sonido." },
  { id:20, titulo:"Get Out",                anio:2017, categoria:"Terror",           director:"Jordan Peele",         sinopsis:"Una visita al hogar de la familia de su novia se convierte en una pesadilla llena de secretos inquietantes." }
];
