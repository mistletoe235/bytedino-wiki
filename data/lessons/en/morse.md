## 1. Send a distress signal with sound and light

Long before telephones and the internet existed, people sent messages across long distances using **Morse code**. It relies on just two basic signals: a **short signal called a dot (`.`)** and a **long signal called a dash (`-`)**. By combining dots and dashes in different patterns, you can represent all 26 letters and the digits 0–9.

Start by building a manual telegraph to try it out: tap **button A** for a 120-millisecond short beep (dot), and tap **button B** for a 360-millisecond long beep (dash). Each time it beeps, the little LED right in the center of the screen lights up too.

![Dot, 120 milliseconds](block:morse/1)

![Dash, 360 milliseconds](block:morse/2)

The international distress signal **SOS** uses three letters: `S` is three dots (`...`), and `O` is three dashes (`---`). Try tapping out `AAA` (pause) `BBB` (pause) `AAA` in rhythm. A clear pause between letters is essential. Without gaps, everything blurs together and a listener cannot tell where one letter ends and the next begins. If a friend is nearby, ask them to turn away from the robot and guess by ear whether you sent SOS.

[Send SOS with sound and light](project:morse)

## 2. Capstone challenge: turn ByteDino into an automatic decoder

Decoding dots and dashes in your head takes a lot of focus. Can ByteDino listen to our tapping and show the letter right on its screen? This project brings together timers, global variables, and list lookup—**feel free to open the "One-button decoder" project at the bottom of the page and try it out first**, then walk through the three scripts below step by step.

To enter dots, dashes, and letter breaks using just a single button, we'll use only **button B** and let **how long you hold it down** tell the signals apart:

| What you do | How the robot reads it |
| --- | --- |
| Hold button B for `200` ms or less | Adds a dot `.` |
| Hold button B for more than `200` ms | Adds a dash `-` |
| Release button B and pause for `1000` ms (1 second) | Finishes the letter, looks it up, and displays it |

{{morse}}

This program runs as **three concurrent event scripts**, each handling one clear job:

### Step 1: Build the Morse lookup table (`when started`)
When ByteDino starts up, it creates an empty text variable `buff` (short for "buffer") to hold incoming dots and dashes, along with two matching lookup tables:
- `codes`: all 26 Morse codes from A to Z in one text string **separated by spaces**, turned into a list with the `split` block;
- `letters`: `ABCDEFGHIJKLMNOPQRSTUVWXYZ` in the exact same order (**with no spaces between letters**).

![Build the lookup table on start](block:morse-read/1)

### Step 2: Time each press of button B (`when button B pressed`)
Whenever you press **button B**, the robot clears the screen, lights up the center LED, resets the timer, starts a tone, and waits until you let go. As soon as you release button B, it turns off the tone and LED and checks the timer: `200` ms or less appends a period `.` to `buff`, and anything longer appends a hyphen `-`. Finally, it resets the timer again to start measuring the pause after the press.

![Time button B to record dots and dashes](block:morse-read/2)

### Step 3: Decode and display after a 1-second pause (`when ...`)
This third event script triggers automatically whenever `timer >= 1000` **and** `size of buff > 0` **and** `not (button B)` (checking that B is released prevents a long hold over 1 second from finishing the letter early). It searches for `buff` in `codes`, looks up the matching character in `letters`, and shows it on the screen (or `?` if the pattern is not in the table). For example, `-.-.` sits at position 3 in `codes`, so the robot displays the 3rd letter in `letters` (`C`). It also shows `buff` in a bubble and resets `buff` to empty so you can tap the next letter right away.

![Decode the letter after a 1-second pause](block:morse-read/3)

## 3. Test it out: spell the word CUBE

Click the green Start button once (or simply power ByteDino on offline, since the three event scripts run on their own). Tap a letter with **button B**, then release and wait 1 second to see it appear on the screen. Once the letter shows up, you can tap the next letter right away with button B, spelling out `CUBE` in one go without touching the editor. Start with a few short letters to get a feel for the timing:

| Letter | Morse code | How to press |
| --- | --- | --- |
| E | `.` | 1 short press |
| T | `-` | 1 long press |
| A | `.-` | short, long |
| N | `-.` | long, short |
| U | `..-` | short, short, long |

If your dots keep turning into dashes, raise the cutoff threshold in the program from `200` ms to `250` or `300` ms. That gives you more room for short taps. Once you get the rhythm, use the Morse chart above to tap out `C`, `U`, `B`, `E`, or spell your own initials.

## Challenge: Teach the decoder digits 0–9

Right now the decoder only recognizes A through Z. Look up the codes for digits `0`–`9` in the Morse chart above to expand it:
1. Add `0123456789` right onto the end of `letters` (**do not add any spaces**).
2. Add one space to the end of `codes`, followed by the 10 digit codes from `0` to `9` in order from the chart above (use standard periods `.` and hyphens `-`, **separated by a single space**).

Once you've updated both strings, try tapping out your birthday with button B!

[One-button decoder](project:morse-read)
