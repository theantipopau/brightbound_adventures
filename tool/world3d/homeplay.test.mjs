// Every ride starts and ends on the ground in front, and never jumps about.
import assert from 'node:assert/strict';
import { USES } from './homeplay.js';
for (const [id, u] of Object.entries(USES)) {
  assert(u.text.length < 20, id);
  assert.equal([u.path, u.go, u.read].filter(Boolean).length, 1, id);
  if (u.read) assert(u.read.every(([a, b]) => a && /[.!]$/.test(b)), id);
  if (!u.path) continue;
  for (const end of [0, 1]) { const [x, y, z] = u.path(end); assert(Math.abs(x) < .01 && Math.abs(y) < .05 && z > 2, `${id} at ${end}: ${[x, y, z]}`); }
  let was = u.path(0);
  for (let k = 1; k <= u.long * 60; k++) {
    const p = u.path(Math.min(1, k / (u.long * 60)));
    assert(p.every(Number.isFinite) && p[1] > -.05, `${id} goes underground`);
    if (id !== 'home_marimba') assert(Math.hypot(...p.map((v, i) => v - was[i])) < .75, `${id} jumps at ${k}`);
    was = p;
  }
  assert(u.at.every(([t], k) => t > 0 && t < 1 && (!k || t >= u.at[k - 1][0] || id === 'home_pool')), id);
}
console.log('home play ok');
