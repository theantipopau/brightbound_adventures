// The story: one chapter on each island. Three quests tell three parts, the
// boss ends the chapter, and what the child chooses in part two stays there.

/**
 * [parts] are said before quests one, two and three, then once the crystal is
 * whole. [end] is said when the boss is a friend, who remembers [clue].
 * Each pick is id: [name, what the guardian says about it later].
 */
export const CHAPTERS = {
  'word-woods': {
    parts: [
      'G\'day, explorer! Last night a purple storm blew over the islands. We call it the Muddle. It mixed up all our words! Will you help me find them?',
      'The words are waking up! But travellers are tired from walking in circles. What shall we make for them?',
      'I saw someone in a pointy hat hiding letters behind the big tree. Let us find the last ones, quick!',
      'The crystal is whole! Now, about that pointy hat. The Muddler is over by the path. I think the storm muddled them too.',
    ],
    end: 'The woods are full of words again. The storm blew off to Number Nebula. Please follow it, explorer!',
    clue: 'I was in the storm, and I heard a voice. It said, "Nobody ever asks me to play."',
    picks: {
      bench: ['A reading bench', 'Everyone loves your reading bench. A wombat fell asleep on it.'],
      lantern: ['A tall lantern', 'Your lantern glows all night. Nobody gets lost now.'],
    },
  },
  'number-nebula': {
    parts: [
      'You made it! The Muddle shook the sky, and my numbers fell out of the stars. Can you help me pick them up?',
      'The sky is brighter already! I want to watch where that storm goes. What should we put on the moon?',
      'Strange. I found footprints up here. One set, hopping, all alone. Let us find the last numbers and see where they go.',
      'Every star is back! But someone keeps counting out loud, and it is all wrong. Go and see Count Calamity.',
    ],
    end: 'One, two, three, all the stars are home. The storm is spinning towards Maths Facts now.',
    clue: 'I saw those footprints too. Somebody was playing hopscotch by themselves.',
    picks: {
      telescope: ['A telescope', 'I saw the storm through your telescope. It looks smaller today!'],
      flag: ['A moon flag', 'Your flag is easy to see from space. Three rockets waved at it!'],
    },
  },
  'math-facts': {
    parts: [
      'Oh, g\'day! The Muddle rolled right through my counting lights. Now nothing adds up. Can you help me count again?',
      'Much better! Now everyone needs to hear that the numbers are back. What should we use?',
      'I found an old score card in the grass. Player one has 100 points. There is no player two. Who plays a game alone?',
      'All my lights are lit! But Baron Takeaway still has the answers in a sack. Go and win them back.',
    ],
    end: 'It all adds up again! The storm has blown down to Story Springs. Mind your step, it is wet there.',
    clue: 'The score card fell out of the storm. I think somebody wanted a player two.',
    picks: {
      bell: ['A big bell', 'Ding! Your bell rings once for every sum we get right.'],
      dice: ['A giant dice', 'We roll your giant dice every morning. It landed on six today!'],
    },
  },
  'story-springs': {
    parts: [
      'Ribbit! The Muddle tipped all my stories into the water. The pages are everywhere. Can you help me fish them out?',
      'The stories are drying nicely. While we wait, let us make something for the spring. What would you like?',
      'This page is odd. "Once there was a champion who always won. Then everybody stopped playing." The rest is missing.',
      'We have nearly every page! The Page Nabber has the last ones. Go and ask for them. You know how to be kind and brave.',
    ],
    end: 'Every story has its ending again. All but one. The storm went to Science Explorers, and so did the rest of that page.',
    clue: 'I read the page about the champion. It made me sad, so I hid it.',
    picks: {
      boat: ['A little boat', 'Three ducks took your boat for a sail. They want to buy tickets now.'],
      throne: ['A frog throne', 'I sit on your throne to read. I feel very important.'],
    },
  },
  'science-explorers': {
    parts: [
      'Careful, that is hot! The Muddle mixed up my whole lab. A good scientist tests one thing at a time. Will you help?',
      'Good testing! If we want to understand this storm, we need a tool. What should we build?',
      'I have tested one drop of the storm. It is not magic at all. It is one part cross and nine parts sad.',
      'My lab is working! But Professor Fizzle has the wrong instructions, and things keep going pop. Can you help them?',
    ],
    end: 'Now I know. You cannot fight a storm made of sadness. You have to cheer it up. It has gone to Creative Corner.',
    clue: 'I looked at the storm up close. There was somebody in the middle of it, sitting down.',
    picks: {
      vane: ['A wind spinner', 'Your spinner shows where the storm is going. It is slowing down!'],
      magnet: ['A giant magnet', 'Your magnet pulled a lost spoon right out of the storm!'],
    },
  },
  'creative-corner': {
    parts: [
      'The Muddle washed all my colours away! I can only paint grey clouds. Will you help me bring the colours home?',
      'Oh, look at that blue! Let us make something so bright that the storm can see it. What will it be?',
      'I painted the storm today. In the middle there is somebody with a crown. I think they are waving at us.',
      'So many colours! But Blot keeps spilling ink. I do not think it is on purpose. Will you talk to them?',
    ],
    end: 'We painted the storm a card. It says "Come and play". It blew up to Puzzle Peaks, so the answer must be there.',
    clue: 'Somebody with a crown gave me the ink. They wanted a friend, but they did not know what to say.',
    picks: {
      pencil: ['A giant pencil', 'Everyone draws with your giant pencil. It takes four of us!'],
      pots: ['Paint pots', 'Your paint pots never run out. I have painted my own feet!'],
    },
  },
  'puzzle-peaks': {
    parts: [
      'Ho there! The Muddle knocked my puzzles down the mountain. I need a clever friend to help me put them back.',
      'Strong thinking! It is cold and quiet up here. What would cheer the place up?',
      'I put the clues in a row. A voice. Footprints. A game for two. A crown. They all point the same way. Can you see it?',
      'The tower stands! The Tangler has tied the last clue in a knot. Go and help them undo it.',
    ],
    end: 'The answer is the Adventure Arena. Somebody there has been waiting for you a long time. Go on, hero!',
    clue: 'I followed one thread all the way to the end. It goes to the Adventure Arena.',
    picks: {
      snow: ['A snow friend', 'Your snow friend is a good listener. I tell it all my riddles.'],
      kite: ['A bright kite', 'Your kite flies over the whole mountain. The storm stopped to look!'],
    },
  },
};

