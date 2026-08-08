# Cine Reel — Catálogo (TypeScript estricto + ESM)

Catálogo de películas con arquitectura modular en **ECMAScript Modules**
nativos, migrado a **TypeScript en modo estricto**, con patrón **DTO +
Mapper** para sanear datos de red, un **Generic Repository** en memoria,
y dos mecanismos de resiliencia:

1. **Orquestación concurrente con `Promise.allSettled`** — carga 3
   "servicios backend" simulados en paralelo (Catálogo, Reseñas,
   Anuncios). Si Reseñas o Anuncios fallan, el catálogo se sigue
   mostrando con normalidad.
2. **Caché en memoria encapsulada por clausuras** — al filtrar por
   categoría dos veces seguidas, la segunda responde al instante desde
   un objeto privado (closure), sin volver a disparar la promesa
   simulada.

## 📁 Estructura del proyecto

```
catalogo-esm/
├── tsconfig.json          ← strict, noImplicitAny, noEmitOnError (todos true)
├── package.json
├── index.html              ← carga js/main.js (el JS ya COMPILADO)
├── css/estilos.css
├── src/                     ← código fuente TypeScript (esto es lo que se edita)
│   ├── main.ts               ← punto de entrada (composition root)
│   ├── dtos/                 ← forma CRUDA de cada respuesta de red (campos opcionales)
│   │   ├── PeliculaRawDTO.ts
│   │   ├── ResenasRawDTO.ts
│   │   ├── AnunciosRawDTO.ts
│   │   └── PosterRawDTO.ts
│   ├── entities/              ← forma SANEADA de cada entidad de dominio
│   │   ├── Movie.ts
│   │   ├── Series.ts
│   │   ├── Documentary.ts
│   │   ├── ResumenResenas.ts
│   │   └── AnuncioPromocional.ts
│   ├── mappers/                ← adaptadores puros: DTO crudo → entidad saneada
│   │   ├── peliculaMapper.ts     (usa Partial, Pick, Omit)
│   │   ├── resenasMapper.ts
│   │   ├── anuncioMapper.ts
│   │   └── posterMapper.ts
│   ├── repository/
│   │   ├── DataCatalogManager.ts       ← Generic Repository
│   │   └── demoRepositorioGenerico.ts  ← demo con Movie + Series + Documentary
│   ├── services/
│   │   ├── backendSimulado.ts    ← 3 endpoints ficticios + corrupción aleatoria
│   │   ├── orquestador.ts        ← Promise.allSettled
│   │   └── posterService.ts      ← imágenes reales (Wikipedia REST API)
│   ├── cache/
│   │   └── filtroCache.ts        ← closures + caché
│   └── ui/
│       ├── idioma.ts, render.ts, modal.ts, notificaciones.ts, sprockets.ts
└── js/                       ← salida COMPILADA (generada por "npm run build", no se edita a mano)
```

## ▶️ Cómo ejecutarlo

### 1. Instala las dependencias (solo TypeScript, como devDependency)
```bash
cd catalogo-esm
npm install
```

### 2. Compila TypeScript → JavaScript
```bash
npm run build
```
Esto corre `tsc`, que lee `tsconfig.json`, valida todo el código fuente
en `/src` bajo las reglas estrictas, y escribe el JavaScript resultante
en `/js`. Si hay **cualquier** error de tipos, `noEmitOnError: true`
hace que **no se genere ningún archivo** — es imposible correr código
que no pasó la validación estricta.

> El proyecto ya viene con `/js` pre-compilado, así que también puedes
> saltarte este paso y servirlo directo. Solo tienes que compilar de
> nuevo si modificas algo dentro de `/src`.

### 3. Sirve el proyecto (los módulos ESM necesitan HTTP, no `file://`)

**Opción A — VS Code:** extensión "Live Server" → clic en "Go Live".

**Opción B — Node:** `npx serve catalogo-esm`

**Opción C — Python:**
```bash
python3 -m http.server 8000
```

**Opción D — Docker:**
```bash
docker build -t catalogo-esm .
docker run --rm -p 8080:80 catalogo-esm
```
(el `Dockerfile` sirve el `/js` ya compilado; si cambiaste `/src`, corre
`npm run build` **antes** de `docker build`)

Luego abre `http://localhost:<puerto>`.

### Modo watch (opcional, para desarrollar)
```bash
npm run watch
```
Recompila automáticamente cada vez que guardas un archivo `.ts`.

## 🧩 Cómo encajan las piezas (DTO → Mapper → Entity)

1. `backendSimulado.ts` devuelve **DTOs crudos** (`PeliculaRawDTO`,
   etc.) — nunca entidades de dominio. A propósito, ~15% de las
   películas que "llegan por red" tienen un campo al azar en `null`,
   simulando un payload corrupto real.
2. `orquestador.ts` recibe esos DTOs crudos y los pasa por el
   **mapper** correspondiente (`mapearPeliculas`, `mapearResenas`,
   `mapearAnuncio`) antes de devolver el resultado.
3. Los **mappers** (`/src/mappers`) son funciones puras: reciben un
   DTO potencialmente incompleto y devuelven una entidad 100% saneada,
   rellenando cualquier campo ausente con un valor de negocio por
   defecto. Usan:
   - `Partial<Pick<Movie, ...>>` para definir qué campos se pueden
     actualizar parcialmente sin tocar el resto.
   - `Omit<Movie, "id">` para expresar "todos los datos de una
     película nueva, menos el id" sin duplicar la interfaz a mano.
