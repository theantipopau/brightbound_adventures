// The red centre can be walked: every find, animal and the boss can be reached.
import assert from 'node:assert/strict';
import { ANIMALS, AREAS, ARRIVE, CAVE, HIDE, HOST, RING, SOLIDS, STAND, STARS, STORY, TRAIL, WATER, bed, free, inCave, keepIn, toward, where } from './outback.js';
import { pathOn } from './layout.js';

const gap = ([a, b], [c, d]) => Math.hypot(a - c, b - d);
/** Walks from where children arrive. The end must be close enough to use what is there. */
const reach = (to, near, what) => { const end = pathOn((x, z) => free(x, z), ARRIVE, to, .9).at(-1); assert(end && gap(end, to) < near, `${what} cannot be reached: ${end}`); };

assert.equal(AREAS.length, STORY.length);
assert(free(...ARRIVE));
reach(HOST, .2, 'the guide'); reach(RING, 2.5, 'the balloon'); reach(STAND, .5, 'the battle');
for (const a of AREAS) {
  assert.equal(a.finds.length, 5);
  for (const [i, c] of a.finds.entries()) {
    assert(free(...c), `${a.name} ${i} is inside something`);
    reach(c, .2, `${a.name} ${i}`);
    for (const d of a.finds.slice(i + 1)) assert(gap(c, d) > 6, `${a.name}: two finds are too close`);
  }
}
for (const p of AREAS[1].finds) assert(inCave(...p));
for (const p of TRAIL) assert(free(...p), `dust at ${p} is inside something`);
for (const [id, a] of Object.entries(ANIMALS)) {
  assert(a.fact.endsWith('.') && !a.fact.includes('!'), id);
  let closest = Infinity;
  for (let t = 0; t < 60; t += .5) {
    const [x, y, z] = where(id, t);
    assert(y >= bed(x, z) - .01, `${id} is in the sand`);
    if (!a.up) for (const [sx, sz, r] of SOLIDS) assert(Math.hypot(x - sx, z - sz) > r + .4, `${id} walks through something at ${sx}, ${sz}`);
    const end = t % 5 ? null : pathOn((p, q) => free(p, q), ARRIVE, [x, z], .9).at(-1);
    if (end) closest = Math.min(closest, gap(end, [x, z]));
  }
  assert(closest < 2, `${id} cannot be reached`);
}
assert(Math.abs(bed(...HIDE) - bed(...STAND)) < .4, 'the battle is on a slope');
assert(bed(WATER[0], WATER[1]) < bed(WATER[0] + 6, WATER[1]) - .3, 'the waterhole is not a hole');
// The cave is dark: its only way in is the mouth.
for (let k = 0; k < 360; k++) {
  const a = k * Math.PI / 180, open = [12.5, 13.5, 14.5, 15.5, 16.5].every((r) => free(CAVE.at[0] + Math.cos(a) * r, CAVE.at[1] + Math.sin(a) * r)), off = Math.abs(Math.atan2(Math.sin(a - CAVE.mouth), Math.cos(a - CAVE.mouth)));
  if (off > .4) assert(!open, `a hole in the cave at ${k} degrees`); else if (off < .1) assert(open, 'the mouth is blocked');
}
for (let k = 0; k < 400; k++) { // nobody gets out, however hard they push
  const p = keepIn({ x: Math.cos(k) * 90, y: 0, z: Math.sin(k * 1.7) * 90 - 20 });
  assert(Math.hypot(p.x / 44, (p.z + 18) / 42) < 1.001);
}
// The sky is right: the Cross is high in the south-east, Orion sets in the west and the Scorpion rises in the east.
const [cross, , scorpion, , orion] = STARS.map((c) => toward(...c.stars[0]));
assert(cross[1] > .6 && cross[2] < 0 && cross[0] < 0);
assert(orion[0] > .9 && scorpion[0] < -.9);
for (const c of STARS) for (const s of c.stars) assert(toward(...s)[1] > .05, `part of ${c.name} is below the ground`);
console.log('red centre ok');
