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
console.log('mouths follow the words');
