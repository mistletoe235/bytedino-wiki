## 1. Lee los números de tecla en el tapete musical

Además del tapete del laberinto, ByteDino puede convertir un **tapete musical** en un teclado que se toca deslizando el robot. Funciona con la misma cámara inferior, solo que en cada tecla, en vez de coordenadas, hay impreso un **ID de tarjeta**. Lo mejor es que esos números (del `60` al `84`) coinciden justo con los **números de nota MIDI** que vimos en la [lección de música](lesson:music): `60` es do central, `61` es do sostenido, `62` es re, y cada +1 sube un semitono.

Extiende el tapete musical bien plano y coloca la cámara inferior del robot en el centro de una tecla. En **ByteDino**, a la izquierda, haz clic en **ID de tarjeta** y mira qué número aparece en el bocadillo; cambia a otra tecla y vuelve a hacer clic. Si el número salta al pisar el borde, acerca el robot al centro de la tecla.

![Lee el número de tecla](block:music-map/1)

Busca primero las teclas `60` (do), `64` (mi) y `67` (sol). Si tu tapete musical tiene otro rango de números, anota antes tu propia tabla de equivalencias.

Ahora vamos a usar el botón A para que suene una nota cada vez que lo pulsas. Usamos una variable local `key` (tecla) para guardar el ID de tarjeta recién leído. Para evitar que el robot haga ruidos raros al salir del teclado y leer un número no válido, añadimos un bloque `si` de **Control** con una comprobación de rango (`y` en **Operadores**): solo cuando `key ≥ 60` **y** `key ≤ 84` le pasamos la nota al bloque `tocar tecla MIDI` de **Tonos**.

![Pulsa A para tocar una nota](block:music-map/2)

Prueba a recorrer las teclas pulsando A en `60, 60, 67, 67, 69, 69, 67`: ¿la reconoces? ¡Es la primera frase de *Estrellita, ¿dónde estás?*! Eso sí, tener que pulsar A en cada tecla —y que cada nota dure siempre 300 milisegundos— todavía no resulta muy cómodo para tocar.

[Toca con el botón](project:music-map)

## 2. Reto avanzado: desliza el robot y toca sin parar

Para que el robot suene automáticamente al deslizarse por las teclas, mantenga la nota mientras te quedas quieto sobre ella y calle al instante cuando sales del teclado, cambiamos a **iniciar tecla MIDI** (que suena sin límite de tiempo) y **detener tono**, ambos en **Tonos**. Al principio del bloque **`al empezar`** también bajamos el volumen de efectos de sonido al `5 %` y metemos la lectura dentro de un bucle **`por siempre`**.

Pero aquí hay un detalle clave: el programa lee la tecla debajo del robot cada `10 milisegundos`. Si ByteDino se queda quieto en la tecla `60`, volver a ejecutar «iniciar tecla MIDI 60» cada 10 milisegundos cortaría la nota una y otra vez, produciendo un sonido entrecortado.

Para evitarlo, creamos otra variable llamada `last` (anterior): imagínala como una nota en un papel que recuerda en qué tecla estabas **justo antes** (al principio la ponemos en `-1`, que no pertenece a ninguna tecla). Cada vez que leemos un nuevo `key`, **solo cambiamos el sonido cuando `key ≠ last`** (es decir, cuando pasas a una tecla nueva; si sigues en la misma, no repite el ataque):

- **Paso 1 (acabas de ponerlo en la tecla 60)**: `key` vale `60` y `last` vale `-1`, son distintos → detiene cualquier sonido anterior, comprueba que `60` está en el rango válido, empieza a tocar `60` y actualiza `last` a `60`.
- **Paso 2 (sigues quieto en la tecla 60)**: `key` vale `60` y `last` también vale `60`, son iguales → no hace nada, y la nota `60` sigue sonando limpia y continua.
- **Paso 3 (sales fuera de las teclas)**: `key` pasa a un valor no válido (por ejemplo `0`) mientras `last` sigue en `60`, son distintos → detiene el tono al momento, se queda en silencio porque `key` no está entre 60 y 84, y actualiza `last` con el valor actual.

![Cambia de nota solo cuando varía el número de tecla](block:music-slide/1)

{{video:music-mat.mp4|Demostración: tocando melodías en el tapete musical (activa el sonido para escucharlo)}}

Pulsa el botón verde de inicio (o ejecuta el bloque **`al empezar`**) y desliza suavemente el robot de `60` a `64`. Haz una pausa para escuchar la nota sostenida y luego sácalo del teclado para comprobar que se silencia al instante (si las ruedas rozan mucho con la mesa, sujeta ligeramente el cuerpo sin alejar la cámara inferior del tapete). Como usa **`al empezar`** y **`por siempre`**, seguirá sonando sin límite de tiempo mientras juegas —incluso sin estar conectado al ordenador tras encender el robot— hasta que lo detengas o lo apagues.

## Reto: Recuerda la melodía que acabas de tocar

1. **Mira el número en directo**: añade un bloque `decir key` junto a «iniciar tecla MIDI». Al deslizar el robot podrás ver el número en el bocadillo de la pantalla mientras escuchas la nota, ideal para detectar si alguna tecla se saltó.
2. **Construye una mini grabadora**: si quieres que ByteDino recuerde la melodía que acabas de tocar y la repita solo, crea en **Datos** una lista vacía llamada `notes` (notas). Cada vez que entre en una tecla válida nueva (`60 ≤ key ≤ 84`), usa **añadir a la lista** para guardar `key`. Luego añade otro bloque con el **botón A** que recorra `notes` y reproduzca cada número con `tocar tecla MIDI` (puedes vaciar la lista con el botón B antes de grabar una nueva). Piensa un momento: con este truco de «grabar solo cuando cambia la tecla», si quieres grabar dos `60` seguidos (como los dos primeros do de *Estrellita*), ¿qué tendrá que hacer tu mano entre un `60` y el otro?

[Desliza para tocar y deja de sonar al salir del teclado](project:music-slide)
