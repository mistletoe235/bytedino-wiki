## 1. Build a simple reaction game

For the final lesson, combine faces, buttons, sound, a timer, and a new tool—**random numbers**—to build a fast-paced **reaction game**. You can play solo to beat your own high score, or take turns with a friend to see who has the quicker reflexes.

Start with a simple prototype:
- **Button A** runs the game: ByteDino alternates between a sleepy face (500 ms) and a happy smile (500 ms) for 4 rounds.
- **Button B** is your buzzer: tap B as soon as you see the smile to play a crisp beep.

![Alternate two faces](block:game/1)

![Tap B for a beep](block:game/2)

The rules are simple: press B while the smile is showing to score 1 point; pressing on a sleepy face earns nothing; each smile counts at most once, for a maximum of 4 points. You can keep count in your head, or have a friend act as referee.

After two rounds, you will quickly spot a huge loophole: because both faces stay on for a steady half-second, you can just count "one-two, one-two" in your head and **get a perfect score with your eyes closed**! That tests rhythm, not reaction speed.

[Play with a referee](project:game)

## 2. Add random timing, anti-cheat, and automatic scoring

To turn this into a fair handheld game you can play anytime on your own, let's give the program three upgrades:

1. **Random timing + timer check**: Change the sleepy wait to `random 500 to 1600` ms so nobody can guess when the smile will pop up. The smile still lasts 500 ms (half a second), but you **cannot use a plain `wait 500 millisecs` block** here. While that single stack sits paused on `wait`, it cannot check button B at the same time. Instead, **reset the timer** and use `repeat until timer >= 500`, checking button B every 10 ms throughout that half-second.
2. **Automatic scoring**: Start a local variable `score` at `0`. After 4 rounds, clear the display and show the final score right on ByteDino's screen with **display character** and in the editor bubble with **say**.
3. **Close two cheating loopholes with `ready`**: What if someone holds button B down the whole time, or mashes B five times during a single smile? We add a boolean flag `ready` (meaning "eligible to score this round"):
   - Right before the smile appears, store `not (button B pressed)` in `ready`. That way, **`ready` is `true` only if your finger is off the button**. Anyone holding B early gets `ready = false` and forfeits that round.
   - During the 500 ms smile, whenever `ready` is `true` and B is pressed, add 1 to `score` and **immediately set `ready` to `false`**. Extra taps during the same smile can never score twice.

![Tap A for four random rounds](block:game-score/1)

Once your code is loaded, put on your "game tester" hat and run three checks:
- **Test 1**: Don't press B at all → final score should be `0`.
- **Test 2**: Hold B down from start to finish → anti-cheat kicks in, final score should be `0`.
- **Test 3**: Tap B once on each smile → check that the score on the screen matches your real hits!

[Random timing and automatic scoring](project:game-score)

## Challenge: Customize your reaction game

Now that the core game works, try adding your own twists:

1. **Hard mode**: Shorten the smile window (`timer >= 500`) to `350` or even `250` ms, and add a high beep for a hit plus a low buzz for a miss or timeout.
2. **Estimate your reaction time**: The timer resets right as the smile appears, and the loop checks button B every 10 ms. If you `say` the `timer` value the moment you score (or add each reading into a variable to compute your average), you can estimate your reaction time in 10 ms steps.
3. **Level up the gameplay**:
   - Combine scoring with movement: make ByteDino drive forward a short step on every hit, and race two robots side by side to the finish line.
   - If you have the **servo gripper** from Lesson 10 attached, make ByteDino open and close the jaws to celebrate each point—or push a 3D-printed cylinder block forward one notch as a physical score counter.

---

You have finished all 13 ByteDino lessons. You have worked with pixels, sound, motors, maps, broadcasts, and game logic—now try remixing these pieces to build a project of your own.
