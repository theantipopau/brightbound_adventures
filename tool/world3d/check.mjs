// Walks every island: bridges, golden step, guardian and boss must all connect.
import { readFileSync } from 'node:fs';
import assert from 'node:assert';
import { FRIENDS } from './friends.js';
import { clue, hiding, signs } from './clues.js';
import { toyOf, bushesOf, noteOf, DESK, SOLID, SPOTS, gardenOf, visitorOf, bossOf, bounceOf, chestOf, doorsOf, free, friendsOf, guardianOf, lettersOf, muddletsOf, padOf, pathOn, propsOf, ringOf, setHome, siteOf, standFor } from './layout.js';

const ids = Object.keys(SOLID);
assert.equal(ids.length, 8);
ids.forEach((id, i) => {
  const goals = { pad: padOf(id), guardian: guardianOf(id), boss: bossOf(id), chest: chestOf(id) };
  const st = standFor(id, 3);
  assert(free(id, st.x, st.z, .5), `${id}: no room to face the boss`);
  console.log(id, 'battle yaw', st.yaw);
  const doors = doorsOf(id);
  assert.equal(doors.length, i && i < ids.length - 1 ? 2 : 1);
  doors.forEach((p, k) => { goals[`bridge ${k}`] = p; });
  if (siteOf(id)) goals['the broken thing'] = pathOn(id, guardianOf(id), siteOf(id)).at(-1);
  assert(propsOf(id).length + !!siteOf(id) > 7, `${id}: looks bare`);
  muddletsOf(id).forEach((p, k) => { goals[`muddlet ${k}`] = p; });
  assert(goals['muddlet 2'], `${id}: no room for muddlets`);
  assert(bounceOf(id), `${id}: no room for a toadstool`);
  goals.toadstool = bounceOf(id);
  assert(visitorOf(id), `${id}: nowhere for a visitor to land`);
  goals.visitor = visitorOf(id);
  assert(ringOf(id), `${id}: nowhere for a mini game`);
  goals['mini game'] = ringOf(id);
  assert(toyOf(id), `${id}: no room for a toy`);
  goals.toy = toyOf(id);
  assert.equal(gardenOf(id).length, 5, `${id}: ${gardenOf(id).length} places to plant`);
  bushesOf(id).forEach((p, k) => { goals[`bush ${k}`] = p; });
  goals.note = noteOf(id);
  const names = { guardian: 'Quill', boss: 'The Muddler' }, marks = signs(id, names);
  assert.equal(new Set(marks.map(([name]) => name)).size, 3, `${id}: two bushes share a clue`);
  for (const [name, near] of marks) assert(near < .7, `${id}: it is hard to see which bush is closest to ${name} (${near.toFixed(2)})`);
  assert(clue(id, 3, names).includes(marks[hiding(id)][0]) && !clue(id, 5, names).includes(marks[hiding(id)][0]));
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
// Home with something on every spot: each can still be reached, and so can the desk.
assert.equal(SPOTS.length, +/homeSpots = (\d+)/.exec(readFileSync(new URL('../../lib/features/world3d/world_home.dart', import.meta.url), 'utf8'))[1]);
setHome(Object.fromEntries(SPOTS.map((_, k) => [k, 'home_gum'])));
for (const [x, z] of [...SPOTS, DESK]) {
  const end = pathOn('home', [0, 0], [x, z]).at(-1);
  assert(Math.hypot(end[0] - x, end[1] - z) < 2.4, `home: cannot walk to ${x}, ${z}`);
}
console.log('all islands connected');
