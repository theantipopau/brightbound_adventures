import 'dart:math';

import 'package:brightbound_adventures/core/naplan/language_forms.dart';
import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';
import 'package:brightbound_adventures/core/naplan/question_pack.dart';
import 'package:brightbound_adventures/core/naplan/reading_items.dart';
import 'package:brightbound_adventures/core/naplan/reef_items.dart';
import 'package:brightbound_adventures/core/utils/science_question_bank.dart';

/// One multiple-choice question, ready to show.
typedef BankQuestion = ({
  String id,
  String subject,
  int level,
  String question,
  List<String> options,
  int correct,
  String hint,
  String explanation,
});

/// The three things levels are kept for.
const subjects = ['numeracy', 'language', 'reading'];

const maxLevel = 8;

/// What a subject is called on screen.
String subjectName(String subject) =>
    const {'numeracy': 'maths', 'language': 'spelling and grammar'}[subject] ??
    subject;

/// The NAPLAN year a level belongs to: 1-2 Year 3, 3-4 Year 5, 5-6 Year 7,
/// 7-8 Year 9. The even level is the harder half of the year.
int yearOf(int level) => 3 + (level - 1) ~/ 2 * 2;

/// Where a child starts: Year 3 up to age 8, then Years 5, 7 and 9.
int startLevelFor(int age) => switch (age) {
      <= 8 => 1,
      <= 10 => 3,
      <= 12 => 5,
      _ => 7,
    };

/// Which topics each skill practises. The first topic is the main one.
const skillTopics = <String, List<String>>{
  // Word Woods
  'skill_letter_recognition': ['spelling'],
  'skill_phoneme_awareness': ['spelling'],
  'skill_blending_sounds': ['spelling', 'vocabulary'],
  'skill_homophones': ['spelling', 'vocabulary'],
  'skill_silent_letters': ['spelling'],
  'skill_apostrophes': ['punctuation'],
  'skill_inference': ['reading'],
  'skill_main_idea': ['reading'],
  'skill_vocabulary_context': ['vocabulary'],
  'skill_comma_usage': ['punctuation'],
  'skill_verb_tense': ['grammar'],
  'skill_pronoun_reference': ['grammar'],
  'skill_sentence_formation': ['grammar', 'punctuation'],
  'skill_story_structure': ['story'],
  // Number Nebula and Math Facts
  'skill_number_recognition': ['number'],
  'skill_counting': ['counting'],
  'skill_addition': ['addition'],
  'skill_subtraction': ['subtraction'],
  'skill_multiplication': ['multiplication'],
  'skill_division': ['division'],
  'skill_place_value': ['number'],
  'skill_fractions': ['fractions'],
  'skill_multi_step': ['problems'],
  'skill_time_elapsed': ['time'],
  'skill_measurement': ['measurement'],
  'skill_data_interpretation': ['data'],
  'skill_patterns': ['patterns'],
  // Story Springs
  'skill_story_sequencing': ['story', 'sequence'],
  'skill_emotion_recognition': ['story'],
  'skill_dialogue_creation': ['punctuation', 'grammar'],
  'skill_character_development': ['story'],
  'skill_plot_structure': ['story', 'sequence', 'vocabulary'],
  'skill_descriptive_language': ['vocabulary'],
  'skill_dialogue_punctuation': ['punctuation'],
  'skill_voice_recording': ['reading'],
  // Puzzle Peaks
  'skill_spatial_reasoning': ['shape'],
  'skill_pattern_recognition': ['patterns'],
  'skill_logic_puzzles': ['chance', 'patterns'],
  'skill_problem_solving': ['problems'],
  'skill_shape_matching': ['shape'],
  'skill_sequence_logic': ['patterns', 'counting'],
  // Science Explorers
  'skill_biological_sciences': ['facts', 'science'],
  'skill_earth_sciences': ['facts', 'science', 'data'],
  'skill_physical_sciences': ['facts', 'measurement', 'time'],
  // Creative Corner
  'skill_visual_arts': ['vocabulary'],
  'skill_music': ['spelling', 'vocabulary'],
  'skill_art_elements': ['grammar', 'vocabulary'],
  'skill_creative_expression': ['vocabulary', 'story'],
  'skill_famous_artists': ['reading'],
};

