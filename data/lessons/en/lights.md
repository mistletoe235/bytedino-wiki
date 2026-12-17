## 1. Connect the LED panel and light it all up

In this lesson we will use a **NeoPixel RGB LED panel**. It packs dozens of tiny LEDs that mix red, green, and blue into almost any color, and you can control each LED on its own.

**Wiring and setup**: Turn ByteDino off first. Plug the panel's 4-pin cable into the robot's expansion port (in this example the signal line goes on **SCL**), then power on and connect to MicroBlocks. The included RGB LED panel is a **6 × 8** grid (**48 LEDs**, ordered left to right, top to bottom).

Open **ByteDino Modules** on the left, drag out the LED strip setup block, enter `48` and `SCL`, and click it once to apply the settings:

![Set count and signal](block:lights/1)

Next, attach "set LED strip color" to **button A** and "clear LED strip" to **button B**. When picking a color, **start with a dim shade** (such as dark green). Forty-eight RGB LEDs at full brightness are very bright and drain the battery fast. Tap A to light the whole panel and check that the last LED lights up too. If only the first few turn on, check the LED count you entered. If the panel stays completely dark, try switching `SCL` to `SDA` in the setup block (and in the NeoPixel library below, change pin `16` to `17`). Tap B to turn the panel off.

![A turns the panel on](block:lights/2)

![B clears it](block:lights/3)

If you want a signal light that stays on for one second and switches itself off, simply snap a `wait 1000 millisecs` block and a clear block right under the color block on button A.

[The whole panel](project:lights)

## 2. Control each LED individually with NeoPixel

The LED blocks in **ByteDino Modules** are great for lighting or clearing the whole panel at once. To **light up a single LED** or build chasing animations, we need the dedicated **NeoPixel** library.

Both example projects below already include the NeoPixel library. If you are building from scratch in a blank project, click **Add Library** at the bottom of the left panel, then find and add **NeoPixel**.

Once it is added, set the whole-panel blocks aside and use the **attach NeoPixel** block from the NeoPixel library to tell it the LED count and pin number (on ByteDino's expansion port, **SCL is pin 16** and **SDA is pin 17**, so the example uses `48` and `16`). The NeoPixel library keeps its own internal list of every LED's color, so always attach and clear it before running your animation.

Now build a single-dot chase. First, change `48` in the loop below to `1` and change the `80 ms` wait to `1000 ms` so the flash stays visible long enough to spot. Run it once to find **LED 1**, then change both numbers back to `48` and `80` and run it again. The program lights LED `i`, waits 80 ms, and sets it to **black** (drag the brightness slider all the way down in the color picker; for an LED, black means off). Follow the moving dot as it steps across the **6 × 8** panel from left to right, top to bottom.

![Chase one LED at a time](block:lights-run/1)

## 3. Send red, green, and blue chasing in a row

Instead of turning LEDs on and off one by one in a loop, the NeoPixel library has a **rotate NeoPixels** block. Set LEDs 1, 2, and 3 to red, green, and blue, then shift the entire color list forward by `1` step each time. LED 1's color moves to LED 2, LED 2's moves to LED 3, and whatever reaches LED 48 wraps back around to LED 1.

![Rotate three colors](block:lights-run/2)

Wrapped in a `forever` loop, the trio keeps rotating endlessly around all 48 LEDs until you stop the program (or tap button B from Section 1 to clear the panel). Try changing `1` to `-1` (the parade marches backward) or `2` (it hops two LEDs at a time and moves twice as fast).

[Single and multicolor chases](project:lights-run)

## 4. Keep the LEDs still and flow through a rainbow

Lights do not have to move to change. You can keep the LEDs in place and smoothly shift their colors like a flowing rainbow using **Hue**. Picture the rainbow joined into a `360°` color wheel: starting at red (`0°`), you travel through orange, yellow, green, cyan, blue, and purple, and after a full `360°` turn you return to red.

In the program below, a `for i 48` loop sets all **48 LEDs** to red and shifts LED `i` by `i * 5` degrees, spreading a smooth rainbow gradient across the entire 6 × 8 panel. Then a `forever` loop shifts every LED's hue by `10°` every `100` milliseconds so the rainbow flows continuously across the whole panel.

![Flow a rainbow across all 48 LEDs](block:lights-hue/1)

Shorten the wait from `100` to `50` milliseconds and the color flow runs twice as fast.

[Rainbow hue fade](project:lights-hue)

## Challenge: Make the lights respond to the robot's position

Place ByteDino on the [positioning mat](lesson:map) from Lesson 07 and turn the LED panel into a moving progress bar: light up one extra LED every time the robot's `X` coordinate increases by 50. When the robot moves back and `X` gets smaller, remember to clear the panel or set the extra LEDs back to black so the bar shrinks smoothly as you slide it.
