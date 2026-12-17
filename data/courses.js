const A = "whenButtonPressed 'A'\n",
  B = "whenButtonPressed 'B'\n";
const mood = (name) => `'DINO face mood' '${name}'`;
const note = (n, ms) => `'play tone' 'nt;${n}' 0 ${ms}`;
const color = (r, g, b) => `(colorSwatch ${r} ${g} ${b} 255)`;
const volume = "'[io:dinoVolume]' 5",
  clear = "'[display:mbDisplayOff]'",
  dot = "'[display:mbPlot]' 3 3";
const x = "('DINO position_X')",
  y = "('DINO position_Y')",
  heading = "('DINO direction')";
const pos = `${x} ${y} ${heading}`;
const move = (dir, t) => `'DINO move for msecs' 'cocube;${dir}' 15 ${t}`;
const rotate = (dir) => `'DINO rotate for msecs' 'cocube;${dir}' 15 200`;
const to = (x, y) => `'DINO move to' ${x} ${y} 15`;
const open = "'Dino gripper open'",
  stop = "'Dino gripper stop'";
const brake = "'DINO wheels brake'";
const tof = "('Dino ToF distance')",
  light = "('Dino light level')",
  read = "('Dino gesture read')",
  voice = "('Dino ASR command')";
const neo = 'neoPixelAttach 48 16\nclearNeoPixels';
const signal = (ms) => [dot, note('c', ms), clear].join('\n');
const codes =
  '.- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --..';
const scale = "('DINO card ID')";
const within = '(and (key >= 60) (key <= 84))';
const black = (n) => `('Dino tracker black' '${n}')`;
const steer = [
  [1, 6, 18],
  [5, 18, 6],
  [2, 12, 18],
  [4, 18, 12],
  [3, 16, 16],
]
  .map(
    ([n, l, r]) => `  if ${black(n)} {
    'DINO set wheels' ${l} ${r}
    waitMillis 60
    ${brake}
    exitLoop
  }`,
  )
  .join('\n');
