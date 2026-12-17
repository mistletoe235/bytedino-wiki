## 1. ¿Por qué la luz y la música no empiezan a la vez?

¿Recuerdas el [punto en movimiento](lesson:pixels) de la lección 04? El punto da 5 pasos de 300 milisegundos cada uno, es decir, **1500 milisegundos** en total. Vamos a acompañarlo con tres notas (`do`, `mi`, `sol`) de 500 milisegundos cada una, que también suman **1500 milisegundos**.

Une los dos tramos en una sola pila (al principio ajusta el volumen en `5`), deja el robot sobre la mesa y pulsa brevemente el **botón B**. Fíjate bien: ¿dónde está el punto luminoso cuando suena la primera nota?

![Pulsa B para recorrer cinco casillas y después tocar tres notas](block:broadcast/1)

¡La música no arranca hasta que se apaga la última luz! Eso pasa porque una misma pila siempre se ejecuta **en orden de arriba abajo**: el bucle tiene que terminar por completo antes de que les toque el turno a las notas. Aunque pongas las notas encima del bucle, solo cambiaría el orden: primero sonaría toda la música y después empezaría a moverse la luz.

Deja intacta esta pila del botón B; enseguida la usaremos para comparar.

## 2. Usa un «mensaje» como señal de salida para arrancar dos pilas a la vez

En una carrera, un solo disparo de salida hace que todos los corredores salgan al mismo instante. En MicroBlocks, esa señal que avisa a varias pilas a la vez se llama **enviar mensaje** (o difusión).

Abre **Control** a la izquierda y busca el bloque sombrero **al recibir**, que espera en la línea de salida. En la paleta en español suele aparecer por defecto **adelante!**, mientras que las imágenes y el proyecto de referencia usan **go!** (con signo de exclamación al final). Si montas las pilas a mano, escribe **go!** en los tres bloques de mensajes para que todo coincida.

### Primer corredor: el punto en movimiento

En una zona libre del área de trabajo, crea una pila aparte debajo de `al recibir go!` con el bloque de borrar pantalla y el bucle de luces (sin unirla a la pila de B).

![Al recibir go! recorre el punto luminoso](block:broadcast/2)

### Segundo corredor: la música

Arrastra otro sombrero `al recibir go!` y coloca debajo solo las tres notas. Ahora las dos pilas esperan tranquilamente la misma señal dentro del mismo ByteDino.

![Al recibir go! toca do, mi y sol](block:broadcast/3)

### La señal de salida: el botón A

Por último, saca de **Control** el bloque **enviar mensaje** y ponlo debajo del botón A (ajustando primero el volumen a `5`, igual que en B).

![Pulsa A para ajustar el volumen y enviar go!](block:broadcast/4)

Ahora tienes cuatro pilas independientes en pantalla. Pulsa brevemente **B**, espera unos 3 segundos a que terminen luz y música, y luego pulsa brevemente **A** para comparar:

| Qué botón pulsas | Al sonar la primera nota | Tiempo total |
| --- | --- | --- |
| B (en secuencia) | El punto ya terminó su recorrido | Unos 3 s |
| A (en paralelo con mensaje) | Acaba de encenderse el primer punto | Unos 1,5 s |

Al pulsar A se lanza una sola señal `go!`; las dos pilas la reciben a la vez y se ponen en marcha sin esperarse entre sí. A esto se le llama **ejecución en paralelo**.

## 3. Dos pequeños experimentos para dominar los mensajes

- **¿Qué pasa si el nombre no coincide?** Cambia a `hi` solo el nombre del bloque que recibe la música, dejando `go!` en los otros dos. Al pulsar A, solo se moverá la luz y la música no sonará nada: el mensaje tiene que coincidir letra por letra (¡incluido el signo de exclamación!). Al terminar, vuelve a poner `go!`.
- **¿Qué pasa si cada pila tarda distinto?** Cambia la espera del bucle de luz a `600 milisegundos` y vuelve a pulsar A. Las dos pilas siguen saliendo juntas, pero la música acaba en 1,5 segundos mientras la luz sigue avanzando despacio hasta los 3 segundos: el mensaje solo coordina la **salida**, después cada pila va a su ritmo.

[Pulsa B para ejecutar en secuencia y A para empezar a la vez](project:broadcast)

## Reto: El camión de helados musical

Los camiones de helados ponen música mientras avanzan por la calle para avisar a todos de que ya llegan: si la melodía sonara solo después de que pasara el camión, nadie saldría a tiempo a pedir su helado.

Sustituye ahora el punto luminoso por el [avance con tiempo](lesson:motion) de la lección 06 (velocidad `30` durante `600 milisegundos`) y acompáñalo con dos notas de `300 milisegundos` cada una, para que la música termine justo cuando se detiene el robot. Abre un proyecto en blanco, monta estas tres pilas, coloca ByteDino en un suelo despejado y pulsa brevemente el **botón A**:

![Al recibir go! avanza a velocidad 30 durante 600 milisegundos](block:broadcast-truck/1)

![Al recibir go! toca dos notas de 300 milisegundos cada una](block:broadcast-truck/2)

![Pulsa A para enviar la misma señal a las ruedas y a la música](block:broadcast-truck/3)

Si quieres mejorar aún más tu camión de helados, añade una **tercera** pila `al recibir go!` que haga parpadear una luz llamativa en la matriz LED de 5 × 5 mientras suena la música y el robot avanza: ¡tres tareas en paralelo a la vez! Y si cambias las dos notas por tres notas iguales manteniendo el mismo tiempo de marcha, pon `200 milisegundos` en cada nota.

[El camión de helados musical](project:broadcast-truck)

### Extra: control remoto con el teclado mediante mensajes

Los mensajes no solo sirven dentro del robot: haz clic en el icono de engranaje de la barra superior de MicroBlocks y activa **Eventos de teclado** (al marcarlo, pulsar `w`, `a`, `s`, `d`, soltarlas como `w-up`, o pulsar `j`/`k` envía automáticamente el mensaje correspondiente). Con unos cuantos bloques `al recibir`, el teclado de tu ordenador se convierte en un mando en directo para conducir ByteDino y abrir o cerrar la pinza.

{{photo:keyboard-events-es.png|Activa «Eventos de teclado» en el menú de ajustes de MicroBlocks para enviar mensajes con el teclado}}

{{video:keyboard-control.mp4|Demostración: control en directo del robot y la pinza con mensajes de teclado w/a/s/d/j/k}}

Control de movimiento (`w` avanzar, `s` retroceder, `a` izquierda, `d` derecha):

![Al recibir w, avanza](block:broadcast-keyboard/1)

![Al recibir s, retrocede](block:broadcast-keyboard/2)

![Al recibir a, gira a la izquierda](block:broadcast-keyboard/3)

![Al recibir d, gira a la derecha](block:broadcast-keyboard/4)

Frenado al soltar la tecla (`w-up`, `s-up`, `a-up`, `d-up`):

![Al recibir w-up, frena](block:broadcast-keyboard/5)

![Al recibir s-up, frena](block:broadcast-keyboard/6)

![Al recibir a-up, frena](block:broadcast-keyboard/7)

![Al recibir d-up, frena](block:broadcast-keyboard/8)

Control de la pinza (`j` abrir, `k` cerrar):

![Al recibir j, abre la pinza](block:broadcast-keyboard/9)

![Al recibir k, cierra la pinza](block:broadcast-keyboard/10)

[Control remoto por teclado con mensajes](project:broadcast-keyboard)
