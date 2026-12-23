// Run with: node verbs.test.mjs
import assert from 'node:assert';
import { LIVES, SENTENCES, SIGNS, STORIES, countFor, fuelFor, launchFor, tilesFor, trace } from './verbs.js';

for (let i = 0; i < 3000; i++) {
  const p = tilesFor();
  assert(!trace(p).joined || Object.keys(p.right).length, 'a path exists');
  assert(!trace(p).joined, 'the puzzle does not start solved');
  for (const [k, sides] of Object.entries(p.right)) p.open[k] = sides;
  assert(trace(p).joined, 'the answer joins the arrow to the star');
}
for (const year of [3, 5, 7, 9]) for (let i = 0; i < 500; i++) {
  const { goal, words, sizes } = fuelFor(year), n = words.match(/\d+/g).map(Number);
  const made = year >= 7 ? n[0] / 10 : year >= 5 ? n[0] * 100 + n[1] * 10 + n[2] : n[0] * 10 + n[1];
  assert.equal(made, goal);
  let left = Math.round(goal * 10);
  for (const s of sizes) left %= Math.round(s * 10);
  assert.equal(left, 0, 'the pumps can make it');
}
// Every job has one step for each of the five pieces, and no two steps look the same.
for (const steps of [...SIGNS.flat(), ...STORIES, ...LIVES, ...SENTENCES.flat().map((s) => s.split(' '))]) {
  assert.equal(new Set(steps).size, 5, steps.join(' / '));
}
for (const words of SIGNS.flat()) assert.deepEqual(words, [...words].sort());
for (const year of [3, 5, 7, 9]) for (let i = 0; i < 500; i++) {
  const all = launchFor(year), { by, right } = countFor(year, true);
  assert(all.length === 5 && all.every((n, k) => !k || n < all[k - 1]), 'the countdown goes down');
  assert(right.length === 5 && right.every((n, k) => n >= by && (!k || n === right[k - 1] - by)), 'counting back lands on each step');
}
console.log('verbs ok');
