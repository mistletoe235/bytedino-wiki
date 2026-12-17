## 1. Switch expressions with the buttons

In the last lesson you had to click or tap the editor every time you wanted to run a block. ByteDino already has **button A** and **button B** on its body. Put the expressions on those buttons, and you can cheer your dinosaur up or tuck it in without touching your computer or tablet.

In **Control** on the left, find the `when button A pressed` block. Notice its rounded top: nothing can snap above it, so it sits like a hat on top of a stack. Blocks like this are called **hat blocks**. They wait for an event (such as a button press) and automatically run whatever is attached underneath.

First, snap **happy** pixel eyes under button A:

![Wake up with A](block:eyes/1)

Drag out a second button hat, click the triangle to switch it to **B**, and snap **sleepy** pixel eyes underneath. Leave the two stacks sitting side by side in the workspace. There is no need to connect them.

![Sleep with B](block:eyes/2)

Wait for the program to sync, then tap **button B** on the robot to make your dinosaur sleepy. Tap **button A**, and it perks right back up. Try tapping back and forth yourself, or ask a friend to call out "Wake up!" and "Sleep!" to see how fast you can react.

## 2. Change eye color and add a blink

ByteDino's eyes can also change color and blink. In **ByteDino** on the left, find the **set pixel eyes color** block, drag it into the workspace, click the color swatch to pick a shade, and click the block to run it.

![Set the eye color](block:eyes/3)

Now press A and B to switch expressions. Notice that the eye shape changes, while the color stays just the way you set it. If you want your dinosaur to have green eyes when awake and blue eyes when sleepy, simply snap a **set pixel eyes color** block **above** the pixel eyes block in both the A and B stacks.

Inside **ByteDino**, you will also find the **blink** block. Click it while the dinosaur is awake to watch it blink naturally. Want two blinks in a row? Place a `wait 500 millisecs` block between two **blink** blocks so the first blink has time to finish.

![Blink once](block:eyes/4)

[Button-controlled eyes](project:eyes)

## Challenge: direct a "Dinosaur Wakes Up" mini-movie

Now combine sequence, waits, color changes, expressions, and sound to direct a short wake-up story:
1. Stay sleepy with eyes closed for 1 second;
2. Switch the eyes to cyan-green and snap wide open in **surprised** mode;
3. Let out a roar to wake up, then break into a **happy** smile.

You will use two new blocks from **ByteDino**: **set sound volume** (try starting at `5` so the volume is comfortable) and **play dinosaur roar and wait**. "And wait" means the robot plays the whole roar from start to finish before moving on to the **happy** block underneath. That way, the dinosaur roars first and smiles right after.

Start with a blank project (or remove the earlier button A stack so it does not clash). Set the robot on your desk a little away from your ears, build the stack below (or drag the picture straight into the editor), and tap **button A** to watch your mini-movie. Try dragging **happy** above the roar block to see how it changes the timing of your story.

![From sleepy to surprised, then a roar and a smile](block:eyes-wake/1)

[Wake up, little dinosaur](project:eyes-wake)
