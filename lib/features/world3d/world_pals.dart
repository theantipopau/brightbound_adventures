import 'package:shared_preferences/shared_preferences.dart';

/// Islanders who can become friends. Friendship only ever grows, and nobody
/// minds how long it has been.
const palNames = {
  'Lottie', 'Freya', 'Rosa', 'Flynn', 'Addie', 'Mabel', 'Livvy', 'Poppy', //
  'Leo', 'Angus', 'Benny',
};

/// Points for saying hello and for doing a favour, once each a day.
const palMoments = {'hi': 1, 'favour': 3};

/// Points needed for each heart. The world says the same in friends.js.
const heartSteps = [4, 12, 24];
int heartsFor(int points) => heartSteps.where((s) => points >= s).length;

/// 5c coins for a favour, and for each new heart.
const favourPrize = 10;
const heartPrize = 20;

const _pointsKey = 'world3d_pals';
const _todayKey = 'world3d_pals_today';

Future<Map<String, int>> palPoints() async => {
      for (final e in (await SharedPreferences.getInstance())
              .getStringList(_pointsKey) ??
          const <String>[])
        e.split(':').first: int.tryParse(e.split(':').last) ?? 0,
    };

/// What has been done with whom on [day], as `kind:name`.
Future<List<String>> palsToday(String day) async {
  final saved =
      (await SharedPreferences.getInstance()).getStringList(_todayKey);
  return saved?.firstOrNull == day ? saved!.sublist(1) : const [];
}

/// Counts one moment. Gives the new points and any new hearts, or null when
/// it was already counted today.
Future<({int points, int won})?> palMoment(
    String day, String name, String kind) async {
  final worth = palMoments[kind];
  if (worth == null || !palNames.contains(name)) return null;
  final today = await palsToday(day);
  if (today.contains('$kind:$name')) return null;
  final prefs = await SharedPreferences.getInstance();
  // Saved before paying, so a reload can never pay twice.
  await prefs.setStringList(_todayKey, [day, ...today, '$kind:$name']);
  final all = await palPoints();
  final before = all[name] ?? 0, points = before + worth;
  all[name] = points;
  await prefs.setStringList(
      _pointsKey, [for (final e in all.entries) '${e.key}:${e.value}']);
  return (points: points, won: heartsFor(points) - heartsFor(before));
}
