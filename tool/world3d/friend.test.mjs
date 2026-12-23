import assert from 'node:assert/strict';
import { clue } from './friend.js';

const q = (options, correct, kind, more) => ({ options, correct, way: kind && { kind, ...more } });
for (let k = 0; k < 4; k++) assert.notEqual(clue(q(['cat', 'dog', 'emu', 'fox'], k, 'choose'), true).out, k, 'never crosses off the right answer');
assert.equal(clue(q(['1, 2, 3', '3, 2, 1'], 1, 'order')).says, 'The first one is 3.');
assert.equal(clue(q(['$4.50', '$5.40'], 0, 'coins')).says, 'It starts with $4.');
assert.equal(clue(q(['big – little, hot – cold'], 0, 'match')).says, 'big goes with little.');
assert.equal(clue(q(['C, A, B'], 0, 'events', { items: ['Eat.', 'Wash up.', 'Cook.'] })).says, 'First: Cook.');
assert.equal(clue(q(['7', '8'], 0, 'type')), null, 'a one-digit answer is not given away');
assert.equal(clue(q(['30', '40'], 0, 'line')), null);
console.log('friends give fair clues');
