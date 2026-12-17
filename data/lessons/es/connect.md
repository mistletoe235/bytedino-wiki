## 1. Abre MicroBlocks (ordenador, tableta o móvil)

- **En un ordenador:** Con Chrome o Edge, haz clic en el botón de abajo para abrir un proyecto en blanco que ya trae cargadas las librerías de ByteDino. Coloca esta página y el editor uno al lado del otro para ir programando mientras lees.
- **En móvil o tableta:** Pasa a la **Opción 3: App para móvil y tableta** más abajo para escanear el código QR y conectar por Bluetooth.

Revisa la lista de categorías a la izquierda del editor y comprueba que aparecen **ByteDino** y **Módulos ByteDino**. Si no los ves en la versión web, recarga la página o vuelve a hacer clic en el botón de abajo.

{{blank}}

## 2. Conecta tu robot

Mantén pulsado el interruptor de la base para encender tu ByteDino y recuerda las **tres letras** que parpadean en la pantalla (si no las viste bien, vuelve a pulsar el interruptor de la base una vez). Cuando hay varios robots cerca, esas tres letras te permiten identificar el tuyo sin equivocarte.

{{photo:pairing.jpg|Ejemplo real: la pantalla del robot muestra ByteDino ICR, coincidiendo con ByteDino ICR en la lista Bluetooth de una tableta u ordenador}}

En el editor web del ordenador, haz clic en el icono de **Conectar** arriba a la derecha y elige la Opción 1 o la Opción 2; en móvil o tableta, consulta la Opción 3:

{{screen}}

### Opción 1: Conexión por Bluetooth (recomendada)

Activa el Bluetooth en tu ordenador y elige **conexión inalámbrica (BLE)** en el menú. El navegador abrirá una lista de dispositivos: busca el ByteDino que lleva tus tres letras, selecciónalo y haz clic en **Emparejar**. Cuando aparezca el indicador verde o el nombre del robot arriba a la derecha, ya estará conectado. Si aparece un aviso preguntando si deseas actualizar el firmware por Bluetooth, elige «No» (las actualizaciones requieren USB).

### Opción 2: Conexión por cable USB

Conecta el robot al ordenador con un cable USB **que transfiera datos** y elige **conexión por cable (USB)** en el menú. En Windows el puerto suele llamarse `COM` seguido de un número; en Mac suele empezar por `cu.`. Si salen varios puertos y no sabes cuál es, desconecta el cable y vuélvelo a enchufar: el puerto que aparece y desaparece es tu ByteDino.

### Opción 3: App para móvil y tableta (Bluetooth)

También puedes programar y controlar ByteDino desde un móvil o una tableta con la **app CoCube** por Bluetooth. Escanea el código QR de tu sistema operativo para instalarla (en iOS y HarmonyOS también puedes buscar **«CoCube»** en la App Store o en Huawei AppGallery):

{{apps}}

## 3. Pruébalo: primero lee un dato, luego envía una orden

Ya conectado, vamos a hacer dos pruebas rápidas para comprobar que el editor y el robot se comunican bien.

Primero, pídele al robot que te diga cuánta batería tiene. Haz clic en **ByteDino** a la izquierda, busca el bloque de porcentaje de batería, arrástralo al área de trabajo y haz clic sobre él. Saldrá un pequeño bocadillo con un número entre 0 y 100: es la carga real que tu robot acaba de medir y enviar. Además, al hacer clic en un bloque, un halo amarillo alrededor indica que está en ejecución.

![Leer el porcentaje de batería](block:connect/1)

Segundo, envía una orden en sentido contrario, del editor al robot. Haz clic en **Pantalla LED** a la izquierda, arrastra el bloque **mostrar** (ya trae dibujada una sonrisa por defecto), suéltalo en el área de trabajo y haz clic sobre él una vez.

![Haz clic para mostrar una sonrisa](block:connect/2)

Alrededor del bloque aparecerá un halo amarillo y los ojos de píxeles de ByteDino cambiarán un momento a una sonrisa de 5 × 5: ¡la comunicación en ambos sentidos funciona! (No te preocupes, los ojos no se han roto; volveremos a mostrarlos en la próxima lección.)

Prueba a hacer clic en algunos cuadraditos del bloque para dibujar un corazón o una flecha, y vuelve a pulsar el bloque para ver cómo cambia la pantalla al instante.

### ¿No ocurrió lo que esperabas?

- **No aparece la lista de dispositivos al hacer clic en Conectar:** Comprueba que estás usando Chrome o Edge en un ordenador. En Mac, si rechazaste el permiso de Bluetooth la primera vez, vuelve a activar Chrome o Edge en Ajustes del Sistema → Privacidad y seguridad → Bluetooth. Si tu ordenador no tiene Bluetooth, usa un cable USB de datos (no hace falta instalar ningún controlador adicional).
- **La app de móvil o tableta no encuentra ByteDino (rechazaste el permiso de Bluetooth al abrirla por primera vez):** En iPhone / iPad, entra en **Ajustes → Privacidad y seguridad → Bluetooth** y activa **CoCube**. En Android o HarmonyOS, entra en **Ajustes → Aplicaciones → CoCube → Permisos** y concede permiso de **Bluetooth / Dispositivos cercanos** (en algunos móviles Android también hace falta activar la ubicación), luego reinicia la app y vuelve a buscar.
- **No encuentras tus tres letras o el puerto está ocupado:** Comprueba si otra pestaña de MicroBlocks en el mismo ordenador (u otro móvil u ordenador) sigue ocupando la conexión, ciérrala o desconéctala allí y vuelve a buscar. Si con el cable USB solo carga y no aparece ningún puerto, probablemente sea un cable solo de carga: prueba con un cable de datos.
- **Lee la batería, pero al hacer clic en la sonrisa no pasa nada:** Asegúrate de hacer clic en el cuerpo azul del bloque `mostrar` (no en una casilla vacía de la cuadrícula) y comprueba que el icono de conexión arriba a la derecha sigue en verde; si se desconectó, vuelve a emparejarlo.
- **Arrastrar una imagen de bloques a MicroBlocks no hace nada:** En el ordenador, coloca la ventana de la lección y la del editor una al lado de la otra y suelta la imagen en una zona vacía del área de programación a la derecha. En móviles y tabletas no funciona el arrastre entre pestañas: abre directamente el enlace del programa de ejemplo al final de cada ejercicio.

### ¿Cómo pasar a la siguiente lección?

Antes de empezar un ejercicio nuevo, conviene limpiar el área de trabajo para que los bloques anteriores (sobre todo los de los botones A y B) no interfieran con tu próximo programa:
1. Si quieres conservar lo que has hecho, haz clic en el icono de Archivo en la barra superior y elige **Guardar**.
2. Haz clic en el botón de parada en la esquina superior derecha para detener cualquier programa en marcha.
3. Para borrar bloques sueltos, arrástralos de vuelta al panel de la izquierda; o empieza desde cero haciendo clic en el botón **MicroBlocks** en la esquina superior derecha de la página para abrir un proyecto vacío.

[Enciende una sonrisa de prueba](project:connect)
