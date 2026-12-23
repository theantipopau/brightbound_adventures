// Works every round out again from its words alone, and checks the answer.
import assert from 'node:assert/strict';
import { BEARINGS, dive, hunt, innings, money, sale } from './rounds2.js';
const value = (t) => { // "1 3/4", "0.6", "125%", "3 × 1/4", "7/4 − 1/2"
  const op = / ([+−×]) /.exec(t);
  if (op) { const [a, b] = t.split(op[0]).map(value); return op[1] === '+' ? a + b : op[1] === '−' ? a - b : a * b; }
  if (t.endsWith('%')) return +t.slice(0, -1) / 100;
  return t.split(' ').reduce((s, p) => { const [a, b = 1] = p.split('/').map(Number); return s + a / b; }, 0);
};
const cents = (t) => Math.round(+t.replace('$', '') * 100), sum = (l) => l.reduce((a, b) => a + b, 0), nums = (t) => t.match(/\d+(\.\d+)?/g).map(Number);
for (const year of [3, 5, 7, 9]) {
  let now = 0;
  for (let i = 0; i < 1500; i++) {
    const d = dive(year), way = /Dive (?:to )?(.+?) (?:of the way|on the rope)/.exec(d.ask)[1];
    assert(d.at > 0 && d.at < d.marks && Math.abs(value(way) - d.at * d.top / d.marks) < 1e-9, d.ask);

    const s = sale(year), says = s.ask.match(/\$\d+(\.\d\d)?/g).map(cents);
    assert(s.give > 0 && s.give % 5 === 0 && s.give <= 2000, s.ask);
    if (year === 3) assert.equal(says[0], s.give);
    else {
      const paid = says.at(-1), n = /^(\d) /.exec(s.ask)?.[1] ?? 1, off = /(\d+)% off/.exec(s.ask)?.[1] ?? 0;
      assert.equal(paid - says[0] * n * (100 - off) / 100, s.give, s.ask);
    }

    const c = innings(year, now), right = +c.options[c.correct], n = nums(c.ask);
    assert.equal(new Set(c.options).size, 4, c.ask);
    assert(c.options.every((o) => +o > 0), c.ask);
    const want = /were on/.test(c.ask) ? (/sixes/.test(c.ask) ? n[0] + n[1] * 6 + n[2] * 4 + n[3] : sum(n)) : /to win/.test(c.ask) ? n[0] - n[1] : /overs/.test(c.ask) ? n[0] / n[1] : sum(n.slice(0, -1)) / n.at(-1);
    assert.equal(right, want, c.ask);
    now = c.then;

    const h = hunt(year), start = h.places.find(([p]) => h.ask.toLowerCase().includes(`the ${p.toLowerCase()}`))?.[1] ?? [h.ask.charCodeAt(9) - 65, +h.ask[10] - 1];
    const step = { north: [0, 1], east: [1, 0], south: [0, -1], west: [-1, 0] };
    let text = h.ask, sign = /of the treasure/.test(text) ? -1 : 1;
    for (const [w, b] of Object.entries(BEARINGS)) text = text.replaceAll(b, w);
    const per = +(/Each square is (\d+)/.exec(text)?.[1] ?? 1), at = [...start];
    for (const [, far, way] of text.replace(/Each square is \d+ m wide\./, '').matchAll(/(\d+) (?:squares?|m)(?: corner to corner)?(?: on(?: a bearing of)?)? ([a-z-]+)/g)) for (const w of way.split('-')) { at[0] += step[w][0] * far / per * sign; at[1] += step[w][1] * far / per * sign; }
    assert.deepEqual(at, h.at, h.ask);
    assert(!h.places.some(([, p]) => p.join() === h.at.join()));
    for (const q of [d, s, c, h]) assert(!/undefined|NaN/.test(q.ask + q.why), q.ask + q.why);
  }
}
assert.deepEqual([5, 50, 100, 250, 2000].map(money), ['5c', '50c', '$1', '$2.50', '$20']);
console.log('five more games can all be won');
if (process.argv[2]) for (const y of [3, 5, 7, 9]) for (const f of [dive, sale, (v) => innings(v, 40), hunt]) for (let i = 0; i < 3; i++) { const q = f(y); console.log(y, q.ask, '|', q.why); }
