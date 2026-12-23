import assert from 'node:assert/strict';
import { SOLID, keepOf } from './layout.js';
import { readFileSync } from 'node:fs';
import { CHAPTERS, tale } from './story.js';

const shapes = readFileSync(new URL('./keepsakes.js', import.meta.url), 'utf8');

const ids = Object.keys(SOLID);
const zones = (over = {}) => ids.map((id) => ({ id, crystal: 0, boss: { beaten: false }, ...over }));
assert.deepEqual(ids.filter((id) => keepOf(id)), Object.keys(CHAPTERS), 'every chapter has a place for the choice');
for (const [i, id] of ids.entries()) {
  if (!CHAPTERS[id]) continue;
  const at = (z) => { const all = zones(); Object.assign(all[i], z); return tale(all, i); };
  const picks = Object.keys(CHAPTERS[id].picks);
  assert.equal(at({}).picks, null);
  assert.equal(at({ crystal: 1 }).picks.length, 2);
  // Children who were past part two before there was a story still choose.
  assert.equal(at({ crystal: 3, boss: { beaten: true } }).title, `Chapter\u00a0${i + 1}, the\u00a0end`);
  assert(at({ crystal: 3, boss: { beaten: true } }).picks);
  for (const pick of picks) {
    assert.equal(at({ crystal: 1, pick }).picks, null);
    assert(at({ crystal: 2, pick }).says.startsWith(CHAPTERS[id].picks[pick][1]), 'part three remembers');
    assert(shapes.includes(`\n  ${pick}: () =>`), `${pick} has no shape`);
    const all = zones({ crystal: 3, boss: { beaten: true } });
    all[i].pick = pick;
    assert(tale(all, 7).says.includes(CHAPTERS[id].picks[pick][0].toLowerCase()), 'the last chapter remembers');
  }
  for (let crystal = 0; crystal < 4; crystal++) for (const pick of [undefined, ...picks]) assert(at({ crystal, pick }).says.length < 260, `${id}: too long to read`);
}
assert.notEqual(tale(zones(), 7).says, tale(zones({ boss: { beaten: true } }), 7).says);
console.log('the story holds together');
