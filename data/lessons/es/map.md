## 1. Conoce las coordenadas y la orientación del tapete

Extiende un **tapete de posicionamiento de dinosaurios ByteDino** de 300 × 200 bien plano en el suelo (dispones de 4 tapetes temáticos de dinosaurios y 4 tapetes clásicos CoMaps, todos con la misma cuadrícula de 300 × 200; aquí usaremos el laberinto de dinosaurios n.º 2). Sobre su superficie hay impresos unos códigos de puntos casi invisibles a simple vista; cuando la cámara inferior de ByteDino pasa por encima, sabe al instante dónde está y hacia dónde mira.

Primero fíjate bien en el sistema de coordenadas del tapete: la esquina superior izquierda es `(0, 0)`, la **X** crece hacia la derecha y **la Y crece hacia abajo**. Ojo: el eje Y va al revés que en clase de matemáticas (donde sube hacia arriba), así que no lo leas al revés. Las líneas discontinuas están cada 50 unidades, de modo que si avanzas dos cuadros a la derecha y uno hacia abajo desde la esquina superior izquierda, llegas al cruce `(100, 50)`.

{{maze}}

Coloca el robot cerca de `(100, 50)` con la cámara inferior centrada sobre el cruce. En **ByteDino**, a la izquierda, haz clic en el bloque de comprobar si está **en el tapete**: el bocadillo debe devolver `true` (verdadero) para confirmar que lee el código. Si sigue devolviendo `false` (falso), revisa que el robot no esté pisando el borde blanco (una hoja impresa normal no lleva códigos y no permite posicionarse).

![Comprueba la detección del tapete](block:map/1)

A continuación haz clic, uno por uno, en **posición X**, **posición Y** y **orientación**. Los dos primeros números deberían acercarse a `100` y `50`. Prueba a girar el robot en el sitio: verás que X e Y casi no cambian, mientras que la orientación no deja de variar.

![Posición X](block:map/2)

![Posición Y](block:map/3)

![Orientación](block:map/4)

En este tapete del laberinto, la orientación aumenta en **sentido antihorario** de 0° a 360°. Aquí tienes las cuatro direcciones básicas para no liarte al girar:

| Hacia dónde mira el robot | Lectura de orientación |
| --- | --- |
| Hacia abajo (parte inferior del mapa) | 0° |
| Hacia la derecha (lado derecho del mapa) | 90° |
| Hacia arriba (parte superior del mapa) | 180° |
| Hacia la izquierda (lado izquierdo del mapa) | 270° |

Prueba ahora a orientar el robot hacia el lado derecho del mapa y vuelve a hacer clic en «orientación» para comprobar si se acerca a `90`. Más adelante (sección 4 y reto) usaremos bloques de giro; antes, estos dos vídeos breves te muestran cómo gira ByteDino hasta el ángulo fijo `0°` y cómo apunta hacia el origen `(0, 0)`:

{{video:map-heading0.mp4|Demostración: giro hasta el ángulo fijo 0°}}

{{video:map-origin.mp4|Demostración: apuntando hacia el origen del mapa (0, 0)}}

## 2. Haz que el robot «diga» su posición en directo

En **Salida**, a la izquierda, busca **decir 123** y haz clic. Junto al bloque aparecerá un bocadillo de texto con `123` —ojo: «decir» muestra un bocadillo en el editor, no lo lee en voz alta por el altavoz.

![Observa el bocadillo](block:map/5)

Haz clic en el triangulito a la derecha de «decir» para abrir dos huecos más y coloca dentro **posición X**, **posición Y** y **orientación**. Rodéalo con un bucle **`por siempre`** y una espera de `150 milisegundos`. Dale a ejecutar y desliza el robot hacia la derecha con la mano intentando no girarlo: verás en el bocadillo cómo X sube sin parar mientras Y y el ángulo apenas se mueven (pulsa el botón rojo de detener en el editor cuando quieras parar).

![Lee las coordenadas de forma continua](block:map/6)

## 3. Observa los cambios con la gráfica de datos

Cambia el bloque «decir» por **graficar** (también en **Salida**) y abre la ventana **Gráfica** en la parte superior del editor. Ejecuta el programa, desplaza primero el robot en horizontal y luego gíralo sobre sí mismo.

![Grafica las tres lecturas a la vez](block:map/7)

