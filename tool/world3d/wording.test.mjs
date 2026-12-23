// The part that asks is found, and nothing is lost on the way.
import assert from 'node:assert/strict';
import { aloud, choices, hardWord, pieces, stress } from './wording.js';

const asks = (t) => pieces(t).filter((p) => p.ask).map((p) => p.text);
for (const [text, ask] of [
  ['Theo has 3 shells and finds 6 more. How many shells does Theo have now?', 'How many shells does Theo have now?'],
  ['Which word completes the sentence?\nThe dogs ___ barking.', 'Which word completes the sentence?'],
  ['15 \u2212 ___ = 8\nWhat is missing?', 'What is missing?'],
  ['One word has a spelling mistake. Which one?\nThe norty goat ate my hat.', 'One word has a spelling mistake. Which one?'],
  ['Put these numbers in order, smallest first.\n17, 51, 41', 'Put these numbers in order, smallest first.'],
  ['Theo starts at 1:45 pm and reads for 45 minutes. What time does Theo stop?', 'What time does Theo stop?'],
  ['Choose the correct spelling.\nHe threw a ___ in the pond.', 'Choose the correct spelling.'],
  ['12 + 5 = ?', '12 + 5 = ?'],
  ['Solve 6x + 2 = 4x + 20.', 'Solve 6x + 2 = 4x + 20.'],
]) {
  assert.deepEqual(asks(text), [ask]);
  assert.equal(pieces(text).map((p) => p.text).join(' ').replace(/\s+/g, ' '), text.replace(/\s+/g, ' '), 'words went missing');
}
const keys = (t) => stress(t).filter(([, k]) => k).map(([w]) => w);
assert.deepEqual(keys('Which number is the smallest?'), ['smallest']);
assert.deepEqual(keys('Which word is the opposite of "most"?'), ['opposite']);
assert.equal(stress('How many are left?').map(([w]) => w).join(''), 'How many are left?');
assert.equal(hardWord('What is its perimeter?', '36 m')[0], 'perimeter');
assert.equal(hardWord('What does "tiny" mean?', 'small'), null);
assert.equal(hardWord('How many are left?'), null);
assert.equal(hardWord('What do you call the mode?', 'most often'), null, 'the meaning has the answer in it');
assert.equal(aloud('12 \u2212 ___ = 8'), '12 take away  blank  = 8');
assert.equal(choices({ question: 'Which word is spelt correctly?', options: ['a', 'b'] }), '');
assert.match(choices({ question: 'Which is even?', options: ['1', '2'] }), /1; 2/);
console.log('wording ok');
