## 1. Open MicroBlocks (computer, tablet, or phone)

- **On a computer:** Using Chrome or Edge, click the button below to open a blank project that already has the ByteDino libraries loaded. Put this lesson page and the editor window side by side so you can read and build at the same time.
- **On a phone or tablet:** Jump to **Option 3: Mobile & tablet app** below to scan a QR code and connect over Bluetooth.

Look at the category list on the left side of the editor and make sure **ByteDino** and **ByteDino Modules** are there. If you do not see them in the web editor, refresh the page or click the "Open blank project" button below again.

{{blank}}

## 2. Connect your robot

Press and hold the bottom switch to turn ByteDino on and remember the **three letters** that flash on the screen (if you missed them, just press the bottom switch once more). When there are several robots in the room, those three letters help you pick out yours right away.

{{photo:pairing.jpg|Real-world example: the robot screen displays ByteDino ICR, matching ByteDino ICR in the Bluetooth pairing list on a tablet or computer}}

On a computer web editor, click the **Connect** icon at the top right and choose Option 1 or Option 2 below; on a phone or tablet, see Option 3:

{{screen}}

### Option 1: Bluetooth (Recommended)

Turn on Bluetooth on your computer and choose **wireless (BLE)** in the Connect menu. Your browser will pop up a device list. Find the ByteDino name with your three letters, select it, and click Pair. If a dialog asks whether to update firmware over Bluetooth, choose No (firmware updates require USB). Once you see the green connected icon or the robot's name at the top right, you are connected.

### Option 2: USB cable

Connect the robot to your computer with a USB cable **that transfers data**, then choose **USB** in the Connect menu. On Windows the port usually looks like `COM` followed by a number; on a Mac it often starts with `cu.`. If several ports appear and you are not sure which one is ByteDino, unplug the cable and plug it back in. The port that disappears and comes back is your robot.

### Option 3: Mobile & tablet app (Bluetooth)

You can also program and drive ByteDino from a phone or tablet using the **CoCube App** over Bluetooth. Scan the QR code for your platform below to install it (iOS and HarmonyOS users can also search **"CoCube"** on the App Store or Huawei AppGallery):

{{apps}}

## 3. Quick test: read data, then send a command

Now that you are connected, let's run two quick tests to make sure the editor and robot can talk to each other.

First, ask the robot to report its battery level. Click **ByteDino** on the left, find the battery percentage block, drag it into the workspace on the right, and click it (clicking a block highlights it with a yellow halo while running). A little speech bubble pops up next to the block with a number from 0 to 100. That is the live battery reading your robot just sent back.

![Read battery percentage](block:connect/1)

Second, send a command the other way, from the editor to the robot. Click **LED Display** on the left, drag out the **display** block (it already shows a smiley face by default), drop it into the workspace, and click it once.

![Click to display a smiley](block:connect/2)

A yellow halo flashes around the block, and ByteDino's pixel eyes temporarily switch to a 5 × 5 smiley face—showing that two-way communication is working! (Don't worry, the pixel eyes are fine; we'll bring them back in the next lesson.)

Try clicking a few little squares inside the block to draw a heart or an arrow, then click the block again and watch the screen update right away.

### Didn't see what you expected?

- **No device list pops up after clicking Connect:** Make sure you are on a desktop computer using Chrome or Edge. On macOS, if you denied Bluetooth permission the first time, re-enable Chrome or Edge under System Settings → Privacy & Security → Bluetooth. If your computer does not have Bluetooth, use a USB data cable instead (no extra serial driver is needed).
- **Phone or tablet app can't find ByteDino (Bluetooth permission denied at first launch):** On iPhone / iPad, go to **Settings → Privacy & Security → Bluetooth** and turn on **CoCube**. On Android or HarmonyOS, go to **Settings → Apps → CoCube → Permissions** and allow **Bluetooth / Nearby devices** (some Android phones also require Location services to be enabled), then restart the app and scan again.
- **Can't find your robot's three letters or the port is busy:** Check whether another MicroBlocks browser tab on the same computer—or another phone or computer—is still holding the connection, close or disconnect it there, and search again. If USB only charges the robot and no port shows up, the cable is probably charge-only; try a data cable instead.
- **Battery reading works, but clicking the smiley does nothing:** Make sure you click the blue body of the `display` block (not an empty cell inside the grid) and check that the Connect icon at the top right is still green; if it disconnected, pair again.
- **Dragging a script image into MicroBlocks does nothing:** Place this lesson window and the editor window side by side on a computer and drop the image onto an empty spot in the workspace on the right. Tablets and phones do not support cross-tab dragging—use the example project link under each exercise instead.

### Moving on to the next lesson

Before starting a new lesson, save your work from the **File** icon in the top toolbar if you want to keep it, and click the **Stop** button at the top right if a loop is still running. To clear old blocks from the workspace, drag them back to the left palette, or click the **MicroBlocks** button at the top right of the page to open a fresh blank project. Starting clean keeps earlier button programs from interfering with your new code.

[Light up a smiley to test](project:connect)
