// Islanders to meet. Each can chat, ask a favour, high five and come along.
// [name, model, wears, outfit, talk]. In talk:
//   chats: [what they say, [your reply, what they say then] twice]
//   joke: [the question, the answer]   tip: something they know
//   secret: told once there is a heart
//   lost: [icon, what they mislaid]   send: [icon, what they would like taken to somebody]
export const FRIENDS = {
  'word-woods': [
    ['Lottie', 'fox', 'bow', '#ff6b9d', {
      hello: 'Hello! I am Lottie. I read to the trees. They are very good listeners.',
      chats: [
        ['My favourite word is "wombat". Say it slowly. Wommm-bat. Do you like long words or short words?',
          ['Long words', 'Me too! Hippopotamus. It is like a train with lots of carriages.'],
          ['Short words', 'Good choice. "Mud" is tiny, and you can almost feel it.']],
        ['I am making up a story. A dragon wants a new pet. What should it get?',
          ['A tiny snail', 'Ha! It would have to be a very patient dragon.'],
          ['A huge whale', 'Then it needs a very big bath. I am writing that down!']],
      ],
      joke: ['What do you call a sleepy word?', 'A yawn-oun!'],
      tip: 'When I meet a new word, I look for a little word hiding inside it.',
      secret: 'I hide a bookmark in every book I love. That way I can find the good bits again.',
      lost: ['\u{1F516}', 'my bookmark'], send: ['\u{1F4D6}', 'this storybook'],
    }],
    ['Freya', 'deer', 'star', '#8b5cf6', {
      hello: 'Hi! I am Freya. I am making a map of every flower on this island. I am up to forty-one.',
      chats: [
        ['If you could plant one thing here, what would it be?',
          ['A giant sunflower', 'We could use it as a lamp post! I will save you a spot.'],
          ['A wattle tree', 'All that yellow fluff! The bees would throw you a party.']],
        ['Do you like to run fast or stop and look at things?',
          ['Run fast', 'Race you to the big door, then! Ready, set, GO!'],
          ['Stop and look', 'You notice more that way. I once saw a beetle wearing dew like a hat.']],
      ],
      joke: ['Why did the letter A go to the beach?', 'It wanted to C!'],
      tip: 'If a sentence sounds puffed out when you read it aloud, it may need a full stop.',
      secret: 'There is a flower on my map that I made up. Nobody has noticed yet.',
      lost: ['\u{1F58D}\u{FE0F}', 'my purple crayon'], send: ['\u{1F33C}', 'this flower'],
    }],
    ['Rosa', 'cat', 'crown', '#ffb300', {
      hello: 'I am Rosa, queen of this tree stump. You may be a knight.',
      chats: [
        ['A queen needs rules. Which rule should I make?',
          ['Pancakes every day', 'Yes! That is now the law. Bring the maple syrup.'],
          ['Everyone must nap', 'A very wise rule. I am a cat, so I follow it already.']],
        ['Would you like a castle on a hill or a castle under the sea?',
          ['On a hill', 'You would see visitors coming, and you could wave first.'],
          ['Under the sea', 'The crabs could guard the door. Snip, snip!']],
      ],
      joke: ['What does a cat read at bedtime?', 'A furry tale!'],
      tip: 'If you get stuck, take a big breath and have another look. It works for me.',
      secret: 'My crown is really a biscuit cutter. Please do not tell the knights.',
      lost: ['\u{1F48D}', 'my royal ring'], send: ['\u{1F9C1}', 'this royal cupcake'],
    }],
  ],
  'number-nebula': [['Flynn', 'dragon', 'headphones', '#2e9e6b', {
    hello: 'Hey! I am Flynn. I counted the stars last night. I got to 312, then I sneezed.',
    chats: [
      ['One day I will fly to that planet. What should I bring back for you?',
        ['One of its rings', 'I will find one in your size. Your size is "very big", right?'],
        ['A space rock', 'Easy to carry. I will bring one that glows.']],
      ['I am learning to breathe fire, but only bubbles come out. Is that bad?',
        ['Bubbles are better', 'You are right! Nobody has ever had to run away from a bubble.'],
        ['Keep practising', 'I will. Hic! See? That one was nearly a spark.']],
    ],
    joke: ['Why was six scared of seven?', 'Because seven ate nine!'],
    tip: 'When a number is huge, I read it in groups of three. Then it is only little numbers.',
    secret: 'I sleep with a night light. Even dragons like to see where the door is.',
    lost: ['\u{1F52D}', 'my pocket telescope'], send: ['\u{1F31F}', 'this star chart'],
  }]],
  'math-facts': [['Addie', 'penguin', 'bow', '#4dabff', {
    hello: 'I am Addie. My name starts with ADD. I was born for this island!',
    chats: [
      ['I practise my times tables while I slide. Three, six, nine, wheee! How do you practise?',
        ['I sing them', 'Ooh, a times tables song. I will hum it all the way down.'],
        ['I write them', 'Good plan. My flippers make terrible pencils, so I am a little jealous.']],
      ['Two penguins plus two penguins is one very good party. What should we eat?',
        ['Fish fingers', 'Fish have FINGERS? This party just got interesting.'],
        ['Fairy bread', 'Yes! Cut into triangles, so everybody gets the same.']],
    ],
    joke: ['What is a penguin\u2019s favourite sum?', 'Any one with a little ice in it!'],
    tip: 'To add nine, I add ten and take one away. It feels like cheating, but it is not.',
    secret: 'I count the steps to bed every night. There are fourteen. Once there were fifteen.',
    lost: ['\u{1F9E3}', 'my warm scarf'], send: ['\u{1F950}', 'this warm pastry'],
  }]],
  'story-springs': [['Mabel', 'otter', 'explorer_hat', '#e8590c', {
    hello: 'Hello there! I am Mabel. I float on my back and make up stories about the clouds.',
    chats: [
      ['That cloud looks like something. What do you see?',
        ['A sleepy crocodile', 'Yes! And that little one is its teddy.'],
        ['A runaway pie', 'Quick, somebody fetch a very long spoon!']],
      ['How should my story end?',
        ['With a surprise', 'Then the friend was the treasure all along! I love it.'],
        ['With a big feast', 'Every good story leaves crumbs. The end!']],
    ],
    joke: ['What did the river say to the storyteller?', '"I love how you make things flow."'],
    tip: 'When a story is confusing, I ask who wants something, and what is in the way.',
    secret: 'I keep my best pebble under my arm. All otters do. Mine is called Gerald.',
    lost: ['\u{1FAA8}', 'my best pebble'], send: ['\u{1F4DC}', 'this new story'],
  }]],
  'science-explorers': [['Livvy', 'panda', 'glasses', '#12a4b8', {
    hello: 'I am Livvy. I am testing which rock rolls best. Science is mostly rolling things.',
    chats: [
      ['I have two ideas for a test. Which one first?',
        ['Does toast land butter down?', 'I will need a lot of toast. And maybe a hat.'],
        ['Do plants like music?', 'I will play them a drum. I hope they do not leaf!']],
      ['What would you look at under a microscope?',
        ['A feather', 'It has tiny hooks, like a zip. That is how it stays smooth!'],
        ['A grain of sand', 'Some look like jewels up close. A beach is a treasure chest.']],
    ],
    joke: ['How does the ocean say hello?', 'It waves!'],
    tip: 'Good scientists get things wrong a lot. Then they change one thing and try again.',
    secret: 'I name all my rocks. This one is Doctor Pebbles. It is not a real doctor.',
    lost: ['\u{1F50D}', 'my magnifying glass'], send: ['\u{1F9EA}', 'this bottle of fizz'],
  }]],
  'creative-corner': [['Poppy', 'rabbit', 'star', '#f03e3e', {
    hello: 'Hi, I am Poppy! I painted the sky once. I ran out of blue, so I did a sunset.',
    chats: [
      ['I need one more colour for my painting. What do you think?',
        ['Bright yellow', 'Splat! Now it looks like the sun came to visit.'],
        ['Deep purple', 'Mmm, like the shadows at bedtime. Perfect.']],
      ['Is it better to draw what you see, or what you imagine?',
        ['What I see', 'You must look very closely, then. That is an artist\u2019s superpower.'],
        ['What I imagine', 'Then nobody can say it is wrong. Not even the seven-legged horse.']],
    ],
    joke: ['What is a rabbit\u2019s favourite kind of dance?', 'Hip hop!'],
    tip: 'There are no mistakes in painting. Only surprise birds.',
    secret: 'I paint a tiny carrot in every picture. See if you can spot one.',
    lost: ['\u{1F58C}\u{FE0F}', 'my smallest brush'], send: ['\u{1F5BC}\u{FE0F}', 'this painting'],
  }]],
  'puzzle-peaks': [['Leo', 'tiger', 'explorer_hat', '#fab005', {
    hello: 'I am Leo. I climbed to the very top. Then I forgot why, so I climbed down again.',
    chats: [
      ['What do you do first with a jigsaw?',
        ['Find the edges', 'Smart. Then the middle has nowhere to run.'],
        ['Look at the box', 'Smart. You should always know what you are building.']],
      ['There are two paths up the mountain. Which one shall we take?',
        ['The short, steep one', 'Puff, puff! We will be there before the kettle boils.'],
        ['The long, winding one', 'More places to stop for sandwiches. I like how you think.']],
    ],
    joke: ['What gets wetter the more it dries?', 'A towel!'],
    tip: 'When a puzzle is too big, I just do a corner of it first.',
    secret: 'I am a tiny bit scared of heights. I climb anyway, one step at a time.',
    lost: ['\u{1F9ED}', 'my compass'], send: ['\u{1F9E9}', 'this puzzle piece'],
  }]],
  'adventure-arena': [
    ['Angus', 'wolf', 'pirate_hat', '#1c7ed6', {
      hello: 'I am Angus. I can hop on one foot for a whole minute. Time me!',
      chats: [
        ['I am inventing a new sport. What do we play with?',
          ['A giant beach ball', 'And you may only use your nose! I will write the rules.'],
          ['Forty tiny balls', 'Chaos! Beautiful chaos. We will need a very calm umpire.']],
        ['What do you say when your team loses?',
          ['Good game!', 'That is what champions say. Then they share the oranges.'],
          ['Again! Again!', 'That is the spirit. Every try makes your legs cleverer.']],
      ],
      joke: ['Why did the football pitch end up as a triangle?', 'Somebody took a corner!'],
      tip: 'My secret training trick is having a big drink of water.',
      secret: 'I howl a little before every race. I tell everyone it is a warm-up.',
      lost: ['\u{1F3C5}', 'my lucky medal'], send: ['\u{1F34A}', 'this bag of orange slices'],
    }],
    ['Benny', 'quokka', 'headphones', '#74b816', {
      hello: 'G\u2019day, I am Benny. Quokkas always look like they are smiling. I really am, though.',
      chats: [
        ['You looked fast coming over that bridge. Super fast. What is your secret?',
          ['Big breakfasts', 'I knew it! I will have two breakfasts. For science.'],
          ['Good shoes', 'I have no shoes at all. That explains a lot.']],
        ['What song should play when you win?',
          ['Something loud', 'BOOM-tss! I have it ready in my headphones.'],
          ['Something silly', 'A kazoo solo. Nobody can feel grumpy near a kazoo.']],
      ],
      joke: ['What do you call a kangaroo at a fun run?', 'A jump start!'],
      tip: 'If I miss, I look at where the ball went. It tells me what to change.',
      secret: 'I practise my smile in puddles. Do not tell the other quokkas.',
      lost: ['\u{1F941}', 'my drumstick'], send: ['\u{1F3B5}', 'this new song'],
    }],
  ],
};

