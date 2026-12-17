## 1. Mount the gripper and find the right grip angle

In this lesson you will fit a mechanical gripper onto ByteDino so it can pick up and carry a "dinosaur egg". Grab a 3D-printed cylinder block (standing in as the dinosaur egg).

**Setup**: Mount the gripper right at the front of the robot and plug its cable straight into ByteDino's front expansion port (you can plug the servo in even while ByteDino is powered on, with no pin selection required). Keep the area in front of the jaws clear and keep your fingers out while testing.

Open the **ByteDino Modules** category on the left. Click the **open gripper** block first, wait until the jaws finish moving, then click **close gripper** to see how wide they open and how tightly they close:

![Open the gripper](block:gripper/1)

![Close the gripper](block:gripper/2)

Besides fully open and fully closed, you can control the opening precisely with **set gripper angle**. Inside the gripper is a servo motor whose range is **`0°` to `70°`** (the block automatically clamps any angle you enter to stay within `0°–70°`). Note that this number is the **servo's rotation angle**, not the diameter of the cylinder in millimeters. Try `35` first, then `0` and `70`, to see which end opens the jaws and which end closes them.

![Try 35 degrees](block:gripper/3)

Now stand the 3D-printed cylinder block upright on the desk. Open the jaws, line the front of the robot up with the cylinder, and adjust the angle little by little until you find the value that **holds the 3D-printed cylinder firmly**. Write that number down. If you ever hear the servo buzzing or straining while gripping an object, click **gripper stop** right away so it does not keep pushing.

![Stop driving the servo](block:gripper/4)

Notice the difference between **gripper stop** and **open gripper**: opening actively drives the servo to spread the jaws apart, while stopping simply cuts power to the servo so it relaxes. Once relaxed, whatever it is holding may slowly slip out—using it after a delivery lets the servo rest and saves battery.

[Open, close and set an angle](project:gripper)

## 2. Carry the dinosaur egg across the positioning mat

Now combine the gripper with the [positioning mat](lesson:map) from Lesson 07 for a full autonomous delivery: pick up the 3D-printed cylinder block near `(125, 125)` on the 300 × 200 dinosaur mat, navigate around the bushes, and drop it off next to `HOME (275, 25)`.

{{maze}}

Watch out for a very common trap first: **the gripper sticks out in front of the robot, while the positioning camera sits underneath its belly**. The cylinder's position is not where ByteDino's **bottom camera** should stop! If you drive the robot straight to the cylinder's center, the nose will knock it over before the jaws even close.

So before writing any code, measure two real sets of coordinates by hand:
1. On the flat mat, place the 3D-printed cylinder block and set ByteDino down so the **open jaws sit cleanly around the cylinder**, then use the blocks from Lesson 07 to read the camera's `X`, `Y` and heading.
2. Move the robot next to the drop-off spot where you want to release the cylinder, and record the destination `X`, `Y`, and heading.

The example below matches the video route: open the jaws and line up at `(25, 125)`, drive to `(75, 125)` and close the jaws, carry the cylinder via `(175, 125)` and `(175, 75)` to `(275, 75)`, turn to `180°`, and open the jaws to release it. Adjust the coordinates if your gripper mounting offset differs.

![Open jaws, pick up, carry, turn, and release](block:gripper-carry/1)

{{video:gripper-carry.mp4|Demo: full autonomous pickup, transport, turn, and release on the positioning mat}}

Leave the cylinder off the mat at first and do a **dry run** to check that the route is smooth and obstacle-free, then place the 3D-printed cylinder block and run the real delivery! If you switch to a thicker or thinner cylinder, swap `gripper close` for the exact `gripper degrees` angle you measured in section 1.

[Carry the dinosaur egg](project:gripper-carry)