4. La UI (`/src/ui`) **nunca** ve un DTO crudo — solo entidades ya
   saneadas (`Movie`, `ResumenResenas`, `AnuncioPromocional`).

## 🗄️ Generic Repository — `DataCatalogManager<T>`

`src/repository/DataCatalogManager.ts` define:

```ts
class DataCatalogManager<T extends { id: string | number }> {
  agregar(item: T): void
  agregarTodos(items: T[]): void
  obtenerPorId(id: T["id"]): T | undefined
  todos(): T[]
  filtrar(predicado: (item: T) => boolean): T[]
  actualizar(id: T["id"], cambios: Partial<T>): T | undefined
  eliminar(id: T["id"]): boolean
  crearYAgregar(datos: Omit<T, "id">, id: T["id"]): T
}
```

Es la **misma clase**, sin ninguna duplicación, la que gestiona:
- `DataCatalogManager<Movie>` — el catálogo real de la app
- `DataCatalogManager<Series>` — datos de demostración
- `DataCatalogManager<Documentary>` — datos de demostración

`src/repository/demoRepositorioGenerico.ts` instancia las tres y
demuestra el filtrado polimórfico + una actualización parcial. Se
expone en consola como `window.demoRepositorioGenerico()`.

## 🎬 Guía para el screencast (máx. 5 min)

1. **Muestra `tsconfig.json`** y señala las tres directivas obligatorias
   (`strict`, `noImplicitAny`, `noEmitOnError`), todas en `true`.

2. **Corre `npm run build` en vivo** con la terminal abierta — muestra
   que termina sin errores. Si quieres provocar un error a propósito
   para la demo, comenta cualquier línea de un archivo en `/src` (por
   ejemplo, borra un `return` de una función que debe devolver algo) y
   vuelve a correr `npm run build`: verás el error de tipos en rojo en
   la terminal, y que **no se regenera** el `.js` correspondiente
   (`noEmitOnError`). Deshaz el cambio después.

3. **Muestra la estructura `/dtos`, `/mappers`, `/entities`** en el
   editor. Abre `peliculaMapper.ts` y señala el uso de `Partial`,
   `Pick` y `Omit`.

4. **Abre la consola del navegador** y corre:
   ```js
   demoRepositorioGenerico()
   ```
   Verás cómo la misma clase `DataCatalogManager` gestiona `Movie`,
   `Series` y `Documentary` con filtrado polimórfico y una
   actualización parcial (`Partial<T>`), todo tipado.

5. **Señala los banners visuales** de Reseñas y Anuncios (igual que
   antes), y explica desde consola el fallo de `Promise.allSettled`:
   ```js
   controlSimulacion.forzarFalloResenas = true
   recargarServicios()
   ```
   > ⚠️ No recargues la página después de fijar `controlSimulacion` —
   > eso reinicia todo el JS y pierdes el valor forzado.
   > `recargarServicios()` vuelve a disparar `Promise.allSettled` sin
   > recargar nada.

6. **Demuestra la caché por closures**:
   ```js
   filtrador.categoriasEnCache()
   ```
   Haz clic en **"Acción"** (verás el log `[Backend] Solicitando...`
   con ~700ms de espera), cambia de categoría, y **vuelve a "Acción"**
   — esta vez el log dirá `[Caché] "Acción" servida desde memoria —
   0ms`, sin el delay.

7. Cierra mostrando que el resto de la app (buscador, favoritos,
   modal, switch de idioma) sigue funcionando con normalidad.

## ⚠️ Nota importante sobre la API de pósters

`posterService.ts` usa la **Wikipedia REST Summary API**
(`en.wikipedia.org/api/rest_v1/page/summary/`) — no requiere clave ni
login, y Wikimedia la diseñó explícitamente para ser consumida desde
el navegador de sitios de terceros (CORS habilitado por diseño, a
diferencia de la "Action API" que se usó en una versión anterior).

**No pude verificar en un 100% que funcione desde tu red** — el
entorno donde desarrollé este proyecto bloquea peticiones salientes a
dominios externos como parte de sus propias restricciones de
sandboxing, así que cualquier prueba mía contra `wikipedia.org` falla
por esa razón, no por CORS real. Pruébalo en tu máquina con internet
sin restricciones. Si por algún motivo no carga, el diseño ya
contempla ese caso: cada película simplemente muestra su póster
ilustrado (gradiente + ícono), sin romper nada más de la app.

## 🖥️ Referencia rápida — comandos de consola

| Comando | Qué hace |
|---|---|
| `controlSimulacion.forzarFalloResenas = true` | Fuerza que Reseñas falle en el próximo `recargarServicios()` |
| `controlSimulacion.forzarFalloAnuncios = true` | Fuerza que Anuncios falle en el próximo `recargarServicios()` |
| `recargarServicios()` | Vuelve a disparar `Promise.allSettled` **sin recargar la página** |
| `filtrador.categoriasEnCache()` | Categorías ya guardadas en la caché por closures |
| `demoRepositorioGenerico()` | Corre la demo del Generic Repository con Movie/Series/Documentary |

## Notas

- Los favoritos y las cachés viven en memoria (se reinician al
  recargar la página); el laboratorio no pide persistencia en
  disco/`localStorage`.
- `node_modules/` no viene incluido en la entrega — se regenera con
  `npm install` (solo contiene `typescript` como devDependency).