/** Points for each heart, as in world_pals.dart. */
export const HEARTS = [4, 12, 24];
export const heartsOf = (points = 0) => HEARTS.filter((n) => points >= n).length;
export const TIES = ['New friend', 'Friend', 'Good friend', 'Best friend'];
/** What each heart brings. */
export const GIFTS = ['', 'They have a secret to tell you.', 'They can give you a clue when they walk with you.', 'They can give you two clues in every quest.'];

/** Today's favour from [name]. [near] are the others on the island. It is a different kind tomorrow. */
export function favourOf(name, day, near) {
  const kind = ['ask', 'carry', 'find'][(day + name.length) % 3];
  return { name, kind: kind === 'carry' && !near.length ? 'find' : kind, to: kind === 'carry' && near.length ? near[day % near.length] : name };
}

/**
 * What a friend says first. [seen] has what they can see: { met, said, helped, me,
 * hat, stars, rare, along }. Each new hello finds something else to notice.
 */
export function greeting({ hello }, { met, said = 0, helped, me, hat, stars, rare, along }) {
  if (!met) return hello;
  const all = [
    helped && `${me}! Thank you again for your help today.`,
    `Hi, ${me}! I hoped you would come by.`,
    hat && `Hi, ${me}! I like your ${hat}.`,
    along && `Is that ${along} with you? Hello, you two!`,
    rare && `You found ${rare}! I have been looking for ages.`,
    stars > 0 && `You have ${stars} star${stars === 1 ? '' : 's'} now, ${me}. They look good on you.`,
  ].filter(Boolean);
  return all[said % all.length];
}

/** What there is to talk about: [line, [[reply, answer], ...]]. A secret needs a heart. */
export const topics = ({ chats: [a, b], joke, tip, secret }, hearts) => [
  [a[0], a.slice(1)], [joke[0], [['I give up. Tell me!', joke[1]]]], [b[0], b.slice(1)], [tip, null], ...(hearts ? [[`Can you keep a secret? ${secret}`, null]] : []),
];
