## 1. Two secrets of sound: pitch and duration

In this lesson we turn ByteDino into a tiny electronic keyboard. Set the robot on your desk and keep the speaker away from your ears. Open **ByteDino** on the left and click **set sound volume** with `5` so the volume starts nice and comfortable.

![Set sound volume to 5](block:music/1)

Next, open **Tone** on the left, drag out `play frequency 261 for 500 ms`, and click it to run. Sound comes from vibrations: `261` means about 261 vibrations per second (measured in hertz), which controls how high or low the note sounds; `500` milliseconds (half a second) controls how long the note lasts.

![Play 261 Hz for half a second](block:music/2)

Test what each number does: change `261` to `523` and click again—the note jumps noticeably higher (exactly one octave up!). Now change `500` to `1000`: the pitch stays the same, but the note stretches out for a full second. Whenever you want a pause (a rest) between two notes, just tuck a `wait` block in between them.

**Tone** also has a `start tone` block with no duration slot—once you click it, the note keeps playing non-stop. If that happens, click **stop tone** to quiet it right away.

![Stop tone](block:music/3)

## 2. Three ways to write a tune: frequency, notes, and MIDI

Memorizing the frequency number for every single note is hard work, so MicroBlocks gives you easier ways to write music. Use the chart below to match solfège (`do re mi fa sol la ti`) with the letter note names `C D E F G A B`:

{{notes}}

In **Tone**, find the `play note` block and try picking `c`, `e`, and `g` (that is do, mi, sol). In MicroBlocks, the **octave** number picks how high or low the range is: **`octave 0`** is the standard middle range (Middle C ≈ 262 Hz, MIDI 60—matching the frequencies in the chart above), **`octave 1`** is one octave higher (523 Hz), and **`octave -1`** is one octave lower.

The stack below uses `octave 0` (matching do, mi, sol in the chart) and stretches the final `g` to `400` milliseconds so the ending feels grounded. Build it and tap **button A** to hear how it sounds:

![Press A to play C, E, and G](block:music/4)

The third way is **MIDI note numbers**, which number every white and black key on a piano in order: Middle C is `60`, the black key right next to it (C sharp) is `61`, D is `62`, and so on. Adding `1` raises the note by one semitone, and 12 steps make a full octave.

Using the counting loop from Lesson 04, let `i` count from `1` to `8` and play `59 + i` each time. Why `59 + i` instead of `60 + i`? Because `i` starts at `1`: on round 1, `59 + 1 = 60` (Middle C), on round 2 it is `61`, all the way up to `59 + 8 = 67`. Tap **button B** and you will hear the notes climbing one tiny step at a time like a staircase—because it hits the black keys in between, it sounds tighter than a normal do-re-mi scale.

![Press B to climb by semitones](block:music/5)

[Frequency, notes and MIDI](project:music)

## 3. Control the tempo with a variable: *Frère Jacques*

Hum the opening of *Frère Jacques* (*Are You Sleeping*): `C D E C, C D E C`. Both lines are identical, so a `repeat 2` loop saves half the blocks right away.

What if you later want to play the whole song twice as fast? Changing the duration on every single note block one by one would be a chore. That is where a **variable** shines—think of a variable as a labeled box that holds a number, and anywhere your program needs that number, it simply looks inside the box.

Open **Variables** on the left, drag out a `local` variable block, name it `beat`, and set it to `300`. Just like dragging `i` in Lesson 04, drag `beat` into the duration slot of every note:

![One beat variable controls four notes](block:music-beat/1)

Now change `300` to `150` at the top, and the entire melody instantly plays twice as fast! Next, try adding the second phrase `E F G`: the first two notes take one beat each (`beat`), and the final `G` lasts two beats—grab a multiplication block from **Operators** and drop `beat × 2` into its duration slot.

## Challenge: play all of *Twinkle, Twinkle, Little Star*

The stack below already uses the local variable `beat` (set to a relaxed, singable `400` ms) to play the first line of *Twinkle, Twinkle, Little Star*: `C C G G A A G`—one `beat` for each of the first six notes, and `beat × 2` (`800` ms) for the final held `G`. Want the whole song faster or slower later? Just change that one number at the top!

![First line of Twinkle, Twinkle, Little Star](block:music-beat/2)

Keep building to finish the whole song:
- **Line 2:** `f f e e d d c` (hold the last `c` for two beats)
- **Line 3:** `g g f f e e d` (hold the last `d` for two beats)
- **Line 4:** repeat Line 3
- **Lines 5 & 6:** repeat Line 1 and Line 2 for the grand finale!

[Two opening phrases](project:music-beat)
