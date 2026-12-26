// Every gap on the sky path can be jumped with room to spare, and its puzzle has one way across.
import assert from 'node:assert/strict';
import { BOUNCE, GATE, above, across, chain, climb, course, crossing, reach, there } from './course.js';
import { fits } from './fits.js';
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
      const gap = Math.hypot(Math.max(0, along), side), far = reach(b.y - (b.lift ?? 0) - a.y - (a.lift ?? 0), a.spring ? BOUNCE : undefined);
      assert(gap < far * .8, `${k}.${n}: a gap of ${gap.toFixed(1)}, a jump of ${far.toFixed(1)}`);
      assert(along > .5, 'pads overlap');
      // Holding forward and jumping at the edge, or a little before, lands on it.
      if (!a.spring && !b.lawn) for (const early of [0, .8]) { const at = a.z - a.d / 2 + early - far; assert(at < b.z + b.d / 2 && at > b.z - b.d / 2 - .3, `${k}.${n}: a full jump lands ${(at - b.z).toFixed(1)} from the middle`); }
    });
    for (const p of leg.puffs ?? []) for (let t = 0; t < 9; t += .3) assert(Math.abs(across(p, t)) < 3.4);
  });
  assert(c.sparks.length > 2);
}
// Every row has one right answer, and it is right.
const value = (s) => { const t = s.replaceAll('\u2212', '-'); return t[0] === '\u221a' ? Math.sqrt(+t.slice(1)) : +t; };
const work = (s) => { const t = s.replaceAll('\u2212', '-').replace('\u00d7', '*').replace('\u00f7', '/').replace(/\u221a(\d+)/, 'Math.sqrt($1)').replace(/^(\S+)\u00b2/, '($1)**2').replace(/^(-\d+)/, '($1)').replace(/- (-\d+)/, '- ($1)'); return Function(`return ${t}`)(); };
for (let i = 0; i < 4000; i++) {
  const year = [3, 5, 7, 9][i % 4], sums = chain(year), ups = climb(year);
  for (const rows of [sums, ups]) { assert.equal(rows.length, 4); for (const r of rows) { assert.equal(new Set(r.options).size, 3, JSON.stringify(r)); assert(r.hint && r.options.every((o) => o.length <= 6)); } }
  sums.forEach((r, k) => { const text = r.ask.replace(' = ?', ''), right = r.options[r.correct]; assert(Math.abs(work(text) - value(right)) < 1e-9, `${r.ask} ${right}`); if (k) assert(text.replace(/[()\u221a]/g, '').startsWith(sums[k - 1].options[sums[k - 1].correct])); });
  for (const r of ups) { const than = value(r.ask.match(/than (.+)\.$/)[1]); r.options.forEach((o, k) => assert.equal(value(o) > than, k === r.correct, `${r.ask} ${o}`)); }
}
// A lift comes back to where it was, and a blinking pad is there most of the time.
let on = 0; for (let t = 0; t < 400; t += .1) { on += there({ blink: true, rate: 1.1 }, t) > 0 ? 1 : 0; assert(Math.abs(above({ lift: 1.2 }, t)) <= 1.2); }
assert(on > 2800 && on < 3200);
// Two neighbours are never both gone, and are both there for over a second at a time.
for (let i = 0, both = 0, best = 0; i < 4000; i++) {
  const [a, b] = [0, Math.PI].map((lag) => there({ blink: true, rate: 1.1, lag }, i / 100));
  assert(a > 0 || b > 0); both = a > 0 && b > 0 ? both + 1 : 0; best = Math.max(best, both);
  if (i === 3999) assert(best > 110);
}
const q = { question: '6 × 7 = ?', options: ['42', '36', '48', '49'], correct: 0 };
assert(fits(q)); assert(fits({ ...q, way: { kind: 'type' } }));
assert(!fits({ ...q, way: { kind: 'tap' } })); assert(!fits({ ...q, question: 'A text.\n\nWhat?' })); assert(!fits({ ...q, options: ['extraordinarily', 'b'] }));
console.log('sky path ok');
