## 1. Which sensor sees the black line?

Automated delivery robots in factories follow tape paths on the floor using **optical line tracking**. Under the 5-channel line tracker sit five infrared sensors in a row. Each one shines infrared light downward and measures how much bounces back. Matte white paper reflects plenty of light, while black ink absorbs it and reflects very little, so the module can tell which sensors are over the line. Avoid glossy paper, because strong glare can confuse the readings.

**Wiring and setup**: Turn ByteDino off first, attach the 5-channel line tracker module to ByteDino, plug in the 4-pin cable, and then power on and connect to MicroBlocks. Print one of the tracks below on matte A4 paper, or draw your own black line about 1.5–2 cm wide on white paper with a thick marker.

{{tracks}}

Place sensor 3 (the middle one) directly over the black line, open **ByteDino Modules** on the left, and click **sensor 3 detects black**. It should return `true`. Now slide it onto the white paper and click **sensor 3 detects white**. If both blocks return **`false` at the same time**, the module is not connected or the read failed—check that the 4-pin cable is firmly seated.

![Is sensor 3 on black?](block:tracker/1)

![Is sensor 3 on white?](block:tracker/2)

Next, display all five sensors live on ByteDino's screen. Press **button A** to start a `forever` loop: every `100 ms`, it counts `i` from 1 to 5 and lights up column `i` in the middle row of the 5 × 5 LED matrix whenever that sensor sees black. Hold the robot and slowly slide it sideways across the line. You will see the lit dot sweep across like a scanner (on a wide line, two neighboring dots may light up together).

![Map five readings to five dots](block:tracker/3)

**Check the sensor order**: On the 5-channel line tracker, **when the smiley face faces you, sensors 1 to 5 run from left to right**. Place only sensor 1 over the black line and verify that column 1 lights up on the screen.

[Five sensors on the line](project:tracker)

## 2. The line drifted left: which wheel should slow down?

Pretend two fingers are the robot's left and right wheels and walk them forward along the line. If the black line ends up to the left of the robot's nose, **the robot itself has drifted right**, so it needs to steer back left. Take shorter steps with the left wheel and bigger steps with the right wheel, and the nose swings back onto the line. The farther off-center the line is (when the outer sensor 1 or 5 sees it), the bigger the speed difference between the two wheels needs to be for a sharper turn:

{{steer}}

## 3. Why check the outer sensors first?

Suppose both sensor 1 and sensor 2 are on the black line. That means the robot is far off course. If the program checked sensor 2 first, it would only make a gentle correction and could overshoot the curve. That is why we use a single **`if / else if / else`** chain inside a **`forever`** loop on **button A**, checking safety first and then the sensors from outside to inside:

- **All black or all white**: brake immediately (the robot either hit a finish line/crossing or drifted completely off the track).
- **Sensor `1` sees black**: sharp left turn (`10` / `40`).
- **Sensor `5` sees black**: sharp right turn (`40` / `10`).
- **Sensor `2` sees black**: gentle left turn (`20` / `40`).
- **Sensor `4` sees black**: gentle right turn (`40` / `20`).
- **Sensor `3` sees black**: drive straight ahead (`40` / `40`).
- **Else**: brake immediately (safe fallback if no sensor confirms black or the module loses connection).

Because it is one `if / else if / else` chain, ByteDino always locks in the first matching condition and updates its wheel speeds continuously without stopping between steps.

![Follow the line continuously on button A](block:tracker-drive/1)

**Test on a clear floor**: Lay the track flat on an open floor, center ByteDino over the black line, and press **button A** to start following. If the robot drifts onto blank white paper, the all-white check brakes it automatically.

## Challenge: Run different tracks and tune for tight bends

1. **Test full loops**: Run ByteDino on a rounded rectangle, circle, or winding S-curve and watch closely to see which bend makes it drift off the line.
2. **Tackle tight bends and right angles**: If the robot leaves the line on sharp corners, adjust one setting at a time. First, lower the base driving speed (for example, from `40` to `25` or `30`) so the sensors have more time to react. If it still overshoots, widen the speed difference for outer sensors `1` and `5` (for example, drop the inner wheel from `10` to `0`, or even a gentle reverse `-10`). Change only one number at a time so you can see what actually improves cornering.

[Steer along the line](project:tracker-drive)
