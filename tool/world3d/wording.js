// Makes a question easier to read: what to find stands apart from the story,
// the words that change the answer stand out, and hard words can be looked up.

const KEY = /\b(not|never|least|most|fewest|smallest first|largest first|smallest|largest|biggest|highest|lowest|longest|shortest|lightest|heaviest|tallest|coldest|opposite|altogether|left|spelling mistake|wrong|nearly the same|closest in meaning|the same as|impossible|certain|unlikely|before|after|clockwise|anticlockwise|perimeter|area|missing|difference)\b/gi;
const ASKS = /^(which|what|who|whose|where|when|why|how|if|choose|put|match|count|solve|simplify|expand|write|round|spell|between|in which|tap|find|fix)\b/i;

/** Sentences of one line. A full stop inside 3.5 or 1:45 pm. is left alone. */
const sentences = (line) => line.split(/(?<=[.!?])\s+(?=[A-Z"\u201c\u2212\d(])/);

/** [text] as { text, ask } pieces in reading order. One piece is what to find. */
export function pieces(text) {
  const out = text.split('\n').flatMap((line, l) => {
    const all = sentences(line).map((t) => ({ text: t, line: l }));
    // "Which one?" needs the sentence it is about.
    return all.reduce((a, s) => (a.length && /\?$/.test(s.text) && s.text.split(' ').length < 4 ? [...a.slice(0, -1), { ...s, text: `${a.at(-1).text} ${s.text}` }] : [...a, s]), []);
  });
  const at = [out.findLastIndex((s) => /\?\W*$/.test(s.text)), out.findIndex((s) => ASKS.test(s.text))].find((i) => i >= 0) ?? out.length - 1;
  const told = [];
  for (const [i, { text: t, line }] of out.entries()) {
    const last = told.at(-1);
    if (last && !last.ask && i !== at) last.text += (line === last.line ? ' ' : '\n') + t;
    else told.push({ text: t, ask: i === at, line });
  }
  return told.map(({ text: t, ask }) => ({ text: t, ask }));
}

/** [text] cut into [words, key], where key words change what the answer is. Quoted words are left alone. */
export const stress = (text) => text.split(/("[^"]*")/).flatMap((part) => {
  if (part.startsWith('"')) return [[part, false]];
  const out = [];
  let at = 0;
  for (const m of part.matchAll(KEY)) { out.push([part.slice(at, m.index), false], [m[0], true]); at = m.index + m[0].length; }
  return [...out, [part.slice(at), false]];
}).filter(([t]) => t);

/** Words a child may not have met, in the order they are looked for. */
const MEANS = [
  ['perimeter', 'the distance all the way around the outside of a shape'],
  ['area', 'how much flat space a shape covers'],
  ['volume', 'how much space a solid shape takes up'],
  ['median', 'the middle number when they are in order'],
  ['mean', 'what each one would get if they were all shared evenly', /mean \(average\)|a mean of|the mean\b/],
  ['mode', 'the number that turns up most often', /\bthe mode\b/],
  ['range', 'how far it is from the smallest to the largest', /\bthe range\b/],
  ['prime', 'a number that only 1 and itself can divide', /prime number|prime factor/],
  ['factor', 'a number that divides another with nothing left over', /\bfactors?\b/],
  ['multiple', 'a number you say when you count by another number'],
  ['product', 'what you get when you multiply', /\ba product\b/],
  ['radius', 'the distance from the middle of a circle to its edge'],
  ['parallel', 'side by side and never meeting, like train tracks', /\bparallel (sides|lines)/],
  ['faces', 'the flat sides of a solid shape'],
  ['vertices', 'corners'],
  ['edges', 'the lines where two faces meet'],
  ['line of symmetry', 'a fold line where both halves match', /lines? of symmetry/],
  ['gradient', 'how steep a line is'],
  ['simplify', 'write it in the shortest way that is still equal'],
  ['expand', 'multiply out the brackets'],
  ['ratio', 'how much of one thing there is next to another'],
  ['interest', 'extra money a bank pays or charges', /simple interest/],
  ['discount', 'money taken off the price'],
  ['estimate', 'a good, quick guess'],
  ['equilateral', 'with all sides the same length'],
  ['isosceles', 'with two sides the same length'],
  ['anticlockwise', 'the opposite way to the hands of a clock'],
  ['clockwise', 'the way the hands of a clock turn'],
  ['adverb', 'a word that says how, when or where something is done'],
  ['adjective', 'a word that describes something'],
  ['abstract noun', 'a name for something you cannot touch, such as joy'],
  ['pronoun', 'a short word used in place of a name'],
  ['preposition', 'a word that says where, such as under'],
  ['noun', 'the name of a person, place or thing', /\ba noun\b/],
  ['verb', 'a word for something that is done, or for being', /\b(a|the) verb\b/],
  ['simile', 'saying one thing is like another'],
  ['metaphor', 'saying one thing is another, to paint a picture'],
  ['personification', 'writing about a thing as if it were a person'],
  ['hyperbole', 'saying something much too big, for fun'],
  ['prefix', 'letters added to the front of a word'],
  ['suffix', 'letters added to the end of a word'],
  ['passive voice', 'when the sentence starts with the thing something is done to'],
  ['active voice', 'when the sentence starts with who does it'],
  ['main clause', 'the part that could be a sentence by itself'],
  ['subordinate clause', 'the part that needs the rest of the sentence'],
  ['punctuated', 'given capitals, full stops and other marks'],
];
/** The first hard word in [text] as [word, meaning], unless its meaning has the answer in it. */
export function hardWord(text, right = '') {
  const found = MEANS.find(([word, , only]) => (only ?? new RegExp(`\\b${word}\\b`, 'i')).test(text.replace(/"[^"]*"/g, '')));
  const told = right.length > 2 && found && new RegExp(`\\b${right.replace(/[^\w ]/g, '.')}\\b`, 'i').test(found[1]);
  return found && !told ? found.slice(0, 2) : null;
}

/** How [text] should sound. A voice says "underscore underscore" for a gap. */
export const aloud = (text) => text.replace(/_{2,}/g, ' blank ').replace(/ [\u2212-] /g, ' take away ').replace(/[\u2212-](?=\d)/g, 'negative ').replace(/ × /g, ' times ').replace(/ ÷ /g, ' divided by ').replace(/ = \?/g, ' equals what?').replace(/ – /g, ', ');
/** The answers to read out after a question, or nothing when hearing them does not help. */
export const choices = (q) => (q.way || /spel[lt]/i.test(q.question) ? '' : ` Is it: ${q.options.join('; ')}?`);
