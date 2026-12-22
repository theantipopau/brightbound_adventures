// Walks every island: bridges, golden step, guardian and boss must all connect.
import assert from 'node:assert';
import { DOOR, SOLID, bossOf, centreOf, free, guardianOf, padOf, pathOn } from './layout.js';

const ids = Object.keys(SOLID);
assert.equal(ids.length, 8);
ids.forEach((id, i) => {
  const [cx, , cz] = centreOf(i);
  const door = (j) => {
    const [x, , z] = centreOf(j), d = Math.hypot(x - cx, z - cz);
    return [(x - cx) / d * DOOR, (z - cz) / d * DOOR];
  };
  const goals = { pad: padOf(id), guardian: guardianOf(id), boss: bossOf(id) };
  if (i > 0) goals.back = door(i - 1);
  if (i < ids.length - 1) goals.next = door(i + 1);
  for (const [name, at] of Object.entries(goals)) assert(free(id, ...at), `${id}: ${name} is inside scenery`);
  for (const [a, from] of Object.entries(goals)) for (const [b, to] of Object.entries(goals)) {
    if (a === b) continue;
    const end = pathOn(id, from, to).at(-1) ?? from;
    assert(Math.hypot(end[0] - to[0], end[1] - to[1]) < .01, `${id}: cannot walk from ${a} to ${b}`);
  }
});
console.log('all islands connected');
