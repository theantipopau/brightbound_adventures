import 'package:brightbound_adventures/core/models/zone_catalog.dart';
import 'package:brightbound_adventures/features/world3d/world_finds.dart';
import 'package:brightbound_adventures/features/world3d/world_quest.dart';
import 'package:brightbound_adventures/features/world3d/world_places.dart';
import 'package:brightbound_adventures/features/world3d/world_stars.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  test('the islands a child has always hold enough stars for the next', () {
    var stars = 0;
    for (final zone in ZoneCatalog.zones) {
      expect(stars, greaterThanOrEqualTo(zone.requiredStars),
          reason: zone.name);
      stars += (WorldQuest.words.containsKey(zone.id) ? 3 : 0) + 1;
    }
  });

  test('quests, bosses and the reef each bring stars', () async {
    SharedPreferences.setMockInitialValues({});
    expect(await worldStars(), 0);
    for (var i = 0; i < 5; i++) {
      await lightShard('word-woods');
    }
    expect(await worldStars(), 3);
    await finishPart('reef', 0);
    await finishPart('reef', 0);
    expect(await worldStars(), 4);
    await (await SharedPreferences.getInstance())
        .setStringList('beaten_bosses', ['word-woods', 'reef']);
    expect(await worldStars(), 6);
  });
}
