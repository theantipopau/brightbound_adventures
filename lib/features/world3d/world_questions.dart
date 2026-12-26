/// What the world needs the questions themselves for. It downloads with them,
/// after the world is up.
library;

import 'dart:math';

import 'package:brightbound_adventures/core/naplan/language_forms.dart';
import 'package:brightbound_adventures/core/naplan/language_items.dart';
import 'package:brightbound_adventures/core/naplan/missing_marks.dart';
import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';
import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/services/adaptive_difficulty_service.dart';

export 'package:brightbound_adventures/features/world3d/answer_way.dart';

/// What Flutter sends to start a game: the year and, for the games that
/// read the question bank, enough rounds for two minutes.
Map<String, Object?> gameMessage(String id, int level, {Random? random}) {
  final r = random ?? Random();
  return {
    'id': id,
    'year': yearOf(level),
    'rounds': switch (id) {
      'dig' => _words(level, r),
      'rocket' => _facts(level, r),
      'surf' => wordRounds(level, r),
      'wire' => [
          for (final m in missingFor(level, r))
            {
              'ask': m.ask,
              'words': m.words,
              'at': m.at,
              'fixed': m.fixed,
              'why': m.why,
            },
        ],
      _ => const <Object>[],
    },
  };
}

/// What the sky path's puzzle needs: the year, and four words to match when the
/// quest is not about numbers. The world makes its own number patterns.
Map<String, Object> skyMessage(String subject, AdaptiveDifficultyService levels,
    {Random? random}) {
  final numbers = subject == 'numeracy';
  final level = levels.levelOf(numbers ? subject : 'language');
  final r = random ?? Random();
  return {
    'year': yearOf(level),
    if (!numbers)
      'words': [
        for (final row
            in r.nextBool() ? _spellings(level, r) : wordRounds(level, r))
          if ((row['options'] as List<String>).every((o) => o.length <= 11))
            row,
      ].take(4).toList(),
  };
}

/// One right spelling and two wrong ones, with the sentence the word fills.
List<Map<String, Object>> _spellings(int level, Random r) => [
      for (final line in spellingLines[level]!.trim().split('\n'))
        if (line.split('|') case [final right, final a, final b, _, final text]
            when text.length <= 60)
          _spelling(right, [right, a, b]..shuffle(r), text),
    ]..shuffle(r);

Map<String, Object> _spelling(
        String right, List<String> options, String text) =>
    {
      'ask': 'Jump to the right spelling.',
      'line': text,
      'options': options,
      'correct': options.indexOf(right),
    };

/// Words to spell, with the sentence each one fills. Very long words would
/// not fit in the sand.
List<List<String>> _words(int level, Random r) {
  final rows = [
    for (final line in spellingLines[level]!.trim().split('\n'))
      if (line.split('|') case [final word, _, _, _, final sentence]
          when word.length <= 12)
        [word, sentence],
  ]..shuffle(r);
  return rows.take(30).toList();
}

/// Number questions short enough to answer on the move.
List<Map<String, Object>> _facts(int level, Random r) {
  const topics = [
    'addition',
    'subtraction',
    'multiplication',
    'division',
    'fractions',
    'patterns',
  ];
  final out = <String, Map<String, Object>>{};
  for (var i = 0; i < 4000 && out.length < 40; i++) {
    final item = numeracyTopics[topics[i % topics.length]]!(level, r);
    if (item.text.contains('\n') || item.text.length > 34) continue;
    if ([item.right, ...item.wrong].any((o) => o.length > 7)) continue;
    final options = [item.right, ...item.wrong.take(3)]..shuffle(r);
    out[item.text] = {
      'question': item.text,
      'options': options,
      'correct': options.indexOf(item.right),
    };
  }
  return out.values.toList()..shuffle(r);
}
