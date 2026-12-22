// Flood-fills every island: bridges, golden step and guardian must all connect.
import assert from 'node:assert';
import { BODY, RADIUS, S, SOLID, centreOf, guardianOf, padOf } from './layout.js';

const STEP = .15;
const ids = Object.keys(SOLID);
assert.equal(ids.length, 8);
ids.forEach((id, i) => {
  const free = (x, z) => Math.hypot(x, z) <= RADIUS &&
    SOLID[id].every(([f, s, r]) => Math.hypot(x - s * S, z - f * S) >= r * S + BODY);
  const [cx, , cz] = centreOf(i);
  const door = (j) => {
    const [x, , z] = centreOf(j), d = Math.hypot(x - cx, z - cz);
    return [(x - cx) / d * (RADIUS - .3), (z - cz) / d * (RADIUS - .3)];
  };
  const goals = { pad: padOf(id), guardian: guardianOf(id) };
  if (i > 0) goals.back = door(i - 1);
  if (i < ids.length - 1) goals.next = door(i + 1);
  const cell = ([x, z]) => `${Math.round(x / STEP)},${Math.round(z / STEP)}`;
  const start = goals.next ?? goals.back;
  const seen = new Set([cell(start)]), queue = [cell(start).split(',').map(Number)];
  while (queue.length) {
    const [x, z] = queue.pop();
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const n = [x + dx, z + dz], k = n.join();
      if (!seen.has(k) && free(n[0] * STEP, n[1] * STEP)) { seen.add(k); queue.push(n); }
    }
  }
  for (const [name, at] of Object.entries(goals)) assert(seen.has(cell(at)), `${id}: cannot reach ${name}`);
});
console.log('all islands connected');
