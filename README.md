# Bureinfogu

Hecho por: Mateo Alexis Gallego Guisao

## El caso

### Persona usuaria

Camila, estudiante de diseño que busca referencias visuales y quiere mostrar su trabajo.

### Necesidad

Descubrir obras de varios estilos artísticos de forma rápida y poder proponer una obra propia.

### Las dos tareas

1. Encontrar obras: buscar por nombre, artista, categoría o técnica, combinar filtros, abrir el detalle de una obra y consultar el perfil de su artista.

2. Enviar una obra: llenar un formulario (nombre, artista, categoría, técnica, descripción y enlace de imagen) y ver la obra agregada a la galería. Es una simulación: no se envía a ningún servidor.

## Cómo abrir y usar la página

1. Descarga o clona el repositorio.
2. Abre index.html con doble clic en cualquier navegador. No necesita instalación ni servidor.
3. Necesitas conexión a internet para ver las imágenes de las obras.

# Para usarla:

Buscar: escribe en el cuadro «Buscar» o elige una categoría o técnica. Puedes combinarlos. «Limpiar filtros» los reinicia.
Ver una obra: toca una tarjeta. Desde el detalle puedes abrir el perfil del artista.
Artistas: en la sección «Artistas», toca un perfil.
Enviar una obra: ve a «Enviar una obra», llena el formulario y pulsa «Agregar a la galería».
Modo oscuro: botón en el menú superior.

## Capturas

![La página en el computador](capturas/PC.png)

![La página en el celular](capturas/Celular.png)

![La página en el celular, segunda vista](capturas/Celular2.png)

## Limitaciones conocidas

1. Las obras enviadas viven solo en la memoria de la página: al recargar desaparecen. No se usa localStorage.
2. No hay servidor ni base de datos, así que no se pueden recibir obras reales.
3. El formulario recibe un enlace a una imagen, no archivos.
4. Las imágenes vienen de sitios externos: si el sitio las bloquea, cambia el enlace o no hay internet, se muestra una portada generada por código.
4. El modo oscuro no se recuerda al recargar: se usa el del dispositivo.

## Estado de publicación

- No publicada. Para verla, sigue los pasos de «Cómo abrir y usar la página».

## Uso de IA

Usé IA (Claude) para la estructura inicial, diseño, modo oscuro, revisión. Revisé, probé y modifiqué el código: cambié las imágenes por mis propios enlaces y cambie textos.

Detalle en [IA.md](IA.md).

## Comprobación

- Casos de prueba: [PRUEBAS.md](PRUEBAS.md)
- Bitácora de depuración: [BITACORA.md](BITACORA.md)