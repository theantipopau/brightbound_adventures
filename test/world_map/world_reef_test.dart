import 'dart:math';

import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/naplan/reef_items.dart';
import 'package:brightbound_adventures/features/world3d/world_reef.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  test('every clam has a fair question at every level', () {
    final problems = <String>{};
    for (final MapEntry(key: topic, value: make) in reefTopics.entries) {
      for (var level = 1; level <= maxLevel; level++) {
        final met = <String>{};
        for (var seed = 0; seed < 400; seed++) {
          final item = make(level, Random(seed));
          met.add(item.text + item.right);
          final all = [item.right, ...item.wrong];
          if (all.toSet().length != 4) problems.add('$topic $level: $all');
          if (RegExp(r'null|NaN|-\d|\.\d{3}').hasMatch('$all ${item.why}')) {
            problems.add('$topic $level: $all ${item.why}');
          }
        }
        if (met.length < 12) problems.add('$topic $level has ${met.length}');
      }
    }
    expect(problems.take(20).join('\n'), isEmpty);
  });

  test('three dives at one level never repeat a question', () {
    for (var level = 1; level <= maxLevel; level++) {
      final seen = SeenQuestions(), ids = <String>{};
      for (var dive = 0; dive < 3; dive++) {
        for (var k = 0; k < 5; k++) {
          final q = drawReef(clamKind('pearl-$dive-$k')!,
              levelOf: (_) => level, seen: seen, random: Random(dive * 5 + k));
          expect(ids.add(q.id), isTrue, reason: '$level: ${q.question}');
          expect(q.level, level);
        }
      }
    }
  });

  test('parts are kept in order, once, and only with all five pearls',
      () async {
    SharedPreferences.setMockInitialValues({});
    expect(await reefProgress(), {'parts': 0, 'seen': <String>[]});
    expect(await finishReefPart(1), isFalse);
    expect(await finishReefPart(0), isTrue);
    expect(await finishReefPart(0), isFalse);
    expect(await spotReefAnimal('turtle'), isTrue);
    expect(await spotReefAnimal('turtle'), isFalse);
    expect(await spotReefAnimal('mermaid'), isFalse);
    expect(await reefProgress(), {
      'parts': 1,
      'seen': ['turtle'],
    });
    final pearls = {for (var k = 0; k < 5; k++) 'pearl-0-$k'};
    expect(allOpen(0, pearls), isTrue);
    expect(allOpen(1, pearls), isFalse);
    expect(allOpen(0, {...pearls}..remove('pearl-0-2')), isFalse);
    expect(clamKind('pearl-9-1'), isNull);
    expect(clamKind('chest-1'), isNull);
  });
}
