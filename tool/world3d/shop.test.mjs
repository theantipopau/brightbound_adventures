// node tool/world3d/shop.test.mjs: every price has a fair sum and a true hint.
import assert from 'node:assert';
globalThis.document = { getElementById: () => null };
const { money, sum } = await import('./shop.js');
const worth = (t) => (t.endsWith('c') ? parseInt(t) : Math.round(parseFloat(t.slice(1)) * 100));
for (let price = 1; price <= 400; price++) {
  const item = { name: 'Hat', price }, count = sum(item, 3), change = sum(item, 5);
  const coins = count.hint.slice(11, -1).split(' + ');
  assert.equal(coins.reduce((a, c) => a + worth(c), 0), price * 5);
  assert.ok(coins.length <= 24);
  const note = worth(/a (\$\d+) note/.exec(change.q.question)[1]);
  assert.equal(worth(change.q.options[0]), note - price * 5);
  assert.equal([...change.hint.matchAll(/(\$[\d.]+\d|\d+c) makes/g)].reduce((a, m) => a + worth(m[1]), 0), note - price * 5);
}
assert.equal(sum({ name: 'Hat', price: 85 }, 3).wrong('$2.00'), '$2.00 so far. You need $2.25 more.');
assert.equal(sum({ name: 'Hat', price: 85 }, 3).wrong('$5.00'), '$5.00 is 75c too much.');
assert.deepEqual([0, 1, 13, 20].map(money), ['$0.00', '5c', '65c', '$1.00']);
console.log('shop sums ok');
