import 'dart:math';

import 'package:brightbound_adventures/features/world3d/world_games.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  test('the bank fills two minutes of every game at every level', () {
    for (var level = 1; level <= 8; level++) {
      final r = Random(level);
      final dig = gameMessage('dig', level, random: r)['rounds']! as List;
      expect(dig.length, greaterThan(20));
      for (final [word as String, line as String] in dig.cast<List>()) {
        expect(word, matches(RegExp(r'^[A-Za-z]{2,12}$')));
        expect(line, contains('___'));
      }
      final facts = gameMessage('rocket', level, random: r)['rounds']! as List;
      expect(facts.length, greaterThan(25), reason: 'level $level');
      for (final q in facts.cast<Map>()) {
        final options = q['options'] as List<String>;
        expect(options.toSet(), hasLength(4), reason: '$q');
        expect(q['correct'], inInclusiveRange(0, 3));
      }
    }
  });

  test('only a better score is kept, and coins stop at ten', () async {
    SharedPreferences.setMockInitialValues({});
    expect(await keepBest('cave', 4), isTrue);
    expect(await keepBest('cave', 3), isFalse);
    expect(await keepBest('dig', 0), isFalse);
    expect(await gameBests(), {'cave': 4});
    expect([coinsForGame(-3), coinsForGame(4), coinsForGame(99)], [0, 4, 10]);
  });
}
