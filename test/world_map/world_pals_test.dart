import 'dart:io';

import 'package:brightbound_adventures/features/world3d/world_pals.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('each moment counts once a day and hearts never go down', () async {
    expect(await palMoment('a', 'Lottie', 'hi'), (points: 1, won: 0));
    expect(await palMoment('a', 'Lottie', 'hi'), isNull);
    expect(await palMoment('a', 'Lottie', 'favour'), (points: 4, won: 1));
    expect(await palMoment('a', 'Freya', 'hi'), (points: 1, won: 0));
    expect(await palsToday('a'), ['hi:Lottie', 'favour:Lottie', 'hi:Freya']);
    // A long time later, everything is still there.
    expect(await palsToday('z'), isEmpty);
    expect(await palMoment('z', 'Lottie', 'hi'), (points: 5, won: 0));
    expect(await palPoints(), {'Lottie': 5, 'Freya': 1});
  });

  test('only real islanders and moments count', () async {
    expect(await palMoment('a', 'Nobody', 'hi'), isNull);
    expect(await palMoment('a', 'Lottie', 'gift'), isNull);
    expect(await palPoints(), isEmpty);
  });

  test('the world has the same friends and the same steps', () {
    final js = File('web/world3d/world.js').readAsStringSync();
    for (final name in palNames) {
      expect(js, contains('["$name","'));
    }
    expect(js, contains('[${heartSteps.join(',')}]'));
  });
}
