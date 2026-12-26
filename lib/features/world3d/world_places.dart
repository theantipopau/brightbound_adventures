import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Places to visit away from the islands, with the animals children can meet
/// there. `tool/world3d` has the same ids.
const placeAnimals = {
  'reef': {
    ...{'clownfish', 'turtle', 'clam', 'dugong'},
    ...{'shark', 'manta', 'cod', 'octopus'},
  },
  'outback': {
    ...{'kangaroo', 'thorny', 'emu', 'camel'},
    ...{'perentie', 'eagle', 'bilby', 'bat'},
  },
  'snow': {
    ...{'wombat', 'possum', 'lyrebird', 'echidna'},
    ...{'dingo', 'wallaby', 'rat', 'cockatoo'},
  },
  'rainforest': {
    ...{'cassowary', 'treeroo', 'ratroo', 'flyingfox'},
    ...{'butterfly', 'frog', 'dragon', 'platypus'},
  },
};

/// The prizes for the story in a place and for meeting its animals.
const placePrizes = {
  'reef': (story: Challenge.reef, animals: Challenge.reefAnimals),
  'outback': (story: Challenge.outback, animals: Challenge.outbackAnimals),
  'snow': (story: Challenge.snow, animals: Challenge.snowAnimals),
  'rainforest': (
    story: Challenge.rainforest,
    animals: Challenge.rainforestAnimals
  ),
};

/// 5c coins, and XP, for the first time each part of a story is finished, and
/// for meeting an animal.
const partPrize = 60, spotPrize = 5;

/// What each of the five finds in a part asks about.
const _kinds = {
  'reef': ['fractions', 'chain', 'measurement', 'fractions', 'reading'],
  'outback': ['heat', 'distance', 'sky', 'distance', 'reading'],
  'snow': ['cold', 'slope', 'graph', 'cold', 'reading'],
  'rainforest': ['rain', 'growth', 'survey', 'rain', 'reading'],
};

/// The place and the kind of question for a block such as `outback-1-3`. Null
/// for others. The reef's blocks are called pearls.
({String place, String kind})? findKind(String block) {
  final m = RegExp(r'^([a-z]+)-[0-2]-([0-4])$').firstMatch(block);
  final place = m?[1] == 'pearl' ? 'reef' : m?[1];
  final kinds = m?[1] == 'reef' ? null : _kinds[place];
  return kinds == null ? null : (place: place!, kind: kinds[int.parse(m![2]!)]);
}

bool allFound(String place, int part, Set<String> found) => [
      for (var k = 0; k < 5; k++)
        '${place == 'reef' ? 'pearl' : place}-$part-$k'
    ].every(found.contains);

/// What a child has done in a place: `part-0` to `part-2` for the story and
/// `saw-turtle` for each animal met.
Future<List<String>> _saved(String place) async =>
    (await SharedPreferences.getInstance()).getStringList('world3d_$place') ??
    const [];

/// False when it was already kept, so everything pays once.
Future<bool> _keep(String place, String what) async {
  final saved = await _saved(place);
  if (saved.contains(what)) return false;
  return (await SharedPreferences.getInstance())
      .setStringList('world3d_$place', [...saved, what]);
}

Future<bool> spotAnimal(String place, String id) async =>
    (placeAnimals[place]?.contains(id) ?? false) &&
    await _keep(place, 'saw-$id');

/// Parts come in order.
Future<bool> finishPart(String place, int part) async =>
    placeAnimals.containsKey(place) &&
    part < 3 &&
    part == (await placeProgress(place)).parts &&
    await _keep(place, 'part-$part');

Future<({int parts, List<String> seen})> placeProgress(String place) async {
  final saved = await _saved(place);
  return (
    parts: saved.where((s) => s.startsWith('part-')).length,
    seen: [
      for (final s in saved)
        if (s.startsWith('saw-')) s.substring(4),
    ],
  );
}
