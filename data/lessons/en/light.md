## 1. Measure how bright the light around you is

In this lesson you will attach the **BH1750 light sensor** to ByteDino so your robot can tell bright light from shade, and day from night.

**Wiring and setup**: Turn ByteDino off first. Attach the light sensor module and plug its 4-pin cable into ByteDino's expansion port, making sure the light-sensing opening is not blocked, then turn the robot back on and connect to MicroBlocks.

Test ByteDino in three different spots: near a window, tucked into the shadow under a desk, and with your palm gently cupped over the sensor. At each spot, open **ByteDino Modules** on the left and click the **DLight level** block a few times, noting the rough values (be careful not to let your head or arm cast a shadow over the sensor from overhead lights).

![Read the raw light value](block:light/1)

Higher numbers mean brighter light and lower numbers mean darker shade. If the bubble shows **`-1`**, no reading came back from the sensor. Check that the cable is plugged in securely.

Next, open the **Graph** window at the top of the editor and run the stack below (it takes 20 readings in a row and automatically skips `-1`). While it runs, slowly cover the sensor with your palm, pause for a moment, and lift your hand back off. You will see a valley-shaped dip appear on the graph.

![Plot 20 samples](block:light/2)

## 2. Build a night light that turns on in the dark

Streetlights turn on automatically at dusk and off at dawn using a single idea: a **brightness threshold** that divides light from dark.

Work out your own threshold from the numbers you just measured. For example, if you read `40` with your palm over the sensor and `360` uncovered, add them together and divide by 2 (`(40 + 360) ÷ 2 = 200`). That gives you `200` as a good cutoff for your room.

In the program below, tapping **button A** takes one light reading and saves it in `raw`:
- First it checks `raw < 0`: if the read fails, it reports `-1` in a speech bubble instead of mistaking `-1` for "darkness" when a wire comes loose;
- Once the reading is confirmed valid, it checks whether `raw` is below `200`: if it is darker than `200`, it lights up the center dot on ByteDino's screen; otherwise it clears the screen.

![Test the threshold with A](block:light/3)

Replace `200` with your own calculated threshold, then tap A in full light, half-covered, and fully covered to see how it responds.

[A classroom night light](project:light)

## Challenge: Upgrade to a fully automatic night light and a "sleepy dino"

Having to press A every time is only a first step. Try these upgrades:

1. **Watch the light automatically**: Move the whole block stack under button A (both reading the light level into `raw` and the `if` check) inside a new `forever` loop from **Control**, and add a `wait 200 millisecs` block at the end. Do not drop it into the 20-sample graph loop from Section 1. Now the light turns on as soon as you dim the room or cover the sensor, and turns off when you uncover it.
2. **Stop flickering right at the edge**: If the room's brightness hovers around 200 (bouncing between 199 and 201), the LED will flicker nonstop. Engineers fix this with a **two-threshold buffer**: turn the light on only below `180`, turn it off only above `220`, and leave it unchanged between `180` and `220`.
3. **Make the display more expressive**: Swap the single dot for **ByteDino faces**. Switch to a sleepy face with closed eyes when it gets dark, and wake back up with a happy face when it gets bright. You can also draw a crescent moon on the 5 × 5 LED matrix so it glows when the room goes dark.
