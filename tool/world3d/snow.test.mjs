// The high country can be walked and skied: every find, animal and the boss can be reached.
import assert from 'node:assert/strict';
import { ANIMALS, AREAS, ARRIVE, END, GATES, HIDE, HOST, LAKE, LIFT, RING, SOLIDS, STAND, STORY, TOP, TRAIL, WIDE, bed, free, keepIn, onIce, where } from './snow.js';
import { pathOn } from './layout.js';

const gap = ([a, b], [c, d]) => Math.hypot(a - c, b - d);
const walk = (to) => pathOn((x, z) => free(x, z), ARRIVE, to, .9).at(-1);
const reach = (to, near, what) => { const end = walk(to); assert(end && gap(end, to) < near, `${what} cannot be reached: ${end}`); };

assert.equal(AREAS.length, STORY.length);
assert(free(...ARRIVE));
reach(HOST, .2, 'the guide'); reach(RING, 2.5, 'the balloon'); reach(STAND, .5, 'the battle'); reach(LIFT[0], 1.5, 'the ski lift'); reach(TOP, .5, 'the top');
for (const a of AREAS) {
  assert.equal(a.finds.length, 5);
  for (const [i, c] of a.finds.entries()) {
    assert(free(...c), `${a.name} ${i} is inside something`);
    reach(c, .2, `${a.name} ${i}`);
    for (const d of a.finds.slice(i + 1)) assert(gap(c, d) > 6, `${a.name}: two finds are too close`);
  }
}
for (const p of AREAS[1].finds) assert(onIce(...p) && gap(p, LAKE) < LAKE[2] - 2);
for (const p of TRAIL) assert(free(...p), `a snowball at ${p} is inside something`);
for (const [id, a] of Object.entries(ANIMALS)) {
  assert(a.fact.endsWith('.') && !a.fact.includes('!'), id);
  let closest = Infinity;
  for (let t = 0; t < 60; t += .5) {
    const [x, y, z] = where(id, t);
    assert(y >= bed(x, z) - .01, `${id} is in the snow`);
    if (!a.up) for (const [sx, sz, r] of SOLIDS) assert(Math.hypot(x - sx, z - sz) > r + .4, `${id} walks through something at ${sx}, ${sz}`);
    const end = t % 5 ? null : walk([x, z]);
    if (end) closest = Math.min(closest, gap(end, [x, z]));
  }
  assert(closest < 2, `${id} cannot be reached`);
}
assert(Math.abs(bed(...HIDE) - bed(...STAND)) < .4, 'the battle is on a slope');
for (let a = 0; a < 6.3; a += .3) assert(Math.abs(bed(LAKE[0] + Math.cos(a) * 9, LAKE[1] + Math.sin(a) * 9) - bed(LAKE[0], LAKE[1])) < .5, 'the lake is not flat');
// The run goes down all the way, and somebody who steers at skiing speed can make every gate.
for (let z = TOP[1] + 1; z < END; z += 1) assert(bed(0, z + 1) < bed(0, z) + .16, `uphill at ${z}`);
const line = [[0, TOP[1] + 1], ...GATES, [0, END]];
line.slice(1).forEach(([x, z], k) => {
  const [a, b] = line[k];
  assert((Math.abs(x - a) - WIDE) / 7 < (z - b) / 13, `gate ${k} is too far to the side`);
  for (let v = 0; v <= 1; v += .1) assert(free(a + (x - a) * v, b + (z - b) * v), `something is in the way of gate ${k}`);
});
for (let k = 0; k < 400; k++) { // nobody gets out, however hard they push
  const p = keepIn({ x: Math.cos(k) * 90, y: 0, z: Math.sin(k * 1.7) * 110 - 30 });
  assert(Math.hypot(p.x / 44, (p.z + 31) / 56) < 1.001);
}
console.log('high country ok');
