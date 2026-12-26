// Works out each next number from the rule in words, and checks the pads.
import assert from 'node:assert/strict';
import { hops } from './rounds3.js';
const num = (t) => +t.replace('−', '-'), prime = (n) => n > 1 && !Array.from({ length: n }, (_, k) => k).slice(2).some((k) => n % k === 0);
function next(rule, list) {
  const last = list.at(-1), n = num(/−?[\d.]*\d/.exec(rule)?.[0] ?? '0');
  if (/^(Count on|Add −?[\d.]+)/.test(rule)) return last + n;
  if (/^(Count back|Take away)/.test(rule)) return last - n;
  if (/^Double it each/.test(rule)) return last * 2;
  if (/^Double it and/.test(rule)) return last * 2 - 1;
  if (/^Halve/.test(rule)) return last / 2;
  if (/^Multiply/.test(rule)) return last * n;
  if (/^Add the last two/.test(rule)) return last + list.at(-2);
  if (/^The jump/.test(rule)) return last + (last - list.at(-2)) + 1;
  if (/^These are the square/.test(rule)) return (Math.sqrt(last) + 1) ** 2;
  if (/^These are the cube/.test(rule)) return Math.round(Math.cbrt(last) + 1) ** 3;
  if (/^These are the prime/.test(rule)) { let p = last + 1; while (!prime(p)) p++; return p; }
  if (/^Square/.test(rule)) return 2 * last - list.at(-2) + 2;
  throw new Error(rule);
}
for (const year of [3, 5, 7, 9]) for (let i = 0; i < 2000; i++) {
  const q = hops(year), list = q.shown.map(num);
  assert.equal(q.steps.length, 4);
  for (const { options, correct } of q.steps) {
    assert.equal(new Set(options).size, 3, `${q.why} ${options}`);
    const want = next(q.why, list);
    assert(Math.abs(num(options[correct]) - want) < 1e-6, `${q.why} ${list} then ${options[correct]}, not ${want}`);
    assert(options.every((o) => /^−?\d+(\.\d+)?$/.test(o) && o.length < 8), options.join());
    if (Number.isInteger(want) && Number.isInteger(list.at(-1))) assert(options.every((o) => Number.isInteger(num(o))), `${q.why} ${options}`);
    if (year < 7) assert(options.every((o) => num(o) >= 0), `${q.why} ${options}`);
    list.push(want);
  }
}
console.log('frog hop ok');
