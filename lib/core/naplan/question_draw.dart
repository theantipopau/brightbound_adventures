/// The part of the bank that holds the questions themselves. It is large, so
/// it is only reached through question_bank.dart, which downloads it late.
library;

import 'dart:math';

import 'package:brightbound_adventures/core/naplan/language_forms.dart';
import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';
import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/naplan/question_hint.dart';
import 'package:brightbound_adventures/core/naplan/question_pack.dart';
import 'package:brightbound_adventures/core/naplan/place_stories.dart';
import 'package:brightbound_adventures/core/naplan/reading_items.dart';
import 'package:brightbound_adventures/core/naplan/reef_items.dart';
import 'package:brightbound_adventures/core/naplan/outback_items.dart';
import 'package:brightbound_adventures/core/naplan/rainforest_items.dart';
import 'package:brightbound_adventures/core/naplan/snow_items.dart';
import 'package:brightbound_adventures/core/utils/science_question_bank.dart';

export 'package:brightbound_adventures/core/naplan/question_pack.dart'
    show writingIdeas;

bool _isPassage(String topic) => readingTopics.containsKey(topic);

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

/// Questions set in each place to visit. Every place has texts too, whose kind
/// is its name.
const placeTopics = {
  'reef': reefTopics,
  'outback': outbackTopics,
  'snow': snowTopics,
  'rainforest': rainforestTopics,
};

/// One question for a find in a [place]: `reading`, or one of [placeTopics], at
/// the child's own level.
BankQuestion drawPlace(
  String place,
  String kind, {
  required int Function(String subject) levelOf,
  required SeenQuestions seen,
  Random? random,
}) {
  final r = random ?? Random();
  // Half of the sums are stories that fit any place, for variety.
  final story =
      !const {'reading', 'chain', 'sky'}.contains(kind) && r.nextBool();
  // The skill the hints and the child's level go by.
  final topic = switch (kind) {
    _ when story => 'problems',
    'reading' || 'chain' => 'science',
    'fractions' => kind,
    'sky' => 'time',
    'slope' => 'shape',
    'graph' || 'survey' => 'data',
    'growth' => 'problems',
    _ => 'measurement',
  };
  final level = levelOf(subjectOf(topic));
  // Both texts written for the child's year, so there are ten to choose from.
  final texts = [
    for (final l in [level, level.isEven ? level - 1 : level + 1])
      ...readingSets(l, kind: place).expand((set) => set),
  ];
  Item make() => kind == 'reading'
      ? texts[r.nextInt(texts.length)]
      : story
          ? placeStory(place, level, r)
          : placeTopics[place]![kind]!(level, r);
  var item = make();
  for (var tries = 0; tries < 60 && seen.contains(item); tries++) {
    item = make();
  }
  seen.add(item);
  return _ready(item, topic, level, r);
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

BankQuestion _ready(Item item, String topic, int level, Random r) {
  final options = [item.right, ...item.wrong]..shuffle(r);
  return (
    id: 'q${keyOf(item.text + item.right)}',
    subject: subjectOf(topic),
    level: level,
    question: plainly(item.text, level),
    options: options,
    correct: options.indexOf(item.right),
    hint: hintFor(item.text, topic),
    explanation: item.why,
  );
}
