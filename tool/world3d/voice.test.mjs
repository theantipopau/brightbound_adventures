import assert from 'node:assert/strict';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { lines } from './lines.mjs';
import { isRecorded, keyOf, recorded } from './voice.js';
import { CHAPTERS, tale } from './story.js';

// Every line has a recording of a sensible length, and there are no others. If this fails, a line was changed:
// run tool/generate_voices.py, then again with --list.
const all = lines(), web = new URL('../../web/voice/', import.meta.url);
assert(all.length > 140 && new Set(all.map((l) => l.key)).size === all.length);
for (const { text, key, who } of all) {
  assert(text && who, `${who}: ${text}`);
  const file = new URL(`${key}.mp3`, web);
  assert(isRecorded(text) && existsSync(file), `not recorded: ${who}: ${text}`);
  const seconds = statSync(file).size / 6000, pace = text.length / seconds; // 48 kilobits a second
  assert(pace > 6 && pace < 24, `${who} takes ${seconds.toFixed(1)}s for: ${text}`);
}
assert.equal(readdirSync(web).length, all.length);

// What is on the screen leads to the right recordings.
const zones = Object.keys(CHAPTERS).map((id) => ({ id, crystal: 0 }));
assert.deepEqual(recorded(tale(zones, 0).says), [CHAPTERS['word-woods'].parts[0]]);
Object.assign(zones[0], { crystal: 2, pick: 'bench' });
assert.deepEqual(recorded(tale(zones, 0).says), [CHAPTERS['word-woods'].picks.bench[1], CHAPTERS['word-woods'].parts[2]]);
const muddler = all.filter((l) => l.who === 'The Muddler').at(-1).text;
assert.deepEqual(recorded(`The Muddler: "${muddler}"`), [muddler]);
assert.deepEqual(recorded('Nobody recorded this. Or this!'), []);
assert.equal(keyOf('a'), '0c292c'); // the end of the published FNV-1a value
console.log(`${all.length} lines are recorded`);
