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

  test('finds pay their own number of stars', () {
    expect(starsForFind('chest-0'), 2);
    expect(starsForFind('bridge-0'), 1);
    expect(starsForFind('muddlet-0-1'), 0);
  });
}
