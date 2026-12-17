## 1. Why do I keep getting a question mark?

In this lesson, you will add the **PAJ7620 gesture sensor** to ByteDino so you can steer the robot with a wave in mid-air.

**Wiring and setup**: Turn ByteDino off first, plug in the PAJ7620's 4-pin cable, and mount the sensor so its window faces where you plan to wave (for example, pointing forward or slightly upward, with 5–15 cm of clear space in front). Set the robot on a plain tabletop (put the positioning mat aside for now), then switch it on and connect to MicroBlocks.

Open **ByteDino Modules** on the left and click the **gesture sensor connected** block. If it returns `false` right after power-up, wait a second or two and click again. If it stays `false`, power off and check that the plug is seated firmly.

![Check the gesture sensor](block:gesture/1)

Now try a quick test: wave your hand in front of the sensor, let your hand stop, and *then* click **read gesture**. Nine times out of ten, the bubble will just show `?`.

![Read one gesture](block:gesture/2)

That happens because a wave lasts only a split second. By the time you finish waving and click the block, the gesture is already gone, and `?` simply means "no gesture caught this time." To catch a wave reliably, the robot needs to **keep reading continuously**, store each reading in a variable `g`, and only show `g` with `say` when it is *not* `?`. Otherwise, the next `?` would wipe out the direction you just caught.

![Tap A for 30 readings and report recognized gestures](block:gesture/3)

Tap **button A**, and while the program listens for those 3 seconds, sweep your hand from left to right in front of the sensor. Then try the opposite way. Using button A also makes it easy to test solo without a second person clicking the screen. If left and right come out backward from what you expected, remember that **directions are measured from the sensor's own point of view** (or the module may be mounted upside down). Always go by the exact lowercase English word that appears in the bubble.

{{gestures}}

[Catch a gesture](project:gesture)

## 2. Steer the robot with a wave

Once you know which wave gives `left` and which gives `right` (matching the exact lowercase spelling from the bubble), put the robot on a clear patch of floor. If you are testing solo, snap `when button A pressed` on top so you can set the robot down before starting. Run the stack below and wave left or right in front of the sensor:

![Turn for 200 ms on the first left or right](block:gesture-turn/1)

Notice an important coding detail here: **read the gesture once into `g`, then use that same `g` to check for both `left` and `right`**. Do not drop two separate "read gesture" blocks into the two `if` statements. Each read clears the gesture from the sensor, so after checking for `left`, a second read would just return `?` and `right` would never trigger.

For safety, the example turns for 200 ms on the first `left` or `right` and then runs `exit loop` to stop. If you never wave, it finishes on its own after 30 readings. Once you are comfortable with it, remove both `exit loop` blocks and increase the repeat count (or switch to a `forever` loop) so you can steer ByteDino with repeated waves.

## Challenge: Build an air instrument

Swap the left and right turns for two different musical notes (such as `c` and `e`), and add another `if` block that plays a third note like `a` when `g` equals `up` (or add `down`, `forward`, and `backward` for a bigger scale). **Remember to remove the `exit loop` blocks** so every wave plays a note right away without restarting the program. Make up a short melody to perform yourself, or challenge a friend to copy your gestures!

[Wave to turn](project:gesture-turn)
