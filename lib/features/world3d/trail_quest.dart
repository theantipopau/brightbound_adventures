import 'dart:math';

import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/services/adaptive_difficulty_service.dart';

/// The optional first quest: ten questions, two at each lost letter, that find
/// a good level for each subject. A right answer makes the next question in
/// that subject harder and a wrong one makes it easier. Nothing is scored.
class TrailQuest {
  TrailQuest(this.zoneId, AdaptiveDifficultyService levels, {Random? random})
      : _random = random ?? Random(),
        _at = {for (final s in subjects) s: levels.levelOf(s)};

  static const word = 'TRAIL', coins = 20;
  static const order = [
    'numeracy', 'language', 'numeracy', 'reading', 'language', //
    'numeracy', 'reading', 'language', 'numeracy', 'reading',
  ];

  /// One skill from each part of a subject, so no single topic decides.
  static const _skills = {
    'numeracy': [
      'skill_addition',
      'skill_multiplication',
      'skill_fractions',
      'skill_multi_step',
    ],
    'language': [
      'skill_silent_letters',
      'skill_verb_tense',
      'skill_apostrophes',
    ],
    'reading': ['skill_main_idea', 'skill_main_idea', 'skill_inference'],
  };

  final String zoneId;
  final Random _random;
  final Map<String, int> _at;
  final _tried = {
    for (final s in subjects) s: <({int level, bool right})>[],
  };
  final _seen = SeenQuestions();
  final List<int> found = [];
  BankQuestion? _question;

  int get _answers => _tried.values.fold(0, (n, t) => n + t.length);
  bool get done => found.length == word.length;

  /// True when the letter keeps a second question for after this one.
  bool get more => _answers.isEven;

  /// Null once every question has been answered.
  BankQuestion? get current {
    if (_answers == order.length) return null;
    final subject = order[_answers];
    return _question ??= drawQuestions(
      _skills[subject]![_tried[subject]!.length],
      levelOf: (_) => _at[subject]!,
      count: 1,
      singles: subject != 'reading',
      seen: _seen,
      random: _random,
    ).first;
  }

  void answer({required bool right}) {
    final q = _question;
    if (q == null) return;
    final subject = order[_answers], tried = _tried[subject]!;
    // One big step to find the right area, then small ones.
    final step = tried.isEmpty ? 2 : 1;
    tried.add((level: _at[subject]!, right: right));
    _at[subject] =
        (_at[subject]! + (right ? step : -step)).clamp(1, maxLevel).toInt();
    _question = null;
  }

  bool collect(int letter) {
    if (letter < 0 || letter >= word.length || found.contains(letter)) {
      return false;
    }
    if (_answers < (found.length + 1) * 2) return false;
    found.add(letter);
    return true;
  }

  /// The hardest level answered correctly, or one below the easiest tried.
  Map<String, int> get levels => {
        for (final MapEntry(key: subject, value: tried) in _tried.entries)
          if (tried.isNotEmpty)
            subject: max(
              1,
              tried.any((t) => t.right)
                  ? tried.where((t) => t.right).map((t) => t.level).reduce(max)
                  : tried.map((t) => t.level).reduce(min) - 1,
            ),
      };

  Map<String, Object?> toMessage() => {
        'zone': zoneId,
        'skill': 'Find your trail',
        'word': word,
        'found': found,
        'trail': true,
      };
}
