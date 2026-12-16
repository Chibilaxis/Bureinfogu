# Bitácora de depuración

## Error 1 · las obras con enlace de imagen se veían como portadas generadas

- **Síntoma: qué esperabas:** Ver la imagen del enlace que puse en cada obra.

- **Síntoma: qué observaste:** En algunas obras (las que no tenían descripción) se veía el dibujo generado por código, aunque el enlace estaba bien.

- **Pasos para reproducir:**

    1. Abrir index.html en el navegador. Las obras que no tenían descripción en app.js se ven como dibujos geométricos en vez de la imagen.
    2. Abrir una de esas obras. En el detalle, el texto de la descripción dice «[object Object]».
    3. Abrir DevTools con F12 e ir a Elements. Al inspeccionar la tarjeta, lo que tiene dentro es un <.svg>, no un <.img>.
    4. Ir a Console y escribir obras[5].imagen y luego obras[5].descripcion.

- **Mensaje o evidencia antes:** En Console, obras[5].imagen devuelve undefined.
obras[5].descripcion devuelve un objeto con el enlace dentro, {imagen: 'https://...'}, en vez de un texto.
En Elements, la tarjeta contiene <svg ...> y no <.img src="...">.

- **Hipótesis:** Obra(...) recibe sus datos en orden fijo y el penúltimo es la descripción. Al omitirla, el bloque { imagen: ... } quedó en la posición de la descripción.

- **Cambio realizado:** Agregar "" como descripción antes del bloque { imagen: ... } en cada obra afectada.

- **Evidencia después:** En Console, obras[5].imagen devuelve la dirección de la imagen.
En Elements, la tarjeta ahora contiene un <.img src="...">.
En el detalle ya no sale «[object Object]».
En Network, filtrando por «Img», las imágenes aparecen con estado 200.

- **Caso que confirma la corrección:** Recargué y las imágenes aparecieron; en Console obras[5].imagen ya devolvía el enlace.
