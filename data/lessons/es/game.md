## 1. Crea una primera versión de «pulsa B al ver la sonrisa»

En la última lección juntamos expresiones, botones, sonido, números aleatorios y cronómetro para crear tu propio **juego de reflejos**. Puedes jugar solo para batir tu récord o turnarte con un amigo para ver quién reacciona más rápido.

Empieza con un prototipo sencillo:
- El **botón A** lanza las rondas: el dinosaurio alterna entre cara de sueño (500 ms) y sonrisa feliz (500 ms), 4 rondas en total.
- El **botón B** es tu pulsador: en cuanto veas la sonrisa, pulsa B al instante para emitir un pitido corto.

![Alterna dos caras](block:game/1)

![Pulsa B para emitir un sonido](block:game/2)

Las reglas son muy fáciles: pulsar B durante la sonrisa suma 1 punto; pulsar con cara de sueño no da puntos; cada sonrisa cuenta una sola vez, hasta un máximo de 4 puntos. Puedes llevar la cuenta de cabeza o pedirle a un amigo que haga de árbitro.

Tras dos partidas descubrirás enseguida un gran fallo: como las dos caras duran siempre medio segundo fijo, basta con contar «un-dos, un-dos» y **puedes sacar puntuación perfecta con los ojos cerrados**. Así mides el ritmo, no tus reflejos.

[Juego con árbitro](project:game)

## 2. Añade tiempos aleatorios, control antitrampas y puntuación automática

Para convertirlo en un juego en el que no valga hacer trampas y al que puedas jugar solo en cualquier momento, vamos a mejorar el programa en tres pasos:

1. **Tiempo aleatorio + control con cronómetro**: cambia la espera con cara de sueño por `número aleatorio entre 500 y 1600` ms para que nadie pueda adivinar cuándo saltará la sonrisa. La sonrisa sigue durando 500 ms (medio segundo), pero aquí **no sirve un `esperar 500 milisegundos` normal**, porque mientras esta misma pila se queda detenida en la espera no puede comprobar al mismo tiempo si has pulsado B. En su lugar, **reiniciamos el cronómetro** y usamos `repetir hasta cronómetro ≥ 500`, revisando el botón B cada 10 ms durante ese medio segundo.
2. **Puntuación automática**: crea al inicio una variable local `score` a `0`. Al terminar las 4 rondas, borra la pantalla y muestra la puntuación final en la matriz del robot con **mostrar carácter** y en el bocadillo del editor con **decir**.
3. **Cierra dos trampas con `ready`**: ¿qué pasa si alguien mantiene B pulsado todo el rato o lo aporrea cinco veces en la misma sonrisa? Añadimos una variable booleana `ready` (que indica si todavía puedes puntuar en esta ronda):
   - Justo antes de que aparezca la sonrisa, guardamos en `ready` el resultado de `no (botón B pulsado)`: **`ready` solo es verdadero si tienes el dedo levantado**. Quien mantenga B pulsado antes de tiempo tendrá `ready` en falso y perderá esa ronda.
   - Durante los 500 ms de sonrisa, si `ready` es verdadero y pulsas B, sumamos 1 a `score` y **ponemos `ready` en falso al instante**, así que pulsar más veces en la misma sonrisa nunca suma doble.

![Pulsa A para cuatro rondas aleatorias](block:game-score/1)

Cuando tengas el programa listo, ponte en modo «probador de videojuegos» y haz tres pruebas:
- **Prueba 1**: no pulses B en toda la partida → al final debe marcar `0`.
- **Prueba 2**: mantén B pulsado desde el principio → el antitrampas actúa y debe marcar `0`.
- **Prueba 3**: pulsa B una vez cada vez que veas la sonrisa → comprueba que la puntuación en pantalla coincide exactamente con tus aciertos.

[Tiempo aleatorio y puntuación automática](project:game-score)

## Reto: Mejora tu juego de reflejos

Ya tienes la base funcionando; prueba a añadirle tus propios cambios:

1. **Modo difícil**: reduce el tiempo de la sonrisa (`cronómetro ≥ 500`) a `350` o incluso `250` ms, y añade un pitido agudo al acertar y un tono grave al fallar o quedarte sin tiempo.
2. **Estima tu tiempo de reacción**: el cronómetro se pone a cero justo cuando aparece la sonrisa y el bucle revisa el botón B cada 10 ms. Si muestras el valor del `cronómetro` con `decir` en el instante en que aciertas (o los sumas en una variable para sacar la media), podrás estimar tus reflejos en pasos de 10 ms.
3. **Sube de nivel el juego**:
   - Combina los aciertos con el movimiento: haz que ByteDino avance un pasito cada vez que aciertes y compite con dos robots para ver quién cruza antes la línea de meta.
   - Si tienes conectada la **pinza con servo** de la lección 10, haz que abra y cierre para celebrar cada punto, o que empuje un bloque cilíndrico impreso en 3D como marcador físico.

---

Has completado las 13 lecciones del curso. Ya manejas la pantalla, el sonido, el movimiento, el tapete, los mensajes y el control de tiempos; a partir de aquí puedes combinar los bloques como quieras para montar tus propios proyectos con ByteDino.
