## 1. Draw a smiley face on the 5 × 5 grid

Besides its built-in pixel eyes, ByteDino's screen can switch into a 5-row by 5-column light grid (25 squares in total) so you can draw your own pictures and animations.

Connect ByteDino, open **LED Display** on the left, drag the `display` block into the workspace on the right, and click the blue part of the block to run it (or drag the block picture below straight into the editor).

![Draw a smiley face on a five-by-five grid](block:pixels-first/1)

Try clicking the tiny squares right on the block: clicking a lit square turns it off, and clicking a dark square turns it on. Move both corners of the mouth down by one square and run it again—your smiley face instantly turns into a pout! Want to wipe the whole screen clean? Just click `clear display` to turn all the lights off.

![Clear the whole display](block:pixels-first/2)

## 2. Learn coordinates and erase just one dot

To make a single light move, we need a clear way to say *which* square turns on and *which* square turns off. On a 5 × 5 grid, every square has a two-number address:
- **x** counts the column from left to right (`1` to `5`);
- **y** counts the row from top to bottom (`1` to `5`).

So the top-left corner is `(1, 1)`, and the exact center is `(3, 3)`. Run the `plot` block below and check whether column 1, row 3 lights up.

![Light column 1 in row 3](block:pixels-first/3)

Now change `x` to `2` and click the block again. You will see both lights in column 1 and column 2 glowing at the same time. Clicking `clear display` would erase both of them, so if we only want to turn off the one on the left, we use the `unplot` block to switch off `(1, 3)` by itself.

![Turn off only the dot in column 1 of row 3](block:pixels-first/4)

Only the dot on the right is left! When you "light the next square and turn off the previous one" fast enough, your eyes see a single glowing dot hopping to the right.

## 3. Make the dot take two steps on its own

Let's string those moves together: clear the display, plot `(1, 3)`, wait 300 milliseconds, unplot `(1, 3)`, then plot `(2, 3)`, wait 300 milliseconds, and unplot `(2, 3)`. Grab the `wait` block from **Control** and try assembling it yourself first.

![Clear the screen, then light and turn off the first two dots for 300 milliseconds each](block:pixels-first/5)

Click the top of the stack to run it. Moving too fast to follow? Change both `300` values to `1000` so it takes one step per second. You can also pull out the first `unplot` block and run it again to see why the dot leaves a glowing trail behind.

[Drawing, erasing and moving two steps](project:pixels-first)

## 4. Use a loop to glide from left to right

If we want the dot to travel all the way from column 1 to column 5, writing it out the old way would take 5 groups—15 blocks in total—which is long and easy to mess up. Look closely and you will spot a pattern: every group does the exact same thing, and **only the column number changes from 1 to 2, 3, 4, and 5**.

Open **Control** and drag out the `for i in 5` loop block. Unlike the plain `repeat` block from Lesson 02, this one comes with a built-in auto-counting helper `i` (telling you which round you're on—no need to create a variable yourself): on round 1 it becomes `1`, on round 2 it becomes `2`, all the way up to `5`.

Put one `plot → wait 300 millisecs → unplot` group inside the loop. Next, drag the orange `i` off the loop header and drop it into the `x` slot of `plot`. **Don't worry—dragging `i` out makes a copy automatically**, so drag `i` a second time into the `x` slot of `unplot`, and set both `y` values to `3`.

![Press A to move a dot from left to right with a loop](block:pixels/1)

Place `clear display` above the loop and top the stack with `when button A pressed`. Once synced, tap **button A** and watch a smooth dot glide from left to right! Because `plot` and `unplot` share the exact same `i` on every round, each square turns off right before the next one lights up, leaving no trail behind.

## Challenge: add a speedy return trip

Now make **button A** send the dot from left to right, and **button B** zip it back from right to left at double speed (waiting only `150` milliseconds per step).

On the way back, `i` still counts from `1` to `5`, but we need the column number `x` to run backward: `5, 4, 3, 2, 1`. Check the table below to spot the rule:

| Loop counter i | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| x going out | 1 | 2 | 3 | 4 | 5 |
| x coming back | 5 | 4 | 3 | 2 | 1 |

Every pair adds up to **6**, so the return column is simply **6 − i**! Open **Operators** on the left, grab the subtraction block, build `6 - i`, and place a copy into the `x` slot of both `plot` and `unplot` (be sure to update both—missing one will leave a glowing line across the screen).

![Press B to go right to left with 150 milliseconds per step](block:pixels/2)

Tap A to watch it cruise to the right, then tap B to see it dash back. Want a different color for each direction? Click the **gear icon** at the top of the editor to turn on Advanced Mode, and you will find `set display color` inside **LED Display**—drop one right after `clear display` in each stack and pick two different colors (click the gear icon again afterward to switch back to normal mode).

[Out with A and back with B](project:pixels)
