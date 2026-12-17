## 1. Descubre qué frases entiende el módulo de voz

Sin necesidad de internet, un **módulo de reconocimiento de voz sin conexión (ASR)** permite que ByteDino escuche tus órdenes y devuelva un número distinto para cada frase.

> **Nota sobre el idioma:** Esta lección está escrita en español, pero el módulo ASR internacional usa el **firmware en inglés**. Al hablar con el módulo, pronuncia las frases en inglés indicadas en la tabla (en la sección 2 también podrás enseñarle órdenes personalizadas en español).

**Conexión y preparación:** Apaga ByteDino primero, conecta el cable de 4 pines del módulo ASR al puerto de expansión, coloca el robot en un lugar tranquilo y luego enciéndelo y conéctalo a MicroBlocks. Espera un par de segundos tras encenderlo hasta que esté listo (cuando se despierta, se enciende su indicador).

Di la palabra de activación **«Hey CoCube»** (este módulo es compartido con CoCube, por lo que también puedes decir directamente **«Hey robot»**). Cuando el módulo responda **«I'm here»**, di **«Move forward»** (avanzar). A continuación, haz clic en **ASR obtén la orden** en **Módulos ByteDino**. En el bocadillo aparecerá `19` (códigos de navegación habituales: `19` = avanzar, `20` = retroceder, `21` = parar). Como todavía no has unido bloques de movimiento, el robot solo informa del número y no se mueve.

![Leer una nueva orden](block:voice/1)

Si vuelves a hacer clic en el bloque enseguida, el número bajará a `0`. El módulo entrega cada orden **una sola vez** y luego vuelve a `0` (sin órdenes nuevas); un `-1` indica fallo de lectura.

Al pulsar el **botón A**, el programa entra en un bucle **`por siempre`** y comprueba `cmd > 0` para filtrar `0` y `-1`, mostrando solo los códigos válidos en el bocadillo. Prueba a decir **«Move forward»**, **«Move backward»** y **«Stop»** para confirmar los tres códigos en tu módulo. Si el altavoz suena demasiado fuerte, puedes decir **«Decrease volume»** o **«Minimum volume»**.

![Escuchar de forma continua con el botón A](block:voice/2)

El módulo también puede responder en voz alta: escribe `19` en el bloque **ASR ejecuta la orden** y haz clic para escuchar **«Moving forward»**; prueba también con `21` (**«Stopped»**).

![Reproducir la respuesta del código 19](block:voice/3)

{{commands}}

[Reconocer una orden y reproducir la respuesta](project:voice)

## 2. Enséñale un nombre nuevo y órdenes en español

El módulo ASR incluye aprendizaje por voz: sin escribir código, puedes grabarle tu propia palabra de activación y órdenes personalizadas en **español** (como «En marcha» y «Atrás»), hablando claro en un lugar silencioso:

| Qué quieres hacer | Di esto al módulo (en inglés) | Cómo funciona |
| --- | --- | --- |
| Cambiar la palabra de activación | Despierta el módulo y di **«Study wake»** | Sigue los avisos de voz en inglés y repite tu nuevo nombre (por ejemplo, **«Hola Dino»**); borra primero la palabra de activación anterior antes de enseñar una nueva |
| Enseñar órdenes en español | Despierta el módulo y di **«Study command»** | Graba órdenes como **«En marcha»** y **«Atrás»** siguiendo los avisos y di **«Quit study»** al terminar (o **«Study again»** para repetir) |
| Borrar palabras aprendidas | Despierta el módulo y di **«I want to delete»** | Elige **«Delete command»** (órdenes), **«Delete wake»** (activación) o **«Delete all»** (todo) |

Las órdenes personalizadas reciben códigos a partir del **`4`** (`Custom 1` = `4`, `Custom 2` = `5`, etc.). Tras enseñar **«En marcha»** y **«Atrás»**, pulsa el **botón A** del programa de la sección 1, pronuncia ambas órdenes en voz alta y anota los dos códigos nuevos que aparezcan en el bocadillo.

## 3. Dirige a ByteDino con la voz

Coloca ByteDino en un suelo despejado, con espacio libre delante y detrás (evita probarlo cerca del borde de una mesa). Confirma que tus códigos para avanzar, retroceder y parar sean `19`, `20` y `21` (si son distintos, ajústalos primero en el programa).

Pulsa el **botón A** para activar la escucha continua (funciona también desconectado del ordenador). **Di primero tu palabra de activación** (**«Hey CoCube»**, **«Hey robot»** o el nombre nuevo que acabes de enseñarle) y, en cuanto responda **«I'm here»**, pronuncia la orden que quieras:

![Control continuo por voz con el botón A](block:voice-drive/1)

Dentro del bucle **`por siempre`**, el programa consulta el módulo cada `100` milisegundos y responde de inmediato:
- Código `19` (**«Move forward»**): avanza de forma continua a velocidad `25`.
- Código `20` (**«Move backward»**): retrocede de forma continua a velocidad `25`.
- Código `21` (**«Stop»**): frena al instante aunque el robot esté en marcha.

Como el programa sigue escuchando mientras el robot circula, puedes cambiar de dirección o decir **«Stop»** en cualquier momento para frenarlo (si tras una pausa larga el módulo entra en reposo, vuelve a decir la palabra de activación).

| Qué ocurre | Causa probable | Qué revisar |
| --- | --- | --- |
| Devuelve siempre `0` | No reconoció ninguna orden nueva o el módulo está en reposo | Despiértalo primero con **«Hey CoCube»** o **«Hey robot»**, espera **«I'm here»** y habla claro |
| No responde al hablarle | Cable flojo, demasiado ruido ambiente o volumen al mínimo | Comprueba el cable de 4 pines, reduce el ruido y verifica que el indicador del módulo esté encendido |
| Falla el aprendizaje de voz | Ruido de fondo, pronunciación distinta o palabra de activación previa sin borrar | Repite la frase igual en un lugar tranquilo; antes de enseñar otra activación, bórrala con **«I want to delete»** |

[Navegación por voz](project:voice-drive)

## Reto: Coche controlado por órdenes de voz

1. **Usa tus órdenes en español:** Sustituye `19` y `20` por los códigos de **«En marcha»** y **«Atrás»** que grabaste en la sección 2. Si prefieres que **«En marcha»** recorra solo un tramo corto en vez de avanzar sin parar, cambia el bloque de movimiento continuo por **mover durante `500` milisegundos**.
2. **Añade giros y respuestas habladas:** Agrega más ramas `si no, si` al mismo bloque `si` para girar con **«Turn left ninety degrees»** (`22`) y **«Turn right ninety degrees»** (`25`), y coloca **ASR ejecuta la orden** en cada rama para que ByteDino te responda en voz alta al obedecer.
