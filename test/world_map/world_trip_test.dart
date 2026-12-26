import 'dart:math';

import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:brightbound_adventures/features/world3d/world_games.dart';
import 'package:brightbound_adventures/features/world3d/world_trip.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../support/world_code.dart';

void main() {
  test('a trip only goes where the child can, and leans to what they need', () {
    const open = ['word-woods', 'number-nebula', 'math-facts'];
    int ready(String v) => v == 'number-nebula' || v == 'language' ? 0 : 1;
    var chest = 0, game = 0;
    for (var i = 0; i < 300; i++) {
      final [a, b, c] = planTrip(open, {}, ready, Random(i));
      expect(open, contains(a.substring(6)));
      expect(open, contains(gameZones[b.substring(5)]));
      expect(open, contains(c.substring(4)));
      expect(a.substring(6), isNot(c.substring(4)));
      if (a.endsWith('nebula')) chest++;
      if (gameSubjects[b.substring(5)] == 'language') game++;
    }
    expect(chest, inInclusiveRange(200, 270));
    expect(game, inInclusiveRange(200, 270));
    // One island, with its chest already open, still makes a trip.
    final [a, b, c] =
        planTrip(['word-woods'], {'word-woods'}, ready, Random(1));
    expect([a, c], ['chest:word-woods', 'dig:word-woods']);
    expect(gameZones[b.substring(5)], 'word-woods');
  });

  test('a trip is kept all day, counts once, and a missed day loses nothing',
      () async {
    SharedPreferences.setMockInitialValues({});
    List<String> plan() => ['chest:a', 'game:dig', 'dig:b'];
    await tripFor('2026-01-01', plan);
    expect((await tripFor('2026-01-01', () => ['x', 'y', 'z'])).stops, plan());
    expect(await reachStop('2026-01-01', 'dig:b'), isFalse);
    expect(await reachStop('2026-01-01', 'dig:b'), isNull);
    expect(await reachStop('2026-01-01', 'chest:b'), isNull);
    expect(await reachStop('2026-01-02', 'chest:a'), isNull);
    expect(await reachStop('2026-01-01', 'chest:a'), isFalse);
    expect(await tripsDone(), 0);
    expect(await reachStop('2026-01-01', 'game:dig'), isTrue);
    expect(await reachStop('2026-01-01', 'game:dig'), isNull);
    expect(await tripsDone(), 1);
    expect((await tripFor('2026-01-09', plan)).done, isEmpty);
    expect(await tripsDone(), 1);
  });

  test('every third trip brings something, and the games are where JS says',
      () {
    for (var n = 1; n <= 6; n++) {
      expect(
          ShopDatabase.earned(
              Challenge.trips, (n - 1) * tripsPerGift, n * tripsPerGift),
          hasLength(1));
    }
    expect(gameZones.keys, gameSubjects.keys);
    final js = worldCode();
    for (final MapEntry(key: id, value: zone) in gameZones.entries) {
      expect(js, contains(RegExp('$id:\\{name:"[^"]+",zone:"$zone"')));
    }
  });
}
