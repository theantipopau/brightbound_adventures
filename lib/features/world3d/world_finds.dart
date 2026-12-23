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

/// What the child chose in the story, one `zone:choice` for each island.
const _storyKey = 'world3d_story';

Future<Map<String, String>> storyPicks() async => {
      for (final pick
          in (await SharedPreferences.getInstance()).getStringList(_storyKey) ??
              const <String>[])
        pick.split(':').first: pick.split(':').last,
    };

/// Keeps a choice. The first one for an island stays.
Future<void> pickStory(String zoneId, String choice) async {
  final picks = await storyPicks();
  if (picks.containsKey(zoneId) || !RegExp(r'^[a-z]+$').hasMatch(choice)) {
    return;
  }
  picks[zoneId] = choice;
  await (await SharedPreferences.getInstance()).setStringList(
      _storyKey, [for (final e in picks.entries) '${e.key}:${e.value}']);
}

/// Islands whose rare animal has been found.
const _rareKey = 'world3d_rare';

/// 5c coins for finding one, once each.
const rarePrize = 10;

Future<List<String>> rareFound() async =>
    (await SharedPreferences.getInstance()).getStringList(_rareKey) ?? const [];

/// Keeps a find. False when it was already kept, so it pays once.
Future<bool> findRare(String zoneId) async {
  final found = await rareFound();
  if (found.contains(zoneId)) return false;
  return (await SharedPreferences.getInstance())
      .setStringList(_rareKey, [...found, zoneId]);
}

/// Minutes of play in a day before the hero gets sleepy. A parent chooses,
/// and 0 turns it off.
const _restKey = 'world3d_rest_minutes';
const restChoices = [0, 15, 20, 30, 45, 60];

Future<int> restMinutes() async =>
    (await SharedPreferences.getInstance()).getInt(_restKey) ?? 30;

Future<void> setRestMinutes(int minutes) async =>
    (await SharedPreferences.getInstance()).setInt(_restKey, minutes);

/// Islands whose crystal has all three shards.
int wholeCrystals(List<String> shards) => {
      for (final id in shards)
        if (shards.where((s) => s == id).length >= 3) id,
    }.length;

/// XP for answering the question on a block, chest or muddlet.
const findXp = 5;

/// 5c coins for something found in the world: one for each point of XP, and
/// more inside a chest or from a visitor.
int coinsForFind(String id) =>
    findXp + (id.startsWith('chest-') || id == 'visitor' ? 10 : 0);

/// Loose coins on the paths are worth 5c each. They come back whenever the
/// world is opened, so only this many count each day.
const dailyCoins = 40;
const _coinsKey = 'world3d_coins_today';

/// How many loose coins still count on [day].
Future<int> coinsLeft(String day) async {
  final saved =
      (await SharedPreferences.getInstance()).getStringList(_coinsKey);
  return saved?.first == day ? dailyCoins - int.parse(saved![1]) : dailyCoins;
}

/// Counts one loose coin. False when today's are all used up.
Future<bool> takeCoin(String day) async {
  final left = await coinsLeft(day);
  if (left <= 0) return false;
  final prefs = await SharedPreferences.getInstance();
  await prefs.setStringList(_coinsKey, [day, '${dailyCoins - left + 1}']);
  return true;
}
