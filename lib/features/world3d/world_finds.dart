import 'package:shared_preferences/shared_preferences.dart';

/// One entry for each finished quest, by zone. Three make a whole crystal.
const _crystalKey = 'world3d_crystal_shards';

Future<List<String>> crystalShards() async =>
    (await SharedPreferences.getInstance()).getStringList(_crystalKey) ??
    const [];

/// Lights one more shard of a zone's crystal, up to three, and returns how
/// many are lit.
Future<int> lightShard(String zoneId) async {
  final shards = await crystalShards();
  final lit = shards.where((id) => id == zoneId).length;
  if (lit >= 3) return 3;
  final prefs = await SharedPreferences.getInstance();
  await prefs.setStringList(_crystalKey, [...shards, zoneId]);
  return lit + 1;
}

/// Stars for something found in the world. Muddlets pay in XP only, so the
/// shop is not emptied in a day.
int starsForFind(String id) {
  if (id.startsWith('muddlet-')) return 0;
  return id.startsWith('chest-') ? 2 : 1;
}
