import 'dart:math';

import 'package:brightbound_adventures/core/naplan/numeracy_items.dart'
    show Item;
import 'package:brightbound_adventures/core/naplan/question_draw.dart'
    deferred as full;

/// Downloads the questions, which are a large part of the game. Every screen
/// that asks one waits for this first. It is instant once they are here.
Future<void> loadQuestions() => full.loadLibrary();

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

/// The topics in each subject. The rest are reading. A test keeps these the
/// same as the topics that have questions.
const numeracyNames = {
  'number',
  'counting',
  'addition',
  'subtraction',
  'multiplication',
  'division',
  'fractions',
  'problems',
  'time',
  'measurement',
  'data',
  'patterns',
  'shape',
  'chance',
};
const languageNames = {
  'spelling',
  'grammar',
  'punctuation',
  'vocabulary',
  'sequence',
};

String subjectOf(String topic) => numeracyNames.contains(topic)
    ? 'numeracy'
    : languageNames.contains(topic)
        ? 'language'
        : 'reading';

/// The subject whose level a skill shows and moves.
String subjectOfSkill(String skillId) => subjectOf(topicsFor(skillId).first);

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

/// See [full.drawQuestions]. Needs [loadQuestions] first.
List<BankQuestion> drawQuestions(
  String skillId, {
  required int Function(String subject) levelOf,
  int count = 10,
  bool singles = false,
  SeenQuestions? seen,
  Random? random,
}) =>
    full.drawQuestions(skillId,
        levelOf: levelOf,
        count: count,
        singles: singles,
        seen: seen,
        random: random);

/// See [full.drawPlace]. Needs [loadQuestions] first.
BankQuestion drawPlace(
  String place,
  String kind, {
  required int Function(String subject) levelOf,
  required SeenQuestions seen,
  Random? random,
}) =>
    full.drawPlace(place, kind, levelOf: levelOf, seen: seen, random: random);

/// Ideas for writing on paper. Needs [loadQuestions] first.
List<Map<String, Object?>> writingIdeas(int level) => full.writingIdeas(level);
