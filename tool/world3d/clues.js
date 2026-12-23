// Which bush the rare animal is in, and the words that say so. The words are
// worked out from where things stand, so a note can never be wrong.
import { bushesOf, nearest } from './layout.js';

/** The bush the animal is in. It never changes, so a child can come back to it. */
export const hiding = (id) => id.length % 3;

const MARKS = { crystal: 'the big crystal', chest: 'the treasure chest', toadstool: 'the spotted toadstool', ring: 'the glowing game ring', pad: 'the golden practice pad' };
/** The landmark that shows each bush best, in words, and how clearly. [names] has the guardian and the boss. */
export const signs = (id, names) => nearest(id, bushesOf(id)).map(([mark, near]) => [names[mark] ?? MARKS[mark], near]);
/** Younger children are told the bush. Older ones have to rule two out. */
export function clue(id, year, names) {
  const all = signs(id, names), here = hiding(id);
  if (year < 5) return `Look in the bush closest to ${all[here][0]}.`;
  const [a, b] = all.filter((_, k) => k !== here).map(([name]) => name);
  return `I am not in the bush closest to ${a}. I am not in the bush closest to ${b} either.`;
}
