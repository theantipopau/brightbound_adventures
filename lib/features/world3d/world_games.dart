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
  'hop': 'numeracy',
  'wire': 'language',
};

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
  'hop': [8, 16, 24],
  'wire': [5, 10, 15],
};

/// Medals won so far: up to three for each game. They follow from the best
/// scores, so nothing more is saved and none can be lost.
int medalCount(Map<String, int> bests) => gameMedals.entries.fold(0,
    (n, e) => n + e.value.where((goal) => (bests[e.key] ?? 0) >= goal).length);

/// 5c coins for a game: one for each right answer, up to ten, for the first
/// go each day. Later goes are for fun.
int coinsForGame(int right) => right.clamp(0, 10);