/** 'A big bell' as 'big bell', to follow 'the' or 'your'. */
export const bare = (name) => name.replace(/^A /, '').toLowerCase();

const LAST = 'adventure-arena';
const count = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];

/**
 * What the guardian of island [i] tells now: { title, says, picks }. [picks]
 * is there while the child has something to choose, as [id, name] pairs.
 */
export function tale(zones, i) {
  const z = zones[i], c = CHAPTERS[z.id], n = z.crystal ?? 0;
  if (z.id === LAST) {
    const rest = zones.filter((o) => CHAPTERS[o.id]), done = rest.filter((o) => o.boss?.beaten).length;
    const made = rest.map((o) => CHAPTERS[o.id].picks[o.pick]?.[0].toLowerCase()).filter(Boolean);
    const list = made.length > 1 ? `${made.slice(0, -1).join(', ')} and ${made.at(-1)}` : made[0];
    return {
      title: 'The last chapter',
      says: z.boss?.beaten
        ? `You asked the champion to play, and the storm just stopped. It was only a very bad day that got too big.${list ? ` Look what you leave behind: ${list}.` : ''}${done < rest.length ? ' Some islands still need you, though!' : ' Thank you, hero of every island!'}`
        : done === rest.length ? 'You followed every clue! The Shadow Champion always won, so nobody would play. They have been alone up here. Will you play with them?'
          : `The storm began right here. ${count[done]} of the seven bosses ${done === 1 ? 'is' : 'are'} your friend${done === 1 ? '' : 's'} so far. Each one remembers a clue.`,
    };
  }
  if (!c) return null;
  const pick = c.picks[z.pick], choose = n > 0 && !pick;
  const k = z.boss?.beaten && n >= 3 ? 4 : choose ? 1 : Math.min(n, 3);
  return {
    title: `Chapter\u00a0${i + 1}, ${k === 4 ? 'the\u00a0end' : `part\u00a0${k + 1}`}`,
    // A child who has made the choice hears about it in part three.
    says: k === 4 ? c.end : k === 1 && pick ? `${c.parts[1].match(/^.*?[.!?]/)[0]} Thank you for the ${bare(pick[0])}. Let us find some more letters.` : k === 2 && pick ? `${pick[1]}\n\n${c.parts[2]}` : c.parts[k],
    picks: choose ? Object.entries(c.picks).map(([id, [name]]) => [id, name]) : null,
  };
}
