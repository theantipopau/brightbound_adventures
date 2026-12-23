import 'dart:math';

import 'package:brightbound_adventures/core/naplan/language_items.dart';
import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';

/// Language questions built from parts, so replaying a zone gives new
/// sentences, not the same list again. Written questions are mixed in from
/// `language_items.dart`.
const languageTopics = <String, Item Function(int level, Random r)>{
  'spelling': _spelling,
  'grammar': _grammar,
  'punctuation': _punctuation,
  'vocabulary': _vocabulary,
  'sequence': _sequence,
};

T _pick<T>(Random r, List<T> from) => from[r.nextInt(from.length)];

List<T> _some<T>(Random r, Iterable<T> from, int n) =>
    ([...from]..shuffle(r)).take(n).toList();

List<List<String>> _rows(String block) => [
      for (final line in block.trim().split('\n')) line.trim().split('|'),
    ];

Item _written(String block, Random r) {
  final row = _pick(r, _rows(block));
  return (
    text: row[0]
        .replaceAll('./', '.\n')
        .replaceAll('?/', '?\n')
        .replaceAll(':/', ':\n'),
    right: row[1],
    wrong: row.sublist(2, row.length - 1),
    why: row.last,
  );
}

/// Now and then a question comes from the year half below, which widens the
/// pool and gives a child some easy wins.
int _near(int level, Random r) =>
    level.isEven && r.nextInt(4) == 0 ? level - 1 : level;

Item _spelling(int level, Random r) {
  final rows = _rows(spellingLines[_near(level, r)]!);
  final row = _pick(r, rows);
  final [right, bad1, bad2, bad3, sentence] = row;
  switch (r.nextInt(3)) {
    case 0:
      return (
        text: 'Choose the correct spelling.\n$sentence',
        right: right,
        wrong: [bad1, bad2, bad3],
        why: 'The correct spelling is $right.',
      );
    case 1:
      final bad = _pick(r, [bad1, bad2, bad3]);
      final others = _some(r, rows.where((o) => o != row), 3);
      return (
        text: 'Which word has a spelling mistake?',
        right: bad,
        wrong: [for (final o in others) o[0]],
        why: 'It should be $right.',
      );
    default:
      final bad = _pick(r, [bad1, bad2, bad3]);
      final words = {
        for (final w in sentence.split(' '))
          if (!w.contains('___'))
            w.replaceAll(RegExp(r'[^A-Za-z-]'), '').toLowerCase(),
      }..removeWhere((w) => w.length < 2);
      if (words.length < 3) return _spelling(level, r);
      return (
        text: 'One word has a spelling mistake. Which one?\n'
            '${sentence.replaceAll('___', bad)}',
        right: bad,
        wrong: _some(r, words, 3),
        why: 'It should be $right.',
      );
  }
}

const _people = [
  'Mia', 'Noah', 'Ava', 'Leo', 'Zara', 'Kai', 'Ruby', 'Sam', 'Amira', //
  'Jack', 'Lani', 'Theo', 'Priya', 'Max', 'Billie', 'Hugo', 'Isla', 'Omar',
];
const _animals = [
  'dog', 'cat', 'horse', 'possum', 'wombat', 'parrot', 'lizard', 'goat', //
  'emu', 'rabbit', 'koala', 'turtle', 'puppy', 'magpie', 'frog', 'bat',
];

String _many(String noun) => noun.endsWith('y')
    ? '${noun.substring(0, noun.length - 1)}ies'
    : '${noun}s';

/// past, with "has", base form, common mistake, rest of the sentence
const _verbs = [
  ['ate', 'eaten', 'eat', 'eated', 'a crunchy apple'],
  ['wrote', 'written', 'write', 'writed', 'a long letter'],
  ['drew', 'drawn', 'draw', 'drawed', 'a map of the island'],
  ['broke', 'broken', 'break', 'breaked', 'a blue plate'],
  ['threw', 'thrown', 'throw', 'throwed', 'the ball over the fence'],
  ['took', 'taken', 'take', 'taked', 'a photo of the bridge'],
  ['grew', 'grown', 'grow', 'growed', 'tomatoes in a pot'],
  ['flew', 'flown', 'fly', 'flied', 'a red kite'],
  ['drank', 'drunk', 'drink', 'drinked', 'a glass of water'],
  ['sang', 'sung', 'sing', 'singed', 'a funny song'],
  ['rode', 'ridden', 'ride', 'rided', 'a bike to school'],
  ['wore', 'worn', 'wear', 'weared', 'a yellow raincoat'],
  ['hid', 'hidden', 'hide', 'hided', 'the key under a pot'],
  ['chose', 'chosen', 'choose', 'choosed', 'a book about sharks'],
  ['spoke', 'spoken', 'speak', 'speaked', 'to the whole class'],
  ['gave', 'given', 'give', 'gived', 'a speech about rivers'],
  ['forgot', 'forgotten', 'forget', 'forgetted', 'the shopping list'],
  ['swam', 'swum', 'swim', 'swimmed', 'across the bay'],
];

