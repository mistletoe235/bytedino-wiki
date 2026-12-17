## 1. ¿Por qué casi siempre sale una interrogación?

Con el **módulo de gestos PAJ7620**, puedes dirigir a ByteDino simplemente moviendo la mano en el aire, sin tocar ningún botón.

**Conexión y montaje**: apaga primero el robot, conecta el cable de 4 pines del módulo PAJ7620 y colócalo con la ventanilla del sensor orientada hacia donde vayas a mover la mano (por ejemplo, hacia delante o algo inclinada hacia arriba, dejando entre 5 y 15 cm libres). Pon el robot sobre una mesa normal (aparta el tapete de posicionamiento por ahora), enciéndelo y conéctalo a MicroBlocks.

Abre la categoría **Módulos ByteDino** a la izquierda y haz clic en el bloque de conexión del sensor de gestos. Si nada más encender devuelve `false` (falso), espera uno o dos segundos y vuelve a probar. Si sigue en falso, apaga el robot y comprueba que el conector esté bien encajado.

![Comprueba el sensor](block:gesture/1)

Ahora haz una pequeña prueba: pasa la mano por delante del sensor, detente y *después* haz clic en **leer gesto**. Lo más probable es que el bocadillo muestre un `?`.

![Lee un gesto](block:gesture/2)

¡Es porque un gesto dura apenas un instante! Cuando terminas de mover la mano y haces clic en el bloque, el gesto ya ha pasado; `?` significa «esta vez no se detectó ningún gesto». Para atraparlo bien, el robot tiene que **leer sin parar**, guardar cada lectura en la variable `g` y mostrarla con «decir» solo cuando `g` no sea `?`. Si no, el siguiente `?` borraría al instante la dirección que acabas de captar.

![Pulsa A para leer 30 veces y mostrar los gestos reconocidos](block:gesture/3)

Pulsa el **botón A** y, durante los 3 segundos en que el programa escucha sin parar, pasa la mano de izquierda a derecha frente al sensor y luego al revés (puedes hacerlo tú solo con una mano, sin pedir a nadie que haga clic). Si izquierda y derecha salen al revés de lo que esperabas, es porque **las direcciones se miden desde el punto de vista del propio sensor** (o el módulo está montado boca abajo). Fíate siempre de la palabra en inglés y en minúsculas que aparece en el bocadillo.

{{gestures}}

[Captura un gesto](project:gesture)

## 2. Dirige el robot moviendo la mano en el aire

Cuando sepas qué gesto da `left` y cuál da `right` (al comparar debes escribir exactamente las mismas palabras en minúsculas que salen en el bocadillo), coloca el robot en un suelo despejado, ejecuta el siguiente programa (si estás solo, puedes poner «al pulsar el botón A» arriba para dejar primero el robot en el suelo) y mueve la mano a izquierda o derecha delante del sensor:

![Gira 200 ms al detectar izquierda o derecha](block:gesture-turn/1)

Aquí hay un truco de programación muy importante: **lee el gesto una sola vez, guárdalo en `g` y usa esa misma `g` para comprobar tanto `left` como `right`**. Nunca pongas «leer gesto» directamente dentro de los dos `si`, porque cada lectura consume el gesto: después de comprobar si era `left`, la segunda lectura devolvería `?` y `right` no se activaría nunca.

Por seguridad, el programa de ejemplo gira 200 ms al detectar el primer `left` o `right` y ejecuta `salir del bucle` para detenerse (si no haces ningún gesto, termina solo tras 30 lecturas). Cuando ya le tengas el truco pillado, borra los dos `salir del bucle` y alarga el bucle exterior (o cámbialo por un bucle infinito) para mover la mano sin parar y dirigir a ByteDino como un mago.

## Reto: Un instrumento musical en el aire

Cambia los giros a izquierda y derecha por dos notas distintas —por ejemplo, `c` (do) y `e` (mi)— y añade otro `si` para que suene una tercera nota como `a` (la) cuando `g` sea `up` (también puedes sumar `down`, `forward` y `backward` para tener más notas). **No olvides quitar los bloques `salir del bucle`** para que cada gesto haga sonar una nota seguida sin tener que reiniciar el programa. Inventa una melodía corta para tocarla tú o reta a un amigo a seguir tus gestos.

[Gira con un gesto](project:gesture-turn)
