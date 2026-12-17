## 1. ¿Cómo mide distancias un robot sin regla?

El **módulo láser de distancia ToF** emite un haz invisible de luz infrarroja hacia delante, mide con precisión cuánto tarda en rebotar contra un objeto y regresar, y calcula la distancia en **milímetros** (`10 cm = 100 mm`).

**Conexión y preparación**: Primero apaga el robot. Monta el módulo ToF en el frente mirando hacia delante, conecta el cable de 4 pines, enciende ByteDino y conéctalo a MicroBlocks. Prepara también una regla y un cartón o cartulina corriente (la medición láser ToF se adapta bien a la luz ambiental y a distintos colores o reflectancias de superficie, así que basta con un cartón normal).

En la categoría **Módulos ByteDino** de la izquierda, haz clic primero en **ToF conectado**. Recién encendido, el sensor puede tardar uno o dos segundos en inicializarse; si la primera vez devuelve `false`, espera un instante y vuelve a probar. Si sigue en `false`, apaga el robot y comprueba que el cable de 4 pines esté bien conectado.

![Comprueba el ToF](block:distance/1)

Cuando esté listo, alinea el cero de la regla con el frente del sensor. Coloca la cartulina bien vertical a `10 cm`, `15 cm` y `20 cm`, y haz clic en el bloque **distancia ToF** en cada posición:

![Lee milímetros](block:distance/2)

A 10 cm (100 mm), por ejemplo, el valor puede oscilar entre `97` y `103`: unos pocos milímetros de variación son totalmente normales. Si el bocadillo muestra **`-2`**, indica que la medición actual todavía no está lista; si muestra **`-1`**, indica una lectura no válida (por un problema de conexión o porque el espacio frente al sensor está vacío o fuera de alcance). Tu programa nunca debe tratar números negativos como distancias reales.

## 2. Dibuja una gráfica de distancia y crea una alerta de cercanía

Ejecuta el siguiente conjunto de bloques (en un bucle **`por siempre`**) y abre la ventana **Gráfica** en la parte superior del editor. Acerca despacio la cartulina al sensor, haz una pausa de uno o dos segundos y vuelve a alejarla. Verás cómo la curva baja, se mantiene plana y vuelve a subir de forma continua (fíjate en que `mm >= 0` filtra los valores negativos para evitar caídas bruscas por debajo de cero).

![Grafica de forma continua las lecturas válidas](block:distance/3)

Ahora haz una luz de aviso de «demasiado cerca»: al pulsar el **botón A**, el programa guarda primero la lectura en la variable local `mm` (guardarla en una variable asegura que todas las comprobaciones usen exactamente el mismo dato, sin que cambie a mitad). Primero comprueba `mm >= 0` para descartar fallos y luego mira si es menor de `120 mm`: si está demasiado cerca enciende el **punto central de la pantalla** de ByteDino; si no, la borra. Si la lectura falla, muestra el código de error en un bocadillo.

![Enciende un punto al acercarte](block:distance/4)

Deja la cartulina fija a 15 cm (150 mm). Prueba primero con `120` (no se enciende) y luego cambia `120` por `180` y vuelve a pulsar A (se enciende al instante): así verás claramente cómo actúa un umbral.

[Mide la distancia a la cartulina](project:distance)

## 3. Haz que el robot siga tu mano

Pon ByteDino en una zona despejada y plana del suelo, con espacio libre delante y detrás. Coloca la palma vertical frente al módulo ToF, a unos **15 cm (150 mm)**, y pulsa el **botón A**. El programa entra en un bucle **`por siempre`** que mide la distancia cada `50` milisegundos, **comprueba primero la parada de seguridad** y muestra iconos en la pantalla 5 × 5 según el estado:
- **Paso 1 (seguridad en espera)**: si pegas demasiado la mano (`< 60 mm`), la retiras por completo (`> 300 mm`) o la lectura es negativa (`-1` o `-2`, que también cumplen `< 60`), el robot muestra una **cara sonriente** y **frena automáticamente a la espera**. No se cierra el programa: en cuanto vuelvas a poner la mano entre `60` y `300 mm`, reanuda el seguimiento al instante.
- **Paso 2 (zona de seguimiento)**: dentro del rango seguro de `60` a `300 mm`, si la mano se aleja (`> 180 mm`) muestra una **flecha hacia delante** y avanza de forma continua a velocidad `25`; si se acerca (`< 120 mm`) muestra una **flecha hacia atrás** y retrocede a velocidad `25`; y entre `120` y `180 mm` muestra la **cara sonriente** y frena para no temblar yendo y viniendo alrededor de los 150 mm.

![Sigue la mano de forma continua con iconos en la pantalla](block:distance-follow/1)

**Consejo de prueba**: Recuerda acercar o alejar la mano fuera de la zona quieta de `120–180 mm`, porque dentro de ese margen el robot frena a propósito. Si en la primera prueba prefieres que vaya más despacio, baja la velocidad de `25` a `15`. Para detenerlo en cualquier momento, aparta la mano (frenará solo en espera) o pulsa el botón rojo de detener en el editor.

| Qué ocurre | Causa probable | Qué revisar |
| --- | --- | --- |
| No se mueve nada (cara sonriente) | La mano está en la zona quieta de `120–180 mm` o fuera de `60–300 mm` | Pon la mano a ~`90 mm` o ~`220 mm` frente al sensor |
| Frena de repente al mover la mano | Lectura `-1` (conexión o fuera de alcance) o `-2` (medición aún no lista), que activan `mm < 60` | Comprueba **ToF conectado**, el cable de 4 pines y vuelve a centrar la mano frente al sensor |

[Sigue la mano](project:distance-follow)

## Reto: Laberinto de cartón en ángulo recto

Monta una esquina en ángulo recto en el suelo con varias cartulinas y programa a ByteDino para que encuentre la salida por sí solo. Como estás en un suelo normal (sin tapete de posicionamiento), usa el giro con tiempo de la lección 06 y ajusta los milisegundos de 90° y 180° en ese suelo antes de probar el laberinto. Puedes dividirlo en cuatro pasos:
1. Avanza a pasitos cortos midiendo tras cada paso y detente cuando la pared de enfrente esté a menos de `150 mm`;
2. Gira 90° a la izquierda, mide la distancia, guárdala en la variable `left` y muéstrala con `decir`;
3. Gira 180° a la derecha (ahora mirando hacia el pasillo derecho), mide de nuevo, guárdala en `right` y muéstrala;
4. Compara `left` y `right`: **ojo con el valor `-1`** —no compares `-1` directamente con un número positivo; comprueba primero que el sensor siga bien conectado y solo considéralo un pasillo despejado fuera de alcance cuando verifiques que no hay un fallo de conexión. Si el lado derecho está más despejado, avanza directamente; si el izquierdo tiene más espacio (`left > right`), **recuerda girar primero 180° a la izquierda** para volver a encarar ese lado antes de salir.
