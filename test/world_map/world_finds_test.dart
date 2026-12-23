import 'package:brightbound_adventures/features/world3d/world_finds.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  test('three quests make a whole crystal, one island at a time', () async {
    SharedPreferences.setMockInitialValues({});
    expect([for (var i = 0; i < 4; i++) await lightShard('word-woods')],
        [1, 2, 3, 3]);
    expect(await lightShard('math-facts'), 1);
    expect(await crystalShards(), hasLength(4));
  });

  test('finds pay for their XP, and chests pay more', () {
    expect(coinsForFind('chest-0'), 15);
    expect(coinsForFind('bridge-0'), 5);
    expect(coinsForFind('muddlet-0-1'), 5);
  });

  test('loose coins run out for the day and come back tomorrow', () async {
    SharedPreferences.setMockInitialValues({});
    for (var i = 0; i < dailyCoins; i++) {
      expect(await takeCoin('2026-12-23'), isTrue);
    }
    expect(await takeCoin('2026-12-23'), isFalse);
    expect(await coinsLeft('2026-12-24'), dailyCoins);
    expect(await takeCoin('2026-12-24'), isTrue);
    expect(await coinsLeft('2026-12-24'), dailyCoins - 1);
  });

  test('the first choice in a chapter is the one that stays', () async {
    SharedPreferences.setMockInitialValues({});
    await pickStory('word-woods', 'bench');
    await pickStory('word-woods', 'lantern');
    await pickStory('math-facts', 'a:b');
    expect(await storyPicks(), {'word-woods': 'bench'});
  });

  test('only whole crystals count towards rewards', () {
    expect(wholeCrystals(['a', 'a', 'b', 'a', 'b']), 1);
  });
}