/// Adventure Arena's movement skills have no topic, so its bosses and "?"
/// blocks mix everything.
const _mixed = [
  ...['addition', 'multiplication', 'fractions', 'problems', 'shape', 'data'],
  ...['spelling', 'grammar', 'punctuation', 'vocabulary'],
];

List<String> topicsFor(String skillId) => skillTopics[skillId] ?? _mixed;

String subjectOf(String topic) => numeracyTopics.containsKey(topic)
    ? 'numeracy'
    : languageTopics.containsKey(topic)
        ? 'language'
        : 'reading';

/// The subject whose level a skill shows and moves.
String subjectOfSkill(String skillId) => subjectOf(topicsFor(skillId).first);

bool _isPassage(String topic) => readingTopics.containsKey(topic);

/// A question's stable number: the same on every device and every run, so
/// it can be saved and recognised later.
int keyOf(String text) {
  var h = 7;
  for (final c in text.codeUnits) {
    h = (h * 31 + c) % 0x3fffffff;
  }
  return h;
}

/// Questions this child has met lately, oldest first. The adaptive service
/// loads and saves it, so a replay tomorrow is fresh as well.
class SeenQuestions {
  SeenQuestions([Iterable<int> keys = const []]) : _keys = {...keys};

  static const _limit = 1500;
  final Set<int> _keys;

  List<int> get keys => List.unmodifiable(_keys);
  bool contains(Item item) => _keys.contains(keyOf(item.text + item.right));

  void add(Item item) {
    final key = keyOf(item.text + item.right);
    _keys
      ..remove(key)
      ..add(key);
    if (_keys.length > _limit) _keys.remove(_keys.first);
  }
}

/// Deals [count] questions for a skill, avoiding any in [seen] while there
/// are others to choose, and adds them to it.
///
/// Reading comes as one whole text with its questions in order, so a child
/// reads once and then answers. [singles] turns that off for "?" blocks and
/// bosses, and leaves long texts out.
List<BankQuestion> drawQuestions(
  String skillId, {
  required int Function(String subject) levelOf,
  int count = 10,
  bool singles = false,
  SeenQuestions? seen,
  Random? random,
}) {
  final r = random ?? Random();
  final memory = seen ?? SeenQuestions();
  final deck = <BankQuestion>[];
  final inDeck = <String>{};

  void deal(Item item, String topic, int level) {
    if (!inDeck.add(item.text + item.right)) return;
    memory.add(item);
    deck.add(_ready(item, topic, level, r));
  }

  final topics = [...topicsFor(skillId)];
  final passages = topics.where(_isPassage).toList();
  if (singles) {
    topics.removeWhere(_isPassage);
    if (topics.isEmpty) topics.addAll(['vocabulary', 'grammar', 'spelling']);
  } else if (passages.isNotEmpty) {
    final level = levelOf('reading');
    final topic = passages[r.nextInt(passages.length)];
    // Two texts fill a quest that is all reading; otherwise one will do.
    final sets = topics.length == passages.length ? 2 : 1;
    for (var i = 0; i < sets && deck.length + 5 <= count; i++) {
      for (final item in _freshText(level, topic, memory, inDeck, r)) {
        deal(item, topic, level);
      }
    }
    topics.removeWhere(_isPassage);
    if (topics.isEmpty) topics.add(topic);
  }

  for (var tries = 0; deck.length < count && tries < count * 60; tries++) {
    // A narrow skill can run out of new questions. Then it borrows from
    // the rest of its subject, which beats asking the same thing again.
    final topic = tries < count * 20
        ? topics[deck.length % topics.length]
        : _sibling(topics[deck.length % topics.length], r);
    final level = levelOf(subjectOf(topic));
    final item = _item(topic, level, skillId, r);
    if (item == null) {
      // No science facts this hard: read about science instead.
      topics.remove(topic);
      if (topics.isEmpty) topics.add(singles ? 'data' : 'science');
      continue;
    }
    // Only accept a question met before once new ones look used up.
    if (memory.contains(item) && tries < count * 50) continue;
    deal(item, topic, level);
  }
  return deck;
}

