const starts = (right) => `It starts with ${right.match(/^\W*\w?/)[0]}.`;
/** What helps depends on what the child does to answer. */
const CLUES = {
  match: (right) => right.split(', ')[0].replace(' – ', ' goes with ') + '.',
  order: (right) => `The first one is ${right.split(', ')[0]}.`,
  events: (right, way) => `First: ${way.items['ABCDEFG'.indexOf(right.match(/[A-G]/)?.[0])]}`,
  words: (right) => `The first word is ${right.split(' ')[0]}.`,
  line: () => null, evidence: () => null, turn: () => null, fix: () => null, // a clue would give these away, or say nothing
};
/**
 * What a friend says about question [q], or null when they have no fair clue.
 * With [buttons] to choose from, `out` is the wrong one to cross off.
 */
export function clue(q, buttons, random = Math.random) {
  const right = q.options[q.correct];
  if (!buttons) {
    const says = (CLUES[q.way.kind] ?? (right.length > 1 ? starts : () => null))(right, q.way);
    return says && { says };
  }
  const wrong = q.options.map((_, i) => i).filter((i) => i !== q.correct);
  const out = wrong[Math.floor(random() * wrong.length)];
  return { out, says: `I know it is not ${q.options[out]}${/[.!?]$/.test(q.options[out]) ? '' : '.'}` };
}
