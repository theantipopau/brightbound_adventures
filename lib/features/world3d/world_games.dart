import 'dart:math';

import 'package:brightbound_adventures/core/naplan/language_forms.dart';
import 'package:brightbound_adventures/core/naplan/language_items.dart';
import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';
import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// The mini games and the subject whose level each one follows.
const gameSubjects = {
  'dig': 'language',
  'rocket': 'numeracy',
  'bridge': 'numeracy',
  'kite': 'language',
  'cave': 'numeracy',
  'shadow': 'numeracy',
  'stars': 'numeracy',
  'dive': 'numeracy',
  'market': 'numeracy',
  'score': 'numeracy',
  'treasure': 'numeracy',
  'surf': 'language',
};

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
      _ => const <Object>[],
    },
  };
}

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

/// A child's best score in each game, saved as `game:score`.
const _key = 'world3d_games';

Future<Map<String, int>> gameBests() async => {
      for (final row
          in (await SharedPreferences.getInstance()).getStringList(_key) ??
              const <String>[])
        row.split(':').first: int.tryParse(row.split(':').last) ?? 0,
    };

/// Keeps [right] if it beats the best score. Returns whether it did.
Future<bool> keepBest(String id, int right) async {
  final bests = await gameBests();
  if (right <= (bests[id] ?? 0)) return false;
  bests[id] = right;
  await (await SharedPreferences.getInstance()).setStringList(
      _key, [for (final e in bests.entries) '${e.key}:${e.value}']);
  return true;
}

/// Right answers needed for bronze, silver and gold. A quick game gives more
/// goes in two minutes, so it asks for more. The world shows the same numbers.
const gameMedals = {
  'dig': [3, 6, 9],
  'rocket': [6, 12, 18],
  'bridge': [3, 6, 9],
  'kite': [8, 16, 24],
  'cave': [3, 6, 9],
  'shadow': [5, 10, 15],
  'stars': [5, 10, 15],
  'dive': [6, 12, 18],
  'market': [3, 6, 9],
  'score': [6, 12, 18],
  'treasure': [5, 10, 15],
  'surf': [6, 12, 18],
};

/// Medals won so far: up to three for each game. They follow from the best
/// scores, so nothing more is saved and none can be lost.
int medalCount(Map<String, int> bests) => gameMedals.entries.fold(0,
    (n, e) => n + e.value.where((goal) => (bests[e.key] ?? 0) >= goal).length);

/// 5c coins for a game: one for each right answer, up to ten, for the first
/// go each day. Later goes are for fun.
int coinsForGame(int right) => right.clamp(0, 10);
