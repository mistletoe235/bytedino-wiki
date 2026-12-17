## 1. Drive one straight side

Four equal sides can make a neat square—or a lopsided diamond. Side length alone isn't enough; **whether every corner is a true 90°** matters just as much. In this lesson, you'll run a few quick experiments to learn how ByteDino drives straight, turns, and stops.

Find a flat, open patch of floor. Stick down a short piece of masking tape for a starting line, draw an arrow to mark which way the robot faces, and keep a ruler handy. Start every trial from that same line, pointing in the same direction.

Open **ByteDino** on the left and find the timed move block that ends in "milliseconds" (speed goes from `0` to `50`—the bigger the number, the faster it moves). Set the speed to `20` and the time to `400`. Make sure the path ahead is clear, then click the block once to run it:

![Drive forward at speed 20 for 400 milliseconds](block:motion/1)

Once the robot comes to a complete stop, make a mark right under its nose and measure how far it went. Put it back on the starting line and run trials ② and ③ to fill in the table:

| Trial | Speed | Time (ms) | Distance (cm) |
| --- | --- | --- | --- |
| ① | 20 | 400 | ____ |
| ② | 20 | 800 | ____ |
| ③ | 30 | 400 | ____ |

Compare ① and ②: the speed stayed the same, and only the time doubled. Compare ① and ③: the time stayed the same, and only the speed increased. Scientists call this **controlling variables**—by changing just one number at a time, you can see clearly how it affects the distance.

Click the little triangle next to "forward" in the block to switch to "backward." Before testing reverse, check behind the robot and wait until it has completely stopped.

## 2. Measure the time for a right-angle turn

Lay a rectangular sheet of paper on the floor and line up ByteDino's nose along one of the long edges. The short edge next to it points right where the robot should face after a 90° left turn.

![Turn left at speed 20 for 300 milliseconds](block:motion/2)

Click the timed turn block above. Remember, **300 milliseconds is a turning time, not an angle**. If the robot didn't turn a full right angle, add a little time; if it turned too far, shorten it. Adjust by 20–50 milliseconds at a time, line it back up along the edge, and test a few times. Write down the time that gets closest to 90°—you'll need it for the square at the end.

## 3. Coasting vs. braking: what's the difference?

When you ride a bike, stopping pedaling (gliding slowly to a stop by friction) and squeezing the brakes (stopping right away) give you very different stopping distances. ByteDino can stop both ways too.

The timed move block you used earlier brakes automatically when time runs out. To compare the two stopping styles, switch to the **set wheel speeds** block in **ByteDino** (it takes values from `-50` to `50`: positive spins forward, negative spins backward). Watch out: this block won't stop on its own, so **always snap on the wait and stop blocks before clicking to run**. If you ever need an emergency stop, click the red stop button in the top-right corner of the editor.

First, drive both wheels at speed `20` for 400 milliseconds, then cut power with the **motors off (coast)** block. Mark where the nose lands once it stops:

![Drive both wheels at speed 20 for 400 milliseconds, then coast to a stop](block:motion/3)

Put the robot back on the starting line, swap only the last block for **motor brake**, run it again, and make a second mark:

![Same speed and time, ending with motor brake](block:motion/4)

On a smooth floor, you'll usually see coasting roll a bit farther while braking stops crisply. On a rougher floor, the two marks might sit very close together—just record what you actually see.

## 4. Make a smooth curve without a turn block

Picture two friends walking shoulder to shoulder: the one on the left takes small steps while the one on the right takes big steps. Together, they naturally curve to the left. Setting different speeds on the left and right wheels lets ByteDino drive in a smooth arc too—this is called **differential turning**:

![Left wheel at speed 20, right wheel at speed 40, drive 600 milliseconds, then brake](block:motion/5)

Run it and see if it curves left—the slower left wheel travels along the inside of the bend. Swap `20` and `40` and the curve bends to the right. Raise the slower side from `20` to `30`, and the smaller speed difference makes a wider, gentler curve. Keep driving with different left and right wheel speeds, and ByteDino traces a smooth circle:

{{video:motion-circle.mp4|Demo: tracing a circle with differential wheel speeds}}

[Straight paths, turns, and two ways to stop](project:motion)

## Challenge: Drive a square

Now combine "drive one straight side" and "turn one right angle": forward → wait 500 ms → turn left → wait 500 ms. Pausing half a second after each move lets the robot settle completely so slipping causes less error.

First, replace the `300` in the picture with the 90° turn time you measured in section 2, and test just one side and one corner on its own. Once the turn looks solid, wrap all four blocks inside **repeat 4**. Make sure there is plenty of clear floor all around, then click to run:

![Repeat forward and left turn four times, pausing half a second after each action](block:motion-square/1)

{{video:motion-square.mp4|Demo: driving a square with repeat 4}}

After all four sides, check whether ByteDino landed back at the starting line and still faces the original arrow. Even if each turn is off by just 5° (say, 85° instead of 90°), four turns leave you 20° short—this snowballing mistake is called **cumulative error**. In the next lesson, put ByteDino on the [positioning mat](lesson:map) to see how reading real coordinates solves this problem.

[Drive along a square](project:motion-square)
