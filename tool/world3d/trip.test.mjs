// Everything buried can be reached, and its clue is fair.
import assert from 'node:assert/strict';
import { buriedOf, free, marksOf, pathOn } from './layout.js';
import { BESIDE, BURIED, nextStop, stopText, warmth } from './trip.js';

const gap = ([a, b], [c, d]) => Math.hypot(a - c, b - d);
for (const id of ['word-woods', 'number-nebula', 'math-facts', 'story-springs', 'science-explorers', 'creative-corner', 'puzzle-peaks', 'adventure-arena']) {
  const seen = new Set();
  for (let seed = 0; seed < 12; seed++) {
    const [x, z, name] = buriedOf(id, seed), marks = marksOf(id);
    assert(BESIDE[name], name);
    assert(free(id, x, z), `${id}: buried inside something`);
    assert(gap(pathOn(id, [0, 6], [x, z]).at(-1), [x, z]) < 1, `${id}: cannot be reached`);
    if (marks[name]) assert(['crystal', 'chest', 'toadstool', 'ring'].every((o) => gap(marks[name], [x, z]) <= gap(marks[o], [x, z])), `${id}: the clue points at the wrong thing`);
    seen.add(name);
  }
  assert(seen.size > 1, `${id}: always the same clue`);
}
const stop = (kind, done, id = 'a') => ({ kind, id, done });
assert.equal(nextStop({ stops: [stop('chest', true), stop('game', false), stop('dig', true)] }), 1);
assert.equal(nextStop({ stops: [stop('chest', true)] }), -1);
assert.equal(stopText(stop('game', false), {}, { a: 'Word Dig' }), 'Play Word Dig');
assert.notEqual(warmth(20), warmth(5));
for (const [name, , fact] of BURIED) assert(fact.endsWith('.') && /^(a|an) /.test(name), name);
console.log('trips ok');
