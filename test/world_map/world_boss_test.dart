import 'package:brightbound_adventures/core/services/adaptive_difficulty_service.dart';
import 'package:brightbound_adventures/features/world3d/world_boss.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('real questions do not repeat in a battle, and right answers win', () {
    final levels = AdaptiveDifficultyService();
    final boss = WorldBoss('word-woods', level: 1);
    final seen = <String>{};
    while (!boss.fight.won) {
      final q = boss.ask(levels)!;
      expect(identical(boss.ask(levels), q), isTrue,
          reason: 'asking again never skips a hard question');
      expect(seen.add(q.question), isTrue);
      expect(boss.answer(q.correct), isTrue);
      expect(boss.answer(q.correct), isNull, reason: 'scores only once');
    }
    expect(seen, hasLength(8));
    expect(boss.ask(levels), isNull);
    expect(boss.toMessage(),
        allOf(containsPair('won', true), containsPair('health', 0)));
  });

  test('wrong answers cost hearts until the battle is lost', () {
    final levels = AdaptiveDifficultyService();
    final boss = WorldBoss('math-facts', level: 1);
    BankQuestion? q;
    while ((q = boss.ask(levels)) != null) {
      expect(boss.answer((q!.correct + 1) % q.options.length), isFalse);
    }
    expect(boss.toMessage(),
        allOf(containsPair('lost', true), containsPair('hearts', 0)));
  });
}