const _describe = [
  ['tall', 'taller', 'tallest'],
  ['fast', 'faster', 'fastest'],
  ['kind', 'kinder', 'kindest'],
  ['brave', 'braver', 'bravest'],
  ['funny', 'funnier', 'funniest'],
  ['strong', 'stronger', 'strongest'],
  ['young', 'younger', 'youngest'],
  ['noisy', 'noisier', 'noisiest'],
  ['clever', 'cleverer', 'cleverest'],
  ['tidy', 'tidier', 'tidiest'],
];

/// thing, done, did, who
const _passives = [
  ['letter', 'written', 'wrote', 'principal'],
  ['bridge', 'built', 'built', 'engineers'],
  ['window', 'broken', 'broke', 'storm'],
  ['song', 'sung', 'sang', 'choir'],
  ['meal', 'cooked', 'cooked', 'chef'],
  ['whale', 'rescued', 'rescued', 'volunteers'],
  ['mural', 'painted', 'painted', 'students'],
  ['treasure', 'found', 'found', 'divers'],
  ['photo', 'taken', 'took', 'reporter'],
  ['speech', 'given', 'gave', 'captain'],
  ['fire', 'put out', 'put out', 'crew'],
  ['map', 'drawn', 'drew', 'explorer'],
];

/// [sentence] holds one mistake, [bad]. Finding it is the question.
Item _mistake(String sentence, String bad, String good, String why, Random r) {
  final words = {
    for (final w in sentence.split(' ')) w.replaceAll(RegExp(r'[^\w-]'), ''),
  }..removeWhere((w) => w.length < 2 || w == bad.replaceAll("'", ''));
  return (
    text: 'One word is wrong. Which one?\n$sentence',
    right: bad,
    wrong: _some(r, words, 3),
    why: 'It should be $good. $why',
  );
}

Item _verbPast(Random r) {
  final v = _pick(r, _verbs), who = _pick(r, _people);
  final when =
      _pick(r, ['Yesterday', 'Last week', 'This morning', 'On Friday']);
  if (r.nextBool()) {
    final bad = _pick(r, [v[1], v[3]]);
    return _mistake('$when, $who $bad ${v[4]}.', bad, v[0],
        'It already happened, and nothing like has comes before it.', r);
  }
  return (
    text: 'Which form of "${v[2]}" completes the sentence?\n'
        '$when, $who ___ ${v[4]}.',
    right: v[0],
    wrong: [v[1], v[2], v[3]],
    why: 'It already happened, so use ${v[0]}.',
  );
}

Item _verbHas(Random r) {
  final v = _pick(r, _verbs), who = _pick(r, _people);
  final has = _pick(r, ['has already', 'has never', 'has just', 'had never']);
  if (r.nextBool()) {
    final bad = _pick(r, [v[0], v[3]]);
    return _mistake('$who $has $bad ${v[4]}.', bad, v[1],
        'That is the form that follows has or had.', r);
  }
  return (
    text: 'Which form of "${v[2]}" completes the sentence?\n'
        '$who $has ___ ${v[4]}.',
    right: v[1],
    wrong: [v[0], v[2], v[3]],
    why: 'After has or had, use ${v[1]}, not ${v[0]}.',
  );
}

Item _agree(Random r) {
  final animal = _pick(r, _animals), one = r.nextBool();
  final place = _pick(r, [
    'in the garden', 'near the gate', 'under the tree', 'by the creek', //
    'behind the shed', 'on the path',
  ]);
  return (
    text: 'Which word completes the sentence?\n'
        'Right now, the ${one ? animal : _many(animal)} ___ $place.',
    right: one ? 'is' : 'are',
    wrong: [one ? 'are' : 'is', 'am', 'be'],
    why: one
        ? 'There is one $animal, so use "is".'
        : 'There are many, so use "are".',
  );
}

