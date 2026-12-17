// Main project keys also define the course order.
const examples = require('./examples');
const keys = [
  'welcome',
  'connect',
  'eyes',
  'pixels',
  'music',
  'motion',
  'map',
  'music-map',
  'broadcast',
  'gripper',
  'lights',
  'distance',
  'light',
  'tracker',
  'voice',
  'morse',
  'game',
];
module.exports = Object.fromEntries(keys.map((k) => [k, examples[k][k]]));
