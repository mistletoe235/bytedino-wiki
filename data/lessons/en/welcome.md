## 1. Pick a pair of eyes for your little dinosaur

Now that your robot is connected, let's write your first real program: making a newly woken dinosaur change its expressions on its own.

{{screen}}

Click **ByteDino** on the left side of the editor to open a row of green blocks in the middle. Drag the pixel eyes block into the workspace on the right, click its little triangle to pick **happy**, and then click the green part of the block to run it. Look at the robot's screen—those familiar pixel eyes are back, smiling right at you.

![Show happy eyes](block:welcome/1)

Open the dropdown a few more times and try **sleepy**, **surprised**, **angry**, and **sad** to see how each expression looks. So far, the eyes only change when you click with your mouse. Can we make the little dinosaur nod off on its own after a moment?

## 2. Why do two snapped blocks only show the second face?

Drag out another pixel eyes block, set it to **sleepy**, snap it right underneath **happy**, and click the top block to run the stack. You will notice the screen jumps straight to **sleepy**—you barely get a glimpse of **happy**.

That happens because the robot runs commands super fast. When two blocks sit back to back, the first face is replaced by the second in less than a thousandth of a second. To give human eyes time to see the change, we need a pause in between.

Open the **Control** category on the left, find the `wait 500 millisecs` block, tuck it between the two eye blocks, and change `500` to `1000`. One thousand milliseconds equals exactly one second. You can also drag the block picture below straight into the MicroBlocks workspace to try it out.

![Get sleepy after one second](block:welcome/2)

After running it, try changing `1000` to `100` and then to `2000` to compare: a smaller number makes the switch quick like a sudden blink, while a larger number lets the dinosaur stay happy for longer.

## 3. Try it further: three little naps in a row

At this point you already know the two most fundamental ideas in coding: **running blocks in order** and **waiting**. Ready for a quick preview of **loops**? If you want your dinosaur to wake up and nod off three times in a row, you don't have to copy those four blocks three times. Grab a C-shaped `repeat` block from **Control**, set the count to `3`, and place the whole sequence—**happy → wait 500 millisecs → sleepy → wait 500 millisecs**—inside its mouth.

![Alternate happy and sleepy three times](block:welcome/3)

Notice there is a `wait 500 millisecs` block after **sleepy** too. As soon as one round of the loop finishes, it immediately jumps back to the top and shows **happy** again—without that second wait, **sleepy** would be covered up in an instant and you wouldn't see it at all.

Now tweak the rhythm to make the animation your own! For example, shorten the first wait to `300` and stretch the second to `1200` for a lazy dinosaur that barely opens its eyes before drifting right back to sleep—or add a **surprised** face inside the loop. When you build something you like, open the File menu at the top left of the editor and click **Save** to keep your project on your device.

[Changing expressions](project:welcome)
