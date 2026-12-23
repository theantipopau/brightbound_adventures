import 'package:brightbound_adventures/features/boss/boss_fight.dart';
import 'package:brightbound_adventures/features/world3d/world_powers.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('each level after the first gives one pick', () async {
    expect(picksLeft(1, await powers()), 0);
    expect(await pickPower('heart', 1), isFalse);
    expect(await pickPower('heart', 2), isTrue);
    expect(await pickPower('star', 2), isFalse, reason: 'already used');
    expect((await powers())[Power.heart], 1);
  });

  test('every power can be reached, and then there is nothing to pick',
      () async {
    final seen = <Power>{};
    for (var i = 0; i < 10; i++) {
      final choices = offer(await powers());
      expect(choices, isNotEmpty);
      seen.addAll(choices);
      expect(await pickPower(choices.first.name, 50), isTrue);
    }
    expect(seen, Power.values.toSet());
    expect((await powersMessage(50))['left'], 0);
    expect(offer(await powers()), isEmpty);
  });

  test('hearts and stars change a battle', () {
    final fight = BossFight(level: 1, extraHearts: 2, megaHit: 4);
    expect(fight.hearts, 5);
    for (var i = 0; i < BossFight.powerCost; i++) {
      fight.answer(correct: true);
    }
    fight.useMegaHit();
    expect(fight.bossHealth, 1);
  });
}
