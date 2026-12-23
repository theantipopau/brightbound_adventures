// node tool/world3d/book.test.mjs: the book says only what is true.
import assert from 'node:assert';
globalThis.document = { getElementById: () => null };
const { pages } = await import('./book.js');
const zones = [
  { id: 'word-woods', name: 'Word Woods', boss: { name: 'A', model: 'wolf', beaten: false } },
  { id: 'number-nebula', name: 'Number Nebula', pick: 'x', boss: { name: 'B', model: 'cat', beaten: true, stage: 1 } },
];
const items = [{ name: 'Cap', need: { ask: 'Master 5 skills', have: 9, goal: 5 }, mine: true }, { name: 'Cup', need: { ask: 'Win', have: 1, goal: 2 }, mine: false }, { name: 'Hat', price: 5 }];
const skill = (zone, state, tries) => ({ zone, state, tries, name: state });
const p = pages({ zones, items, skills: [skill('word-woods', 'mastered', 9), skill('word-woods', 'introduced', 0), skill('word-woods', 'introduced', 3)] });
assert.match(p.Skills.note, /can do 1 skill, and you are working on 1 more/);
assert.equal(p.Skills.rows.length, 1);
assert.equal(p.Skills.rows[0].skills.length, 2); // never one that was not tried
assert.deepEqual(p.Friends.cards.map((c) => [c.name, c.model]), [['B', 'cat'], ['A', null]]);
assert.equal(p.Friends.note, '1 boss is your friend.');
assert.deepEqual(p.Trophies.cards.map((c) => c.says), ['Earned', '1 of 2']);
assert.match(pages({ zones, items, skills: [] }).Skills.note, /Finish a quest/);
console.log('the book tells the truth');
