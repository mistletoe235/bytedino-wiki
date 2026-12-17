## 1. Why won't the lights and music start together?

Remember the [running light](lesson:pixels) from Lesson 04? The glowing dot takes 5 steps of 300 milliseconds each, for **1500 milliseconds** in total. Let's pair it with three notes (C, E, and G) lasting 500 milliseconds each, which also add up to **1500 milliseconds**.

Snap both parts together into a single stack (set the volume to `5` at the very top), place ByteDino on the table, and tap **button B**. Watch closely: where is the dot when the first note plays?

![Press B to run the five light steps, then play three notes](block:broadcast/1)

The last dot has already gone out before the music even starts! Blocks in one stack always run **in order from top to bottom**, so the loop has to finish completely before the notes get a turn. Moving the notes above the loop only flips the problem: the music finishes first, and the light starts moving afterward.

Leave the B stack where it is. We will use it for comparison in a moment.

## 2. Use "broadcast" as a race starter to run two stacks at once

At a track meet, one starter's signal sends runners in every lane off at the exact same instant. In MicroBlocks, the signal that notifies multiple stacks at once is called a **broadcast**.

Open **Control** on the left and grab the **when I receive** hat block. It waits at the starting line for the signal. We will stick with its built-in message name, **go!** (notice the exclamation mark at the end).

### Runner one: the running light

In an empty spot of the workspace, start a new stack with `when I receive go!`, and attach the clear-screen block and running-light loop underneath (don't snap it onto button B).

![Run the light loop when receiving go!](block:broadcast/2)

### Runner two: the music

Drag out a second `when I receive go!` hat and snap just the three notes beneath it. Now both stacks are sitting inside the same ByteDino, quietly waiting for the exact same signal.

![Play C, E, and G when receiving go!](block:broadcast/3)

### The race starter: button A

Finally, drag **broadcast** from **Control** into a stack under button A (with the volume set to `5`, just like before).

![Press A to set the volume and broadcast go!](block:broadcast/4)

You now have four separate stacks on screen. Tap **button B**, wait about 3 seconds for both the lights and music to finish, then tap **button A** to compare:

| Button | When the first note plays | Total time |
| --- | --- | --- |
| B (in sequence) | All five dots have already finished | About 3 s |
| A (broadcast in parallel) | The very first dot just lit up | About 1.5 s |

Pressing A sends out one `go!` signal; both stacks hear it at the same time and get to work without waiting on each other. This is called **parallel execution**.

## 3. Two quick experiments to master broadcasts

- **What if the message names don't match?** Change only the music stack's receiver name to `hi`, leaving the other two as `go!`. When you tap A, only the lights run and the music stays silent. The message name has to match character for character (including the exclamation mark). Change it back to `go!` when you are done.
- **What if the two stacks take different times?** Change the wait inside the light loop to `600 ms` and tap A again. Both stacks still launch together, but the music finishes in 1.5 seconds while the lights keep moving for 3 seconds. A broadcast only synchronizes the **start**. After that, each stack runs at its own pace.

[Press B to run in sequence, press A to start together](project:broadcast)

## Challenge: A musical ice cream truck

Ice cream trucks play a jingle while rolling down the street so people hear them coming. If the music waited until the truck had already driven past, you would miss your chance to grab a cone.

Now replace the running light with the [timed forward move](lesson:motion) from Lesson 06 (speed `30` for `600 ms`), and pair it with two notes of `300 ms` each so the jingle ends right as the truck stops. Open a blank project, build the three stacks below, put ByteDino on an open patch of floor, and tap **button A**:

![On receiving go!, drive forward at speed 30 for 600 milliseconds](block:broadcast-truck/1)

![On receiving go!, play two notes of 300 milliseconds each](block:broadcast-truck/2)

![Press A to send the same signal to both the wheels and the music](block:broadcast-truck/3)

To go further, add a **third** `when I receive go!` stack that shows a flashing pattern on the 5 × 5 LED grid while the wheels roll and the jingle plays. That gives you three things running in parallel at once. If you swap two notes for three equal notes without changing the driving time, set each note to `200 ms`.

[Musical ice cream truck](project:broadcast-truck)

### Bonus demo: keyboard-driven remote control via broadcasts

Broadcasts aren't just for scripts inside one robot—click the Settings gear icon in MicroBlocks' top bar and enable **Keyboard events** (once checked, pressing `w`, `a`, `s`, `d`, releasing them like `w-up`, or pressing `j`/`k` automatically sends matching broadcast messages). With a handful of `when I receive` hats, your computer keyboard becomes a live remote control for driving and operating the gripper!

{{photo:keyboard-events-en.png|Enable Keyboard events in the MicroBlocks Settings menu to send keyboard broadcasts}}

{{video:keyboard-control.mp4|Demo: driving ByteDino and operating the gripper with w/a/s/d/j/k keyboard broadcasts}}

Drive controls (`w` forward, `s` backward, `a` left, `d` right):

![On receiving w, drive forward](block:broadcast-keyboard/1)

![On receiving s, drive backward](block:broadcast-keyboard/2)

![On receiving a, rotate left](block:broadcast-keyboard/3)

![On receiving d, rotate right](block:broadcast-keyboard/4)

Brake on key release (`w-up`, `s-up`, `a-up`, `d-up`):

![On receiving w-up, brake](block:broadcast-keyboard/5)

![On receiving s-up, brake](block:broadcast-keyboard/6)

![On receiving a-up, brake](block:broadcast-keyboard/7)

![On receiving d-up, brake](block:broadcast-keyboard/8)

Gripper controls (`j` open, `k` close):

![On receiving j, open gripper](block:broadcast-keyboard/9)

![On receiving k, close gripper](block:broadcast-keyboard/10)

[Keyboard broadcast remote control](project:broadcast-keyboard)
