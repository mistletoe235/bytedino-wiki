## 1. How can a robot measure distance without a ruler?

In this lesson you will fit ByteDino with a **ToF laser distance module**. It sends out an invisible beam of infrared light straight ahead, waits for it to bounce off an object and come back, and measures the round-trip time to work out the distance in **millimeters** (`10 cm = 100 mm`).

**Wiring and setup**: Turn ByteDino off first. Mount the ToF module on the front of the robot with its sensor window pointing level and straight ahead, plug in its 4-pin cable, then power on and connect to MicroBlocks. Also grab a ruler and a piece of ordinary stiff cardboard (ToF laser ranging handles ambient light and different surface colors or reflectivity well, so a regular piece of cardboard works fine).

In **ByteDino Modules** on the left, click **ToF connected** first. Right after power-up, the module can take a second or two to get ready. If it returns `false` at first, wait a moment and click again. If it stays `false`, power off and check that the 4-pin cable is firmly seated.

![Check ToF](block:distance/1)

Once it is connected, line up the zero mark of your ruler with the front face of the sensor. Hold the card squarely upright at `10 cm`, `15 cm`, and `20 cm`, clicking the **ToF distance** block at each spot:

![Read millimeters](block:distance/2)

At 10 cm (100 mm), for example, the reading might hover between `97` and `103`. A few millimeters of wiggle is normal measurement error. If the speech bubble shows **`-2`** (measurement not ready yet) or **`-1`** (invalid reading—either a connection problem or open space beyond range ahead), that reading is not valid, so your program must never treat negative numbers as real distances.

## 2. Plot a distance graph and build a close-range alert

Run the `forever` stack below and open the **Graph** window at the top of the editor. Slowly move the card closer to the sensor, pause for a second or two, and pull it back. You will see the live trace dip down, level out, and climb again (notice how `mm >= 0` filters out invalid negative readings so the curve does not suddenly plunge below zero).

![Plot valid distance readings continuously](block:distance/3)

Next, build a "too close" warning light. Each time you tap **button A**, the program stores the current reading in a local variable `mm` first. Saving it in a variable guarantees every check uses that same reading instead of changing halfway through. Next, it checks `mm >= 0` to rule out errors, then checks whether `mm` is less than `120 mm`. If it is too close, ByteDino lights up the **center dot on its screen**; otherwise it clears the screen. If the reading is invalid, it shows the error code in a bubble.

![Light up at close range](block:distance/4)

Hold the card steady at 15 cm (150 mm). Test it with `120` first (the dot stays off), then change `120` to `180` and tap A again (it lights up right away). This is a clear way to see how a threshold works.

[Measure the card distance](project:distance)

## 3. Make the robot follow your hand

Set ByteDino down on an open flat floor with plenty of room in front and behind. Press **button A** to start the `forever` loop, then hold your palm upright facing the ToF sensor about **15 cm (150 mm)** away. Every `50 ms`, the program checks the distance, updates the 5 × 5 LED display with an arrow or smiley icon, and adjusts the wheels smoothly:
- **Safety standby (`mm < 60` or `mm > 300`, including negative error codes like `-1` and `-2`)**: shows a smiley icon and brakes right away. ByteDino stays in standby, and as soon as you place your hand back within `60–300 mm`, it resumes following automatically.
- **Too far (`mm > 180`)**: shows a forward arrow and drives forward smoothly at speed `25`.
- **Too close (`mm < 120`)**: shows a backward arrow and reverses smoothly at speed `25`.
- **Comfort zone (`120` to `180 mm`)**: shows a smiley icon and brakes so the robot stays steady instead of jittering around `150 mm`.

![Follow your hand continuously on button A](block:distance-follow/1)

**Testing tip**: Move your hand slowly outside the `120–180 mm` comfort zone (for example, around `90 mm` or `220 mm`) and watch both the wheels and the 5 × 5 display icons respond. To pause ByteDino at any time, simply pull your hand away beyond `300 mm` so it brakes into standby.

| Symptom | Likely cause | What to try |
| --- | --- | --- |
| Does not move at all | Your hand is inside the `120–180 mm` comfort zone, too close (`< 60 mm`), or beyond `300 mm` | Hold your hand around `90 mm` or `220 mm` squarely in front of the sensor |
| Stops immediately or shows `-1` / `-2` | `-2` means measurement not ready yet; `-1` means an invalid reading (connection issue or open space beyond range) | Reseat the 4-pin cable, wait 1–2 seconds after power-on, or bring your hand back within `60–300 mm` |

[Follow a hand](project:distance-follow)

## Challenge: Cardboard right-angle maze

Use a few pieces of stiff cardboard to build a right-angle corner on the floor and program ByteDino to find its own way around it. (Since you are on a plain floor without a positioning mat, use the **timed rotate** block from Lesson 06 and tune the milliseconds for 90° and 180° on your floor first.) Break it into four steps:
1. Drive forward in short steps, measuring the distance after each step, and stop when the wall ahead is closer than `150 mm`;
2. Turn left 90°, measure the distance, store it in a variable `left`, and `say` the value;
3. Turn right 180° (now facing the right-hand passage), measure again, store it in `right`, and `say` it;
4. Compare `left` and `right`: if the right side is more open, just drive straight ahead; if the left side is more open (`left > right`), **remember to turn left 180° to face left again** before driving out! Watch out for `-1`: never compare `-1` directly against a positive distance—first check that the sensor is still connected, and only treat `-1` as an open out-of-range passage once you confirm the reading is not a wiring fault.
