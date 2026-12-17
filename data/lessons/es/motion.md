## 1. Recorre un lado recto

Con cuatro lados iguales puedes formar un cuadrado perfecto o un rombo inclinado: además de la longitud, **que cada esquina mida exactamente 90°** es igual de importante. En esta lección haremos unos pequeños experimentos para conocer bien cómo avanza, gira y frena ByteDino.

Busca una zona de suelo llana y despejada, pega un trocito de cinta de papel como línea de salida, dibuja una flecha para marcar hacia dónde mira el robot y ten una regla a mano. En cada prueba, coloca siempre el robot en la línea de salida mirando en la misma dirección.

Abre **ByteDino** a la izquierda y busca el bloque de movimiento con tiempo que termina en «milisegundos» (la velocidad va de `0` a `50`; cuanto mayor es el número, más rápido va). Pon la velocidad en `20` y el tiempo en `400`, comprueba que no hay obstáculos delante y haz clic para ejecutarlo:

![Avanza a velocidad 20 durante 400 milisegundos](block:motion/1)

Cuando el robot se detenga del todo, haz una marca justo debajo de su parte delantera y mide cuánto avanzó. Devuélvelo a la salida y repite el experimento con las pruebas ② y ③ de la tabla:

| Prueba | Velocidad | Tiempo (ms) | Distancia (cm) |
| --- | --- | --- | --- |
| ① | 20 | 400 | ____ |
| ② | 20 | 800 | ____ |
| ③ | 30 | 400 | ____ |

Compara ① y ②: la velocidad es la misma y solo se duplica el tiempo. Compara ① y ③: el tiempo es el mismo y solo aumenta la velocidad. En ciencia esto se llama **control de variables**: cambiar un solo dato cada vez para ver con claridad cómo influye en la distancia.

Si haces clic en el triangulito junto a «adelante», también puedes cambiar a «atrás». Antes de probar la marcha atrás, mira que no haya nada detrás y espera a que el robot esté completamente parado.

## 2. Mide el tiempo para girar un ángulo recto

Coloca una hoja de papel rectangular en el suelo y alinea la parte delantera del robot con uno de los bordes largos. El borde corto contiguo señala justo la dirección a la que debe mirar tras girar 90° a la izquierda.

![Gira a la izquierda a velocidad 20 durante 300 milisegundos](block:motion/2)

Haz clic en el bloque de giro con tiempo de arriba. Recuerda que **300 milisegundos es el tiempo de giro, no el ángulo**. Si se queda corto, aumenta un poco el tiempo; si se pasa, redúcelo. Ajusta de 20 en 20 o de 50 en 50 milisegundos, vuelve a alinearlo en cada intento y repite varias veces hasta anotar el tiempo que más se acerque a 90°: lo necesitarás al final para trazar el cuadrado.

## 3. ¿Qué diferencia hay entre dejar de impulsar y frenar?

Al montar en bici, dejar de pedalear (seguir rodando hasta detenerse por el rozamiento) y apretar los frenos (detenerse en seco) dejan distancias de frenado muy distintas. ByteDino también tiene esas dos formas de parar.

El bloque de movimiento con tiempo frena automáticamente al acabar. Para comparar los dos frenados, vamos a usar en **ByteDino** el bloque de **fijar velocidad de las ruedas** (acepta de `-50` a `50`: positivo hacia delante, negativo hacia atrás). Atención: este bloque no se detiene solo, así que **une siempre la espera y el bloque de parada antes de hacer clic para ejecutar**; si necesitas pararlo de emergencia, haz clic en el botón rojo de parada arriba a la derecha en el editor.

Primero pon ambas ruedas a velocidad `20` durante 400 milisegundos y luego corta la potencia dejando los **motores libres**. Cuando se detenga, haz una marca bajo la parte delantera:

![Ambas ruedas a velocidad 20 durante 400 milisegundos y luego motores libres](block:motion/3)

Devuelve el robot a la misma salida, cambia solo el último bloque por **frenar motores**, vuelve a ejecutarlo y haz una segunda marca:

![La misma velocidad y tiempo, terminando con freno de motores](block:motion/4)

En un suelo liso suele notarse que al dejar los motores libres el robot desliza un poco más, mientras que al frenar se detiene en seco. Si el suelo es rugoso, quizá las dos marcas queden muy juntas: anota tal cual lo que observes.

## 4. Traza una curva suave sin bloque de giro

Imagina a dos personas caminando hombro con hombro: la de la izquierda da pasos cortos y la de la derecha da pasos largos. Sin proponérselo, describirán una curva hacia la izquierda. Si damos velocidades distintas a la rueda izquierda y a la derecha, el robot también traza un arco suave (esto se llama **giro diferencial**):

![Rueda izquierda a 20 y derecha a 40 durante 600 milisegundos, luego frena](block:motion/5)

Ejecútalo y comprueba si gira a la izquierda: la rueda izquierda, más lenta, recorre el interior de la curva. Si intercambias `20` y `40`, la curva irá hacia la derecha; si subes el lado lento de `20` a `30`, la diferencia entre ruedas es menor y la curva sale más abierta y suave. Si mantienes dos velocidades distintas en las ruedas, ByteDino trazará un círculo continuo:

{{video:motion-circle.mp4|Demostración: trazando un círculo con velocidades distintas en cada rueda}}

[Rectas, giros y dos formas de parar](project:motion)

## Reto: Traza un cuadrado

Ahora junta «recorrer un lado recto» y «girar un ángulo recto»: avanzar → esperar 500 ms → girar a la izquierda → esperar 500 ms. Esa pausa de medio segundo tras cada acción sirve para que el robot se estabilice por completo y patine menos.

Primero cambia el `300` de la imagen por el tiempo de giro de 90° que mediste en la sección 2 y prueba un solo lado con una sola esquina. Cuando veas que gira bien, mete los cuatro bloques dentro de **repetir 4**. Comprueba que haya espacio libre alrededor y haz clic para ejecutar:

![Repite cuatro veces avanzar y girar a la izquierda, con una pausa de medio segundo tras cada acción](block:motion-square/1)

{{video:motion-square.mp4|Demostración: recorriendo un cuadrado con repetir 4}}

Al terminar los cuatro lados, observa si el robot volvió exactamente a la salida y sigue mirando hacia la flecha original. Aunque cada giro se desvíe solo 5° (por ejemplo, 85° en vez de 90°), en cuatro giros ya faltarán 20°: ese desajuste que va creciendo se llama **error acumulado**. En la próxima lección pondremos a ByteDino sobre el [tapete de posicionamiento](lesson:map) para ver cómo resuelve este problema leyendo sus coordenadas reales.

[Recorre un cuadrado](project:motion-square)
