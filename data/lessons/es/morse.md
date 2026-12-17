## 1. Envía una señal de auxilio con sonido y luz

Mucho antes de que existieran los teléfonos y los móviles, la gente enviaba mensajes a larga distancia usando el **código morse**. Solo necesita dos señales básicas: una **señal corta llamada punto (`.`)** y una **señal larga llamada raya (`-`)**. Combinando puntos y rayas en distinto orden se pueden representar las 26 letras básicas (la tabla internacional de morse no incluye la `Ñ`) y los números.

Empieza montando un telégrafo manual para probarlo: pulsa brevemente el **botón A** para emitir un pitido corto de 120 milisegundos (punto) y el **botón B** para un pitido largo de 360 milisegundos (raya). Mientras suena, también se enciende el LED del centro de la pantalla.

![Punto, 120 milisegundos](block:morse/1)

![Raya, 360 milisegundos](block:morse/2)

La señal internacional de socorro **SOS** tiene tres letras: `S` son tres puntos (`...`) y `O` son tres rayas (`---`). Prueba a marcar con ritmo `AAA` (pausa) `BBB` (pausa) `AAA`. Notarás enseguida por qué hace falta una pausa clara entre letras: si lo juntas todo sin pausas, quien escucha no sabe dónde acaba una letra y empieza la siguiente. Si tienes a alguien cerca, pídele que se ponga de espaldas al robot e intente adivinar de oído si enviaste SOS.

[Envía SOS con sonido y luz](project:morse)

## 2. Proyecto integrador: convierte a ByteDino en un descodificador automático

Traducir puntos y rayas de memoria cansa bastante. ¿Podemos hacer que el robot entienda lo que tecleamos y muestre directamente la letra en su pantalla? Este proyecto reúne cronómetro, variables globales y búsqueda en listas: **te recomendamos abrir primero el proyecto «Descodificador con un botón» al final de la lección para probarlo en acción**, y después ir entendiendo paso a paso los tres guiones.

Para introducir puntos, rayas y pausas entre letras con un solo botón, usaremos únicamente el **botón B** y distinguiremos cada señal según **cuánto tiempo lo mantienes pulsado**:

| Lo que haces | Cómo lo entiende el robot |
| --- | --- |
| Mantienes B pulsado `200` ms o menos | Añade un punto `.` |
| Mantienes B pulsado más de `200` ms | Añade una raya `-` |
| Sueltas B y haces una pausa de `1000` ms (1 segundo) | Termina la letra, la busca en la tabla y la muestra |

{{morse}}

Este descodificador está organizado en **tres bloques de eventos que funcionan en paralelo**:

### ① Al empezar: prepara la tabla de código morse
Al arrancar (`al empezar`), el programa vacía la variable `buff` (donde se irán acumulando los puntos y rayas de la letra actual) y crea dos tablas emparejadas en el mismo orden:
- `codes`: los 26 códigos morse de la A a la Z escritos en un solo texto **separados por espacios**, que luego se convierte en lista con el bloque «dividir»;
- `letters`: `ABCDEFGHIJKLMNOPQRSTUVWXYZ` exactamente en el mismo orden (**sin espacios entre letras**).

![Inicializa las variables y la tabla de código morse al empezar](block:morse-read/1)

### ② Al pulsar el botón B: mide el tiempo y añade puntos o rayas a `buff`
Cada vez que pulsas el **botón B**, el programa apaga la pantalla, enciende el LED central, pone el cronómetro a cero, activa el sonido y espera hasta que sueltes el botón para apagarlo todo. Luego mira el cronómetro: si pasaron `200` ms o menos, añade un punto `.` al final de `buff`; si pasó más tiempo, añade un guion `-` (y muestra el símbolo en un bocadillo con `decir`). Por último vuelve a poner el cronómetro a cero para empezar a medir la pausa.

![Mide cada pulsación del botón B y guarda el punto o la raya en buff](block:morse-read/2)

### ③ Tras 1 segundo de pausa: busca la letra y limpia `buff`
El tercer bloque (`cuando cronómetro >= 1000 y tamaño de buff > 0 y no botón B`) vigila todo el tiempo en segundo plano; comprobar `no botón B` evita que una pulsación muy larga (más de 1 segundo sin soltar) cierre la letra antes de tiempo. Si vuelves a pulsar B antes de 1 segundo, el cronómetro se reinicia y sigues construyendo la misma letra. En cuanto haces una pausa de `1000` ms con algo guardado en `buff`, busca `buff` en `codes`: por ejemplo, `-.-.` ocupa el puesto 3, así que toma la 3.ª letra de `letters` (`C`) y la muestra en la pantalla (si la combinación no existe, muestra `?`). Después vacía `buff` para quedar listo al instante para la siguiente letra.

![Descodifica la letra tras 1 segundo de pausa y vacía buff](block:morse-read/3)

## 3. Ponte a prueba: envía la palabra CUBO

Pulsa el botón verde de inicio una sola vez (o enciende el robot directamente sin conectarlo al editor, ya que los tres eventos funcionan de forma autónoma). Cada vez que termines una letra con el **botón B** y hagas una pausa de 1 segundo, la letra aparecerá en la pantalla y `buff` se vaciará solo, listo para la siguiente: así puedes teclear `C`, `U`, `B`, `O` del tirón usando únicamente el botón B. Conviene empezar practicando con letras cortas:

| Letra | Código morse | Cómo pulsar |
| --- | --- | --- |
| E | `.` | 1 pulsación corta |
| T | `-` | 1 pulsación larga |
| A | `.-` | corta, larga |
| N | `-.` | larga, corta |
| U | `..-` | corta, corta, larga |

Si sin querer muchos puntos te salen como rayas, sube el límite en el programa de `200` ms a `250` o `300` ms: te resultará mucho más cómodo. Cuando le cojas el truco, usa la tabla de arriba para enviar `C`, `U`, `B`, `O` o las iniciales de tu nombre.

## Reto: Haz que reconozca también los números del 0 al 9

Ahora mismo el descodificador solo conoce de la A a la Z. Consulta directamente los códigos del `0` al `9` en la tabla de código morse de arriba para ampliarlo:
1. Añade `0123456789` justo al final de `letters` (**sin poner espacios**).
2. Añade un espacio al final de `codes` y escribe a continuación los 10 códigos del `0` al `9` en orden siguiendo la tabla superior (usa puntos `.` y guiones `-` normales, **separados por un espacio**).

Cuando lo tengas listo, ¡prueba a teclear la fecha de tu cumpleaños con el botón B!

[Descodificador con un botón](project:morse-read)
