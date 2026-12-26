// What the islands say about each mini game. The games themselves are in games.js,
// which is only fetched when a child opens one.
export const GAMES = {
  dig: { name: 'Word Dig', zone: 'word-woods', how: 'A word shows for a moment, then hides in the sand. Dig up its letters in order.' },
  rocket: { name: 'Rocket Race', zone: 'number-nebula', how: 'Fly through the ring with the right answer. Each one puts you further ahead of The Muddler.' },
  bridge: { name: 'Bridge Builder', zone: 'math-facts', how: 'Pick planks that add up to the gap exactly, then walk across.' },
  kite: { name: 'Kite Sort', zone: 'story-springs', how: 'Read each kite and send it to the cloud where it belongs.' },
  cave: { name: 'Echo Cave', zone: 'science-explorers', how: 'Watch the crystals light up, then press them in the same order. It gets longer each time.' },
  shadow: { name: 'Shape Shadows', zone: 'creative-corner', how: 'Work out what the solid shape looks like from one side.' },
  stars: { name: 'Star Maps', zone: 'puzzle-peaks', how: 'Use the numbers on the map to find each star and draw a constellation.' },
  dive: { name: 'Reef Dive', zone: 'story-springs', how: 'Swim down the rope to the right fraction and open the clam. A pearl is waiting.' },
  market: { name: 'Market Stall', zone: 'number-nebula', how: 'Serve your customers. Tap coins and notes to make the right money, then hand it over.' },
  score: { name: 'Backyard Cricket', zone: 'adventure-arena', how: 'Work out the score to hit the ball over the fence.' },
  treasure: { name: 'Treasure Map', zone: 'science-explorers', how: 'Follow the directions on the map, then dig in the right square.' },
  hop: { name: 'Frog Hop', zone: 'math-facts', how: 'Work out the pattern, then hop to the number that comes next.' },
  wire: { name: 'Birds on the Wire', zone: 'word-woods', how: 'A mark is missing from the sentence. Tap the word that needs it, and a lorikeet will land there.' },
  surf: { name: 'Word Surf', zone: 'creative-corner', how: 'Read the word, then ride the wave to the one that matches.' },
};

/** Right answers for bronze, silver and gold. Flutter holds the same numbers. */
export const MEDALS = { dig: [3, 6, 9], rocket: [6, 12, 18], bridge: [3, 6, 9], kite: [8, 16, 24], cave: [3, 6, 9], shadow: [5, 10, 15], stars: [5, 10, 15], dive: [6, 12, 18], market: [3, 6, 9], score: [6, 12, 18], treasure: [5, 10, 15], surf: [6, 12, 18], hop: [8, 16, 24], wire: [5, 10, 15] };
export const medalsFor = (id, best = 0) => MEDALS[id].filter((n) => best >= n).length;
