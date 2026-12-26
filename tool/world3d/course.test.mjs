// Every gap on the sky path can be jumped with room to spare, and its puzzle has one way across.
import assert from 'node:assert/strict';
import { BOUNCE, GATE, across, course, crossing, fits, reach } from './course.js';
const words = Array.from({ length: 4 }, (_, k) => ({ word: `w${k}`, same: k % 2 === 0, options: ['a', 'b', 'c'], correct: k % 3 }));
for (let i = 0; i < 1500; i++) {
  const year = [3, 5, 7, 9][i % 4], rows = crossing(year, i % 3 ? null : words), gates = 1 + i % 5, c = course(gates, rows);
  assert.equal(c.gates.length, gates);
  const islands = [...c.gates, c.goal].map((g) => ({ x: 0, y: g.y, z: g.z, w: GATE.w, d: GATE.d }));
  c.legs.forEach((leg, k) => {
    const steps = leg.rows ? leg.pads.filter((p) => p.holds) : leg.pads;
    if (leg.rows) { assert.equal(steps.length, 4); leg.rows.forEach((r, n) => { assert.equal(r.options[r.correct], steps[n].text); assert(!n || Math.abs(steps[n].x - steps[n - 1].x) < 4); }); }
    [islands[k], ...steps].forEach((a, n) => {
      const b = steps[n] ?? islands[k + 1], along = a.z - a.d / 2 - (b.z + b.d / 2);
      const side = Math.max(0, Math.abs(b.x - a.x) - (a.w + b.w) / 2 + .8); // the hero can line up first
      const gap = Math.hypot(Math.max(0, along), side), far = reach(b.y - a.y, a.spring ? BOUNCE : undefined);
      assert(gap < far * .8, `${k}.${n}: a gap of ${gap.toFixed(1)}, a jump of ${far.toFixed(1)}`);
      assert(along > .5, 'pads overlap');
      // Holding forward and jumping at the edge, or a little before, lands on it.
      if (!a.spring && !b.lawn) for (const early of [0, .8]) { const at = a.z - a.d / 2 + early - far; assert(at < b.z + b.d / 2 && at > b.z - b.d / 2 - .3, `${k}.${n}: a full jump lands ${(at - b.z).toFixed(1)} from the middle`); }
    });
    for (const p of leg.puffs ?? []) for (let t = 0; t < 9; t += .3) assert(Math.abs(across(p, t)) < 3.4);
  });
  assert(c.sparks.length > 2);
}
const q = { question: '6 × 7 = ?', options: ['42', '36', '48', '49'], correct: 0 };
assert(fits(q)); assert(fits({ ...q, way: { kind: 'type' } }));
assert(!fits({ ...q, way: { kind: 'tap' } })); assert(!fits({ ...q, question: 'A text.\n\nWhat?' })); assert(!fits({ ...q, options: ['extraordinarily', 'b'] }));
console.log('sky path ok');
