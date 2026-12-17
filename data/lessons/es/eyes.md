## 1. Cambia de expresión con los botones del robot

En la lección anterior tenías que pulsar en el editor cada vez que querías ejecutar el programa. Pero ByteDino ya tiene los **botones A y B** en su cuerpo: si asignas las expresiones a esos botones, podrás alegrar a tu dinosaurio o mandarlo a dormir sin siquiera tocar el ordenador ni la tableta.

En **Control** a la izquierda, busca el bloque `al pulsar botón A`. Su parte superior es redondeada, así que no se puede encajar nada encima: va arriba de la pila como un sombrero. A estos bloques se les llama **bloques sombrero** y sirven para esperar a que ocurra un evento (como pulsar un botón); en cuanto sucede, ejecutan automáticamente todo lo que cuelga debajo.

Primero, une unos ojos de píxeles **alegres** al botón A:

![Despierta con A](block:eyes/1)

Arrastra otro bloque sombrero igual, cambia la letra a **B** con el triangulito y añade debajo unos ojos de **sueño**. Deja las dos pilas separadas en el área de trabajo; no hace falta unirlas.

![Duerme con B](block:eyes/2)

Cuando termine la sincronización, pulsa brevemente el **botón B** del robot y el dinosaurio se pondrá soñoliento; pulsa el **botón A** y se espabilará al instante. Puedes alternarlos tú mismo o pedirle a un amigo que grite «¡Despierta!» y «¡A dormir!» para ver lo rápido que reaccionas.

## 2. Cambia el color de los ojos y añade un parpadeo

Los ojos del dinosaurio no solo cambian de gesto: también pueden cambiar de color y parpadear. En **ByteDino** a la izquierda, busca el bloque para **fijar el color de los ojos**, arrástralo al área de trabajo, haz clic en el cuadrito de color para elegir uno que te guste y haz clic en el bloque para ejecutarlo.

![Elige el color de ojos](block:eyes/3)

Ahora pulsa A y B para cambiar de expresión: verás que cambia la forma de los ojos, pero el color que elegiste se mantiene igual. Si quieres que el dinosaurio tenga los ojos verdes al estar despierto y azules cuando tiene sueño, basta con añadir un bloque de color **encima** del bloque de ojos en cada una de las dos pilas.

Dentro de **ByteDino** también encontrarás el bloque de **parpadear**. Haz clic en él mientras el dinosaurio está despierto y verás un parpadeo natural. Si quieres que parpadee dos veces seguidas, coloca un bloque `esperar 500 milisegundos` entre ambos parpadeos para darle tiempo a completar el movimiento.

![Parpadea una vez](block:eyes/4)

[Ojos con botones](project:eyes)

## Reto: Dirige el corto «El dinosaurio se despierta»

Ahora junta secuencia, pausas, cambio de color, expresiones y sonido para dirigir una pequeña historia al amanecer:
1. Empieza con sueño y los ojos cerrados durante 1 segundo;
2. Cambia el color de los ojos a verde agua y ábrelos de golpe con cara de **sorpresa**;
3. Suelta un rugido para animarse y termina con una sonrisa **alegre**.

Usarás dos bloques nuevos de **ByteDino**: **fijar volumen** (conviene empezar en `5` para que suene suave) y **reproducir rugido de dinosaurio y esperar**. «Y esperar» significa que el robot deja sonar el rugido completo antes de pasar al bloque **alegre** de abajo, así que primero ruge y después sonríe.

Coloca el robot en la mesa, un poco alejado de tus oídos. Antes de empezar, abre un proyecto vacío o borra la pila anterior del botón A para que no se mezcle con esta; luego monta esta pila (o arrastra la imagen directamente al editor) y pulsa el **botón A** para ver tu primer cortometraje. También puedes mover el bloque **alegre** delante del rugido y comprobar cómo cambia el ritmo de la historia.

![Sueño, sorpresa, rugido y sonrisa](block:eyes-wake/1)

[Despierta, dinosaurio](project:eyes-wake)
