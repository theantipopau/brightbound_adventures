import 'dart:math';

import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/services/adaptive_difficulty_service.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  late AdaptiveDifficultyService service;

  Future<void> answer(bool right, int times) async {
    for (var i = 0; i < times; i++) {
      await service.recordAnswer(skillId: 'skill_addition', wasCorrect: right);
    }
  }

  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    service = AdaptiveDifficultyService();
    await service.initialize();
  });

  test('a 7-year-old starts at Year 3 and a 9-year-old at Year 5', () async {
    await service.setAge(7);
    expect(yearOf(service.levelOf('numeracy')), 3);
    await service.setAge(9);
    expect(yearOf(service.levelOf('numeracy')), 5);
  });

  test('a skilled child climbs quickly, past their own year', () async {
    await service.setAge(7);
    await answer(true, 6);
    expect(yearOf(service.levelOf('numeracy')), 5);
    expect(service.isAheadOfAge('numeracy'), isTrue);
    expect(service.levelOf('reading'), 1, reason: 'subjects move alone');
  });

  test('three wrong in a row steps down, but never below Year 3', () async {
    await service.setAge(9);
    await answer(false, 3);
    expect(service.levelOf('numeracy'), 2);
    await answer(false, 9);
    expect(service.levelOf('numeracy'), 1);
  });

  test('a quest counts once, and a perfect first quest jumps two', () async {
    await service.setAge(7);
    Future<int> finish(String id, int correct) => service.recordSession(
        sessionId: id, skillId: 'skill_addition', correct: correct, total: 10);
    expect(await finish('a', 10), 1);
    expect(service.levelOf('numeracy'), 3);
    expect(await finish('a', 10), 0);
    expect(service.levelOf('numeracy'), 3);
    expect(await finish('b', 6), 0);
    expect(await finish('c', 2), -1);
    expect(service.levelOf('numeracy'), 2);
    await service.recordSession(
        sessionId: 'd', skillId: 'skill_tap_accuracy', correct: 9, total: 9);
    expect(service.levelOf('numeracy'), 2, reason: 'movement is not maths');
  });

  test('levels, age and questions already met survive a restart', () async {
    await service.setAge(9);
    await answer(true, 3);
    final first = service.questionsFor('skill_apostrophes', random: Random(1));
    await service.recordAnswer(skillId: 'skill_apostrophes', wasCorrect: true);

    final again = AdaptiveDifficultyService();
    await again.initialize();
    expect(again.age, 9);
    expect(again.levelOf('numeracy'), 4);
    final second = again.questionsFor('skill_apostrophes', random: Random(1));
    expect(
        {for (final q in first) q.id}
            .intersection({for (final q in second) q.id}),
        isEmpty);
  });
}
