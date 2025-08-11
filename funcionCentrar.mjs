export function funcionCentrar(texto, ancho){
    const espacios = ancho - texto.length;
    const izquierda = Math.floor(espacios / 2);
    const derecha = espacios - izquierda;
    return ' '.repeat(izquierda) + texto + ' '.repeat(derecha);
}