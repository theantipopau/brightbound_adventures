// node tool/world3d/rounds.test.mjs: every mini game round can be won, and only one way where one is asked for.
import assert from 'node:assert';
import { SORTS, buried, echo, gap, kites, seen, shadow, star } from './rounds.js';
for (const year of [3, 5, 7, 9]) {
  for (const [ask, groups] of SORTS[year]) {
    const all = Object.values(groups).flat();
    assert.equal(new Set(all).size, all.length, ask);
    for (const g of Object.values(groups)) assert(g.length >= 4, ask);
  }
  for (let i = 0; i < 400; i++) {
    const k = kites(year); assert(k.kites.length >= 8 && k.kites.every(([w, b]) => SORTS[year].find(([a]) => a === k.ask)[1][k.bins[b]].includes(w)));
    assert.notEqual(kites(year, k.ask).ask, k.ask);
    const g = gap(year), left = g.planks.map((p) => p.mm);
    for (const f of g.fit) { const at = left.indexOf(f); assert(at >= 0); left.splice(at, 1); }
    assert.equal(g.fit.reduce((a, b) => a + b, 0), g.goal);
    for (const p of g.planks) {
      const [n, unit] = p.text.split(' '), [a, b = 1] = n.split('/').map(Number);
      assert(Math.abs(a / b * { mm: 1, cm: 10, m: 1000 }[unit] - p.mm) < .001, `${p.text} is not ${p.mm} mm`);
    }
    const s = star(year);
    assert(s.xs.includes(s.at[0]) && s.ys.includes(s.at[1]), s.ask);
    assert(!/-|NaN|undefined/.test(s.ask), s.ask);
    const line = /y = (−?\d*)x ([+−]) (\d+), where x = (−?\d)/.exec(s.ask);
    if (line) { const n = (t) => +t.replace('−', '-'); assert.equal((line[1] === '−' ? -1 : n(line[1])) * n(line[4]) + (line[2] === '−' ? -1 : 1) * n(line[3]), s.at[1], s.ask); }
    const h = shadow(year);
    assert.equal(new Set(h.options.map(String)).size, 3);
    if (h.towers) assert.deepEqual(h.options[h.right], seen(h.towers, h.from));
    assert.equal(echo(year, 4).notes.length, 4);
  }
}
// One tall tower at the front left, one low at the back right.
const t = [[0, 0, 1], [0, 0, 0], [3, 0, 0]];
assert.deepEqual(seen(t, 'the front'), [[1, 0, 0], [1, 0, 0], [1, 0, 1]]);
assert.deepEqual(seen(t, 'the right'), [[1, 0, 0], [1, 0, 0], [1, 0, 1]]);
assert.deepEqual(seen(t, 'above'), [[0, 0, 1], [0, 0, 0], [1, 0, 0]]);
for (const w of ['cat', 'environmental']) { const b = buried(w); for (const c of w) assert(b.includes(c)); assert(b.length > w.length); }
console.log('mini game rounds can all be won');
