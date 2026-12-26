import 'dart:math';

import 'package:brightbound_adventures/features/world3d/world_games.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// One short trip a day around the islands a child has open: a chest with a
/// question lock, a mini game, and something buried to find.
///
/// Trips are only ever added up. Missing a day loses nothing.
const _tripKey = 'world3d_trip'; // the day, the three stops, then those done
const _countKey = 'world3d_trips';
const _offKey = 'world3d_no_trips';

/// 5c coins, and XP, for finishing a trip.
const tripPrize = 40;

/// Every this many trips brings something new for the hero or the island.
const tripsPerGift = 3;

/// Where each mini game lives.
const gameZones = {
  'dig': 'word-woods',
  'rocket': 'number-nebula',
  'bridge': 'math-facts',
  'kite': 'story-springs',
  'cave': 'science-explorers',
  'shadow': 'creative-corner',
  'stars': 'puzzle-peaks',
  'dive': 'story-springs',
  'market': 'number-nebula',
  'score': 'adventure-arena',
  'treasure': 'science-explorers',
  'surf': 'creative-corner',
  'hop': 'math-facts',
  'wire': 'word-woods',
};

Future<bool> tripsOn() async =>
    !((await SharedPreferences.getInstance()).getBool(_offKey) ?? false);

Future<void> setTrips(bool on) async =>
    (await SharedPreferences.getInstance()).setBool(_offKey, !on);

Future<int> tripsDone() async =>
    (await SharedPreferences.getInstance()).getInt(_countKey) ?? 0;

/// Three stops such as `chest:word-woods`, `game:rocket` and `dig:math-facts`.
///
/// [open] is the islands a child can walk to, and [ready] says how much each
/// one, or a subject, is worth practising now: the lowest number first. Two
/// trips in three lean that way. The others go anywhere, so it stays a
/// surprise. A chest in [opened] has been opened today, so it is left out.
List<String> planTrip(
  List<String> open,
  Set<String> opened,
  int Function(String zoneOrSubject) ready,
  Random r,
) {
  String pick(Iterable<String> from, String Function(String) what) {
    final all = from.toList()..shuffle(r);
    if (r.nextInt(3) > 0) {
      final low = all.map((v) => ready(what(v))).reduce(min);
      return all.firstWhere((v) => ready(what(v)) == low);
    }
    return all.first;
  }

  final shut = open.where((z) => !opened.contains(z)).toList();
  final chest = pick(shut.isEmpty ? open : shut, (z) => z);
  final games = gameZones.keys.where((g) => open.contains(gameZones[g]));
  final game = pick(
      games.isEmpty ? gameZones.keys.take(1) : games, (g) => gameSubjects[g]!);
  final others = open.where((z) => z != chest).toList();
  final dig = others.isEmpty ? chest : others[r.nextInt(others.length)];
  return ['chest:$chest', 'game:$game', 'dig:$dig'];
}

/// The trip for [day], made once by [plan] and then kept. `done` holds the
/// stops already reached.
Future<({List<String> stops, Set<String> done})> tripFor(
    String day, List<String> Function() plan) async {
  final prefs = await SharedPreferences.getInstance();
  var saved = prefs.getStringList(_tripKey) ?? const <String>[];
  if (saved.length < 4 || saved.first != day) {
    saved = [day, ...plan()];
    await prefs.setStringList(_tripKey, saved);
  }
  return (stops: saved.sublist(1, 4), done: saved.skip(4).toSet());
}

/// Marks [stop] of the trip for [day]. Null when it is not a stop or was
/// already reached; otherwise whether the whole trip is now finished, which
/// adds one to the count.
Future<bool?> reachStop(String day, String stop) async {
  final prefs = await SharedPreferences.getInstance();
  final saved = prefs.getStringList(_tripKey) ?? const <String>[];
  if (saved.length < 4 || saved.first != day) return null;
  if (!saved.sublist(1, 4).contains(stop) || saved.skip(4).contains(stop)) {
    return null;
  }
  await prefs.setStringList(_tripKey, [...saved, stop]);
  if (saved.length < 6) return false;
  await prefs.setInt(_countKey, (prefs.getInt(_countKey) ?? 0) + 1);
  return true;
}
