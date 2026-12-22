import 'package:brightbound_adventures/core/naplan/reading_items.dart';

/// Words from the sentence that answers a written reading question. A `|`
/// parts sentences that are each good evidence. Questions about tone, purpose
/// or the whole text have no single sentence, so they are left out.
const _evidence = <String, String>{
  // Year 3
  'What did Ned lose?': 'Ned had one red boot|could not find the other one',
  'Where was the boot?': 'asleep in her basket|Under her nose',
  'What hatches from a frog egg?': 'A tadpole hatches',
  'What happens to the tail?': 'tail gets shorter',
  'Which part grows on a tadpole?': 'legs begin to grow',
  'What can the young frog do that the tadpole could not?':
      'At last the young frog',
  'When is the cake stall?': 'It is on Friday',
  'How much is a big cake?': r'Big cakes are $2',
  'Why is the class having a stall?': 'buy a new ball',
  'What should you bring?': 'bring your own bag',
  'Where was the tent?': 'put up a tent',
  'What did they eat?': 'soup in a cup',
  'What made the noise?': 'A dog barked|That is just Rex',
  'How did Ava feel when she heard the noise?': 'Is it a bear?',
  'What warms the sea?': 'The sun warms',
  'What is a cloud made of?': 'turns into tiny drops|Many tiny drops',
  'When does rain fall?': 'big and heavy',
  'Where does rain go at the end?': 'back to the sea',
  'What was making the noise?': 'A possum was sitting',
  'How do we know Lani was brave?': 'unzipped the door',
  'When does the bilby look for food?': 'At night it comes out',
  'How does a bilby get most of its water?': 'most of their water',
  "What are two jobs of the bilby's ears?": 'Their long ears help',
  'Why are people building fences?': 'Foxes and cats hunt|building fences',
  'What does the writer want?': 'Our school should have',
  'How does the writer answer the worry about work?': 'if each class looked',
  'How long had the tooth been wobbly?': 'wobbly for a week',
  'What made the tooth come out?': 'Try an apple|Ruby bit into it',
  "Why did Ruby's words sound funny?": 'through the new gap',
  'How did Tom show he found it funny?': 'fell off the bench',
  'How do dandelion seeds travel?': 'fluffy tops',
  'What helps some seeds stick to fur?': 'have hooks',
  'Why is it good for seeds to travel?': 'share the same sun',
  'Which seed could cross an ocean?': 'Coconuts float',
  // Year 5
  'What advice did Pa give?': 'Pa had taught her',
  'How do we know Priya hit a six?': 'She watched Pa instead',
  'Why does the Moon shine?': 'sunlight bounces off',
  'When is the Moon hardest to see?': 'almost invisible',
  'About how long is one full cycle?': '29 and a half days',
  'What common mistake does the text correct?': 'does not really change shape',
  'What does the writer want the kiosk to do?':
      'behind the counter|handing one to everybody',
  'Who should still be able to get a straw?': 'people with disabilities',
  'What problem did the ribbons solve?': 'three sizes too big',
  'What is bioluminescence?': 'make their own light|called bioluminescence',
  'How does the anglerfish use its light?': 'glowing lure|swim closer to look',
  'How are the squid and the anglerfish different?': 'Some squid squirt',
  'What makes the waves in Tasmania sparkle?': 'nights in Tasmania',
  'How did Isla feel about taking the key?': 'ought to put it back',
  'Which words compare the key with something else?': 'cold as a fish',
  'What does a long waggle run tell the other bees?': 'a longer waggle means',
  'What do bees use to work out direction?': 'position of the Sun',
  "What is the writer's main argument?": 'I am asking for choice',
  'Which reason does the writer give?': 'tired students learn less',
  'What opens many banksia cones?': 'melts the resin',
  'Why is the time after a fire good for seeds?': 'rich with ash',
  'How do cool burns prevent big fires?': 'clear dry leaves',
  // Year 7
  'What does phosphorus do for the rainforest?': 'essential for plant growth',
  'Why is dust from Chad rich in phosphorus?': 'remains of tiny organisms',
  'How did researchers estimate the amount of dust?': 'using satellites',
  'What did the dull task seem to do?': 'first did a dull task',
  'What view does the writer reject in the last paragraph?':
      'make lessons dull',
  'What does the writer advise?': 'leave some gaps|try doing nothing',
  'What does the ending show about Linh?': 'explained to him exactly how',
  'What is odd about buying mulch, according to the writer?':
      'blow away this free gift',
  'Which concession does the writer make?': 'I accept that a slippery',
  'Why does the moment feel "second-hand"?': 'imagined this moment',
  'Why did few people believe Marshall and Warren?': 'Few took them seriously',
  "What did Marshall's experiment show?": 'Within days he was ill',
  'Which kind of zoo does the writer criticise?': 'exists only to entertain',
  'How does the writer treat the critics?': 'a fair one',
  'Why does the town reappear?': 'ninth year of the drought',
  'What does the writer think of giving everyone a prize?':
      'Children see through those',
  'What advantage do good losers have?': 'no trophy can match',
  // Year 9
  'What is significant about the last envelope?': 'never been posted',
  'What did engineers first suspect?':
      'Engineers suspected|Perhaps pilots had grown',
  'What did Daniels discover?': 'The answer was none|no such thing',
  'What did the Stanford research show?': 'more than 80 per cent',
  'What does the writer want to happen?': 'we must teach them',
  'How was the placebo effect first regarded?': 'treated as a nuisance',
  'According to the writer, why do old towns have character?':
      'stuck with what was near|Limits made them',
  'Why were Queensland houses built on stilts?': 'timber on stilts',
  'Why was the projection useful to sailors?': 'masterpiece of usefulness',
  "What was sacrificed in Mercator's projection?": 'at the expense of area',
  'What does the writer say about being wrong?':
      'identical to being right|whether we are right or wrong',
  'What does the writer imply about people who never change their minds?':
      'stopped checking|never changed their mind',
  'What did Hardin argue?': 'doomed unless',
  'Why does each herder add an animal?': 'gains the whole benefit',
  'How did Ostrom challenge Hardin?': 'examining places where',
  'What kind of experience does the writer value most?':
      'alter us are seldom|arrive sideways',
};

Iterable<String> get evidenceQuestions => _evidence.keys;

/// The end of a sentence, but not a question inside someone's speech:
/// "Is it a bear?" asked Ava.
final _sentenceEnd = RegExp(r'''(?<=[.!?]["”]?) +(?=["“A-Z0-9])''');

/// The sentences of the text in [question], and which of them answer it.
/// The last sentence of a paragraph keeps its line breaks. Null when nobody
/// has marked the evidence.
({String title, String ask, List<String> sentences, List<int> right})?
    evidenceIn(String question) {
  final parts = question.split('\n\n');
  if (parts.length < 3) return null;
  final wanted = markedEvidence[question] ?? _evidence[parts.last]?.split('|');
  if (wanted == null) return null;
  final sentences = [
    for (final paragraph
        in '${parts.sublist(1, parts.length - 1).join('\n\n')}\n'
            .split(RegExp(r'(?<=\n)(?=[^\n])')))
      ...paragraph.split(_sentenceEnd),
  ];
  final right = [
    for (final (i, s) in sentences.indexed)
      if (wanted.any(s.contains)) i,
  ];
  // The same question can be asked of a text nobody has marked.
  if (right.length != wanted.length) return null;
  return (
    title: parts.first,
    ask: parts.last,
    sentences: sentences,
    right: right
  );
}
