## 1. Los dos secretos del sonido: altura y duración

En esta lección vamos a convertir a ByteDino en un pequeño teclado electrónico. Coloca el robot en la mesa, lejos de tus oídos; abre **ByteDino** a la izquierda y haz clic en **fijar volumen** con el valor `5` para que suene suave y agradable.

![Volumen de efectos en 5](block:music/1)

Después abre **Tonos** a la izquierda, arrastra el bloque de tocar una frecuencia de `261` durante `500` milisegundos y haz clic para escucharlo. El sonido nace de la vibración: `261` significa unas 261 vibraciones por segundo (hercios) y decide lo agudo o grave que suena; `500` milisegundos (medio segundo) decide cuánto tiempo dura esa nota.

![Toca 261 Hz durante medio segundo](block:music/2)

Comprueba tú mismo qué hace cada número: cambia `261` por `523` y haz clic otra vez —el sonido se vuelve claramente más agudo (¡justo una octava más arriba!). Luego cambia `500` por `1000`: la nota suena igual de alta, pero ahora dura un segundo entero. Si quieres dejar un silencio entre dos notas, basta con insertar un bloque de espera en medio.

En **Tonos** también hay un bloque para iniciar un tono sin duración que suena sin parar. Si te ocurre eso, haz clic en **detener tono** para silenciarlo al instante.

![Detener tono](block:music/3)

## 2. Tres formas de escribir una melodía: frecuencia, notas y MIDI

Aprenderse de memoria la frecuencia de cada nota es demasiado complicado, así que MicroBlocks ofrece formas más cómodas de escribir música. Usa esta tabla para relacionar las notas `do re mi fa sol la si` con sus letras `C D E F G A B`:

{{notes}}

En **Tonos**, busca el bloque de **tocar nota** y elige `c`, `e` y `g` (es decir, do, mi y sol). En MicroBlocks, el número de **octava** indica el registro: la **`octava 0`** es el registro medio estándar (Do central ≈ 262 Hz, MIDI 60), la **`octava 1`** es una octava más aguda (523 Hz) y la **`octava -1`** es una octava más grave.

En la pila de abajo usamos la **`octava 0`** (correspondiente al do, mi y sol de la tabla) y alargamos el último `g` a `400` milisegundos para dar un final más firme. Móntala y pulsa brevemente el **botón A** para escuchar el resultado (también puedes probar a cambiar la octava a `1` o `-1` para oír cómo sube o baja el registro):

![Pulsa A para tocar do, mi y sol](block:music/4)

La tercera forma son los **números MIDI**, que numeran en orden todas las teclas blancas y negras de un piano: el do central es `60`, la tecla negra siguiente (do sostenido) es `61`, re es `62`… Cada vez que sumas `1` subes un semitono, y 12 pasos forman una octava completa.

Con el bucle contador de la lección 04, haz que `i` cuente de `1` a `8` y toque `59 + i` en cada vuelta. ¿Por qué `59 + i` en vez de `60 + i`? Porque `i` empieza en `1`: en la primera vuelta `59 + 1 = 60` (justo el do central), en la segunda da `61`, y así hasta `59 + 8 = 67`. Pulsa el **botón B** y oirás una melodía que sube peldaño a peldaño como una escalera: como pasa también por las teclas negras, suena mucho más pegadita que el do-re-mi habitual.

![Pulsa B para subir por semitonos](block:music/5)

[Frecuencias, notas y MIDI](project:music)

## 3. Controla el ritmo con una variable: *Fray Santiago*

Tararea el comienzo de *Fray Santiago* (*Martinillo*): `do re mi do, do re mi do`. Las dos frases son idénticas, así que con un bloque **repetir 2** te ahorras la mitad de los bloques.

¿Y si luego quieres tocar toda la canción al doble de velocidad? Cambiar la duración de cada nota una por una sería muy pesado. Para eso existen las **variables**: imagina una cajita con etiqueta que guarda un número; en cualquier lugar del programa donde necesites ese número, basta con leer lo que hay dentro de la cajita.

Abre **Variables** a la izquierda, arrastra un bloque de **variable local**, llámala `beat` (pulso) y dale el valor `300`. Igual que hiciste con `i` en la lección 04, arrastra `beat` dentro de la casilla de duración de cada nota:

![Una variable beat controla cuatro notas](block:music-beat/1)

Ahora cambia el `300` de arriba por `150` y verás que toda la melodía va al doble de velocidad al instante. Después prueba a añadir la segunda frase `mi fa sol`: las dos primeras notas duran un pulso (`beat`) y el último `sol` dura dos pulsos —saca el bloque de multiplicación de **Operadores** y coloca `beat × 2` en su duración.

## Reto: Toca *Estrellita* entera

La pila de abajo ya trae montada la primera frase de *Estrellita*: `do do sol sol la la sol` (`c c g g a a g`, con el último `g` de dos pulsos, puesto aquí en `400` milisegundos). Si quieres poder cambiar la velocidad de toda la canción con un solo número, **conviene cambiar desde el principio las duraciones por `beat` y `beat × 2`** para no tener que editarlas una por una después.

![Primera frase de Estrellita](block:music-beat/2)

Ahora sigue construyendo para completar toda la canción:
- **Frase 2:** `f f e e d d c` (el último `c` dura dos pulsos)
- **Frase 3:** `g g f f e e d` (el último `d` dura dos pulsos)
- **Frase 4:** repite la frase 3
- **Frases 5 y 6:** repite la frase 1 y la frase 2 para terminar la canción.

[Dos comienzos de canción](project:music-beat)
