/**
 * Módulo puramente decorativo: pinta los agujeros de la tira de
 * película usada como borde superior/inferior del layout.
 */

export function pintarSprockets(id, cantidad = 24) {
  const cont = document.getElementById(id);
  if (!cont) return;
  for (let i = 0; i < cantidad; i++) {
    const span = document.createElement("span");
    cont.appendChild(span);
  }
}