Fíjate bien en lo que representa la gráfica: **no** dibuja el recorrido del robot visto desde arriba, sino **tres líneas que muestran cómo cambian los valores con el paso del tiempo** (el eje horizontal cuenta cada lectura): **las líneas roja, verde y azul** corresponden respectivamente a X, Y y la orientación. Por eso, al deslizarlo a la derecha, solo sube en diagonal la línea roja (X); al girarlo en el sitio, la que cambia es la línea azul (la orientación).

[Coordenadas, orientación y gráficas](project:map)

## 4. Traza un cuadrado más preciso con el tapete

En la lección anterior, al girar por tiempo, los errores se iban acumulando. Ahora, con el tapete, ByteDino puede usar **mover una distancia** y **girar un ángulo** (ambos en **ByteDino**) para trazar un cuadrado.

Busca una zona despejada en el centro del tapete y orienta el robot hacia abajo (0°). En el primer método, avanza `50` unidades del tapete (justo un cuadro de la cuadrícula discontinua) y luego gira `90°` a la izquierda desde su orientación actual (imagina que vas dentro del robot conduciendo: si miras hacia abajo y giras a la izquierda, quedas mirando a la derecha del mapa, 90°). Conviene poner primero `1` repetición para probar un lado y una esquina, y cuando salga bien volver a poner `4`:

![Gira 90° desde la orientación actual en cada esquina](block:map-square/1)

El segundo método evita ese problema: usa el bloque de **girar hasta el ángulo** para apuntar directamente a las cuatro orientaciones fijas `0°`, `90°`, `180°` y `270°`. Así, aunque el primer lado se desvíe un poco, el siguiente se alinea de nuevo con los 90°, 180° o 270° reales y el error no se va sumando. Anota las coordenadas finales de las dos pruebas y compara cuál acaba más cerca de la salida.

![Apunta a cuatro orientaciones fijas](block:map-square/2)

[Dos formas de trazar un cuadrado](project:map-square)

## Reto: Sal del laberinto

En **ByteDino** hay otro bloque comodísimo: **ir a X _ Y _ velocidad _**. Le das unas coordenadas de destino y el robot calcula solo hacia dónde girar y conduce hasta allí.

Recorre primero el laberinto con el dedo y apunta las coordenadas `(X, Y)` de cada esquina. Coloca el robot cerca de la salida, prueba primero con un solo bloque de «ir a X, Y» para comprobar que llega sin problemas a la primera esquina y luego ve añadiendo los demás puntos uno a uno. Estos 11 puntos corresponden al tapete de dinosaurios de ByteDino que ves en el vídeo (misma cuadrícula de 300 × 200, 50 unidades por cuadro): parte de `(25, 125)`, pasa por los tres puntos de ámbar y llega a `HOME (275, 25)` (si tu tapete tiene un dibujo distinto, cambia las coordenadas por las tuyas):

![Recorre 11 puntos de paso hasta llegar a HOME](block:map-maze/1)

{{video:map-maze.mp4|Demostración: recorriendo el laberinto del tapete de posicionamiento punto por punto}}

Si al girar el robot pasa demasiado pegado a las paredes y las roza, baja un poco la velocidad o usa primero «apuntar hacia X, Y» antes de cada esquina para encarar el siguiente punto antes de avanzar: irá mucho más estable.

[Ejemplo de ruta del laberinto](project:map-maze)

### Extra: pulsa A para grabar puntos y B para repetir la ruta

Con el tapete de posicionamiento ni siquiera tienes que escribir las coordenadas a mano (este extra adelanta listas y mensajes de la lección 09; puedes abrir directamente el proyecto de ejemplo de abajo para probarlo): coloca ByteDino en cada punto de paso y **pulsa el botón A** para guardar `(X, Y)` en las listas `list_x` y `list_y` (la pantalla muestra el número de puntos y suenan dos tonos de aviso). Cuando termines, devuelve ByteDino a la salida y **pulsa el botón B** para que recorra automáticamente todos los puntos grabados en orden (la lista se vacía al terminar, así que vuelve a pulsar A cuando quieras grabar una ruta nueva).

{{video:map-replay.mp4|Demostración: grabación de puntos con el botón A y repetición automática con el botón B}}

![Pulsa A para guardar X e Y y enviar el aviso](block:map-replay/1)

![Muestra el número de puntos grabados y emite dos tonos](block:map-replay/2)

![Pulsa B para recorrer en orden todos los puntos guardados](block:map-replay/3)

[Repetición de ruta](project:map-replay)
