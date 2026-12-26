import assert from 'node:assert/strict';
import { rough } from './far.js';

// A flat sheet of 40 by 40 squares, half red and half blue.
const N = 41, at = [], hue = [], index = [];
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { at.push([x / 10, 0, y / 10]); hue.push(x < 20 ? [1, 0, 0] : [0, 0, 1]); }
for (let y = 0; y < N - 1; y++) for (let x = 0; x < N - 1; x++) { const k = y * N + x; index.push(k, k + N, k + 1, k + 1, k + N, k + N + 1); }
const list = (a) => ({ count: a.length, getX: (i) => a[i][0], getY: (i) => a[i][1], getZ: (i) => a[i][2] });
const far = rough({ attributes: { position: list(at), color: list(hue) }, index: { array: index } }, .5);
assert(far.length > 60 && far.length < index.length / 10, `${far.length} of ${index.length}`);
assert(far.every((i) => i < at.length));
for (let k = 0; k < far.length; k += 3) assert.equal(new Set(far.slice(k, k + 3)).size, 3);
assert(far.some((i) => hue[i][0]) && far.some((i) => hue[i][2]), 'both colours are still there');
const xs = far.map((i) => at[i][0]);
assert(Math.min(...xs) < .3 && Math.max(...xs) > 3.7, 'it did not shrink');
console.log('far ok');