Item _compare(Random r) {
  final d = _pick(r, _describe), two = r.nextBool();
  final [a, b] = _some(r, _people, 2);
  final right = two ? d[1] : d[2], other = two ? d[2] : d[1];
  final why = two
      ? 'Use ${d[1]} to compare two people.'
      : 'Use ${d[2]} to compare three or more.';
  String say(String word) => two
      ? '$a is $word than $b.'
      : '$a is the $word person in the whole team.';
  if (r.nextBool()) return _mistake(say(other), other, right, why, r);
  return (
    text: 'Which form of "${d[0]}" completes the sentence?\n${say('___')}',
    right: right,
    wrong: [d[0], other, 'more ${d[1]}'],
    why: why,
  );
}

Item _wordClass(int level, Random r) {
  final animal = _pick(r, _animals);
  final adj = _pick(r, [
    'tiny',
    'sleepy',
    'spotted',
    'hungry',
    'muddy',
    'curious',
    'nervous',
    'gentle'
  ]);
  final verb = _pick(r, [
    'crept',
    'raced',
    'hopped',
    'marched',
    'wandered',
    'darted',
    'crawled',
    'dashed'
  ]);
  final adv = _pick(r, [
    'quietly',
    'slowly',
    'boldly',
    'happily',
    'suddenly',
    'carefully',
    'eagerly',
    'swiftly'
  ]);
  final prep =
      _pick(r, ['across', 'towards', 'around', 'past', 'through', 'behind']);
  final place = _pick(r, ['creek', 'shed', 'bridge', 'garden', 'tent', 'cave']);
  final kinds = {
    'adjective': (adj, 'It describes the $animal.'),
    'verb': (verb, 'It tells what the $animal did.'),
    'adverb': (adv, 'It tells how the $animal moved.'),
    if (level > 3)
      'preposition': (
        prep,
        'It shows where the $animal moved, compared with the $place.'
      ),
    if (level < 3) 'noun': (animal, 'It names an animal.'),
  };
  final kind = _pick(r, kinds.keys.toList());
  final (right, why) = kinds[kind]!;
  final rest = {
    adj,
    verb,
    adv,
    if (level > 3) prep else if (kind != 'noun') animal
  }..remove(right);
  return (
    text: 'Which word is ${kind.startsWith('a') ? 'an' : 'a'} $kind?\n'
        'The $adj $animal $verb $adv $prep the $place.',
    right: right,
    wrong: rest.take(3).toList(),
    why: why,
  );
}

Item _meOrI(Random r) {
  final who = _pick(r, _people);
  if (r.nextBool()) {
    final did = _pick(r, [
      'built a cubby',
      'fed the chickens',
      'won the relay',
      'caught the early bus',
      'made lunch'
    ]);
    if (r.nextBool()) {
      return _mistake(
          '$who and me $did.', 'me', 'I', 'Take $who away: I $did.', r);
    }
    return (
      text: 'Which word completes the sentence?\n$who and ___ $did.',
      right: 'I',
      wrong: ['me', 'myself', 'mine'],
      why: 'Take $who away: I $did.',
    );
  }
  final gave = _pick(r, [
    'The coach thanked',
    'Nan drove',
    'The guide showed',
    'The teacher chose',
    'Dad called'
  ]);
  if (r.nextBool()) {
    return _mistake(
        '$gave $who and I.', 'I', 'me', 'Take $who away: $gave me.', r);
  }
  return (
    text: 'Which word completes the sentence?\n$gave $who and ___.',
    right: 'me',
    wrong: ['I', 'myself', 'mine'],
    why: 'Take $who away: $gave me.',
  );
}

