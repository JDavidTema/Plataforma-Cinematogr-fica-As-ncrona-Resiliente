export function pintarSprockets(id, cantidad = 24) {
    const cont = document.getElementById(id);
    if (!cont)
        return;
    for (let i = 0; i < cantidad; i++) {
        cont.appendChild(document.createElement("span"));
    }
}
