## 1. Mide cuánta luz hay a tu alrededor

Con el **sensor de luz BH1750**, ByteDino puede medir cuánta luz le llega y distinguir entre la claridad y la sombra, o entre el día y la noche.

**Conexión y montaje**: Primero apaga el robot. Instala el módulo de luz normalmente y conecta su cable de 4 pines al puerto de expansión de ByteDino sin obstruir la ventana fotosensible; después enciéndelo y conéctalo a MicroBlocks.

Prueba ByteDino en tres lugares distintos: cerca de una ventana, en la sombra debajo de la mesa y tapando suavemente el sensor con la palma de la mano. En cada sitio, abre **Módulos ByteDino** a la izquierda, haz clic varias veces en el bloque **nivel DLight** y anota los valores aproximados (procura que tu cabeza o tu brazo no tapen la luz del techo).

![Lee el valor bruto de luz](block:light/1)

Cuanto mayor es el número, más luz hay; cuanto menor, más oscuro está. Si el bocadillo muestra **`-1`**, no se recibió dato del sensor: revisa que el cable esté bien conectado.

Después abre la ventana **Gráfica** en la parte superior del editor y ejecuta el siguiente programa (toma 20 lecturas seguidas y omite automáticamente los `-1`). Mientras corre, tapa el sensor despacio con la palma, haz una breve pausa y vuelve a destaparlo: verás dibujarse un «valle» en la curva de luz.

![Representa 20 muestras](block:light/2)

## 2. Crea una luz nocturna que se encienda al oscurecer

Las farolas de la calle se encienden solas al anochecer y se apagan al amanecer gracias a una idea muy sencilla: fijar un **umbral entre claro y oscuro**.

Calcula el tuyo con los números que acabas de medir. Por ejemplo, si con la mano encima leíste `40` y al descubierto `360`, suma ambos y divide entre 2 (`(40 + 360) ÷ 2 = 200`): `200` será un buen umbral para tu aula.

En este programa, al pulsar el **botón A** se lee la luz una vez y se guarda en `raw`:
- Primero comprueba `raw < 0`: si falla la lectura, muestra `-1` en un bocadillo para evitar que un cable suelto se confunda con «está oscuro» y encienda la luz por error;
- Confirmado que el dato es válido, comprueba si es menor que `200`: si está más oscuro que `200`, enciende el punto central de la pantalla de ByteDino; si no, la borra.

![Comprueba el umbral con A](block:light/3)

Cambia `200` por el umbral que calculaste y pulsa A con buena luz, tapando la mitad y tapando el sensor por completo para comprobar cómo reacciona.

[Una luz nocturna](project:light)

## Reto: Conviértela en una luz automática y un «dino dormilón»

Tener que pulsar A cada vez aún no es muy inteligente; vamos a mejorarlo:

1. **Vigila la luz sin pulsar botones**: Mete toda la lógica del botón A (tanto la lectura guardada en `raw` como el bloque `si`) dentro de un bloque nuevo `por siempre` de **Control**, y añade al final `esperar 200 milisegundos` (no lo metas en el bucle de 20 lecturas de la sección 1). Así la luz se encenderá en cuanto apagues la habitación o tapes el sensor, y se apagará al destaparlo.
2. **Evita el parpadeo en el límite**: Si la luz ambiental se queda justo alrededor de 200 (saltando entre 199 y 201), el LED parpadeará sin parar. En ingeniería se usa un **doble umbral**: enciende solo por debajo de `180`, apaga solo por encima de `220`, y entre `180` y `220` no cambies nada. Así la luz dejará de parpadear en el límite.
3. **Hazlo más expresivo**: Cambia el punto central por **expresiones de ByteDino** (cara de sueño con ojos cerrados al oscurecer y cara feliz al amanecer) o dibuja una luna creciente en la matriz LED de 5 × 5 para que brille una pequeña luna cada vez que caiga la noche.