/// One question for a clam on the reef: `fractions`, `measurement`, `chain`
/// (food chains) or `reading`, at the child's own level.
BankQuestion drawReef(
  String kind, {
  required int Function(String subject) levelOf,
  required SeenQuestions seen,
  Random? random,
}) {
  final r = random ?? Random();
  final maths = kind == 'fractions' || kind == 'measurement';
  final level = levelOf(maths ? 'numeracy' : 'reading');
  // Both texts written for the child's year, so there are ten to choose from.
  final texts = [
    for (final l in [level, level.isEven ? level - 1 : level + 1])
      ...readingSets(l, kind: 'reef').expand((set) => set),
  ];
  Item make() => kind == 'reading'
      ? texts[r.nextInt(texts.length)]
      : reefTopics[kind]!(level, r);
  var item = make();
  for (var tries = 0; tries < 60 && seen.contains(item); tries++) {
    item = make();
  }
  seen.add(item);
  return _ready(item, maths ? kind : 'science', level, r);
}

String _sibling(String topic, Random r) {
  final family = numeracyTopics.containsKey(topic)
      ? numeracyTopics.keys
      : [...languageTopics.keys, if (_isPassage(topic)) topic];
  return family.elementAt(r.nextInt(family.length));
}

/// All questions of the first text this child has not read, looking at their
/// level first, then either side of it.
List<Item> _freshText(
    int level, String topic, SeenQuestions seen, Set<String> inDeck, Random r) {
  final kind = topic == 'reading' ? null : topic;
  final levels = [
    level,
    if (level > 1) level - 1,
    if (level < maxLevel) level + 1
  ];
  final choices = [
    for (final l in levels) ...readingSets(l, kind: kind)..shuffle(r),
    if (kind != null)
      for (final l in levels) ...readingSets(l)..shuffle(r),
  ].where((set) => !inDeck.contains(set.first.text + set.first.right)).toList();
  return choices.firstWhere(
    (set) => !set.any(seen.contains),
    orElse: () => choices[r.nextInt(min(4, choices.length))],
  );
}

Item? _item(String topic, int level, String skillId, Random r) {
  if (topic == 'facts') return _fact(level, skillId, r);
  final make =
      numeracyTopics[topic] ?? languageTopics[topic] ?? readingTopics[topic]!;
  return fromPack(topic, level, r) ?? make(level, r);
}

/// Science knowledge for the primary years. NAPLAN has no science test, so
/// these sit beside reading and measuring questions about science.
Item? _fact(int level, String skillId, Random r) {
  if (level > 4) return null;
  final pool = [
    for (final q in ScienceQuestionBank.all)
      if (q.skillId == skillId && (q.difficulty - (level + 1) / 2).abs() <= 1)
        q,
  ];
  if (pool.isEmpty) return null;
  final q = pool[r.nextInt(pool.length)];
  final right = q.options[q.correctIndex];
  return (
    text: q.question,
    right: right,
    wrong: [...q.options]..remove(right),
    why: q.explanation ?? 'The answer is $right.',
  );
}

const _hints = {
  'number': 'Think about what each digit is worth.',
  'counting': 'Look at how much the numbers change each time.',
  'addition': 'Break the numbers into parts that are easy to add.',
  'subtraction': 'Count up from the smaller number to check.',
  'multiplication': 'Use a times table you know well, then adjust.',
  'division': 'Ask what you multiply by to get back to the start.',
  'fractions': 'Work out one equal part first.',
  'problems': 'Do one step at a time, and write each answer down.',
  'time': 'Jump to the next whole hour first.',
  'measurement': 'Check the units, then picture the shape.',
  'data': 'Find the numbers you need and ignore the rest.',
  'patterns': 'Find the rule, then use it once more.',
  'shape': 'Sketch the shape and mark what you know.',
  'chance': 'Count the ways you want, then count all the ways.',
  'spelling': 'Say the word slowly and picture how it looks in a book.',
  'grammar': 'Read each choice aloud. Which one sounds complete?',
  'punctuation': 'Read it aloud and listen for where you pause.',
  'vocabulary': 'Try each word in a sentence of your own.',
  'sequence': 'Look for clues such as then, it and she. What do they point to?',
  'facts': 'Cross out the answers you know are wrong.',
};

BankQuestion _ready(Item item, String topic, int level, Random r) {
  final options = [item.right, ...item.wrong]..shuffle(r);
  return (
    id: 'q${keyOf(item.text + item.right)}',
    subject: subjectOf(topic),
    level: level,
    question: item.text,
    options: options,
    correct: options.indexOf(item.right),
    hint: item.text.startsWith('A number line')
        ? 'Work out what one step is worth. Then count the steps.'
        : _hints[topic] ??
            'Go back to the text and find the part it asks about.',
    explanation: item.why,
  );
}
