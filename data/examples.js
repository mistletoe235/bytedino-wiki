// Each project is independent. Keep wheel actions short and manually triggered.
const clear = "'[display:mbDisplayOff]'";
const on = (x) => `'[display:mbPlot]' ${x} 3`;
const off = (x) => `'[display:mbUnplot]' ${x} 3`;
const push = (key) => `whenButtonPressed '${key}'`;
const pulse = (x, ms) => [on(x), `waitMillis ${ms}`, off(x)].join('\n');
const loop = (head, body) => head + ' {\n  ' + body.replaceAll('\n', '\n  ') + '\n}';
const sweep = loop('for i 5', pulse('i', 300));
const go = "'DINO move for msecs' 'cocube;forward' 20 400";
const turn = "'DINO rotate for msecs' 'cocube;left' 20 300";
const wheels = (l, r, t, how) => `'DINO set wheels' ${l} ${r}\nwaitMillis ${t}\n'DINO wheels ${how}'`;
const volume = "'[io:dinoVolume]' 5";
const song = ['c', 'e', 'g'].map((n) => `'play tone' 'nt;${n}' 0 500`).join('\n');
const receive = "whenBroadcastReceived 'go!'\n";
const send = push('A') + '\n' + volume + "\nsendBroadcast 'go!'";
module.exports = {
  pixels: {
    'pixels-first': [
      "'[display:mbDisplay]' 15237440",
      clear,
      on(1),
      off(1),
      [clear, pulse(1, 300), pulse(2, 300)].join('\n'),
    ],
    pixels: [
      [push('A'), clear, sweep].join('\n'),
      [push('B'), clear, loop('for i 5', pulse('(6 - i)', 150))].join('\n'),
    ],
  },
  motion: {
    motion: [go, turn, wheels(20, 20, 400, 'stop'), wheels(20, 20, 400, 'brake'), wheels(20, 40, 600, 'brake')],
    'motion-square': [loop('repeat 4', [go, 'waitMillis 500', turn, 'waitMillis 500'].join('\n'))],
  },
  broadcast: {
    broadcast: [
      [push('B'), volume, clear, sweep, song].join('\n'),
      receive + clear + '\n' + sweep,
      receive + song,
      send,
    ],
    'broadcast-truck': [
      receive + "'DINO move for msecs' 'cocube;forward' 30 600",
      receive + "'play tone' 'nt;c' 0 300\n'play tone' 'nt;g' 0 300",
      send,
    ],
    'broadcast-keyboard': [
      "whenBroadcastReceived 'w'\n'DINO move' 'cocube;forward' 40",
      "whenBroadcastReceived 's'\n'DINO move' 'cocube;backward' 40",
      "whenBroadcastReceived 'a'\n'DINO rotate for msecs' 'cocube;left' 30 1000",
      "whenBroadcastReceived 'd'\n'DINO rotate for msecs' 'cocube;right' 30 1000",
      "whenBroadcastReceived 'w-up'\n'DINO wheels brake'",
      "whenBroadcastReceived 's-up'\n'DINO wheels brake'",
      "whenBroadcastReceived 'a-up'\n'DINO wheels brake'",
      "whenBroadcastReceived 'd-up'\n'DINO wheels brake'",
      "whenBroadcastReceived 'j'\n'Dino gripper open'",
      "whenBroadcastReceived 'k'\n'Dino gripper close'",
    ],
  },
};

Object.assign(module.exports, require('./courses'));