Item _farSubject(Random r) {
  final (subject, one, head) = _pick(r, [
    ('The box of old toys', true, 'box'),
    ('The list of players', true, 'list'),
    ('The smell of the flowers', true, 'smell'),
    ('The leader of the scouts', true, 'leader'),
    ('A bunch of keys', true, 'bunch'),
    ('The colour of the curtains', true, 'colour'),
    ('The keys to the shed', false, 'keys'),
    ('The windows of the bus', false, 'windows'),
    ('The rules of the game', false, 'rules'),
    ('The students in the front row', false, 'students'),
    ('The owners of the shop', false, 'owners'),
    ('The pages of the book', false, 'pages'),
  ]);
  final end = _pick(r, [
    'very important',
    'hard to forget',
    'not what I expected',
    'easy to notice'
  ]);
  if (r.nextBool()) {
    final words = subject.split(' ');
    return (
      text: 'Which word does the verb have to match?\n'
          '$subject ${one ? 'is' : 'are'} $end.',
      right: head,
      wrong: [words.last, one ? 'is' : 'are', end.split(' ').last],
      why: '${_cap(head)} is what the sentence is about, so the verb is '
          '"${one ? 'is' : 'are'}".',
    );
  }
  return (
    text: 'Which word completes the sentence?\n$subject ___ $end.',
    right: one ? 'is' : 'are',
    wrong: [one ? 'are' : 'is', one ? 'were' : 'was', 'be'],
    why: 'The verb matches $head, not the noun beside it.',
  );
}

Item _passive(Random r) {
  final [thing, done, did, who] = _pick(r, _passives);
  final toActive = r.nextBool();
  final active = 'The $who $did the $thing.';
  final passive = 'The $thing was $done by the $who.';
  return (
    text: toActive
        ? 'Which sentence says this in the active voice?\n$passive'
        : 'Which sentence says this in the passive voice?\n$active',
    right: toActive ? active : passive,
    wrong: [
      'The $thing $did the $who.',
      'The $who was $done by the $thing.',
      toActive
          ? 'The $thing had been $done.'
          : 'The $who had $done the $thing.',
    ],
    why: toActive
        ? 'In the active voice, the doer comes first: the $who.'
        : 'In the passive voice, the thing being acted on comes first.',
  );
}

Item _grammar(int level, Random r) {
  // Two in five come from the written list, which reaches wider skills.
  if (r.nextInt(5) < 2) return _written(grammarLines[_near(level, r)]!, r);
  return switch (level) {
    1 => _pick(r, [_verbPast, _agree, (Random r) => _wordClass(1, r)])(r),
    2 => _pick(
        r, [_verbPast, _compare, _agree, (Random r) => _wordClass(2, r)])(r),
    3 =>
      _pick(r, [_verbHas, _compare, _meOrI, (Random r) => _wordClass(3, r)])(r),
    4 => _pick(r, [_verbHas, _meOrI, (Random r) => _wordClass(4, r)])(r),
    5 => _pick(r, [_farSubject, _meOrI, _verbHas])(r),
    6 => _pick(r, [_farSubject, _passive])(r),
    _ =>
      _pick(r, [_passive, (Random r) => _written(grammarLines[level]!, r)])(r),
  };
}

const _cities = [
  'Perth', 'Hobart', 'Darwin', 'Cairns', 'Broome', 'Ballarat', 'Brisbane', //
  'Canberra', 'Adelaide', 'Newcastle',
];
const _things = [
  'a torch', 'a map', 'some rope', 'a hat', 'two apples', 'a blanket', //
  'a drink', 'some matches', 'a raincoat', 'a whistle', 'a tent', 'a book',
];
const _parts = [
  'bowl', 'bed', 'tail', 'nest', 'blanket', 'collar', 'favourite toy', //
  'food', 'house', 'footprints',
];
const _short = [
  ['do not', "don't"], ['cannot', "can't"], ['will not', "won't"], //
  ['they are', "they're"], ['we have', "we've"], ['she will', "she'll"],
  ['is not', "isn't"], ['you are', "you're"], ['could not', "couldn't"],
  ['I am', "I'm"], ['they have', "they've"], ['we will', "we'll"],
  ['did not', "didn't"], ['has not', "hasn't"], ['who is', "who's"],
];
const _pairs = [
  ['the storm passed', 'the damage remained'],
  ['some birds fly north', 'others stay all year'],
  ['the first plan failed', 'the second worked perfectly'],
  ['my brother loves cricket', 'I prefer the piano'],
  ['the desert is hot by day', 'it is freezing at night'],
  ['the lights went out', 'nobody moved'],
  ['the path was steep', 'the view was worth it'],
  ['she studied all night', 'the exam was easy'],
  ['the city never sleeps', 'the village goes to bed early'],
  ['the river rose quickly', 'families moved to higher ground'],
  ['the shop closed in May', 'it opened again in June'],
  ['cats like to be alone', 'dogs want company'],
];

