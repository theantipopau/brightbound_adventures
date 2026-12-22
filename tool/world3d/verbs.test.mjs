// Run with: node verbs.test.mjs
import assert from 'node:assert';
import { fuelFor, tilesFor, trace } from './verbs.js';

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
console.log('verbs ok');
