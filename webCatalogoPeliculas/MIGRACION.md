# Migración a TypeScript — Cine Reel Catálogo

## 1. Configuración estricta
Ya la tenías lista en `tsconfig.json` (`strict`, `noImplicitAny`, `noEmitOnError`).
Solo agregué `rootDir: "./src"` y `outDir: "./dist"` para separar el código
fuente por capas del JS compilado.

## 2. Migración de extensiones
Todo el JavaScript que antes vivía como un único `<script>` inline dentro
del HTML (líneas 585–963) ahora es un árbol de módulos `.ts` bajo `/src`.
El HTML original **no se tocó**; se dejó una copia (`catalogo-peliculas.demo-ts.html`)
que solo reemplaza ese bloque `<script>` por:

```html
<script type="module" src="./dist/main.js"></script>
```

## 3. Errores que el compilador habría marcado (y cómo se resolvieron)

Estos son los puntos exactos donde el JS original quedaba "ciego" ante el
tipado estricto, y la corrección aplicada en la migración:

| Código original | Problema bajo `strict` | Corrección |
|---|---|---|
| `const data = await res.json();`<br>`data.query.pages...` | `.json()` devuelve `any`; cualquier typo en la cadena (`data.query.pages`) pasa desapercibido hasta romperse en producción — el "payload asíncrono ciego". | `res.json()` se castea de inmediato a `PosterApiResponseDTO` (forma opcional explícita) en `PosterService.ts`, y solo el `PosterMapper` puede leerlo, con optional chaining. |
| `posterCache[pelicula.id] = { estado: "cargando", url: null }` | Objeto suelto sin tipo; `estado` podía ser cualquier string. | Entidad `Poster` con `EstadoPoster = "cargando" \| "ok" \| "error"`. |
| `document.getElementById("grid")` usado directo | Devuelve `HTMLElement \| null`; TS con `strict` obliga a manejar el `null`, o el código no compila (`noEmitOnError`). | Helper `requerirElemento<T>(id)` en `ui/dom.ts`: lanza un error explícito si el id no existe, en vez de un `null` implícito arrastrado por todo el flujo. |
| `pelicula.categoria` como `string` libre | Nada impedía que una categoría mal escrita (`"Accion"` sin tilde) pasara como válida. | `Categoria` es un union type cerrado; `esCategoriaValida()` actúa como *type guard* en el `PeliculaMapper`, y lanza si el dato crudo no calza. |
| Variables globales (`idioma`, `favoritos`, `termino`, etc.) sin tipo, compartidas por todo el script | Cualquier función podía asignarles cualquier cosa; no había un único punto de verdad. | `EstadoApp` (interface) + `crearEstadoInicial()` en `state.ts`. |
| `SINOPSIS_EN[pelicula.id]` | Acceso indexado a un diccionario que puede no tener la clave — con `noUncheckedIndexedAccess` esto es `string \| undefined` sin avisar en el JS plano. | `SinopsisEnDTO` tipado como `Record<number, string \| undefined>`, con *fallback* explícito (`?? "Synopsis not available."`) resuelto una sola vez en el mapper. |

Con la configuración estricta activa, `npx tsc` compila **sin errores** (`noEmitOnError`
haría que la build fallara si quedara algún `any` implícito o un `null` sin manejar).

## 4. Patrón DTO / Mapper / Entity

```
src/
├── dtos/                  ← forma CRUDA de cada endpoint (tal como llega)
│   ├── PeliculaDTO.ts         endpoint 1: catálogo
│   ├── SinopsisEnDTO.ts       endpoint 2: sinopsis en inglés
│   └── PosterApiDTO.ts        endpoint 3: API de MediaWiki (Wikipedia)
├── entities/              ← modelo LIMPIO que consume la interfaz
│   ├── Categoria.ts
│   ├── Pelicula.ts
│   └── Poster.ts
├── mappers/                ← funciones puras DTO -> Entity, sin I/O
│   ├── PeliculaMapper.ts
│   └── PosterMapper.ts
├── services/
│   └── PosterService.ts    ← único lugar con `fetch`, ya tipado
├── data/
│   └── CatalogoRaw.ts       ← payload crudo (simula los endpoints 1 y 2)
├── ui/
│   ├── estilos.ts
│   └── dom.ts
├── i18n.ts
├── state.ts
└── main.ts                 ← orquesta todo (equivalente al script original)
```

Cada mapper es una función pura: recibe un DTO, devuelve una entidad, no
muta nada y no hace red. Eso es lo que "sanea" la data antes de que
llegue a `crearTarjeta`, `abrirModal`, etc.

## 5. Cómo compilar / probar
```bash
npx tsc            # compila src/ -> dist/, falla si hay error de tipos
```
Abre `catalogo-peliculas.demo-ts.html` en el navegador para ver el
resultado funcionando igual que el original, ahora servido desde `dist/main.js`.
El archivo `catalogo-peliculas.html` original queda sin modificar, tal
como pediste.
