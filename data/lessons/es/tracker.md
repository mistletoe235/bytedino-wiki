## 1. ¿Qué sensor está viendo la línea negra?

Los robots de transporte de las fábricas siguen cintas en el suelo gracias al **seguimiento óptico de líneas**. En la parte inferior del módulo siguelíneas hay 5 sensores infrarrojos en fila. Cada uno emite luz infrarroja hacia el suelo y mide cuánta rebota: el papel blanco mate refleja mucha luz y la tinta negra la absorbe, así que el módulo sabe exactamente qué sensores pisan la línea. (Evita el papel brillante, porque los reflejos fuertes confunden las lecturas.)

**Conexión y montaje**: apaga primero ByteDino, instala el módulo siguelíneas de 5 canales, enchufa el cable de 4 pines y luego enciende el robot y conéctalo a MicroBlocks. Con la cara sonriente mirando hacia ti, los sensores del 1 al 5 van de izquierda a derecha. Imprime una de las pistas en papel A4 mate o dibuja tú mismo una línea negra de 1,5–2 cm de ancho con un rotulador grueso sobre papel blanco.

{{tracks}}

Coloca el sensor 3 (el del centro) justo sobre la línea negra, abre **Módulos ByteDino** a la izquierda y haz clic en el bloque **sensor 3 detecta negro**: debería devolver `true` (verdadero). Muévelo al fondo blanco y prueba **sensor 3 detecta blanco**. Si ambos devuelven **`false` (falso) a la vez**, significa únicamente que el módulo no está conectado o que falló la lectura: revisa el cable de 4 pines.

![¿Está el sensor 3 en negro?](block:tracker/1)

![¿Está el sensor 3 en blanco?](block:tracker/2)

Ahora vamos a ver los 5 sensores en directo en la pantalla del robot. Pulsa el **botón A**: el programa entra en un bucle **`por siempre`** que recorre `i` de 1 a 5 y enciende o apaga el punto de la columna `i` de la matriz 5 × 5 según si ese sensor pisa negro. Sujeta el robot con la mano y deslízalo despacio de lado sobre la línea: verás cómo el punto de luz barre la pantalla en tiempo real como un escáner (si la línea es ancha, se encenderán dos puntos vecinos a la vez).

![Representa cinco lecturas en cinco puntos](block:tracker/3)

**Comprueba el orden de izquierda a derecha**: recuerda que, **con la cara sonriente mirando hacia ti, los sensores del 1 al 5 van de izquierda a derecha**. Coloca solo el sensor 1 sobre la línea negra y comprueba que se enciende la columna 1 en la pantalla; el programa de seguimiento siguiente usa ese mismo orden del 1 al 5.

[Cinco sensores sobre la línea](project:tracker)

## 2. Si la línea se va a la izquierda, ¿qué rueda debe ir más despacio?

Imagina que dos de tus dedos son la rueda izquierda y la derecha del robot, y hazlos avanzar siguiendo la línea. Si la línea negra queda a la izquierda del morro, significa que **el robot se ha desviado a la derecha** y debe girar de vuelta hacia la izquierda: pasos cortos con la rueda izquierda y pasos largos con la derecha, y el morro vuelve a la línea. Cuanto más se haya desviado (cuando la detectan los sensores exteriores 1 o 5), mayor tiene que ser la diferencia de velocidad entre ruedas para cerrar más el giro:

{{steer}}

## 3. ¿Por qué comprobar primero los sensores de los extremos?

Imagina que los sensores 1 y 2 pisan la línea negra a la vez: el robot ya se ha salido bastante. Si el programa comprobara primero el 2, solo haría un giro suave y se saldría de la curva. Por eso al pulsar el **botón A** el bucle **`por siempre`** evalúa una cadena nativa **`si / si no, si / si no`** en el orden exacto de prioridad:
1. **Frenado de seguridad**: si detecta **todo negro** (los 5 sensores sobre una línea de meta o un cruce) o **todo blanco** (los 5 sensores fuera de la pista), frena al instante.
2. **Sensores exteriores (`1` y `5`)**: si pisa el **1**, fija las ruedas en `10 / 40` (giro cerrado a la izquierda); si pisa el **5**, en `40 / 10` (giro cerrado a la derecha).
3. **Sensores intermedios (`2` y `4`)**: si pisa el **2**, fija las ruedas en `20 / 40` (giro suave a la izquierda); si pisa el **4**, en `40 / 20` (giro suave a la derecha).
4. **Sensor central (`3`)**: si pisa el **3**, avanza recto a `40 / 40`.
5. **En cualquier otro caso (`si no`)**: frena al instante (parada segura si ningún sensor detecta negro o si el módulo pierde conexión).

![Sigue la línea de forma continua comprobando primero los extremos](block:tracker-drive/1)

**Prueba paso a paso**: coloca la pista en un suelo despejado, sitúa el sensor central sobre la línea negra y pulsa el **botón A**. El robot corregirá su rumbo de forma continua sin detenerse; para pararlo, levántalo de la pista (al leer todo blanco frenará al instante) o pulsa el botón rojo de detener en el editor. Si en la primera prueba te parece demasiado rápido, reduce proporcionalmente las velocidades (por ejemplo, de `40` a `25`).

## Reto: Domina pistas más difíciles

1. **Completa distintos circuitos**: prueba el programa sobre un rectángulo redondeado, un círculo y una pista en S. Observa en qué curva se desvía más de la línea: ese punto te dirá qué ajuste de velocidad necesitas.
2. **Ataca curvas cerradas y ángulos rectos**: si se sale de la línea en las curvas más cerradas, ajusta dos cosas por orden: primero reduce un poco la velocidad base (por ejemplo, baja `40` a `30` en todas las ramas) para que tenga más margen de reacción; si sigue saliéndose, aumenta la diferencia entre ruedas en los sensores exteriores `1` y `5` (por ejemplo, baja la rueda interior de `10` a `0` o incluso un suave retroceso de `-10`). Cambia un solo valor cada vez para ver cuál mejora de verdad el giro.

[Corrige el rumbo](project:tracker-drive)