String _cap(String s) => s[0].toUpperCase() + s.substring(1);

Item _which(String right, List<String> wrong, String why) => (
      text: 'Which sentence is punctuated correctly?',
      right: right,
      wrong: wrong,
      why: why,
    );

Item _capitals(Random r) {
  final who = _pick(r, _people), city = _pick(r, _cities);
  final does = _pick(
      r, ['lives in', 'flew to', 'is from', 'likes', 'drove to', 'moved to']);
  return _which(
    '$who $does $city.',
    [
      '${who.toLowerCase()} $does $city.',
      '$who $does ${city.toLowerCase()}.',
      '$who $does $city',
    ],
    'Names of people and places start with a capital, and the sentence needs '
        'a full stop.',
  );
}

Item _list(Random r) {
  final who = _pick(r, _people), t = _some(r, _things, 4);
  final verb = _pick(r, ['packed', 'found', 'bought', 'carried', 'lost']);
  return _which(
    '$who $verb ${t[0]}, ${t[1]}, ${t[2]} and ${t[3]}.',
    [
      '$who $verb ${t[0]} ${t[1]} ${t[2]} and ${t[3]}.',
      '$who $verb, ${t[0]}, ${t[1]} ${t[2]} and ${t[3]}.',
      '$who $verb ${t[0]}, ${t[1]}, ${t[2]}, and, ${t[3]}.',
    ],
    'Commas go between the things in a list.',
  );
}

Item _owner(Random r) {
  final a = _pick(r, _animals), many = _many(a), part = _pick(r, _parts);
  final one = r.nextBool();
  return (
    text: 'Which shows the $part of ${one ? 'one $a' : 'several $many'}?',
    right: one ? "the $a's $part" : "the $many' $part",
    wrong: [
      one ? "the $many' $part" : "the $a's $part",
      'the $many $part',
      "the $a $part's",
    ],
    why: one
        ? "Add 's when there is one owner."
        : 'When the owners already end in s, the apostrophe goes after it.',
  );
}

Item _speech(Random r) {
  final who = _pick(r, _people);
  final (words, mark) = _pick(r, [
    ('I found the key', ','), ('We should go home', ','), //
    ('It is getting dark', ','), ('The soup is ready', ','),
    ('My shoes are wet', ','), ('Where is the map', '?'),
    ('Can I have a turn', '?'), ('Did you hear that', '?'),
    ('Who left the gate open', '?'), ('Look out', '!'), ('We won', '!'),
  ]);
  final verb = mark == '?'
      ? 'asked'
      : mark == '!'
          ? 'shouted'
          : 'said';
  return _which(
    '"$words$mark" $verb $who.',
    [
      '"$words$mark $verb $who."',
      '$words$mark "$verb $who."',
      '"$words"$mark ${_cap(verb)} $who.',
    ],
    'The speech marks go around the spoken words and their punctuation.',
  );
}

Item _contraction(Random r) {
  final [long, short] = _pick(r, _short);
  final bare = short.replaceAll("'", '');
  final at = short.indexOf("'");
  return (
    text: 'What is the short way to write "$long"?',
    right: short,
    wrong: [
      '$bare\'',
      "${bare.substring(0, at - 1)}'${bare.substring(at - 1)}",
      '${short.substring(0, at)} ${short.substring(at)}',
    ],
    why: 'The apostrophe shows where letters were left out.',
  );
}

Item _extra(Random r) {
  final who = _pick(r, _people);
  final extra = _pick(r, [
    'who is eleven',
    'my best friend',
    'the team captain',
    'who hates heights',
    'a keen swimmer',
    'who had never sailed'
  ]);
  final did = _pick(r, [
    'won the race',
    'climbed the tower',
    'lost a shoe',
    'wrote the song',
    'fixed the boat',
    'told the truth'
  ]);
  return _which(
    '$who, $extra, $did.',
    ['$who, $extra $did.', '$who $extra, $did.', '$who $extra $did,'],
    'Extra detail in the middle needs a comma on each side.',
  );
}

