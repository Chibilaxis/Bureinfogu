# Casos de prueba

## Formulario «Enviar una obra»

| # | Caso | Entrada | Resultado esperado | Resultado observado |
|---|------|---------|--------------------|---------------------|
| 1 | Vacío | Todos los campos en blanco y pulsar «Agregar a la galería» | Mensajes bajo nombre, artista, categoría y técnica; no se agrega nada | Aparecen «Escribe el nombre de la obra.», «Escribe tu nombre o seudónimo.», «Elige una de las categorías de la lista.» y «Escribe la técnica o el estilo.», más «Hay campos por corregir. Revisa los mensajes en rojo.». No se agrega nada |
| 2 | Inválido | Nombre «Ab», artista «X», técnica «Pi», enlace «hola» | Mensajes que digan qué corregir | «El nombre es muy corto. Usa al menos 3 caracteres.», «El nombre es muy corto. Usa al menos 2 caracteres.», «Usa al menos 3 caracteres, por ejemplo «Acuarela».» y «El enlace no es válido. Debe empezar por http:// o https://.» |
| 3 | Válido | Nombre «Obra de prueba», artista «Tester», categoría «Pixel art», técnica «Acuarela», sin imagen | Se agrega la obra y se avisa que es una simulación | La galería pasa de 19 a 20 obras y aparece «Simulación: tu obra se agregó a la galería de esta página, pero no se envió a ningún servidor y desaparecerá al recargar.» |
| 4 | Repetido | Mismos nombre y artista del caso 3 | Se rechaza con un mensaje y no se agrega | «Esa obra de ese artista ya está en la galería. Cambia el nombre.» La galería se queda en 20 obras |
| 5 | Texto con HTML | Descripción `<b>hola</b>` | Se muestra como texto, sin formato | En el detalle de la obra se ve el texto literal `<b>hola</b>`, sin negrita |

## Galería

| # | Caso | Entrada | Resultado esperado | Resultado observado |
|---|------|---------|--------------------|---------------------|
| 6 | Buscador | Escribir «pixel» en «Buscar» | Solo obras relacionadas | Quedan 3 obras («Ciudad de 16 colores», «Faro en bucle» y «Café a las 3 a.m.») y el contador dice «Mostrando 3 de 19 obras.» |
| 7 | Filtros combinados | Categoría «Pixel art» y texto «café» | Solo lo que cumple ambos | Solo queda «Café a las 3 a.m.»; el contador dice «Mostrando 1 de 19 obras.» |
| 8 | Sin resultados | Buscar «zzzz» | Mensaje de que nada coincide | Aparece «Ninguna obra coincide. Cambia la búsqueda o usa «Limpiar filtros».» y el contador dice «Mostrando 0 de 19 obras.». «Limpiar filtros» vuelve a mostrar las 19 |
| 9 | Detalle y perfil | Tocar una tarjeta y luego el nombre del artista | Se abre el detalle y luego el perfil | Se abre el detalle de «Marea de neón»; al tocar el artista se abre el perfil de Arce con «Obras (4)» y sus 4 obras |
| 10 | Imagen rota | Obra con un enlace que no carga (por ejemplo, sin internet) | Se muestra la portada generada | Todas las tarjetas muestran la portada generada por código y la página sigue funcionando |

## Pantallas y tema

| # | Caso | Resultado esperado | Resultado observado |
|---|------|--------------------|---------------------|
| 11 | 375 px | Sin desplazamiento horizontal; menú y galería legibles | Sin desplazamiento horizontal; el menú pasa a dos líneas y la galería queda en 2 columnas |
| 12 | 1280 px | Mosaico de varias columnas | La galería se ve en 5 columnas de tarjetas con distintas alturas |
| 13 | Modo oscuro | Todo legible al cambiar | El botón pasa de «Modo oscuro» a «Modo claro» y el fondo, los textos y las tarjetas cambian de color |

## Validación del W3C

- HTML (validator.w3.org): sin errores 
- CSS (jigsaw.w3.org/css-validator): sin errores 

