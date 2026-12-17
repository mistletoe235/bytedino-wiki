## 1. Conecta el panel y enciende todas las luces

Un **panel LED RGB NeoPixel** reúne decenas de pequeños LED capaces de mezclar rojo, verde y azul para formar casi cualquier color, y además permite controlar cada uno por separado.

**Conexión y preparación**: Primero apaga ByteDino. El panel LED RGB incluido es una **matriz de 6 × 8 (48 LED, ordenados de izquierda a derecha y de arriba abajo)**. Conecta su cable de 4 pines al puerto de expansión del robot (en el ejemplo la señal va a **SCL**), enciéndelo y conéctalo a MicroBlocks.

Abre la categoría **Módulos ByteDino** a la izquierda, saca el bloque de configuración de la tira LED, escribe `48` y su línea de señal (`SCL`), y haz clic una vez para aplicar la configuración:

![Configura cantidad y señal](block:lights/1)

Después conecta el bloque de color al **botón A** y el de apagar al **botón B**. Al elegir el color, **empieza con un tono oscuro** (como un verde tenue): 48 LED RGB al máximo brillo deslumbran bastante y gastan la batería muy rápido. Pulsa A para encender todo el panel y comprueba si el último LED también se enciende (si solo se iluminan los primeros, revisa el número total que pusiste). Luego pulsa B para apagarlo.

![A enciende el panel](block:lights/2)

![B lo apaga](block:lights/3)

Si quieres hacer una señal que se encienda durante un segundo y se apague sola, solo tienes que añadir un bloque `esperar 1000 milisegundos` y otro de apagado debajo del bloque de color del botón A.

Si el panel no se enciende en absoluto, revisa el cable y prueba a cambiar `SCL` por `SDA` en el bloque de configuración (y, cuando uses la biblioteca NeoPixel más abajo, cambia el pin `16` por `17`).

[Panel completo](project:lights)

## 2. Controla cada LED por separado con NeoPixel

Los bloques de **Módulos ByteDino** sirven para encender o apagar todo el panel a la vez. Si quieres **encender un solo LED** o crear animaciones de luces en movimiento, necesitas la biblioteca **NeoPixel**.

Los dos proyectos de ejemplo al final ya traen NeoPixel cargada. Si empiezas desde un proyecto en blanco, haz clic en **Añadir Biblioteca** abajo a la izquierda, busca **NeoPixel** y añádela.

Una vez añadida, deja a un lado los bloques anteriores y usa el bloque **conectar NeoPixel** para indicar cuántos LED hay y qué pin usan (en el puerto de expansión de ByteDino, **SCL es el pin 16** y **SDA es el pin 17**, por eso el ejemplo usa `48` y `16`). La biblioteca NeoPixel guarda su propia lista interna con el color de cada LED, así que conviene conectarla y limpiarla antes de cada prueba.

Ahora haz una luz que recorra el panel LED a LED: primero cambia el `48` del bucle por un `1` (y cambia temporalmente la espera de `80` ms a `1000` ms para distinguirlo con calma) y ejecútalo una vez para ver dónde empieza el **LED 1**. Luego vuelve a poner `48` y `80` ms y ejecútalo otra vez. El programa enciende el LED `i`, espera 80 ms y lo pone en **negro** (en el selector de color, baja el brillo al mínimo: para un LED, negro significa apagado): verás el punto luminoso recorrer la matriz de 6 × 8 de izquierda a derecha y de arriba abajo.

![Enciende y apaga cada LED](block:lights-run/1)

## 3. Haz que rojo, verde y azul corran en fila

En vez de encender y apagar LED uno a uno con un bucle, la biblioteca NeoPixel incluye un bloque muy práctico para **rotar NeoPixel**. Pintamos los LED 1, 2 y 3 de rojo, verde y azul, y en cada paso desplazamos toda la lista de colores `1` posición: el color del LED 1 pasa al 2, el del 2 pasa al 3, y el que llega al final (el 48) da la vuelta y reaparece automáticamente en el LED 1.

![Gira los tres colores](block:lights-run/2)

Dentro del bucle **`por siempre`**, los tres colores recorren los 48 LED sin detenerse una vuelta tras otra (pulsa el botón rojo de detener en el editor cuando quieras parar). Prueba a cambiar `1` por `-1` (toda la fila marchará hacia atrás) o por `2` (saltará de dos en dos y correrá el doble de rápido).

[Recorridos de uno y varios colores](project:lights-run)

## 4. Cambia el color sin mover las luces con un degradado arcoíris

También puedes dejar las luces quietas y hacer que sus colores fluyan suavemente como un arcoíris. Para eso usamos el **tono (Hue)**. Imagina todos los colores del arcoíris unidos en una rueda de `360°`: empiezas en el rojo (`0°`), pasas por naranja, amarillo, verde, cian, azul y violeta, y al completar los `360°` regresas al rojo sin ningún salto.

En el siguiente programa recorremos los **48 LED del panel** (`para i de 1 a 48`): pintamos cada LED de rojo tenue y desplazamos su tono en `i × 5°` (el LED 1 se desplaza `5°`, el 2 `10°`, el 3 `15°`… hasta completar toda la matriz), de modo que el panel entero forma al instante un gran arcoíris. Después, dentro de un bucle **`por siempre`**, avanzamos el tono de todos los LED `10°` cada 100 milisegundos para que los colores fluyan de forma continua sin detenerse.

![Degradado arcoíris continuo en los 48 LED](block:lights-hue/1)

Si reduces la espera de `100` a `50` milisegundos, el cambio de colores avanzará el doble de rápido.

[Degradado arcoíris en todo el panel](project:lights-hue)

## Reto: Haz que las luces respondan a la posición del robot

Coloca ByteDino sobre el [tapete de posicionamiento](lesson:map) de la lección 07 y convierte el panel en una barra de progreso móvil: enciende un LED más cada vez que la coordenada `X` del robot aumente en 50. Cuando retroceda y `X` disminuya, acuérdate de limpiar el panel o poner en negro los LED sobrantes para que la barra se encoja con suavidad al moverlo.
