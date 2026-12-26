// The rainforest can be walked and flown through: every find, animal and the boss can be reached.
import assert from 'node:assert/strict';
import { ANIMALS, AREAS, ARRIVE, FALLS, FIGS, FRUIT, HIDE, HOST, LEFT, LIFT, POOL, RING, SOLIDS, STAND, STORY, TRAIL, WATER, bed, free, inWater, keepIn, ride, where } from './rainforest.js';
import { pathOn } from './layout.js';

const gap = ([a, b], [c, d]) => Math.hypot(a - c, b - d);
const walk = (to) => pathOn((x, z) => free(x, z), ARRIVE, to, .9).at(-1);
const reach = (to, near, what) => { const end = walk(to); assert(end && gap(end, to) < near, `${what} cannot be reached: ${end}`); };

assert.equal(AREAS.length, STORY.length);
assert(free(...ARRIVE));
reach(HOST, .2, 'the guide'); reach(RING, 2.5, 'the balloon'); reach(STAND, .5, 'the battle'); reach(LIFT[0], 1.5, 'the flying fox'); reach(LIFT[1], 1.5, 'its end');
for (const a of AREAS) {
  assert.equal(a.finds.length, 5);
  for (const [i, c] of a.finds.entries()) {
    assert(free(...c), `${a.name} ${i} is inside something`);
    reach(c, .2, `${a.name} ${i}`);
    for (const d of a.finds.slice(i + 1)) assert(gap(c, d) > 6, `${a.name}: two finds are too close`);
  }
}
for (const p of AREAS[1].finds) assert(inWater(...p), 'a frog is not in the pool');
for (const p of [...AREAS[0].finds, ...AREAS[2].finds, ARRIVE, HOST, STAND]) assert(bed(...p) > WATER + .2, `${p} is under water`);
for (const p of TRAIL) assert(free(...p), `a knot at ${p} is inside something`);
for (const [id, a] of Object.entries(ANIMALS)) {
  assert(a.fact.endsWith('.') && !a.fact.includes('!'), id);
  let closest = Infinity;
  for (let t = 0; t < 60; t += .5) {
    const [x, y, z] = where(id, t);
    if (a.swims) assert(y > bed(x, z) && inWater(x, z), `${id} is on land`);
    else assert(y >= bed(x, z) - .01, `${id} is in the ground`);
    if (!a.up) for (const [sx, sz, r] of SOLIDS) assert(Math.hypot(x - sx, z - sz) > r + .4, `${id} walks through something at ${sx}, ${sz}`);
    const end = t % 5 ? null : walk([x, z]);
    if (end) closest = Math.min(closest, gap(end, [x, z]));
  }
  assert(closest < 2, `${id} cannot be reached`);
}
assert(Math.abs(bed(...HIDE) - bed(...STAND)) < .4, 'the battle is on a slope');
assert(bed(FALLS[0][0], FALLS[0][2] - 1) > FALLS[0][1] - .6 && inWater(FALLS[1][0], FALLS[1][2]), 'the waterfall hangs in the air');
// Nothing is in the way of the flying fox, on either side.
for (let v = .06; v < .97; v += .02) {
  const [x, y, z] = ride(v);
  for (const s of [-1, 0, 1]) assert(y > bed(x + LEFT[0] * s, z + LEFT[1] * s) + .1, `the flying fox hits the ground at ${v.toFixed(2)}`);
  for (const p of FIGS) assert(gap([x, z], p) > 6.5, `the flying fox hits a fig at ${v.toFixed(2)}`);
  for (const [a, b, r] of SOLIDS) if (y < bed(a, b) + 6) assert(gap([x, z], [a, b]) > r + 1.9 || v < .1 || v > .9, `the flying fox hits something at ${a}, ${b}`);
}
FRUIT.slice(1).forEach(([v], k) => assert(v > FRUIT[k][0] && v < .95));
assert(gap(POOL, FALLS[1].filter((_, k) => k !== 1)) < POOL[2]);
for (let k = 0; k < 400; k++) { // nobody gets out, however hard they push
  const p = keepIn({ x: Math.cos(k) * 90, y: 0, z: Math.sin(k * 1.7) * 110 - 30 });
  assert(Math.hypot(p.x / 44, (p.z + 31) / 56) < 1.001);
}
console.log('rainforest ok');
