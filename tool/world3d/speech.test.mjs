import assert from 'node:assert/strict';
import { Speech, shapeOf } from './speech.js';

// Lips close on m, b and p, open wide on a, and rest when nobody speaks.
assert.equal(shapeOf('M')[0], 0);
assert(shapeOf('a')[0] > .9);
assert.equal(shapeOf(undefined)[0], 0);
let heard = 0;
const s = new Speech('Hello there, friend. Ready?', (n) => { assert(n >= heard); heard = n; });
let time = 0;
while (!s.done) { s.step(1 / 60); time += 1 / 60; assert(time < 10); }
assert.equal(heard, 27);
assert(time > 1 && time < 4, `took ${time}s`);
const quick = new Speech('Tap to skip.', (n) => { heard = n; });
quick.finish();
assert(quick.done && heard === 12);
// With a recording, words keep to it however slow the frames are, and a tap does not cut it off.
let now = 0, read = 0;
const clip = new Speech('Hello there. More to read.', (n) => { read = n; });
clip.hold(); clip.step(1); assert.equal(clip.at, 0);
clip.follow(() => now, 0, 12, 2);
now = 1; clip.step(.01); assert(clip.at > 4 && clip.at < 12);
now = 2; clip.step(.01); clip.step(5); assert.equal(clip.at, 12);
clip.finish(); assert(!clip.done && read === 26);
clip.release(); clip.finish(); assert(clip.done);
console.log('mouths follow the words');
