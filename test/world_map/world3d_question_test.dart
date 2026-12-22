import 'dart:math';

import 'package:brightbound_adventures/core/data/zone_guardian_data.dart';
import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/services/adaptive_difficulty_service.dart';
import 'package:brightbound_adventures/features/world3d/world_question.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  testWidgets('every zone gives its "?" blocks short, new questions',
      (tester) async {
    SharedPreferences.setMockInitialValues({});
    for (final age in [6, 9, 12, 15]) {
      final levels = AdaptiveDifficultyService();
      await levels.setAge(age);
      for (final zone in ZoneCatalog.zones) {
        final asked = {
          for (var seed = 0; seed < 30; seed++)
            pickWorldQuestion(zone.id, levels, random: Random(seed)),
        };
        expect({for (final q in asked) q.id}, hasLength(30),
            reason: '${zone.id} at $age');
        for (final q in asked) {
          expect(q.question.length, lessThan(300));
          expect(q.level, levels.levelOf(q.subject));
        }
        expect(guardianForZone(zone.id), isNotNull, reason: zone.id);
      }
    }
  });
}
