const fs = require('node:fs');
const assert = require('node:assert/strict');
const examples = require('../data/examples');
const { isPublished } = require('../data/publish');

// Verify the exported programs, not just the first selector of each picture.
for (const lessons of Object.values(examples)) {
  for (const [key, stacks] of Object.entries(lessons)) {
    const file = fs.readFileSync('data/projects/' + key + '.ubp', 'utf8');
    const main = file.split('\nmodule Dino\n')[0];
    const bodies = [...main.matchAll(/^script \d+ \d+ (?:\{\n([\s\S]*?)\n\}\n(?=\n|$)|(\(.*\))$)/gm)].map(
      (m) => m[1] || m[2],
    );
    assert.deepEqual(bodies, stacks, key + ' needs a fresh IDE export');
  }
}

const [out, back] = examples.pixels.pixels;
for (const [stack, x, ms] of [
  [out, 'i', 300],
  [back, '(6 - i)', 150],
]) {
  assert(
    stack.includes(`for i 5 {\n  '[display:mbPlot]' ${x} 3\n  waitMillis ${ms}\n  '[display:mbUnplot]' ${x} 3`),
  );
}
const [, , coast, brake, curve] = examples.motion.motion;
assert.equal(coast.replace('wheels stop', 'wheels brake'), brake);
for (const stack of [coast, brake, curve])
  assert.match(stack, /^'DINO set wheels' \d+ \d+\nwaitMillis 1000\n'DINO wheels (stop|brake)'$/);
assert.match(examples.motion['motion-square'][0], /^repeat 4 \{\n\s+'DINO move for msecs'[\s\S]+'DINO rotate for msecs'[^\n]+\n\}$/);

const [sequential, lights, notes, starter] = examples.broadcast.broadcast;
const body = (stack) => stack.slice(stack.indexOf('\n') + 1);
assert.equal(sequential.split('\n').slice(2).join('\n'), body(lights) + '\n' + body(notes));
assert.equal(body(lights), body(out));
assert.doesNotMatch(examples.broadcast.broadcast.join('\n'), /DINO (move|rotate|set wheels)/);
assert.match(starter, /^whenButtonPressed 'A'[\s\S]*sendBroadcast 'go!'$/);
assert.match(sequential, /^whenButtonPressed 'B'/);
for (const stacks of [examples.broadcast.broadcast, examples.broadcast['broadcast-truck']]) {
  assert.equal(stacks.filter((s) => s.startsWith("whenBroadcastReceived 'go!'")).length, 2);
  assert.equal(stacks.at(-1), starter);
}
const sumNotes = (stack) =>
  [...stack.matchAll(/'play tone' .* (\d+)$/gm)].reduce((sum, m) => sum + Number(m[1]), 0);
assert.equal(sumNotes(notes), 5 * 300);
const [truck, tune] = examples.broadcast['broadcast-truck'];
assert.match(truck, /'DINO move for msecs' 'cocube;forward' 30 600$/);
assert.equal(sumNotes(tune), 600);
console.log('PASS exported projects, movement limits, sweep and broadcast comparisons.');

// Keep the stationary exercises independent of their driving challenges.
for (const key of [
  'map',
  'distance',
  'tracker',
  'voice',
  'gripper',
  'music-map',
  'morse',
  'lights',
  'light',
  'game',
]) {
  assert.doesNotMatch(examples[key][key].join('\n'), /DINO (?:move|rotate|set wheels|track target)/, key);
}
const follow = examples.distance['distance-follow'][0];
assert(follow.indexOf('mm < 60') < follow.indexOf('DINO move'));
assert.match(follow, /mm > 300[\s\S]*DINO wheels brake/);
const tracker = examples.tracker['tracker-drive'][0];
assert.deepEqual(
  [...tracker.matchAll(/tracker black' '(\w+)'/g)].map((m) => m[1]),
  ['all', '1', '5', '2', '4', '3'],
);
assert.equal((tracker.match(/'DINO set wheels' \d+ \d+/g) || []).length, 5);
const sliding = examples['music-map']['music-slide'][0];
assert.match(
  sliding,
  /whenStarted[\s\S]*forever[\s\S]*key != last[\s\S]*stopTone[\s\S]*key >= 60[\s\S]*key <= 84[\s\S]*tone_startMIDIKey key[\s\S]*last = key/,
);
const decoder = examples.morse['morse-read'].join('\n');
const codes = decoder.match(/data:split\]' '([. -]+)'/)[1].split(' ');
assert.equal(new Set(codes).size, 26);
assert.match(decoder, /whenButtonPressed 'B'[\s\S]*timer\) <= 200[\s\S]*whenCondition[\s\S]*timer\) >= 1000/);
assert.equal(
  ['-.-.', '..-', '-...', '.'].map((c) => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[codes.indexOf(c)]).join(''),
  'CUBE',
);
for (const asrFile of ['data/asr.md', 'data/asr-en.md', 'data/asr-es.md']) {
  assert.equal(
    fs
      .readFileSync(asrFile, 'utf8')
      .split('\n')
      .filter((r) => /^\|\s*\d+\s*\|/.test(r)).length,
    138,
    asrFile,
  );
}
for (const locale of ['cn', 'en', 'es']) {
  const page = (key) => fs.readFileSync('dist/' + locale + '/activities/' + key + '/index.html', 'utf8');
  for (const key of ['start', ...Object.keys(examples)].filter(isPublished)) assert(!page(key).includes('{{'), key);
  if (isPublished('tracker')) assert(page('tracker').includes('print/A4_track.pdf'));
  assert(page('map').includes('materials/comap.webp'));
  assert(page('gripper').includes('materials/comap.webp'));
  if (isPublished('voice')) assert(page('voice').includes('class="commands"'));
  assert(page('music').includes('262</td>'));
  for (const c of codes) assert(page('morse').includes('<td>' + c + '</td>'));
  if (isPublished('lights')) assert(page('lights').includes('16') && page('lights').includes('17'));
}
console.log('PASS sensor exercises, motion guards, maps, MIDI, Morse and ASR references.');
