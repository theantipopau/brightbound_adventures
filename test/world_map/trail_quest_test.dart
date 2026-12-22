import 'dart:math';

import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/services/adaptive_difficulty_service.dart';
import 'package:brightbound_adventures/features/world3d/trail_quest.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  /// Plays the whole trail as a child who can do work up to [able].
  Future<(AdaptiveDifficultyService, TrailQuest)> play(
      int age, Map<String, int> able) async {
    SharedPreferences.setMockInitialValues({});
    final levels = AdaptiveDifficultyService();
    await levels.initialize();
    await levels.setAge(age);
    final trail = TrailQuest('word-woods', levels, random: Random(4));
    for (var letter = 0; letter < 5; letter++) {
      expect(trail.collect(letter), isFalse, reason: 'nothing answered yet');
      for (final more in [true, false]) {
        final q = trail.current!;
        expect(trail.current!.id, q.id, reason: 'asking again changes nothing');
        expect(trail.more, more);
        trail.answer(right: q.level <= able[q.subject]!);
      }
      expect(trail.collect(letter), isTrue);
    }
    expect(trail.done, isTrue);
    expect(trail.current, isNull);
    return (levels, trail);
  }

  test('an advanced child starts well past their own year', () async {
    final (levels, trail) =
        await play(7, {'numeracy': 5, 'language': 3, 'reading': 1});
    expect(levels.placed, isFalse);
    await levels.place(trail.levels);
    expect(levels.placed, isTrue);
    expect(levels.levelOf('numeracy'), 5);
    expect(levels.levelOf('language'), 3);
    expect(levels.levelOf('reading'), 1);
  });

  test('a child finding it hard starts lower, and never below the first level',
      () async {
    final (levels, trail) =
        await play(13, {'numeracy': 3, 'language': 5, 'reading': 0});
    await levels.place(trail.levels);
    expect(levels.levelOf('numeracy'), lessThanOrEqualTo(4));
    expect(levels.levelOf('language'), 5);
    expect(levels.levelOf('reading'), inInclusiveRange(1, 3));
    for (final s in subjects) {
      expect(levels.levelOf(s), inInclusiveRange(1, maxLevel));
    }
  });

  test('the result is saved, and a new age offers the trail again', () async {
    final (levels, trail) =
        await play(9, {'numeracy': 6, 'language': 3, 'reading': 3});
    await levels.place(trail.levels);
    final again = AdaptiveDifficultyService();
    await again.initialize();
    expect(again.placed, isTrue);
    expect(again.levelOf('numeracy'), levels.levelOf('numeracy'));
    await again.setAge(11);
    expect(again.placed, isFalse);
  });

  test('a save from before the trail keeps the levels it earned', () async {
    SharedPreferences.setMockInitialValues({
      'naplan_levels': '{"age":8,"levels":{"numeracy":4},"recent":{},'
          '"changes":{"numeracy":3},"seen":[]}',
    });
    final levels = AdaptiveDifficultyService();
    await levels.initialize();
    expect(levels.placed, isTrue);
    expect(levels.levelOf('numeracy'), 4);
  });
}
