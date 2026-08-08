export function pintarSprockets(id: string, cantidad = 24): void {
  const cont = document.getElementById(id);
  if (!cont) return;
  for (let i = 0; i < cantidad; i++) {
    cont.appendChild(document.createElement("span"));
  }
}