Item _itsOrIts(Random r) {
  if (r.nextBool()) {
    final a = _pick(r, _animals);
    final did = _pick(r, [
      'shook ___ head',
      'hurt ___ foot',
      'guarded ___ food',
      'closed ___ eyes',
      'returned to ___ home'
    ]);
    if (r.nextBool()) {
      return _mistake("The $a ${did.replaceAll('___', "it's")}.", "it's", 'its',
          "Its shows owning. It's means it is or it has.", r);
    }
    return (
      text: 'Which word completes the sentence?\nThe $a $did.',
      right: 'its',
      wrong: ["it's", "its'", 'it'],
      why: "Its shows owning. It's means it is or it has.",
    );
  }
  final end = _pick(r, [
    'time to leave',
    'been a long day',
    'too late now',
    'colder than yesterday',
    'my turn next',
    'raining again'
  ]);
  if (r.nextBool()) {
    return _mistake(
        'Its $end.', 'Its', "It's", "It's is short for it is or it has.", r);
  }
  return (
    text: 'Which word completes the sentence?\n___ $end.',
    right: "It's",
    wrong: ['Its', "Its'", 'It'],
    why: "It's is short for it is or it has.",
  );
}

Item _semicolon(Random r) {
  final [a, b] = _pick(r, _pairs);
  final first = _cap(a), words = first.split(' ');
  return _which(
    '$first; $b.',
    [
      '$first, $b.',
      '$first $b.',
      '${words.first} ${words[1]}; ${words.skip(2).join(' ')}, $b.',
    ],
    'Each half could be its own sentence, so a comma is not strong enough.',
  );
}

Item _colon(Random r) {
  final t = _some(r, _things, 3), who = _pick(r, _people);
  final lead = _pick(r, [
    'needed three things',
    'packed only the basics',
    'left with very little',
    'bought everything on the list'
  ]);
  return _which(
    '$who $lead: ${t[0]}, ${t[1]} and ${t[2]}.',
    [
      '$who $lead; ${t[0]}, ${t[1]} and ${t[2]}.',
      '$who $lead ${t[0]}: ${t[1]} and ${t[2]}.',
      '$who: $lead, ${t[0]}, ${t[1]} and ${t[2]}.',
    ],
    'A colon introduces a list after a complete statement.',
  );
}

Item _punctuation(int level, Random r) {
  if (r.nextInt(5) < 2) return _written(punctuationLines[_near(level, r)]!, r);
  return switch (level) {
    1 => _capitals(r),
    2 => _pick(r, [_list, _contraction, _speech, _capitals])(r),
    3 => _pick(r, [_list, _contraction, _speech, _owner])(r),
    4 => _pick(r, [_owner, _speech, _itsOrIts])(r),
    5 => _pick(r, [_owner, _itsOrIts, _extra])(r),
    6 => _pick(r, [_extra, _itsOrIts, _colon])(r),
    _ => _pick(r, [_semicolon, _colon])(r),
  };
}

