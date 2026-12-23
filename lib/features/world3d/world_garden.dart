import 'package:shared_preferences/shared_preferences.dart';

/// Every finished quest plants something on its island, saved as `zone:day`.
/// Plants grow while the child is away and never wilt.
const _key = 'world3d_garden';

/// How many plants fit on one island.
const gardenSize = 5;

/// 0 is a seedling, 3 is in flower. It takes four days.
int growth(String planted, DateTime now) {
  final day = DateTime.tryParse(planted);
  if (day == null) return 3;
  final days = DateTime(now.year, now.month, now.day)
      .difference(DateTime(day.year, day.month, day.day))
      .inHours;
  // Rounded, because a day is 23 hours when daylight saving starts.
  return switch ((days / 24).round()) { <= 0 => 0, 1 => 1, <= 3 => 2, _ => 3 };
}

/// How grown each plant on each island is. Quests finished before there were
/// gardens, in [shards], count as plants in flower.
Future<Map<String, List<int>>> gardens(
    List<String> shards, DateTime now) async {
  final saved =
      (await SharedPreferences.getInstance()).getStringList(_key) ?? const [];
  final out = <String, List<int>>{};
  for (final row in saved) {
    final [zone, day, ...] = [...row.split(':'), ''];
    out.putIfAbsent(zone, () => []).add(growth(day, now));
  }
  for (final zone in shards.toSet()) {
    final old = shards.where((s) => s == zone).length;
    final mine = out.putIfAbsent(zone, () => []);
    while (mine.length < old) {
      mine.insert(0, 3);
    }
  }
  return out;
}

/// Plants one more in [zoneId], if there is room.
Future<void> plant(String zoneId, List<String> shards, DateTime now) async {
  final have = (await gardens(shards, now))[zoneId]?.length ?? 0;
  if (have >= gardenSize) return;
  final prefs = await SharedPreferences.getInstance();
  await prefs.setStringList(_key, [
    ...?prefs.getStringList(_key),
    '$zoneId:${now.toIso8601String().split('T').first}',
  ]);
}
