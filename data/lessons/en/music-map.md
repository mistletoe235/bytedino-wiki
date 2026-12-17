## 1. Read key numbers on the music mat

Besides the maze mat, ByteDino can turn a **music mat** into a slide-to-play keyboard. It uses the same bottom camera, except each key is printed with a **card ID** instead of coordinates. Those numbers (`60` through `84`) are the exact **MIDI note numbers** from the [music lesson](lesson:music): `60` is middle C, `61` is C#, `62` is D, and each +1 goes up by one semitone.

Lay the music mat flat and center ByteDino's bottom camera right over the middle of a key. In **ByteDino** on the left, click **card ID** and see what number pops up in the bubble; move to another key and click again. If the number jumps around near the edge of a key, slide the robot closer to the center.

![Read a key number](block:music-map/1)

First, locate keys `60` (C), `64` (E), and `67` (G). (If your music mat uses a different number range, jot down your own quick reference chart first.)

Next, let's use button A to play one note per press. We use a local variable `key` to store the card ID we just read. To keep the robot from making random noises when it is off the keys, we add an `if` block from **Control** with an `and` range check from **Operators**. Only when `key ≥ 60` **and** `key ≤ 84` do we pass it to `play MIDI key` in **Tone**.

![Press A to play one note](block:music-map/2)

Try moving across the keys and pressing A on `60, 60, 67, 67, 69, 69, 67`. That is the opening line of *Twinkle, Twinkle, Little Star*. Still, tapping A on every key and getting only a fixed 300-millisecond note does not feel like playing a real instrument yet.

[Tap to play](project:music-map)

## 2. Step-up challenge: play smoothly wherever you slide

To make ByteDino play automatically as you slide across keys, hold a note while you stay on a key, and stop the instant you leave the keyboard, we switch to **start MIDI key** (which plays continuously with no fixed duration) and **stop tone** in **Tone**. The program also sets the sound effect volume to `5%` at startup so the audio stays comfortable.

There's one tricky catch, though: the program checks the key underneath every `10 milliseconds`. If ByteDino stays parked on key `60`, calling "start MIDI key 60" again every 10 milliseconds will keep interrupting the note and produce a choppy stutter.

To fix this, create one more variable called `last`—think of it like a sticky note that remembers which key you were **just** on (start it at `-1` so it doesn't match any real key). Every time we read a new `key`, **we only change the sound when `key ≠ last`** (meaning you slid onto a new key; as long as you stay on the same key, it won't restart the note):

- **Step 1 (just placed on key 60)**: `key` is `60` and `last` is `-1` (different) → stop any old sound, see that `60` is in range, start playing `60`, and update `last` to `60`.
- **Step 2 (still sitting on key 60)**: `key` is `60` and `last` is `60` (the same) → do nothing, so note `60` keeps ringing smoothly.
- **Step 3 (slid off the keys)**: `key` becomes an invalid value (such as `0`) while `last` is still `60` (different) → stop the tone right away, stay quiet because the new `key` isn't between 60 and 84, and update `last` to the new value.

![Switch notes only when the key ID changes](block:music-slide/1)

{{video:music-mat.mp4|Demo: playing melodies on the music mat (unmute to listen)}}

Because this script starts with `when started` and runs in a `forever` loop, it begins automatically as soon as ByteDino powers on (or when you click the green Start button). Gently slide ByteDino from `60` to `64`. Pause for a moment to hear the sustained note, then slide off the keyboard and listen to it fall silent right away. If the wheels drag on the table, support the robot's body lightly; as long as the bottom camera stays close to the mat, it will still read fine.

## Challenge: Remember the tune you just played

1. **See the key number live**: Add a `say key` block right next to "start MIDI key." As you slide, watch the number in the screen bubble while listening. This makes it easy to spot any keys that got skipped.
2. **Build a mini recorder**: To make ByteDino remember and replay your melody, open **Data** on the left and create an empty list called `notes`. Whenever the robot lands on a new valid key (`60 ≤ key ≤ 84`), use **add to list** to append `key`. Then add a separate `when button A pressed` script to walk through the list and play each note with `play MIDI key`. Think about this: with our "only record when the key changes" rule, how do you record two `60`s in a row (like the first two notes of *Twinkle, Twinkle*)?

[Slide to play and stop when off the keys](project:music-slide)
