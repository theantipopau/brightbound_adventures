// Every islander has something to say, and every favour can be done.
import assert from 'node:assert/strict';
import { FRIENDS, GIFTS, HEARTS, TIES, favourOf, greeting, heartsOf, topics } from './friends.js';

const all = Object.values(FRIENDS).flat();
assert.equal(all.length, 11);
for (const [name, , , , t] of all) {
  assert.equal(topics(t, 0).length, 4);
  assert.equal(topics(t, 1).length, 5);
  for (const [line, replies] of topics(t, 1)) {
    assert(line.length > 9 && line.length < 125, `${name}: ${line.length} is too long to read: ${line}`);
    for (const [reply, answer] of replies ?? []) assert(reply.length < 32 && answer, `${name}: ${reply}`);
  }
  assert.match(t.lost[1], /^my /);
  assert.match(t.send[1], /^this /);
  assert.deepEqual(new Set([0, 1, 2].map((d) => favourOf(name, d, ['Quill']).kind)), new Set(['ask', 'carry', 'find']), 'three days, three kinds');
  for (let d = 0; d < 9; d++) {
    const f = favourOf(name, d, ['Quill', 'Ana']);
    assert.equal(f.kind === 'carry', f.to !== name, 'only a thing to carry goes to somebody else');
  }
  assert.notEqual(favourOf(name, 1, []).kind, 'carry');
}
const t = all[0][4];
assert.equal(greeting(t, { met: false }), t.hello);
const heard = new Set([0, 1, 2, 3].map((said) => greeting(t, { met: true, said, me: 'Kit', hat: 'Bush Hat', stars: 1 })));
assert(heard.size > 2 && [...heard].every((s) => !s.includes('undefined')));
assert.deepEqual([0, 4, 11, 12, 99].map(heartsOf), [0, 1, 1, 2, 3]);
assert.equal(TIES.length, HEARTS.length + 1);
assert.equal(GIFTS.length, TIES.length);
console.log('friends ok');
