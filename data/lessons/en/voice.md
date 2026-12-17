## 1. Hear what the speech module already knows

No internet needed: an **offline speech recognition (ASR) module** lets ByteDino listen for spoken phrases and send back a command number.

**Wiring and setup:** Switch ByteDino off first, plug the speech module's 4-pin cable into the expansion port, set the robot in a fairly quiet room, and then power it on and connect MicroBlocks. Wait a moment after power-up until the module is ready (its wake indicator lights up when awake). The examples below use the **English ASR firmware**; if you have another language version, check its command table before starting.

Start by saying the wake word **"Hey CoCube"** (this offline ASR module is shared with CoCube) or **"Hey robot"**. When the module replies **"I'm here"** (and its wake indicator lights up), say **"Move forward"**. Then click **ASR get command** in **ByteDino Modules**. The bubble shows `19` (common navigation IDs: `19` = Move forward, `20` = Move backward, `21` = Stop). Because no motion blocks are attached yet, ByteDino only reports the number and stays still.

![Read a new command](block:voice/1)

Click the same block again right away and the number drops to `0`. The module hands out each recognized phrase **only once**, then resets to `0` (nothing new). A `-1` means a read error.

When listening continuously in a `forever` loop on **button A**, the program checks `cmd > 0` to ignore `0` and `-1` and only show real command IDs in the bubble. Try saying **"Move forward"**, **"Move backward"**, and **"Stop"** to confirm all three IDs on your module. If the speaker is too loud, you can say **"Decrease volume"** or **"Minimum volume"**.

![Listen continuously on button A](block:voice/2)

The module can speak back too. Put `19` into the **ASR play command** block and click it to hear the built-in reply (**"Moving forward"**). Try `21` (**"Stopped"**) as well.

![Play reply for ID 19](block:voice/3)

{{commands}}

[Recognize a phrase and play a reply](project:voice)

## 2. Teach ByteDino your own wake word and commands

The ASR module includes built-in voice training, so you can teach it new words directly by speaking in a quiet room:

| What you want to do | Say to the module | How it works |
| --- | --- | --- |
| Teach a new wake word | Wake the module, then say **"Study wake"** | Follow the voice prompts and repeat your new wake word (such as **"Hello Dino"**) clearly; delete any old learned wake word first before teaching a new one |
| Teach custom commands | Wake the module, then say **"Study command"** | Follow the prompts to record phrases like **"Go"** and **"Back"**, then say **"Quit study"** when done (or **"Study again"** to redo one) |
| Delete learned words | Wake the module, then say **"I want to delete"** | Choose **"Delete command"**, **"Delete wake"**, or **"Delete all"** when prompted |

Custom commands are assigned IDs starting from **`4`** (Custom 1 = `4`, Custom 2 = `5`, and so on). After teaching **"Go"** and **"Back"**, press **button A** from Section 1, say both phrases aloud, and write down the two new IDs that appear in the bubble.

## 3. Steer ByteDino with spoken commands

Place ByteDino on an open floor with clear space in front and behind (avoid testing near a table edge). Confirm that your IDs for Move forward, Move backward, and Stop are `19`, `20`, and `21` (update the numbers in the program if yours differ).

Press **button A** to start the `forever` loop, which checks for a new spoken command every `100 ms`. Say your wake word (**"Hey CoCube"**, **"Hey robot"**, or the custom wake word you just taught), wait for **"I'm here"**, and speak your command:
- ID `19` (**"Move forward"**): ByteDino drives forward continuously at speed `25`.
- ID `20` (**"Move backward"**): ByteDino drives backward continuously at speed `25`.
- ID `21` (**"Stop"**): brakes the moving robot right away at any time.

![Continuous voice remote on button A](block:voice-drive/1)

Because the loop keeps listening while ByteDino drives, you can chain commands like **"Move forward"** → **"Move backward"** → **"Stop"** without pressing button A again. If the module goes back to standby after a pause, just say your wake word again.

| Symptom | Likely cause | What to try |
| --- | --- | --- |
| Always reads `0` | No new command recognized, or it was already read once | Wake the module again and say a valid command clearly; each recognized ID is returned only once |
| No wake reply | Module still booting, noisy room, or loose cable | Wait 2 seconds after power-on, test in a quieter spot, or power off and reseat the 4-pin cable |
| Custom training fails | Background noise, uneven pace, or an old wake word is still saved | Move to a quiet room, speak steadily, and delete any old learned wake word before recording a new one |

[Voice navigation](project:voice-drive)

## Challenge: Build a multi-command voice car

1. **Use your custom phrases:** Replace `19` and `20` with the IDs of your own **"Go"** and **"Back"** commands from Section 2.
2. **Add turns and spoken replies:** Add `else if` branches for **"Turn left ninety degrees"** (`22`) and **"Turn right ninety degrees"** (`25`), and snap in an **ASR play command** block so ByteDino speaks back whenever it acts on a command.
