import 'dart:math';

import 'package:shared_preferences/shared_preferences.dart';

/// Every level after the first gives one of these to keep. None of them
/// changes a question, so a child who never picks one misses no school work.
enum Power {
  heart('Big heart', ['One more heart in battles', 'Another heart']),
  star('Strong star',
      ['Mega hits knock off 3 stars', 'Mega hits knock off 4 stars']),
  nose('Treasure nose', [
    'Green lights show where chests are',
    'Green lights show muddlets and blocks too',
  ]),
  feet('Fast feet', ['Run faster', 'Run faster still']),
  jump('Sky jump', ['Jump again in the air', 'Jump three times in a row']);

  const Power(this.title, this.says);
  final String title;

  /// What each rank does, for the child who is choosing.
  final List<String> says;
}

const _key = 'world3d_powers';

/// How many times each power has been picked.
Future<Map<Power, int>> powers() async {
  final picked =
      (await SharedPreferences.getInstance()).getStringList(_key) ?? const [];
  return {
    for (final p in Power.values)
      p: picked.where((id) => id == p.name).length.clamp(0, p.says.length),
  };
}

/// Powers still to choose at [level].
int picksLeft(int level, Map<Power, int> have) {
  final used = have.values.fold(0, (a, b) => a + b);
  final all = Power.values.fold(0, (a, p) => a + p.says.length);
  return max(0, min(level - 1, all) - used);
}

/// Three to choose from. They move along by one each time, so every power
/// comes round.
List<Power> offer(Map<Power, int> have) {
  final open = [
    for (final p in Power.values)
      if (have[p]! < p.says.length) p,
  ];
  final from = have.values.fold(0, (a, b) => a + b);
  return [
    for (var i = 0; i < open.length && i < 3; i++)
      open[(from + i) % open.length],
  ];
}

/// Keeps the power called [name], if the child has earned a pick and it is
/// one of those on offer.
Future<bool> pickPower(String name, int level) async {
  final have = await powers();
  if (picksLeft(level, have) == 0 || !offer(have).any((p) => p.name == name)) {
    return false;
  }
  final prefs = await SharedPreferences.getInstance();
  return prefs.setStringList(_key, [...?prefs.getStringList(_key), name]);
}

/// The powers as the 3D world needs them.
Future<Map<String, Object?>> powersMessage(int level) async {
  final have = await powers();
  return {
    'level': level,
    'left': picksLeft(level, have),
    'have': {for (final e in have.entries) e.key.name: e.value},
    'offer': [
      for (final p in offer(have))
        {'id': p.name, 'name': p.title, 'says': p.says[have[p]!]},
    ],
  };
}
