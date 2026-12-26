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

  test('a second go blocks the hit but wins nothing', () {
    final levels = AdaptiveDifficultyService();
    final boss = WorldBoss('math-facts', level: 1);
    final q = boss.ask(levels)!;
    final hearts = boss.fight.hearts, health = boss.fight.bossHealth;
    expect(boss.answer((q.correct + 1) % q.options.length), isFalse);
    expect(boss.fight.hearts, hearts, reason: 'the first miss is free');
    expect(identical(boss.ask(levels), q), isTrue);
    expect(boss.answer(q.correct), isTrue);
    expect((boss.fight.hearts, boss.fight.bossHealth), (hearts, health));
    expect(boss.question, isNull);
    final next = boss.ask(levels)!;
    expect(boss.answer(next.correct), isTrue);
    expect(boss.fight.bossHealth, health - 1);
  });

  test('Smudge, Dusty, Drift and Twine ask about their own places', () {
    for (final (place, word) in [
      ('reef', 'ink'),
      ('outback', 'spin'),
      ('snow', 'nose'),
      ('rainforest', 'toes')
    ]) {
      final boss = WorldBoss(place, level: 1);
      while (!boss.fight.won) {
        boss.answer(boss.ask(AdaptiveDifficultyService())!.correct);
      }
      expect('${boss.toMessage()['taunt']}', contains(word));
    }
  });

  test('a dare is harder and worth two stars', () {
    final harder = <int>[];
    final boss =
        WorldBoss('word-woods', level: 1, rank: 2, pick: (zone, levels, h) {
      harder.add(h);
      return (
        id: 't',
        subject: 'numeracy',
        level: 1,
        question: 'q${harder.length}',
        options: const ['1', '2'],
        correct: 0,
        hint: '',
        explanation: '',
      );
    });
    final levels = AdaptiveDifficultyService();
    boss.ask(levels, dare: true); // none offered yet, so an ordinary question
    boss.answer(0);
    final before = boss.fight.bossHealth;
    expect(boss.fight.dares, isTrue);
    boss.ask(levels, dare: true);
    boss.answer(0);
    expect(boss.fight.bossHealth, before - 2);
    expect(harder, [1, 2]);
  });

  test('each rematch counts once, up to three', () async {
    expect(await winRank('word-woods', 0), isFalse);
    expect(await winRank('word-woods', 1), isTrue);
    expect(await winRank('word-woods', 1), isFalse);
    expect(await winRank('word-woods', 3), isTrue);
    expect(await winRank('word-woods', 4), isFalse);
    expect(await bossRanks(), {'word-woods': 3});
  });
}
