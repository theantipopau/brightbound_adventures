import 'package:shared_preferences/shared_preferences.dart';

/// What a child has done on the reef: `part-0` to `part-2` for the story and
/// `saw-turtle` for each animal met.
const _key = 'world3d_reef';

const reefAnimals = {
  ...{'clownfish', 'turtle', 'clam', 'dugong'},
  ...{'shark', 'manta', 'cod', 'octopus'},
};

/// 5c coins, and XP, for the first time a part of the reef gets its colour
/// back, and for meeting an animal.
const reefPrize = 60, spotPrize = 5;

/// What each of the five clams asks about.
const _kinds = ['fractions', 'chain', 'measurement', 'fractions', 'reading'];

/// The kind of question for a block such as `pearl-1-3`. Null for others.
String? clamKind(String block) {
  final clam = RegExp(r'^pearl-[0-2]-([0-4])$').firstMatch(block);
  return clam == null ? null : _kinds[int.parse(clam[1]!)];
}

bool allOpen(int part, Set<String> pearls) =>
    [for (var k = 0; k < 5; k++) 'pearl-$part-$k'].every(pearls.contains);

Future<List<String>> _saved() async =>
    (await SharedPreferences.getInstance()).getStringList(_key) ?? const [];

/// False when it was already kept, so everything pays once.
Future<bool> _keep(String what) async {
  final saved = await _saved();
  if (saved.contains(what)) return false;
  return (await SharedPreferences.getInstance())
      .setStringList(_key, [...saved, what]);
}

Future<bool> spotReefAnimal(String id) async =>
    reefAnimals.contains(id) && await _keep('saw-$id');

/// Parts come in order.
Future<bool> finishReefPart(int part) async =>
    part == (await reefProgress())['parts'] && await _keep('part-$part');

Future<Map<String, Object>> reefProgress() async {
  final saved = await _saved();
  return {
    'parts': saved.where((s) => s.startsWith('part-')).length,
    'seen': [
      for (final s in saved)
        if (s.startsWith('saw-')) s.substring(4),
    ],
  };
}
