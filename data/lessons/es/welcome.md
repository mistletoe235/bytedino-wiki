## 1. Elige unos ojos para tu pequeño dinosaurio

Con el robot conectado, vamos a escribir tu primer programa de verdad: hacer que un dinosaurio recién despierto cambie de expresión por sí solo.

{{screen}}

Haz clic en **ByteDino** a la izquierda del editor para ver una fila de bloques verdes en el centro. Arrastra el bloque de ojos de píxeles al área de trabajo de la derecha, haz clic en el triangulito para elegir **alegre** y haz clic sobre la parte verde del bloque para ejecutarlo. Mira la pantalla del robot: han vuelto sus ojos de píxeles, mirándote muy contento.

![Mostrar los ojos alegres](block:welcome/1)

Puedes abrir el desplegable varias veces más y probar expresiones como **sueño**, **sorpresa**, **enfado** o **tristeza** para ver cómo luce cada una. Pero hasta ahora tienes que hacer clic con el ratón cada vez que quieres cambiar de cara. ¿Y si hacemos que el dinosaurio se quede dormido solo al cabo de un momento?

## 2. ¿Por qué al juntar dos bloques solo se ve la segunda cara?

Arrastra otro bloque de ojos de píxeles, ponlo en **sueño**, encájalo debajo de **alegre** y haz clic en el bloque de arriba para ejecutarlos. Verás que la pantalla pasa casi al instante a **sueño**, sin darte tiempo a ver la cara **alegre**.

Esto pasa porque el robot ejecuta las órdenes rapidísimo: cuando dos instrucciones van pegadas, la primera cara dura menos de una milésima de segundo antes de que la segunda la tape. Para que nuestros ojos puedan ver el cambio, hace falta poner una pausa en medio.

Ve a la categoría **Control** a la izquierda, busca el bloque `esperar 500 milisegundos`, colócalo entre los dos bloques de ojos y cambia `500` por `1000` (1000 milisegundos son exactamente 1 segundo). También puedes arrastrar directamente la imagen de abajo al área de trabajo de MicroBlocks para probarla.

![Le entra sueño al cabo de un segundo](block:welcome/2)

Después de probarlo, cambia `1000` por `100` y luego por `2000` para comparar: con un número pequeño el cambio es tan rápido como un parpadeo, y con uno grande el dinosaurio se queda alegre mucho más tiempo.

## 3. Un paso más: tres siestas seguidas

Con lo anterior ya dominas las dos ideas más básicas de la programación: **ejecutar bloques en orden** y **esperar**. ¿Te animas con un primer adelanto de los **bucles**? Si quieres que el dinosaurio se despierte y vuelva a dormirse tres veces seguidas, no hace falta copiar los cuatro bloques tres veces. Busca en **Control** el bloque `repetir` con forma de pinza, pon `3` como número de repeticiones y mete dentro toda la secuencia: **alegre → esperar 500 milisegundos → sueño → esperar 500 milisegundos**.

![Alternar alegre y sueño tres veces](block:welcome/3)

Fíjate en que también pusimos un bloque `esperar 500 milisegundos` debajo de **sueño**. Al terminar cada vuelta del bucle, el programa salta enseguida al principio para mostrar **alegre**: si faltara esa segunda espera, la cara de **sueño** desaparecería en un instante y ni la verías.

Ahora cambia el ritmo para crear tu propia animación: por ejemplo, acorta la primera espera a `300` y alarga la segunda a `1200` para tener un dinosaurio perezoso que apenas abre los ojos y vuelve a caer rendido, o añade una cara de **sorpresa** dentro del bucle. Si haces algo que te guste, abre el menú de archivo arriba a la izquierda del editor y elige **Guardar** para conservar tu programa en tu dispositivo.

[Cambio de expresiones](project:welcome)