module.exports = {
  welcome: {
    welcome: [
      mood('happy'),
      mood('happy') + '\nwaitMillis 1000\n' + mood('sleepy'),
      `repeat 3 {
  ${mood('happy')}
  waitMillis 500
  ${mood('sleepy')}
  waitMillis 500
}`,
    ],
  },
  connect: { connect: ["('DINO battery percentage')", "'[display:mbDisplay]' 15237440"] },
  eyes: {
    eyes: [
      A + mood('happy'),
      B + mood('sleepy'),
      "'[tft:dinoFaceColor]' " + color(0, 180, 160),
      "'[tft:dinoFaceBlink]'",
    ],
    'eyes-wake': [
      A +
        `${mood('sleepy')}
waitMillis 1000
'[tft:dinoFaceColor]' ${color(0, 180, 160)}
${mood('surprised')}
${volume}
'DINO roar'
${mood('happy')}`,
    ],
  },
  music: {
    music: [
      volume,
      "'play frequency' 261 500",
      'stopTone',
      A + ['c', 'e', 'g'].map((n, i) => note(n, i === 2 ? 400 : 200)).join('\n'),
      B +
        `for i 8 {
  playMIDIKey (59 + i) 150
}`,
    ],
    'music-beat': [
      `local 'beat' 300
repeat 2 {
  ${['c', 'd', 'e', 'c'].map((n) => note(n, 'beat')).join('\n  ')}
}`,
      `local 'beat' 400
${['c', 'c', 'g', 'g', 'a', 'a', 'g'].map((n, i) => note(n, i === 6 ? '(beat * 2)' : 'beat')).join('\n')}`,
    ],
  },
  map: {
    map: [
      "('DINO on the mat')",
      x,
      y,
      heading,
      'sayIt 123',
      `forever {
  sayIt ${pos}
  waitMillis 150
}`,
      `forever {
  graphIt ${pos}
  waitMillis 100
}`,
    ],
    'map-square': [
      `repeat 4 {
  'DINO move by step' 'cocube;forward' 30 50
  waitMillis 400
  'DINO rotate by degree' 'cocube;left' 30 90
  waitMillis 400
}`,
      [0, 90, 180, 270]
        .map((a) => `'DINO rotate to angle' ${a} 30\n'DINO move by step' 'cocube;forward' 30 50`)
        .join('\n'),
    ],
    'map-maze': [
      [
        [25, 125],
        [175, 125],
        [175, 175],
        [275, 175],
        [175, 175],
        [175, 25],
        [125, 25],
        [175, 25],
        [175, 75],
        [275, 75],
        [275, 25],
      ]
        .map(([px, py]) => `'DINO move to' ${px} ${py} 40`)
        .join('\n'),
    ],
    'map-replay': [
      `whenButtonPressed 'A'
'[tft:clear]'
if ((size list_x) == 0) {
  list_x = ('[data:makeList]')
  list_y = ('[data:makeList]')
  num = 0
}
if ('DINO on the mat') {
  '[data:addLast]' ('DINO position_X') list_x
  '[data:addLast]' ('DINO position_Y') list_y
  num += 1
  sendBroadcast 'show number'
}`,
      `whenBroadcastReceived 'show number'
displayCharacter num
'play tone' 'nt;c' 0 150
'play tone' 'nt;g' 0 150
waitMillis 200`,
      `whenButtonPressed 'B'
num = 0
displayCharacter num
forever {
  if ((size list_x) != 0) {
    'DINO move to' (at 1 list_x) (at 1 list_y) 40
    ${clear}
    '[data:delete]' 1 list_x
    '[data:delete]' 1 list_y
    num += 1
    displayCharacter num
    'play tone' 'nt;c' 0 150
    'play tone' 'nt;g' 0 150
  } else {
    waitMillis 300
    ${clear}
    exitLoop
  }
}`,
    ],
  },
  'music-map': {
    'music-map': [
      scale,
      A +
        `local 'key' ${scale}
if ${within} {
  playMIDIKey key 300
}`,
    ],
    'music-slide': [
      `whenStarted
${volume}
local 'last' -1
forever {
  local 'key' ${scale}
  if (key != last) {
    stopTone
    if ${within} {
      tone_startMIDIKey key
    }
    last = key
  }
  waitMillis 10
}`,
    ],
  },
  morse: {
    morse: [A + signal(120), B + signal(360)],
    'morse-read': [
      `whenStarted
buff = ''
codes = ('[data:split]' '${codes}' ' ')
letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'`,
      `whenButtonPressed 'B'
${clear}
${dot}
resetTimer
tone_startNote 'nt;c' 0
waitUntil (not (buttonB))
stopTone
${clear}
if ((timer) <= 200) {
  sayIt '.'
  buff = ('[data:join]' buff '.')
} else {
  sayIt '-'
  buff = ('[data:join]' buff '-')
}
resetTimer`,
      `whenCondition (and (and ((timer) >= 1000) ((size buff) > 0)) (not (buttonB)))
local 'index' ('[data:find]' buff codes)
if (index > 0) {
  displayCharacter (at index letters)
} else {
  displayCharacter '?'
}
sayIt buff
buff = ''`,
    ],
  },
  gripper: {
    gripper: [open, "'Dino gripper close'", "'Dino gripper degrees' 35", stop],
    'gripper-carry': [
      `${open}
'DINO move to' 25 125 40
'DINO move to' 75 125 40
'Dino gripper close'
'DINO move to' 175 125 40
'DINO move to' 175 75 40
'DINO move to' 275 75 40
'DINO rotate to angle' 180 30
${open}`,
    ],
  },
  lights: {
    lights: [
      "'Dino strip configure' 48 'SCL'",
      A + "'Dino strip color' " + color(0, 32, 12),
      B + "'Dino strip clear'",
    ],
    'lights-run': [
      `${neo}
for i 48 {
  setNeoPixelColor i ${color(20, 0, 0)}
  waitMillis 80
  setNeoPixelColor i ${color(0, 0, 0)}
}`,
      `${neo}
setNeoPixelColor 1 ${color(20, 0, 0)}
setNeoPixelColor 2 ${color(0, 20, 0)}
setNeoPixelColor 3 ${color(0, 0, 20)}
forever {
  rotateNeoPixelsBy 1
  waitMillis 100
}`,
    ],
    'lights-hue': [
      `${neo}
for i 48 {
  setNeoPixelColor i ${color(180, 0, 0)}
  NeoPixel_shift_color i (i * 5)
}
forever {
  NeoPixel_shift_all_colors 10
  waitMillis 100
}`,
    ],
  },
  distance: {
    distance: [
      "('Dino ToF connected')",
      tof,
      `forever {
  local 'mm' ${tof}
  sayIt mm
  if (mm >= 0) {
    graphIt mm
  }
  waitMillis 100
}`,
      A +
        `local 'mm' ${tof}
if (mm >= 0) {
  if (mm < 120) {
    ${dot}
  } else {
    ${clear}
  }
} else {
  sayIt mm
}`,
    ],
    'distance-follow': [
      A +
        `forever {
  local 'mm' ${tof}
  if (or (mm < 60) (mm > 300)) {
    '[display:mbDisplay]' 15237440
    ${brake}
  } (mm > 180) {
    '[display:mbDisplay]' 4347332
    'DINO move' 'cocube;forward' 25
  } (mm < 120) {
    '[display:mbDisplay]' 4674692
    'DINO move' 'cocube;backward' 25
  } else {
    '[display:mbDisplay]' 15237440
    ${brake}
  }
  waitMillis 50
}`,
    ],
  },
  light: {
    light: [
      light,
      `repeat 20 {
  local 'raw' ${light}
  if (raw >= 0) {
    graphIt raw
  }
  waitMillis 100
}`,
      A +
        `local 'raw' ${light}
if (raw < 0) {
  sayIt raw
} else {
  if (raw < 200) {
    ${dot}
  } else {
    ${clear}
  }
}`,
    ],
  },
  tracker: {
    tracker: [
      black(3),
      "('Dino tracker white' '3')",
      A +
        `${clear}
forever {
  for i 5 {
    if ('Dino tracker black' i) {
      '[display:mbPlot]' i 3
    } else {
      '[display:mbUnplot]' i 3
    }
  }
  waitMillis 100
}`,
    ],
    'tracker-drive': [
      A +
        `forever {
  if (or ${black('all')} ('Dino tracker white' 'all')) {
    ${brake}
  } ${black(1)} {
    'DINO set wheels' 10 40
  } ${black(5)} {
    'DINO set wheels' 40 10
  } ${black(2)} {
    'DINO set wheels' 20 40
  } ${black(4)} {
    'DINO set wheels' 40 20
  } ${black(3)} {
    'DINO set wheels' 40 40
  } else {
    ${brake}
  }
}`,
    ],
  },
  voice: {
    voice: [
      voice,
      A +
        `forever {
  local 'cmd' ${voice}
  if (cmd > 0) {
    sayIt cmd
  }
  waitMillis 100
}`,
      "'Dino ASR play' 19",
    ],
    'voice-drive': [
      A +
        `forever {
  local 'cmd' ${voice}
  if (cmd == 19) {
    'DINO move' 'cocube;forward' 25
  } (cmd == 20) {
    'DINO move' 'cocube;backward' 25
  } (cmd == 21) {
    ${brake}
  }
  waitMillis 100
}`,
    ],
  },
  game: {
    game: [
      A +
        `repeat 4 {
  ${mood('sleepy')}
  waitMillis 500
  ${mood('happy')}
  waitMillis 500
}`,
      B + note('g', 120),
    ],
    'game-score': [
      A +
        `local 'score' 0
repeat 4 {
  ${mood('sleepy')}
  waitMillis (random 500 1600)
  local 'ready' (not (buttonB))
  ${mood('happy')}
  resetTimer
  repeatUntil ((timer) >= 500) {
    if (and ready (buttonB)) {
      score = (score + 1)
      ready = false
    }
    waitMillis 10
  }
}
${clear}
displayCharacter score
sayIt score`,
    ],
  },
};
