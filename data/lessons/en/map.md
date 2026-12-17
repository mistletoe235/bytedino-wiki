## 1. Learn the mat's coordinates and heading

Lay a 300 × 200 **ByteDino dinosaur positioning mat** flat on the floor (the kit includes 4 dinosaur-themed maps plus 4 classic CoMaps mats, all sharing the same 300 × 200 coordinate system—we'll use Dinosaur Maze #2 below). Printed across its surface are tiny dot patterns almost invisible to the naked eye. As ByteDino's bottom camera scans them, it instantly knows where it is and which way it's facing.

Take a look at the mat's coordinate system first: the top-left corner is `(0, 0)`, **X** increases to the right, and **Y increases downward**. Watch out—the Y axis goes the opposite way from math class (where Y goes up), so don't read it upside down! Dashed lines are drawn every 50 units, so two squares right and one square down from the top-left corner lands at `(100, 50)`.

{{maze}}

Place ByteDino near `(100, 50)` with the camera underneath centered right over the crossing. In **ByteDino** on the left, click **on mat**—the bubble should show `true` to confirm it's reading the dot code. If it keeps returning `false`, check whether the robot is resting on the white border (a regular printout has no dot code and can't be tracked).

![Check mat detection](block:map/1)

Next, click **position X**, **position Y**, and **heading** one after another. The first two numbers should be close to `100` and `50`. Try turning the robot in place: X and Y barely budge, while the heading keeps changing.

![Position X](block:map/2)

![Position Y](block:map/3)

![Heading](block:map/4)

On this maze mat, heading increases **counterclockwise** from 0° to 360°. Here are the four main directions—keep them in mind so you don't get turned around later:

| Direction the nose faces | Heading reading |
| --- | --- |
| Down (bottom of mat) | 0° |
| Right (right side of mat) | 90° |
| Up (top of mat) | 180° |
| Left (left side of mat) | 270° |

Try pointing the robot toward the right side of the mat and clicking heading again—see if the reading is close to `90`. We'll use heading blocks in section 4 and the challenge below—first, watch these two quick demos to see fixed heading `0°` and pointing toward the origin `(0, 0)` in action:

{{video:map-heading0.mp4|Demo: turning to fixed heading 0°}}

{{video:map-origin.mp4|Demo: pointing toward the mat origin (0, 0)}}

## 2. Make the robot "say" its position live

In **Output** on the left, find **say 123** and click it. A speech bubble pops up next to the block displaying `123`. Note that "say" shows a bubble in the editor—it doesn't read anything out loud through the speaker.

![Watch the speech bubble](block:map/5)

Click the little triangle on the right side of `say` to add two more slots, then drop in **position X**, **position Y**, and **heading**. Wrap it in a `forever` loop with a `150 ms` wait each time. Click to run, then slide the robot to the right by hand while keeping it pointed the same way. In the bubble, you'll see X climb steadily while Y and heading stay nearly still.

![Read position and heading continuously](block:map/6)

## 3. Watch the readings change on a graph

Swap `say` for **graph** in **Output**, then open the **Graph** window from MicroBlocks' top toolbar. Run the program, slide the robot horizontally first, then turn it in place.

![Graph all three readings at once](block:map/7)

Look closely at what the chart actually draws: it is **not** a top-down map of the robot's path, but **three line graphs showing X, Y, and direction changing over time**. The **red, green, and blue lines** correspond to **X, Y, and direction**, respectively (the horizontal axis counts each reading). That's why sliding right makes only the red X line climb diagonally, and turning in place moves only the blue direction line.

[Coordinates, heading, and graphs](project:map)

## 4. Drive a much sharper square on the mat

Turning by time in the last lesson let errors pile up. With the positioning mat, ByteDino can use **move by steps** and **turn by angle** (both in **ByteDino**) to trace a square.

Find an open spot in the middle of the mat and face the robot downward (0°). In the first method, drive forward `50` mat units (one dashed grid square), then turn `90°` left from the current heading. (Picture yourself sitting inside the robot as the driver: facing down and turning left points you toward the right side of the mat, 90°.) Set the repeat count to `1` first to test one side and one corner; once that looks right, change it back to `4`:

![Turn 90° relative to the current heading each time](block:map-square/1)

The second method is even smarter: use **turn to heading** to aim directly at the four fixed headings `0°`, `90°`, `180°`, and `270°`. That way, even if the first side drifts slightly, the next side automatically lines up with the true 90°, 180°, or 270°—so errors never pile up. Write down the final coordinates from both runs and see which one finishes closer to the start.

![Aim at four fixed headings](block:map-square/2)

[Two ways to drive a square](project:map-square)

## Challenge: Escape the maze

**ByteDino** has another super handy block: **move to X _ Y _ speed _**. Give it target coordinates, and the robot works out the direction and drives right there.

Trace the maze with your finger first and jot down the `(X, Y)` coordinates of each corner. Put the robot near the start, test with just one "move to X, Y" block to check that it reaches the first corner cleanly, and then add the rest one waypoint at a time. The 11 waypoints below match the ByteDino Dinosaur Mat route in the video (same 300 × 200 grid, 50 units per square): starting from `(25, 125)`, visiting all three amber spots, and finishing at `HOME (275, 25)` (if your mat has a different layout, plug in the coordinates you measured):

![Pass through 11 waypoints to reach HOME](block:map-maze/1)

{{video:map-maze.mp4|Demo: navigating the positioning mat maze waypoint by waypoint}}

If the robot cuts corners too tightly and scrapes the walls, slow the speed down a bit—or use "point toward X, Y" before each corner to line up with the next waypoint before moving forward. That makes every turn much smoother.

[Maze route example](project:map-maze)

### Bonus demo: press A to record waypoints, press B to replay the path

With the positioning mat, you don't even have to type coordinates by hand (this bonus uses lists and broadcasts from Lesson 09—feel free to open the example project below to try it right away): place ByteDino on each waypoint you want it to visit and **press button A** to save `(X, Y)` into `list_x` and `list_y` (the screen shows the point count and plays a two-note chime). When you're done, place ByteDino back at the start and **press button B** to watch it drive through every recorded point automatically (the list clears itself as it replays, so press A again whenever you want to record a new route)!

{{video:map-replay.mp4|Demo: recording waypoints with button A and replaying the route with button B}}

![Press A to record X and Y and broadcast the count](block:map-replay/1)

![Display the recorded point count and chime](block:map-replay/2)

![Press B to drive through every recorded waypoint in order](block:map-replay/3)

[Path replay](project:map-replay)
