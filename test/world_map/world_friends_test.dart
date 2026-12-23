import 'package:brightbound_adventures/features/world3d/world_friends.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  test('a friend grows twice, and only while they are along', () async {
    SharedPreferences.setMockInitialValues({});
    expect(await growFriend(), isNull);
    await takeFriend('word-woods');
    final grew = <int>[];
    for (var i = 1; i <= 40; i++) {
      if ((await growFriend())!['grew'] == true) grew.add(i);
    }
    expect(grew, friendSteps);
    expect(await friendSize('word-woods'), {'stage': 2, 'left': 0});
    expect(await friendSize('math-facts'), {'stage': 0, 'left': 10});
    await takeFriend(null);
    expect(await friendAlong(), isNull);
    expect(await friendSize('word-woods'), {'stage': 2, 'left': 0});
  });
}
