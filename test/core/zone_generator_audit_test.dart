import 'package:brightbound_adventures/core/utils/adventure_arena_generator.dart';
import 'package:flutter_test/flutter_test.dart';

/// Movement games stay inside their calibrated difficulty brackets.
void main() {
  group('Adventure Arena — motor config tiers', () {
    test('easy/mid/hard configs stay inside their calibrated brackets', () {
      for (final tier in [1, 3, 5]) {
        final config = AdventureArenaGenerator.generate(
            skill: 'skill_motor', difficulty: tier);
        expect(config.rounds, greaterThanOrEqualTo(1));
        expect(config.targetCount, greaterThanOrEqualTo(1));
        expect(config.roundDuration, greaterThan(Duration.zero));
        expect(config.skillId, 'skill_motor');
      }

      // Difficulty brackets by construction: every easy config is <= 0.9x,
      // every hard config is >= 1.8x — regressions to those brackets fail.
      final easy = AdventureArenaGenerator.generate(skill: 's', difficulty: 1);
      final hard = AdventureArenaGenerator.generate(skill: 's', difficulty: 5);
      expect(easy.difficultyMultiplier, lessThanOrEqualTo(0.9));
      expect(hard.difficultyMultiplier, greaterThanOrEqualTo(1.8));
    });
  });
}