/// `word~same~opposite`, one set per level.
const _meanings = <int, String>{
  1: 'near~close~far early~soon~late clean~washed~dirty neat~tidy~messy '
      'little~small~huge kind~nice~mean hot~boiling~freezing under~below~above '
      'rush~hurry~wait loud~booming~soft weak~feeble~strong '
      'whole~entire~half '
      'happy~glad~sad big~large~small quick~fast~slow quiet~silent~noisy '
      'begin~start~finish shut~close~open simple~easy~hard sick~ill~healthy '
      'thin~skinny~thick damp~wet~dry shout~yell~whisper correct~right~wrong '
      'gift~present~loan scared~afraid~brave',
  2: 'gentle~soft~rough damp~moist~parched giggle~chuckle~sob lazy~idle~active '
      'empty~bare~full rude~cheeky~respectful lift~raise~lower enjoy~like~hate '
      'sharp~pointed~blunt speak~talk~listen safe~secure~dangerous build~make~destroy '
      'bright~shiny~dull '
      'angry~cross~calm clever~smart~foolish neat~tidy~messy repair~fix~break '
      'leap~jump~crawl weary~tired~energetic wealthy~rich~poor '
      'huge~gigantic~tiny ancient~old~modern collect~gather~scatter '
      'polite~courteous~rude rare~unusual~common strange~odd~normal '
      'vanish~disappear~appear',
  3: 'grumpy~cranky~cheerful obey~follow~disobey nervous~worried~confident complete~finish~start '
      'narrow~slim~wide praise~compliment~insult reply~respond~ignore moist~damp~arid '
      'mend~repair~damage victory~win~loss calm~peaceful~stormy tasty~delicious~bland '
      'observe~watch~overlook '
      'brief~short~long assist~help~hinder courageous~brave~cowardly '
      'enormous~massive~miniature permit~allow~forbid delicate~fragile~sturdy '
      'gloomy~dark~bright purchase~buy~sell weird~peculiar~ordinary '
      'arrive~reach~depart jealous~envious~content chilly~cold~warm '
      'sincere~honest~fake rapid~quick~sluggish',
  4: 'fortunate~lucky~unlucky ordinary~everyday~extraordinary gather~assemble~disperse humorous~amusing~serious '
      'rigid~stiff~bendy ferocious~fierce~tame drowsy~sleepy~wide-awake maximum~greatest~least '
      'vacant~unfilled~taken conquer~overcome~surrender ancient~antique~recent sturdy~solid~flimsy '
      'generous~giving~selfish ascend~climb~descend hostile~unfriendly~welcoming '
      'reveal~show~conceal essential~necessary~optional '
      'cautious~careful~reckless temporary~short-term~permanent '
      'increase~grow~reduce genuine~real~counterfeit shallow~surface-deep~deep '
      'loyal~faithful~disloyal victory~triumph~defeat reject~refuse~accept '
      'tranquil~peaceful~chaotic',
  5: 'accurate~exact~mistaken authentic~genuine~fake commence~begin~conclude conceal~hide~expose '
      'cooperate~collaborate~compete decline~drop~rise dominant~leading~minor elated~overjoyed~miserable '
      'frequent~regular~occasional hazy~misty~crisp mimic~copy~originate notable~important~trivial '
      'optimistic~hopeful~pessimistic summit~peak~base '
      'reluctant~unwilling~eager scarce~limited~plentiful '
      'abandon~desert~keep modest~humble~boastful rigid~stiff~flexible '
      'obscure~unclear~obvious ally~partner~enemy hazardous~risky~safe '
      'vacant~empty~occupied prohibit~ban~allow drowsy~sleepy~alert '
      'expand~enlarge~shrink sensible~practical~silly '
      'compulsory~required~voluntary',
  6: 'adequate~enough~insufficient amiable~friendly~hostile compassion~sympathy~indifference coincide~overlap~differ '
      'deplete~drain~replenish eloquent~articulate~tongue-tied feasible~possible~impractical hesitant~unsure~decisive '
      'inferior~lesser~superior jubilant~joyful~dejected obsolete~out-of-date~current scrutinise~inspect~glance '
      'stagnant~still~flowing vivid~lifelike~faded '
      'candid~frank~dishonest diligent~hard-working~lazy '
      'benevolent~kind-hearted~cruel hinder~obstruct~aid '
      'meticulous~thorough~careless tedious~boring~fascinating '
      'novice~beginner~expert abundant~ample~lacking impartial~unbiased~prejudiced '
      'lenient~merciful~strict futile~pointless~worthwhile '
      'condemn~criticise~praise serene~calm~agitated robust~sturdy~flimsy',
  7: 'abhor~detest~adore adept~skilful~clumsy audacious~daring~timid benign~harmless~malignant '
      'concede~admit~deny copious~plentiful~sparse deter~discourage~encourage eccentric~unusual~conventional '
      'evoke~arouse~suppress frivolous~silly~solemn impeccable~flawless~faulty lethargic~sluggish~lively '
      'procure~obtain~relinquish verbose~wordy~brief '
      'alleviate~ease~worsen ambiguous~unclear~definite concise~succinct~wordy '
      'frugal~thrifty~extravagant arrogant~haughty~humble '
      'corroborate~confirm~contradict innate~inborn~learned '
      'plausible~believable~unlikely resilient~hardy~fragile '
      'volatile~unstable~steady advocate~support~oppose '
      'apathetic~uninterested~enthusiastic archaic~outdated~contemporary '
      'mitigate~lessen~intensify',
  8: 'acrimonious~bitter~cordial anomalous~irregular~typical capricious~fickle~constant deleterious~damaging~beneficial '
      'erudite~scholarly~ignorant fastidious~fussy~slapdash impetuous~hasty~considered intransigent~unyielding~flexible '
      'laconic~terse~long-winded magnanimous~generous~petty nefarious~wicked~virtuous opaque~cloudy~transparent '
      'quell~subdue~provoke soporific~sleep-inducing~stimulating '
      'ephemeral~fleeting~enduring ubiquitous~widespread~scarce '
      'cogent~convincing~weak obstinate~stubborn~compliant '
      'taciturn~reserved~talkative exacerbate~aggravate~relieve '
      'pragmatic~realistic~idealistic superfluous~unnecessary~essential '
      'gregarious~sociable~solitary prudent~wise~rash '
      'disparage~belittle~praise lucid~clear~confusing '
      'tenacious~persistent~yielding clandestine~secret~public',
};

