import 'package:shared_preferences/shared_preferences.dart';

/// A boss who was won over can walk with the hero. Every right first answer
/// given together helps them grow, and a bigger friend helps more often.
const _withKey = 'world3d_friend';
String _rightKey(String zoneId) => 'world3d_friend_right_$zoneId';

/// Right answers needed for the second and the third size.
const friendSteps = [10, 30];

/// The zone whose boss walks with the hero, if any.
Future<String?> friendAlong() async =>
    (await SharedPreferences.getInstance()).getString(_withKey);

/// Takes the boss of [zoneId] along, or nobody.
Future<void> takeFriend(String? zoneId) async {
  final prefs = await SharedPreferences.getInstance();
  await (zoneId == null
      ? prefs.remove(_withKey)
      : prefs.setString(_withKey, zoneId));
}

/// How big the boss of [zoneId] is, from 0 to 2, and how many right answers
/// are left until they grow.
Future<Map<String, Object?>> friendSize(String zoneId) async {
  final right =
      (await SharedPreferences.getInstance()).getInt(_rightKey(zoneId)) ?? 0;
  final stage = friendSteps.where((s) => right >= s).length;
  return {
    'stage': stage,
    'left': stage < friendSteps.length ? friendSteps[stage] - right : 0,
  };
}

/// Counts one right answer for whoever is along. Null when nobody is.
Future<Map<String, Object?>?> growFriend() async {
  final zoneId = await friendAlong();
  if (zoneId == null) return null;
  final before = (await friendSize(zoneId))['stage'];
  final prefs = await SharedPreferences.getInstance();
  final key = _rightKey(zoneId);
  await prefs.setInt(key, (prefs.getInt(key) ?? 0) + 1);
  final now = await friendSize(zoneId);
  return {'zone': zoneId, ...now, 'grew': now['stage'] != before};
}
