import type { PeliculaDTO } from "../dtos/PeliculaDTO.js";
import type { SinopsisEnDTO } from "../dtos/SinopsisEnDTO.js";

/* Catálogo con títulos reales para que la API de imágenes tenga buenos resultados */
export const CATALOGO_DTO: PeliculaDTO[] = [
  { id: 1, titulo: "Mad Max: Fury Road", anio: 2015, categoria: "Acción", director: "George Miller", sinopsis: "Una persecución casi ininterrumpida por un desierto post-apocalíptico, protagonizada por una guerrera que desafía a un tirano." },
  { id: 2, titulo: "John Wick", anio: 2014, categoria: "Acción", director: "Chad Stahelski", sinopsis: "Un asesino retirado vuelve a la acción tras un ataque personal, desatando una cacería implacable por el bajo mundo criminal." },
  { id: 3, titulo: "Die Hard", anio: 1988, categoria: "Acción", director: "John McTiernan", sinopsis: "Un policía queda atrapado en un rascacielos tomado por un grupo armado durante una fiesta de fin de año." },
  { id: 4, titulo: "Mission: Impossible - Fallout", anio: 2018, categoria: "Acción", director: "Christopher McQuarrie", sinopsis: "Un agente encubierto corre contra el tiempo para evitar que un arma robada caiga en las manos equivocadas." },
  { id: 5, titulo: "Superbad", anio: 2007, categoria: "Comedia", director: "Greg Mottola", sinopsis: "Dos amigos inseparables viven una noche descontrolada antes de terminar la secundaria y tomar caminos distintos." },
  { id: 6, titulo: "The Grand Budapest Hotel", anio: 2014, categoria: "Comedia", director: "Wes Anderson", sinopsis: "Un excéntrico conserje de hotel y su joven aprendiz se ven envueltos en un robo y una investigación por asesinato." },
  { id: 7, titulo: "Groundhog Day", anio: 1993, categoria: "Comedia", director: "Harold Ramis", sinopsis: "Un reportero de clima queda atrapado reviviendo el mismo día una y otra vez en un pequeño pueblo." },
  { id: 8, titulo: "Bridesmaids", anio: 2011, categoria: "Comedia", director: "Paul Feig", sinopsis: "La organización de una boda desata rivalidades y situaciones cada vez más absurdas entre un grupo de amigas." },
  { id: 9, titulo: "The Shawshank Redemption", anio: 1994, categoria: "Drama", director: "Frank Darabont", sinopsis: "Un hombre condenado injustamente construye una amistad y una esperanza silenciosa dentro de una prisión." },
  { id: 10, titulo: "Forrest Gump", anio: 1994, categoria: "Drama", director: "Robert Zemeckis", sinopsis: "La vida de un hombre de buen corazón se entrelaza con décadas de historia estadounidense." },
  { id: 11, titulo: "The Godfather", anio: 1972, categoria: "Drama", director: "Francis Ford Coppola", sinopsis: "El ascenso de un joven dentro de una familia criminal marca el destino de todos a su alrededor." },
  { id: 12, titulo: "A Beautiful Mind", anio: 2001, categoria: "Drama", director: "Ron Howard", sinopsis: "Un brillante matemático enfrenta su propia mente mientras intenta sostener su carrera y su vida personal." },
  { id: 13, titulo: "Interstellar", anio: 2014, categoria: "Ciencia Ficción", director: "Christopher Nolan", sinopsis: "Un grupo de exploradores viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad." },
  { id: 14, titulo: "Blade Runner 2049", anio: 2017, categoria: "Ciencia Ficción", director: "Denis Villeneuve", sinopsis: "Un descubrimiento perturbador lleva a un agente a investigar un secreto que podría cambiarlo todo." },
  { id: 15, titulo: "The Matrix", anio: 1999, categoria: "Ciencia Ficción", director: "Lana y Lilly Wachowski", sinopsis: "Un programador descubre que la realidad que conoce es en verdad una simulación controlada por máquinas." },
  { id: 16, titulo: "Arrival", anio: 2016, categoria: "Ciencia Ficción", director: "Denis Villeneuve", sinopsis: "Una lingüista es reclutada para comunicarse con visitantes extraterrestres antes de que estalle un conflicto global." },
  { id: 17, titulo: "The Conjuring", anio: 2013, categoria: "Terror", director: "James Wan", sinopsis: "Un matrimonio de investigadores paranormales ayuda a una familia atormentada por una presencia oscura en su hogar." },
  { id: 18, titulo: "Hereditary", anio: 2018, categoria: "Terror", director: "Ari Aster", sinopsis: "Tras la muerte de la abuela, una familia empieza a descubrir secretos perturbadores enterrados en su pasado." },
  { id: 19, titulo: "A Quiet Place", anio: 2018, categoria: "Terror", director: "John Krasinski", sinopsis: "Una familia debe vivir en absoluto silencio para evitar ser cazada por criaturas que atacan cualquier sonido." },
  { id: 20, titulo: "Get Out", anio: 2017, categoria: "Terror", director: "Jordan Peele", sinopsis: "Una visita al hogar de la familia de su novia se convierte en una pesadilla llena de secretos inquietantes." },
];

/* Sinopsis en inglés, escritas de forma independiente (no son traducciones literales) */
export const SINOPSIS_EN_DTO: SinopsisEnDTO = {
  1: "A near-nonstop chase across a post-apocalyptic wasteland, led by a warrior who defies a tyrant.",
  2: "A retired hitman is pulled back into the underworld after a deeply personal attack.",
  3: "An off-duty cop gets trapped in a skyscraper seized by armed intruders on Christmas Eve.",
  4: "An undercover agent races against the clock to stop a stolen weapon from reaching the wrong hands.",
  5: "Two inseparable friends stumble through one chaotic night before graduation pulls them apart.",
  6: "An eccentric hotel concierge and his young apprentice get swept into a theft and a murder inquiry.",
  7: "A weather reporter finds himself reliving the same day over and over in a small town.",
  8: "Wedding planning unravels into rivalry and increasingly absurd situations among a group of friends.",
  9: "A wrongly convicted man builds a quiet friendship and hope inside a maximum-security prison.",
  10: "One kind-hearted man's life becomes intertwined with decades of American history.",
  11: "A young man's rise inside a crime family seals the fate of everyone around him.",
  12: "A brilliant mathematician grapples with his own mind while holding onto his career and family.",
  13: "A group of explorers travels through a wormhole in search of a new home for humanity.",
  14: "A disturbing discovery sends an agent digging into a secret that could change everything.",
  15: "A programmer discovers the reality he knows is actually a simulation run by machines.",
  16: "A linguist is recruited to communicate with alien visitors before a global conflict erupts.",
  17: "A husband-and-wife paranormal investigator team helps a family haunted by a dark presence.",
  18: "After the grandmother's death, a family starts uncovering unsettling secrets buried in their past.",
  19: "A family must live in complete silence to avoid being hunted by creatures drawn to sound.",
  20: "A visit to his girlfriend's family home turns into a nightmare full of unsettling secrets.",
};
