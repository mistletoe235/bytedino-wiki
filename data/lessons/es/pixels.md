## 1. Dibuja una sonrisa en la cuadrícula de 5 × 5

Además de sus ojos de píxeles, la pantalla de ByteDino puede convertirse en un pequeño panel de luces de 5 filas por 5 columnas (25 casillas en total) para que dibujes tus propias figuras y animaciones.

Conecta tu ByteDino, abre **Pantalla LED** a la izquierda, arrastra el bloque de dibujo al área de trabajo y haz clic en su parte azul para ejecutarlo (o arrastra directamente la imagen de abajo al editor).

![Dibuja una sonrisa en la cuadrícula de cinco por cinco](block:pixels-first/1)

Prueba a hacer clic en las casillas del bloque: si una está encendida se apaga, y si está apagada se enciende. Baja una casilla las dos puntas de la boca y vuelve a ejecutarlo: ¡tu sonrisa se convierte al instante en una cara triste! Si quieres dejar la pantalla limpia, haz clic en el bloque de borrar pantalla para apagar todas las luces.

![Borra todo el dibujo](block:pixels-first/2)

## 2. Conoce las coordenadas y borra solo un punto

Para que una luz se mueva, necesitamos decir con precisión *qué* casilla se enciende y *cuál* se apaga. En una cuadrícula de 5 × 5, cada casilla tiene una dirección de dos números:
- **x** indica la columna contando de izquierda a derecha (del `1` al `5`);
- **y** indica la fila contando de arriba abajo (del `1` al `5`).

Así, la esquina superior izquierda es `(1, 1)` y el centro exacto es `(3, 3)`. Ejecuta el bloque de abajo y comprueba que se enciende la columna 1, fila 3.

![Enciende la columna 1 de la fila 3](block:pixels-first/3)

Ahora cambia `x` a `2` y ejecútalo otra vez. Verás las dos luces de la columna 1 y la columna 2 encendidas al mismo tiempo. Si usas el bloque de borrar pantalla desaparecerán las dos; pero si solo quieres apagar la de la izquierda, usa el bloque de apagar un punto para apagar únicamente `(1, 3)`.

![Apaga solo el punto de la columna 1 y la fila 3](block:pixels-first/4)

¡Ya solo queda encendida la de la derecha! Cuando «enciendes la siguiente casilla y apagas la anterior» lo bastante rápido, a nuestros ojos les parece que un mismo punto luminoso ha saltado hacia la derecha.

## 3. Haz que el punto dé dos pasos solo

Junta esas acciones en una sola pila: borra la pantalla, enciende `(1, 3)`, espera 300 milisegundos, apaga `(1, 3)` y enseguida enciende `(2, 3)`, espera 300 milisegundos y apaga `(2, 3)`. Saca el bloque de espera de **Control** e intenta montarlo tú primero.

![Borra la pantalla y enciende y apaga los dos primeros puntos durante 300 milisegundos cada uno](block:pixels-first/5)

Haz clic arriba de la pila para ejecutarla. ¿Va demasiado rápido? Cambia los dos `300` por `1000` para ver un paso por segundo. También puedes sacar el primer bloque de apagar punto y volver a probar para descubrir por qué el punto deja un rastro luminoso detrás.

[Dibujar, borrar y dar dos pasos](project:pixels-first)

## 4. Usa un bucle para cruzar de izquierda a derecha

Si quisieras que el punto viajara desde la columna 1 hasta la 5 como antes, tendrías que repetir 5 grupos (15 bloques en total): demasiado largo y fácil de equivocarse. Si te fijas bien, todos los grupos hacen exactamente lo mismo y **solo cambia el número de columna: 1, 2, 3, 4 y 5**.

Ve a **Control** y arrastra el bucle con contador `i` hasta `5`. A diferencia del bloque sencillo `repetir` de la lección 02, este incluye un ayudante automático `i` que cuenta las vueltas por ti (sin tener que crear ninguna variable): en la primera vuelta vale `1`, en la segunda vale `2`, y así hasta llegar a `5`.

Mete dentro del bucle un solo grupo de «encender → esperar 300 milisegundos → apagar». Luego arrastra la `i` naranja desde la cabecera del bucle hasta la casilla `x` del bloque de encender. **No te preocupes, al arrastrar `i` se crea una copia automática**, así que arrástrala una segunda vez a la casilla `x` del bloque de apagar y deja las dos `y` en `3`.

![Pulsa A para mover un punto de izquierda a derecha con un bucle](block:pixels/1)

Coloca el bloque de borrar pantalla fuera del bucle y pon encima el sombrero `al pulsar botón A`. Cuando termine la sincronización, pulsa el **botón A** y verás deslizarse un punto de luz suavemente de izquierda a derecha. Como en cada vuelta se enciende y se apaga usando la misma `i`, no queda ningún rastro.

## Reto: Añade un regreso a toda velocidad

Ahora haz que el **botón A** lleve el punto de izquierda a derecha y el **botón B** lo traiga de vuelta de derecha a izquierda al doble de velocidad (esperando solo `150` milisegundos en cada paso).

En el regreso, `i` sigue contando de `1` a `5`, pero necesitamos que la columna `x` vaya al revés: `5, 4, 3, 2, 1`. Mira esta tabla para encontrar el truco:

| Contador del bucle i | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| x de ida | 1 | 2 | 3 | 4 | 5 |
| x de vuelta | 5 | 4 | 3 | 2 | 1 |

Cada pareja suma exactamente **6**, así que la columna de vuelta es **6 − i**. Busca el bloque de resta en **Operadores**, monta `6 - i` y pon una copia en la casilla `x` tanto del bloque de encender como del bloque de apagar (cambia los dos, o te quedará una línea encendida en la pantalla).

![Pulsa B para volver de derecha a izquierda con pasos de 150 milisegundos](block:pixels/2)

Pulsa A para verlo avanzar hacia la derecha y, cuando termine, pulsa B para verlo regresar disparado. Si quieres que la ida y la vuelta tengan colores distintos, haz clic en el **icono del engranaje** arriba en el editor para activar el «modo avanzado»: en **Pantalla LED** aparecerá el bloque para **fijar el color de la pantalla**. Colócalo justo después de borrar la pantalla en cada pila y elige dos colores distintos (luego puedes volver a hacer clic en el engranaje para regresar al modo normal).

[Ida con A y vuelta con B](project:pixels)
