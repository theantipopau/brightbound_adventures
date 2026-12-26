// Every line that is recorded: the story, what each quest is about, a cheer for
// each guardian, and the bosses. Prints them for tool/generate_voices.py.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import * as depths from './depths.js';
import * as outback from './outback.js';
import * as snow from './snow.js';
import * as rainforest from './rainforest.js';
import { CHAPTERS, tale } from './story.js';
import { keyOf } from './voice.js';

const read = (path) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), 'utf8');
/** Text from a run of Dart strings, which join up when only space is between them. */
const dart = (code) => [...code.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1].replace(/\\(.)/g, '$1')).join('');
const STRINGS = "((?:\\s*'(?:[^'\\\\]|\\\\.)*')+)";
const field = (block, name) => dart(block.match(new RegExp(`\\b${name}:${STRINGS}`))?.[1] ?? '');

export function lines() {
  const list = [], say = (who, ...texts) => { for (const text of texts) for (const part of text.split('\n\n')) list.push({ who, text: part, key: keyOf(part) }); };
  const guards = Object.fromEntries(read('../../lib/core/data/zone_guardian_data.dart').split(/ZoneGuardian\(/).slice(2).map((b) => [field(b, 'zoneId').replace('_', '-'), b]));
  const bosses = Object.fromEntries([...read('../../lib/core/data/zone_boss_data.dart').matchAll(/'([\w-]+)': ZoneBoss\(([\s\S]*?)\n {2}\)/g)].map((m) => [m[1], m[2]]));
  const nameOf = (id) => field(guards[id], 'name');
  const broken = [...read('./sites.js').matchAll(/broken: '([^']+)'/g)].map((m) => m[1]);
  Object.entries(CHAPTERS).forEach(([id, c], i) => {
    say(nameOf(id), ...c.parts, c.end, ...Object.values(c.picks).map(([, later]) => later), ...broken.slice(i * 3, i * 3 + 3));
  });
  const ids = Object.keys(CHAPTERS), arena = (done, beaten) => tale([...ids.map((id, k) => ({ id, boss: { beaten: k < done } })), { id: 'adventure-arena', boss: { beaten } }], 7).says;
  say(nameOf('adventure-arena'), arena(7, false), arena(0, true).split(' Some islands')[0], 'The storm began right here.');
  for (const block of Object.values(guards)) {
    say(field(block, 'name'), ...[...block.match(/skillCompleteMessages: \[([\s\S]*?)\]/)[1].split(/,\n/)].map(dart).filter(Boolean));
  }
  for (const [id, block] of Object.entries(bosses)) {
    say(field(block, 'name'), field(block, 'taunt'), [field(block, 'farewell'), CHAPTERS[id]?.clue].filter(Boolean).join(' '));
  }
  for (const { SAY, STORY } of [depths, outback, snow, rainforest]) say(nameOf(SAY.zone), ...STORY.map((s) => s.says)); // the guardian who lives beside each place
  return list;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(JSON.stringify(lines()));
