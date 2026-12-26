import assert from 'node:assert';
import { dotsAlong, mapLine, nextGoal, starLine, starRows } from './goal.js';

const zone = (name, more = {}) => ({ name, unlocked: true, required: 0, crystal: 0, guardian: { name: `${name} guide`, quests: true }, boss: { name: `${name} boss`, beaten: false }, ...more });
const ask = (zones, more = {}) => nextGoal({ zones, at: 0, stars: 0, letters: 0, ...more });
const shut = zone('C', { unlocked: false, required: 6 });

assert.equal(ask([zone('A'), shut], { letters: 2 }).text, 'Find letter 2 of 5');
assert.equal(ask([zone('A'), shut]).text, 'Talk to A guide');
assert.equal(ask([zone('A', { crystal: 1 }), shut]).why, 'Quest 2 of 3 wins a star');
assert.equal(ask([zone('A', { crystal: 3 }), shut]).text, 'Challenge A boss');
// Skipping the optional trail never hides the boss.
assert.equal(ask([zone('A', { crystal: 3 }), shut], { place: true }).kind, 'boss');
const done = (n) => zone(n, { crystal: 3, boss: { name: n, beaten: true } });
assert.equal(ask([done('A'), zone('B'), shut]).text, 'Talk to B guide in B');
assert.equal(ask([zone('A'), zone('B')], { at: 1 }).text, 'Talk to B guide'); // the island you are on comes first
const named = (n, more) => zone(n, { id: n, ...more });
assert.equal(ask([named('A'), named('B')], { focus: ['B'] }).text, 'Talk to B guide in B'); // a parent's choice comes before that
assert.equal(ask([named('A'), { ...done('B'), id: 'B' }], { focus: ['B'] }).text, 'Talk to A guide');
assert.equal(ask([done('A'), shut], { stars: 5 }).text, 'Win 1 more star to open C');
assert.equal(ask([done('A')]), null);

assert.equal(starLine({ zones: [zone('A'), shut], stars: 5 }), '1 more star opens C');
assert.equal(starLine({ zones: [zone('A'), shut], stars: 2 }), '4 more stars open C');
assert.equal(starLine({ zones: [zone('A')], stars: 2 }), 'Every island is open!');
assert.deepEqual(starRows([zone('A', { crystal: 2 }), done('B'), shut]), [['A', 2, 0], ['B', 3, 1]]);

const dots = dotsAlong([0, 0], [[3, 0], [3, 4]], 1, 2, 9);
assert.deepEqual(dots.map((d) => d.map(Math.round)), [[1, 0], [3, 0], [3, 2], [3, 4]]);
assert.equal(dotsAlong([0, 0], [[90, 0]], 1, 1, 5).length, 5);
console.log('always something to do next');

// What the map says under each island.
assert.equal(mapLine({ unlocked: false, required: 8 }, { stars: 7 }), 'Opens with 1 more star');
assert.equal(mapLine({ unlocked: true, guardian: { quests: true }, crystal: 5, boss: { beaten: true } }, { stars: 9 }), '4 of 4 stars');
assert.equal(mapLine({ unlocked: true }, { stars: 9, here: true }), 'You are here');
