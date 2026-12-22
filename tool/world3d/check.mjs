// Walks every island: bridges, golden step, guardian and boss must all connect.
import assert from 'node:assert';
import { FRIENDS } from './friends.js';
import { DOOR, SOLID, bossOf, centreOf, free, friendsOf, guardianOf, lettersOf, padOf, pathOn } from './layout.js';

const ids = Object.keys(SOLID);
assert.equal(ids.length, 8);
ids.forEach((id, i) => {
  const [cx, , cz] = centreOf(i);
  const door = (j) => {
    const [x, , z] = centreOf(j), d = Math.hypot(x - cx, z - cz);
    return [(x - cx) / d * DOOR, (z - cz) / d * DOOR];
  };
  const goals = { pad: padOf(id), guardian: guardianOf(id), boss: bossOf(id) };
  if (i > 0) goals.back = door(i - 1);
  if (i < ids.length - 1) goals.next = door(i + 1);
  const letters = lettersOf(id);
  assert.equal(letters.length, 5, `${id}: no room for five letters`);
  letters.forEach((p, k) => {
    goals[`letter ${k}`] = p;
    for (const q of letters.slice(0, k)) assert(Math.hypot(p[0] - q[0], p[1] - q[1]) > 1.6, `${id}: letters too close`);
  });
  const friends = friendsOf(id, FRIENDS[id].length);
  assert.equal(friends.length, FRIENDS[id].length, `${id}: no room for a friend`);
  friends.forEach((p, k) => { goals[FRIENDS[id][k][0]] = p; });
  for (const [name, at] of Object.entries(goals)) assert(free(id, ...at), `${id}: ${name} is inside scenery`);
  for (const [a, from] of Object.entries(goals)) for (const [b, to] of Object.entries(goals)) {
    if (a === b) continue;
    const end = pathOn(id, from, to).at(-1) ?? from;
    assert(Math.hypot(end[0] - to[0], end[1] - to[1]) < .01, `${id}: cannot walk from ${a} to ${b}`);
  }
});
console.log('all islands connected');
