import 'dart:math';

import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:brightbound_adventures/core/naplan/missing_marks.dart';
import 'package:brightbound_adventures/features/world3d/world_games.dart';
import 'package:brightbound_adventures/features/world3d/world_questions.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../support/world_code.dart';

final marksOnly = RegExp("[.,;:!?']");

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
      final marks = gameMessage('wire', level, random: r)['rounds']! as List;
      expect(marks.length, greaterThan(20), reason: 'level $level');
      for (final q in marks.cast<Map>()) {
        final words = q['words'] as List<String>, at = q['at'] as int;
        expect(words.join(' '), isNot(contains(RegExp('[{}|]'))));
        expect(q['fixed'], isNot(words[at]));
        expect((q['fixed'] as String).toLowerCase().replaceAll(marksOnly, ''),
            words[at].toLowerCase().replaceAll(marksOnly, ''));
        // Four different answers, and only one place the mark can go.
        final bare = words.map(bareWord).toList();
        expect(bare.toSet().length, greaterThan(3), reason: '$q');
        expect(bare.where((w) => w == bare[at]), hasLength(1), reason: '$q');
      }
      final words = gameMessage('surf', level, random: r)['rounds']! as List;
      expect(words.length, greaterThan(40), reason: 'level $level');
      for (final q in words.cast<Map>()) {
        final options = q['options'] as List<String>;
        expect(options.toSet(), hasLength(3), reason: '$q');
        expect(options, isNot(contains(q['word'])));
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

  test('medals follow from best scores, the same in the world', () {
    expect(gameMedals.keys, gameSubjects.keys);
    expect(medalCount({}), 0);
    expect(medalCount({'rocket': 12, 'dig': 2, 'cave': 40, 'old': 9}), 5);
    final js = worldCode();
    for (final MapEntry(key: id, value: goals) in gameMedals.entries) {
      expect(js, contains('$id:[${goals.join(',')}]'));
    }
    // Every medal prize can be won.
    final most = gameMedals.length * 3;
    for (final i in ShopDatabase.allItems) {
      if (i.need case (Challenge.medals, final goal)) {
        expect(goal, lessThanOrEqualTo(most), reason: i.id);
      }
    }
  });
}
