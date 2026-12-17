## 1. Monta la pinza y busca el ángulo adecuado

Con una pinza mecánica en el frente, ByteDino puede agarrar y transportar un «huevo de dinosaurio» de un punto a otro. Prepara un bloque cilíndrico impreso en 3D (que hace de huevo de dinosaurio).

**Montaje**: Coloca la pinza justo en la parte delantera y enchufa su cable directamente al puerto de expansión frontal de ByteDino (puedes conectar el servo incluso con el robot encendido, sin tener que elegir ningún pin). Mantén despejada la zona delante de la pinza y no metas los dedos mientras pruebas.

Abre la categoría **Módulos ByteDino** a la izquierda. Haz clic primero en el bloque para **abrir la pinza**, espera a que termine el movimiento por completo y luego haz clic en **cerrar la pinza** para ver hasta dónde abre y cuánto aprieta:

![Abre la pinza](block:gripper/1)

![Cierra la pinza](block:gripper/2)

Además de abrir o cerrar del todo, puedes controlar la abertura con precisión usando **ajustar ángulo de la pinza**. El propio bloque limita internamente el ángulo del servo entre **`0°` y `70°`**. Recuerda que ese valor es el **ángulo de giro del servo**, no el diámetro del cilindro en milímetros. Prueba primero con `35`, y luego con `0` y `70`, para ver qué extremo corresponde a abrir y cuál a cerrar.

![Prueba 35 grados](block:gripper/3)

Ahora pon el bloque cilíndrico impreso en 3D de pie sobre la mesa. Abre la pinza, alinea el frente del robot con el cilindro y ve ajustando el ángulo poco a poco hasta encontrar el valor que **lo sujeta con firmeza**. Anota ese número. Si en algún momento oyes un zumbido del servo intentando forzar un atasco, haz clic de inmediato en **detener servo de la pinza** para que deje de hacer fuerza.

![Detén el servo](block:gripper/4)

Fíjate en la diferencia entre **detener el servo** y **abrir la pinza**: abrir mueve el servo activamente para separar las mordazas; detenerlo simplemente le corta la energía para que se relaje. Al soltar la fuerza, el objeto puede deslizarse poco a poco; usarlo al terminar un reparto deja descansar el servo y ahorra batería.

[Apertura, cierre y ángulo](project:gripper)

## 2. Transporta el huevo de dinosaurio sobre el tapete

Ahora combina la pinza con el [tapete de posicionamiento](lesson:map) de la lección 07 para hacer un reparto automático completo: recoger el bloque cilíndrico impreso en 3D cerca de `(125, 125)` en el tapete de dinosaurios de 300 × 200, rodear los arbustos y dejarlo junto a `HOME (275, 25)`.

{{maze}}

Antes de nada, ten cuidado con un fallo muy común: **la pinza sobresale por delante del robot, mientras que la cámara de posicionamiento está debajo de la panza**. La posición del cilindro no es dónde debe parar la **cámara inferior**: si mandas el robot directo al centro del cilindro, el morro lo tirará antes de poder agarrarlo.

Por eso, antes de programar, mide a mano dos pares reales de coordenadas:
1. En el tapete plano, coloca el bloque cilíndrico impreso en 3D y sitúa ByteDino de modo que la **pinza abierta quede justo alrededor del cilindro**; luego usa los bloques de la lección 07 para leer `X`, `Y` y la orientación de la cámara.
2. Mueve el robot junto al punto de entrega donde quieras soltar el cilindro y anota las coordenadas `X`, `Y` y orientación de destino.

El programa de ejemplo reproduce la ruta del vídeo: abre la pinza y se alinea en `(25, 125)`, avanza hasta `(75, 125)` y cierra la pinza, transporta el cilindro por `(175, 125)` y `(175, 75)` hasta `(275, 75)`, gira hasta `180°` y abre la pinza para soltarlo. Ajusta las coordenadas si tu pinza sobresale una distancia distinta.

![Abre la pinza, recoge, transporta, gira y suelta](block:gripper-carry/1)

{{video:gripper-carry.mp4|Demostración: recogida, transporte, giro y entrega autónoma sobre el tapete}}

Primero haz una **prueba en vacío**, sin poner el cilindro, para comprobar que el recorrido es limpio y sin obstáculos; cuando todo funcione bien, coloca el bloque cilíndrico impreso en 3D y haz el reparto de verdad. Si cambias a un cilindro más grueso o más fino, sustituye «cerrar pinza» por el ángulo exacto que mediste en la sección 1.

[Transporta el huevo de dinosaurio](project:gripper-carry)