/// Words too close in meaning to be matched side by side.
const _alike = [
  'clean neat', 'weary lazy', 'strange rare', 'build repair', //
  'grumpy gloomy', 'courageous nervous', 'ferocious hostile', 'sturdy rigid',
  'accurate authentic', 'dominant notable', 'optimistic elated',
  'amiable benevolent', 'lenient benevolent', 'diligent meticulous',
  'adequate abundant', 'futile feasible', 'lethargic apathetic',
  'mitigate alleviate', 'deter advocate', 'concede corroborate',
  'impetuous prudent', 'laconic taciturn', 'nefarious deleterious',
  'obstinate intransigent', 'tenacious obstinate', 'tenacious intransigent',
  'opaque lucid',
];

Item _match(List<List<String>> all, Random r) {
  final rows = <List<String>>[];
  for (final row in [...all]..shuffle(r)) {
    if (rows.length < 3 &&
        !rows.any((o) =>
            o.any(row.contains) ||
            _alike.contains('${o[0]} ${row[0]}') ||
            _alike.contains('${row[0]} ${o[0]}'))) {
      rows.add(row);
    }
  }
  final same = r.nextBool(), at = same ? 1 : 2;
  String pairs(List<int> order) => [
        for (var i = 0; i < 3; i++) '${rows[i][0]} – ${rows[order[i]][at]}',
      ].join(', ');
  return (
    text: same
        ? 'Match each word to the word closest in meaning.'
        : 'Match each word to its opposite.',
    right: pairs([0, 1, 2]),
    wrong: _some(
        r,
        [
          for (final o in [
            [0, 2, 1],
            [1, 0, 2],
            [2, 1, 0],
            [1, 2, 0]
          ])
            pairs(o),
        ],
        3),
    why: 'The pairs are ${pairs([0, 1, 2])}.',
  );
}

/// Four sentences to put in order. The letters stay the same each time, so a
/// text already met can be recognised.
Item _sequence(int level, Random r) {
  final row = _pick(r, _rows(sequenceLines[(level + 1) ~/ 2]!));
  final told = row.sublist(0, 4), mix = Random(row.join().length);
  final shown = [...told];
  do {
    shown.shuffle(mix);
  } while (shown.first == told.first);
  String letters(List<String> order) =>
      [for (final s in order) 'ABCD'[shown.indexOf(s)]].join(', ');
  final wrong = <String>{};
  while (wrong.length < 3) {
    final order = letters([...told]..shuffle(r));
    if (order != letters(told)) wrong.add(order);
  }
  return (
    text: 'Put these sentences in order.\n'
        '${[for (final (i, s) in shown.indexed) '${'ABCD'[i]} $s'].join('\n')}',
    right: letters(told),
    wrong: [...wrong],
    why: row[4],
  );
}

Item _vocabulary(int level, Random r) {
  if (r.nextInt(5) < 2) return _written(vocabularyLines[_near(level, r)]!, r);
  final all = [
    for (final w in _meanings[_near(level, r)]!.split(' ')) w.split('~'),
  ];
  if (r.nextInt(5) < 3) return _match(all, r);
  final [word, same, opposite] = _pick(r, all);
  final wantSame = r.nextBool();
  final others = [
    for (final o in _some(r, all.where((o) => o[0] != word), 6)) ...o.skip(1),
  ]..removeWhere((w) => w == same || w == opposite);
  return (
    text: wantSame
        ? 'Which word is closest in meaning to "$word"?'
        : 'Which word is the opposite of "$word"?',
    right: wantSame ? same : opposite,
    wrong: {wantSame ? opposite : same, ...others}.take(3).toList(),
    why: '"${_cap(word)}" means much the same as "$same". '
        'Its opposite is "$opposite".',
  );
}
