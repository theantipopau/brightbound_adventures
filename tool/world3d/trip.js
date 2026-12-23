// The daily trip: what each stop is called, and the things that are buried.

/** The first stop still to do: its number, or -1. */
export const nextStop = (trip) => trip.stops.findIndex((s) => !s.done);

/** What a stop asks for. [names] gives an island's name by id, [games] a mini game's. */
export const stopText = ({ kind, id }, names, games) => (kind === 'chest' ? `Open the chest in ${names[id]}` : kind === 'game' ? `Play ${games[id]}` : `Dig for treasure in ${names[id]}`);

export const BESIDE = { crystal: 'the crystal', chest: 'the chest', toadstool: 'the bouncy toadstool', ring: 'the mini game ring', note: 'the scroll' };

/** How close a searcher is, in words and never in colour alone. */
export const warmth = (far) => (far > 14 ? 'Cold' : far > 8 ? 'Getting warm' : far > 4 ? 'Hot!' : 'Very hot! It is right here');

/** One is dug up on each trip. Every fact is true. */
export const BURIED = [
  ['an opal', '\u{1F48E}', 'Most of the opals in the world come from Australia.'],
  ['a shell fossil', '\u{1F41A}', 'Much of inland Australia was once under a shallow sea.'],
  ['an old gold coin', '\u{1FA99}', 'Gold was found near Bathurst in 1851, and thousands of people came to look for more.'],
  ['a dinosaur tooth', '\u{1F995}', 'Dinosaurs left thousands of footprints at Lark Quarry in Queensland.'],
  ['a lump of iron ore', '\u{1FAA8}', 'Rust is what makes the outback red. It comes from iron in the ground.'],
  ['a banksia seed pod', '\u{1F33F}', 'Some banksia pods only open after a fire.'],
  ['a message in a bottle', '\u{1F37E}', 'A message in a bottle found in Western Australia was more than 130 years old.'],
  ['a tiny meteorite', '\u{2604}\u{FE0F}', 'Wolfe Creek Crater in Western Australia was made by a meteorite.'],
  ['a sheep bell', '\u{1F514}', 'Australia has more sheep than people.'],
  ['a piece of amber', '\u{1F7E0}', 'Amber is sticky resin from a tree that has turned to stone. Some has insects inside.'],
  ['a cuttlebone', '\u{1F991}', 'A cuttlebone is the shell from inside a cuttlefish.'],
  ['a pirate\u2019s spoon', '\u{1F944}', 'Divers still find things from ships that sank more than 300 years ago.'],
];
