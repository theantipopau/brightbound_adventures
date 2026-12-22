import 'dart:math';

import 'package:brightbound_adventures/core/data/zone_guardian_data.dart';
import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/features/world3d/world_question.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('every zone gives its "?" blocks answerable questions', () {
    for (final zone in ZoneCatalog.zones) {
      for (var difficulty = 1; difficulty <= 5; difficulty++) {
        final picks = [
          for (var seed = 0; seed < 30; seed++)
            pickWorldQuestion(
              zone.id,
              difficultyFor: (_) => difficulty,
              random: Random(seed),
            ),
        ].nonNulls;
        expect(picks, isNotEmpty, reason: '${zone.id} at $difficulty');
        for (final q in picks) {
          expect(q.question.trim(), isNotEmpty);
          expect(q.options[q.correct].trim(), isNotEmpty);
        }
      }
      expect(guardianForZone(zone.id), isNotNull, reason: zone.id);
    }
  });
}
