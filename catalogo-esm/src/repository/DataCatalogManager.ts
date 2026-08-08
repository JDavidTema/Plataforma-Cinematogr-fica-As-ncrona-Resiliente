/**
 * Repositorio genérico en memoria. Puede gestionar CUALQUIER entidad
 * cuya forma incluya un `id: string | number` — `Movie`, `Series`,
 * `Documentary`, o cualquier otra que aparezca a futuro — sin
 * duplicar una sola línea de lógica de almacenamiento/búsqueda.
 *
 * `T extends { id: string | number }` es la restricción genérica:
 * el compilador RECHAZA cualquier tipo que no tenga esa forma mínima,
 * y a la vez preserva el tipo exacto de `T` en cada retorno (no hay
 * `any` en ningún método público).
 */
export class DataCatalogManager<T extends { id: string | number }> {
  private coleccion: Map<T["id"], T> = new Map();

  /** Da de alta o reemplaza un solo elemento. */
  agregar(item: T): void {
    this.coleccion.set(item.id, item);
  }

  /** Da de alta varios elementos de una vez. */
  agregarTodos(items: T[]): void {
    for (const item of items) this.agregar(item);
  }

  /** Búsqueda directa por id — retorno totalmente tipado como `T | undefined`. */
  obtenerPorId(id: T["id"]): T | undefined {
    return this.coleccion.get(id);
  }

  /** Snapshot de todos los elementos, tipado como `T[]`. */
  todos(): T[] {
    return Array.from(this.coleccion.values());
  }

  /**
   * Búsqueda polimórfica: recibe un predicado sobre `T` y retorna
   * `T[]` — funciona igual de bien para `Movie`, `Series` o
   * `Documentary` sin que el repositorio necesite saber cuál es cuál.
   */
  filtrar(predicado: (item: T) => boolean): T[] {
    return this.todos().filter(predicado);
  }

  /** Actualización parcial seleccionando solo los campos que cambiaron. */
  actualizar(id: T["id"], cambios: Partial<T>): T | undefined {
    const existente = this.coleccion.get(id);
    if (!existente) return undefined;
    const actualizado: T = { ...existente, ...cambios };
    this.coleccion.set(id, actualizado);
    return actualizado;
  }

  eliminar(id: T["id"]): boolean {
    return this.coleccion.delete(id);
  }

  limpiar(): void {
    this.coleccion.clear();
  }

  get total(): number {
    return this.coleccion.size;
  }

  /**
   * Crea una entidad completa a partir de sus datos (sin `id`, vía
   * `Omit<T, "id">`) más un `id` explícito, y la agrega al catálogo.
   * Útil cuando el `id` lo asigna el propio repositorio/servicio y no
   * viene en el payload de entrada.
   */
  crearYAgregar(datos: Omit<T, "id">, id: T["id"]): T {
    const item = { ...datos, id } as T;
    this.agregar(item);
    return item;
  }
}
