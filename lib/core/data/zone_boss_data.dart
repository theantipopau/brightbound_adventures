/// The troublemaker in each zone. Beaten bosses become friends, so none of
/// them is frightening and none of them is hurt.
class ZoneBoss {
  const ZoneBoss({
    required this.name,
    required this.model,
    required this.accessoryId,
    required this.taunt,
    required this.farewell,
    this.bonus = 15,
  });

  final String name;

  /// Hero sheet and 3D model, drawn in shadow until beaten.
  final String model;

  /// The shop item id it wears.
  final String accessoryId;
  final String taunt;
  final String farewell;

  /// XP for the first win each day.
  static const xp = 50;

  /// Extra 5c coins on top of what the XP pays.
  final int bonus;

  /// All the money for the first win each day, in 5c coins.
  int get prize => xp + bonus;
}

const _bosses = {
  'word-woods': ZoneBoss(
    name: 'The Muddler',
    model: 'wolf',
    accessoryId: 'accessory_hat_wizard',
    taunt: 'I have muddled every word in these woods. Can you unmuddle them?',
    farewell: 'Words are much nicer in order. Can I come reading with you?',
  ),
  'number-nebula': ZoneBoss(
    name: 'Count Calamity',
    model: 'dragon',
    accessoryId: 'accessory_headphones',
    taunt: 'I count one, two, seventeen! Nobody counts better than me.',
    farewell: 'Oh! Three comes after two. Thank you for showing me.',
  ),
  'math-facts': ZoneBoss(
    name: 'Baron Takeaway',
    model: 'tiger',
    accessoryId: 'accessory_hat_pirate',
    taunt: 'I have taken away all the answers. Try to win them back!',
    farewell: 'Fair and square. Here, I am adding them all back.',
  ),
  'story-springs': ZoneBoss(
    name: 'The Page Nabber',
    model: 'otter',
    accessoryId: 'accessory_hat_pirate',
    taunt:
        'I nabbed the last page of every story. You will never know the end!',
    farewell: 'You can have the pages back, if you read them to me.',
  ),
  'science-explorers': ZoneBoss(
    name: 'Professor Fizzle',
    model: 'penguin',
    accessoryId: 'accessory_glasses',
    taunt: 'My experiments always go fizz! Do you know what went wrong?',
    farewell: 'So that is why! Will you help with my next experiment?',
  ),
  'creative-corner': ZoneBoss(
    name: 'Blot',
    model: 'panda',
    accessoryId: 'acc_bow',
    taunt: 'I spilled ink on all the colours. Everything is grey now!',
    farewell: 'Colours are better. Let us paint something together.',
  ),
  'puzzle-peaks': ZoneBoss(
    name: 'The Tangler',
    model: 'cat',
    accessoryId: 'acc_star',
    taunt: 'I have tangled every pattern on this mountain. Good luck!',
    farewell: 'You untangled the lot! Teach me how you did that.',
  ),
  'adventure-arena': ZoneBoss(
    name: 'Shadow Champion',
    model: 'dragon',
    accessoryId: 'accessory_crown',
    taunt: 'Questions from every land, all at once. Are you ready, hero?',
    farewell: 'You are the true champion. The crown suits you better.',
    bonus: 75,
  ),
  // Not on an island: at the end of the ink trail on the reef.
  'reef': ZoneBoss(
    name: 'Smudge',
    model: 'cuttlefish',
    accessoryId: 'accessory_cuttlefish',
    taunt: 'Stay back! I will squirt my ink! Everyone swims away when I do.',
    farewell: 'You stayed! The storm gave me a fright, and all my ink came '
        'out. I am sorry about your colours.',
  ),
  // At the end of the trail of dust in the red centre.
  'outback': ZoneBoss(
    name: 'Dusty',
    model: 'dust',
    accessoryId: 'accessory_bush_hat',
    taunt: 'Whoosh! I will spin until you cannot see a thing! Everybody runs '
        'inside when I do.',
    farewell: 'You stayed outside with me! I only wanted somebody to dance '
        'with. I will blow softly from now on.',
  ),
  // At the end of the trail of snowballs in the high country.
  'snow': ZoneBoss(
    name: 'Drift',
    model: 'drift',
    accessoryId: 'accessory_beanie',
    taunt: 'Brrr! I will bury you in snow, right up to your nose! Everybody '
        'runs away when I do.',
    farewell:
        'You did not run! I only wanted to give everyone a blanket. It is '
        'warm under the snow, you know. Next time I will ask first.',
  ),
  // At the end of the trail of knotted leaves in the rainforest.
  'rainforest': ZoneBoss(
    name: 'Twine',
    model: 'twine',
    accessoryId: 'accessory_flower_crown',
    taunt: 'Got you! Nobody leaves my forest. I am holding on to every leaf, '
        'every frog and every one of your toes!',
    farewell: 'You let go, and you still came back! I only held on so tight '
        'because the wind took everything else. I think I can wave now. '
        'Look, it is just like holding, but nicer.',
  ),
};

/// Accepts `word_woods` and `word-woods`.
ZoneBoss bossForZone(String zoneId) =>
    _bosses[zoneId.replaceAll('_', '-')] ?? _bosses['adventure-arena']!;
