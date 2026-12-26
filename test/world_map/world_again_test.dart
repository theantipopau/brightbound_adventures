import 'dart:math';

import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/services/adaptive_difficulty_service.dart';
import 'package:brightbound_adventures/features/world3d/world_question.dart';
import 'package:brightbound_adventures/features/world3d/world_questions.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('a missed skill comes back until a similar question is right', () async {
    final levels = AdaptiveDifficultyService();
    await levels.initialize();
    await levels.tryAgain('skill_fractions', missed: true);
    await levels.tryAgain('skill_main_idea', missed: true);
    expect(levels.toTryAgain, ['skill_fractions'], reason: 'not whole texts');

    final later = AdaptiveDifficultyService();
    await later.initialize();
    expect(later.toTryAgain, ['skill_fractions']);
    final r = Random(1);
    final owed = [
      for (var i = 0; i < 40; i++)
        pickBlockQuestion('word-woods', later, random: r),
    ].where((q) => q.$2 != null).toList();
    expect(owed.length, inInclusiveRange(8, 32));
    expect(owed.every((q) => q.$1.subject == 'numeracy'), isTrue);

    await later.tryAgain('skill_fractions', missed: false);
    expect(later.toTryAgain, isEmpty);
    for (final id in skillTopics.keys) {
      await later.tryAgain(id, missed: true);
    }
    expect(later.toTryAgain.length, lessThanOrEqualTo(5));
  });

  test('the sky path has four words to match unless the quest is maths', () {
    final levels = AdaptiveDifficultyService();
    expect(skyMessage('numeracy', levels), isNot(contains('words')));
    for (var i = 0; i < 30; i++) {
      final words = skyMessage('reading', levels, random: Random(i))['words']!
          as List<Map<String, Object>>;
      expect(words, hasLength(4));
      for (final w in words) {
        expect((w['options']! as List).toSet(), hasLength(3));
        expect(w['correct'], inInclusiveRange(0, 2));
        expect(w['word'] ?? w['ask'], isNotEmpty);
      }
    }
  });
}
