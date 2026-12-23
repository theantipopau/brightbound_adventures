import 'package:brightbound_adventures/core/models/skill_database.dart';
import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/core/services/parent_advice.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  test('advice waits for enough answers and says how many it used', () {
    for (final subject in subjects) {
      final early = adviceFor(subject, [true, false], const [], 1);
      expect(early.basis, contains('2 answers'));
      expect(early.toTry, isNull);
      for (var level = 1; level <= maxLevel; level++) {
        expect(adviceFor(subject, const [], const [], level).idea, isNotEmpty);
      }
    }
    final skills = SkillDatabase.getZoneSkills('number_nebula');
    final a = adviceFor(
        'numeracy',
        [for (var i = 0; i < 20; i++) i.isEven],
        [
          skills[2].copyWith(attempts: 5, accuracy: 0.9),
          skills[7].copyWith(attempts: 5, accuracy: 0.3),
        ],
        3);
    expect(a.basis, contains('last 20 answers: 10 right'));
    expect(a.goingWell, contains(skills[2].name));
    expect(a.toTry, contains(skills[7].name));
  });

  test('a parent can choose and hold a level', () async {
    SharedPreferences.setMockInitialValues({});
    final levels = AdaptiveDifficultyService();
    await levels.setAge(8);
    await levels.setLevel('numeracy', 5);
    await levels.setHeld(true);
    await levels.setFocus('reading');
    for (var i = 0; i < 12; i++) {
      await levels.recordAnswer(
          skillId: '', subject: 'numeracy', wasCorrect: true);
    }
    await levels.recordSession(
        sessionId: 's', skillId: 'skill_addition', correct: 10, total: 10);
    expect(levels.levelOf('numeracy'), 5);

    final again = AdaptiveDifficultyService();
    await again.initialize();
    expect(again.held, isTrue);
    expect(again.focus, 'reading');
    expect(again.levelOf('numeracy'), 5);
    expect(again.answersIn('numeracy').length, 22);
    await again.setHeld(false);
    for (var i = 0; i < 5; i++) {
      await again.recordAnswer(
          skillId: '', subject: 'numeracy', wasCorrect: true);
    }
    expect(again.levelOf('numeracy'), greaterThan(5));
  });
}
