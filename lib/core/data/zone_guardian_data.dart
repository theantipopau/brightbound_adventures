/// Zone guardian NPCs — each zone has a named character who sets the quest,
/// gives encouragement, and celebrates with the player on completion.
class ZoneGuardian {
  final String zoneId;
  final String name;
  final String emoji;
  final String title;
  final String questHook;
  final List<String> encouragements;
  final String completeMessage;
  final String color; // hex string, used for theming the banner
  /// Short celebration messages shown when the player finishes a skill session
  /// (distinct from the full zone-complete message).
  final List<String> skillCompleteMessages;

  const ZoneGuardian({
    required this.zoneId,
    required this.name,
    required this.emoji,
    required this.title,
    required this.questHook,
    required this.encouragements,
    required this.completeMessage,
    required this.color,
    this.skillCompleteMessages = const [],
  });

  /// Returns a pseudo-random skill-complete message keyed by [sessionIndex].
  String skillCompleteMessage(int sessionIndex) {
    if (skillCompleteMessages.isEmpty) return completeMessage;
    return skillCompleteMessages[sessionIndex % skillCompleteMessages.length];
  }
}

const Map<String, ZoneGuardian> zoneGuardians = {
  'word_woods': ZoneGuardian(
    zoneId: 'word_woods',
    name: 'Quill',
    emoji: '🦉',
    title: 'Guardian of Word Woods',
    questHook:
        'Oh brave adventurer! The Word Woods have gone silent — all the letters are hiding! '
        'Help me find them and bring the stories back to life!',
    encouragements: [
      'Brilliant spelling! The forest glows!',
      'Yes! The words are coming back!',
      'You\'re a reading champion!',
      'The Word Woods thank you!',
      'Fantastic! Keep going!',
    ],
    completeMessage:
        'You\'ve restored the Word Woods! 🌲 The stories are alive again! '
        'Quill is very proud of you!',
    color: '#4CAF50',
    skillCompleteMessages: [
      'Hoot hoot hooray! You are a ripper with words!',
      'Too good! I nearly dropped my glasses.',
      'You beauty! The whole forest heard that one.',
      'Good on you! That was wise. I am an owl, so I would know.',
      'Fair dinkum, you are a word whiz!',
    ],
  ),
  'number_nebula': ZoneGuardian(
    zoneId: 'number_nebula',
    name: 'Luna',
    emoji: '🌙',
    title: 'Star Keeper of Number Nebula',
    questHook:
        'Hello, young star-counter! My numbers have scattered across the galaxy! '
        'Can you help me gather them before the stars go dark tonight?',
    encouragements: [
      'Stellar maths! ⭐',
      'You\'re a number superstar!',
      'The stars are aligning!',
      'Incredible calculation!',
      'You\'re lighting up the nebula!',
    ],
    completeMessage:
        'The Number Nebula shines bright again! 🌌 Luna does a happy moon-dance. '
        'Your maths powers are out of this world!',
    color: '#3F51B5',
    skillCompleteMessages: [
      'You little ripper! The stars are doing a happy dance.',
      'Out of this world! Well, so are we.',
      'You beauty! I counted your answers on my paws, and I ran out of paws.',
      'Good on you! That was brighter than a full moon.',
      'Hop, hop, hooray! Let us go and tell the moon.',
    ],
  ),
  'puzzle_peaks': ZoneGuardian(
    zoneId: 'puzzle_peaks',
    name: 'Rocky',
    emoji: '🏔️',
    title: 'Keeper of Puzzle Peaks',
    questHook:
        'Ho there, young thinker! The ancient riddles of Puzzle Peaks have been '
        'jumbled by a mischievous storm. Lend me your big brain to sort them out!',
    encouragements: [
      'Super thinking! 🧠',
      'You cracked it! Rocky cheers!',
      'That puzzled even me! Well done!',
      'Your logic is unstoppable!',
      'Another puzzle solved!',
    ],
    completeMessage:
        'Puzzle Peaks stands proud once more! 🏔️ Rocky roars with joy! '
        'Your problem-solving skills are legendary!',
    color: '#FF9800',
    skillCompleteMessages: [
      'Solid work, mate. Solid as a rock!',
      'Good on you! My brain is puffed just from watching.',
      'You rock! I say that to everybody, but this time I really mean it.',
      'Ripper! You climbed that one without a rope.',
      'Too right! That puzzle never stood a chance.',
    ],
  ),
  'story_springs': ZoneGuardian(
    zoneId: 'story_springs',
    name: 'Pip',
    emoji: '🐸',
    title: 'Tale-Teller of Story Springs',
    questHook:
        'Ribbit! Our story springs have run dry and all the tales have dried up! '
        'Jump in and help me bring the adventures back — every word counts!',
    encouragements: [
      'Wonderful story sense! 🌊',
      'The springs are flowing again!',
      'Ribbit! That was brilliant!',
      'You\'re a natural storyteller!',
      'Pip is hopping with joy!',
    ],
    completeMessage:
        'Story Springs flow beautifully once more! 🌊 Pip leaps for joy! '
        'Your imagination is amazing — never stop telling stories!',
    color: '#00BCD4',
    skillCompleteMessages: [
      'Ribbit! That is frog talk for well done, mate.',
      'Ripper! I am so happy, I could eat a fly. Actually, I just did.',
      'Good on you! That story needed a hero, and you hopped right in.',
      'Ripper! You made that look as easy as hopping.',
      'You beauty! I will be telling that one at bedtime.',
    ],
  ),
  'adventure_arena': ZoneGuardian(
    zoneId: 'adventure_arena',
    name: 'Bolt',
    emoji: '⚡',
    title: 'Champion of Adventure Arena',
    questHook:
        'Hey, champion! The Adventure Arena needs its fastest, sharpest athlete. '
        'Show me your speed and skill — every move matters here!',
    encouragements: [
      'Lightning fast! ⚡',
      'Perfect move, champion!',
      'You\'re unstoppable!',
      'Bolt is impressed!',
      'Keep charging ahead!',
    ],
    completeMessage:
        'Adventure Arena applauds its new champion! ⚡ Bolt gives you a high-five! '
        'Your coordination and speed are incredible!',
    color: '#F44336',
    skillCompleteMessages: [
      'What a champion! The crowd goes wild. Well, I do.',
      'Ripper effort! You were quicker than a lizard on hot sand.',
      'Good on you, legend! Have a drink of water and a big stretch.',
      'You beauty! Put that one on the scoreboard.',
      'Good on you, mate! That was a belter.',
    ],
  ),
  'science_explorers': ZoneGuardian(
    zoneId: 'science_explorers',
    name: 'Spark',
    emoji: '🔬',
    title: 'Chief Explorer of Science Station',
    questHook:
        'Greetings, young scientist! My experiments need a brilliant mind to '
        'check the results. Science discoveries await — shall we investigate together?',
    encouragements: [
      'Excellent hypothesis! 🔬',
      'Spark\'s instruments are beeping with joy!',
      'Brilliant scientific thinking!',
      'You\'re a true explorer!',
      'Discovery after discovery!',
    ],
    completeMessage:
        'Science Station rings with success! 🧪 Spark says: "You have the makings '
        'of a great scientist!" The discovery log is complete!',
    color: '#9C27B0',
    skillCompleteMessages: [
      'Fair dinkum, that was clever! I am writing it in my lab book.',
      'Eureka! That means I am very, very happy.',
      'Good on you! My test shows that you are completely awesome.',
      'Ripper! Nothing blew up. That is a good day in my lab.',
      'You beauty! Let us do it again, for science.',
    ],
  ),
  'creative_corner': ZoneGuardian(
    zoneId: 'creative_corner',
    name: 'Doodle',
    emoji: '🎨',
    title: 'Artist-in-Chief of Creative Corner',
    questHook:
        'Oh, what wonderful timing! My canvas is blank — the colours have '
        'run away! Help me fill the Creative Corner with brilliant ideas again!',
    encouragements: [
      'Masterpiece! 🎨',
      'Doodle loves your creativity!',
      'Pure imagination!',
      'You\'re an artistic genius!',
      'The canvas comes to life!',
    ],
    completeMessage:
        'Creative Corner glows with colour! 🎨 Doodle does a little paint-splatter '
        'happy dance. Your creativity knows no bounds!',
    color: '#E91E63',
    skillCompleteMessages: [
      'You beauty! I am painting the town, and the trees, and my toes.',
      'Too good! That one deserves a gold frame.',
      'Ripper! I got so excited, I sat in the blue paint.',
      'Good on you! You have filled my whole day with colour.',
      'What a masterpiece! And I do not just mean me.',
    ],
  ),
  'math_facts': ZoneGuardian(
    zoneId: 'math_facts',
    name: 'Digit',
    emoji: '🧮',
    title: 'Speedster of Maths Facts',
    questHook: 'Ready, set, count! My abacus beads have lost their beat. '
        'Race through some quick maths with me and get them clicking again!',
    encouragements: [
      'Quick thinking!',
      'Click, clack, correct!',
      'You\'re on a roll!',
      'Super speedy maths!',
      'Keep that rhythm going!',
    ],
    completeMessage:
        'Every bead is clicking in time again! Digit is doing a victory lap. '
        'What a speedy mathematician you are!',
    color: '#FF6B6B',
    skillCompleteMessages: [
      'Ding ding ding! We have a winner, and it is you!',
      'Too easy! Well, too easy for you.',
      'You beauty! That adds up to one very clever explorer.',
      'No worries at all! You made that look easy.',
      'One, two, three, hooray! I knew I could count on you.',
    ],
  ),
};

/// Returns the guardian for a given zone, or null if none defined.
ZoneGuardian? guardianForZone(String zoneId) {
  // Normalise to underscore format
  final key = zoneId.replaceAll('-', '_').toLowerCase();
  return zoneGuardians[key];
}

/// Which hero model stands in for each zone's guardian.
const guardianModels = {
  'word-woods': ('owl', 'glasses'),
  'number-nebula': ('rabbit', 'star'),
  'math-facts': ('quokka', 'headphones'),
  'story-springs': ('turtle', 'explorer_hat'),
  'science-explorers': ('platypus', 'glasses'),
  'creative-corner': ('koala', 'bow'),
  'puzzle-peaks': ('bear', 'explorer_hat'),
  'adventure-arena': ('tiger', 'crown'),
};
