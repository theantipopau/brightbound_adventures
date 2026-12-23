// The reef can be swum: every clam and animal is in open water.
import assert from 'node:assert/strict';
import { ANIMALS, AREAS, ARRIVE, HIDE, INK, HOST, RING, SOLIDS, STAND, STORY, TOP, bed, keepIn, where } from './depths.js';

const gap = ([a, b], [c, d]) => Math.hypot(a - c, b - d);
/** A swimmer beside [x, z] is not pushed away, so it can be reached. */
const open = (x, y, z, what) => { const p = keepIn({ x, y, z }); assert(Math.hypot(p.x - x, p.y - y, p.z - z) < .3, `${what} cannot be reached`); };

assert.equal(AREAS.length, STORY.length);
for (const [x, z] of [ARRIVE, HOST, RING]) open(x, bed(x, z) + .2, z, 'the clearing');
for (const a of AREAS) {
  assert.equal(a.finds.length, 5);
  for (const [i, c] of a.finds.entries()) {
    open(c[0], bed(...c) + 1, c[1] + 1.4, `${a.name} clam ${i}`);
    for (const d of a.finds.slice(i + 1)) assert(gap(c, d) > 6, `${a.name}: two clams are too close`);
    for (const [x, z, r] of a.rocks) assert(gap(c, [x, z]) > r + 1.6, `${a.name}: clam ${i} is inside a rock`);
  }
}
for (const [id, a] of Object.entries(ANIMALS)) {
  assert(a.fact.endsWith('.') && !a.fact.includes('!'), id);
  for (let t = 0; t < 60; t += 1.5) {
    const [x, y, z] = where(id, t);
    assert(y >= bed(x, z) - .01 && y < TOP + 1, `${id} is in the sand or out of the water`);
    for (const [sx, sy, sz, r] of SOLIDS) assert(Math.hypot(x - sx, y - sy, z - sz) > r, `${id} swims through a rock`);
  }
}
for (const p of [HIDE, STAND, ...INK]) open(p[0], bed(...p) + .5, p[1], 'the ink trail');
assert(Math.abs(bed(...HIDE) - bed(...STAND)) < .6, 'the battle is on a slope');
// Nobody gets out, however hard they push.
for (let k = 0; k < 400; k++) {
  const p = keepIn({ x: Math.cos(k) * 90, y: (k % 60) - 30, z: Math.sin(k * 1.7) * 90 - 20 });
  assert(p.y <= TOP && p.y >= bed(p.x, p.z) && Math.hypot(p.x / 44, (p.z + 20) / 42) < 1.001);
}
console.log('reef ok');
