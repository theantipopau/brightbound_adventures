import 'dart:math';

import 'package:brightbound_adventures/core/naplan/place_stories.dart';
import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/naplan/question_draw.dart'
    show placeTopics;
import 'package:brightbound_adventures/features/world3d/world_places.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  test('every place has fair questions at every level', () {
    final problems = <String>{};
    for (final MapEntry(key: topic, value: make) in {
      ...placeTopics['reef']!,
      ...placeTopics['outback']!,
      ...placeTopics['snow']!,
      ...placeTopics['rainforest']!,
      for (final p in placeTopics.keys)
        '$p story': (int level, Random r) => placeStory(p, level, r),
    }.entries) {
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

  test('three visits at one level never repeat a question', () {
    for (final place in placeAnimals.keys) {
      for (var level = 1; level <= maxLevel; level++) {
        final seen = SeenQuestions(), ids = <String>{};
        for (var visit = 0; visit < 3; visit++) {
          for (var k = 0; k < 5; k++) {
            final block = '${place == 'reef' ? 'pearl' : place}-$visit-$k';
            final find = findKind(block)!;
            expect(find.place, place);
            final q = drawPlace(place, find.kind,
                levelOf: (_) => level,
                seen: seen,
                random: Random(visit * 5 + k));
            expect(ids.add(q.id), isTrue, reason: '$level: ${q.question}');
            expect(q.level, level);
          }
        }
      }
    }
  });

  test('parts are kept in order, once, and only with all five finds', () async {
    SharedPreferences.setMockInitialValues({
      // Saved by the version that only had a reef.
      'world3d_reef': ['part-0', 'saw-turtle'],
    });
    expect((await placeProgress('reef')).parts, 1);
    expect((await placeProgress('reef')).seen, ['turtle']);
    expect((await placeProgress('outback')).parts, 0);
    expect(await finishPart('outback', 1), isFalse);
    expect(await finishPart('outback', 0), isTrue);
    expect(await finishPart('outback', 0), isFalse);
    expect(await finishPart('moon', 0), isFalse);
    expect(await spotAnimal('outback', 'bilby'), isTrue);
    expect(await spotAnimal('outback', 'bilby'), isFalse);
    expect(await spotAnimal('outback', 'turtle'), isFalse);
    expect((await placeProgress('outback')).parts, 1);
    expect((await placeProgress('outback')).seen, ['bilby']);
    expect((await placeProgress('reef')).parts, 1);
    for (final (place, block) in [
      ('reef', 'pearl'),
      ('outback', 'outback'),
      ('snow', 'snow'),
      ('rainforest', 'rainforest'),
    ]) {
      final found = {for (var k = 0; k < 5; k++) '$block-0-$k'};
      expect(allFound(place, 0, found), isTrue);
      expect(allFound(place, 1, found), isFalse);
      expect(allFound(place, 0, {...found}..remove('$block-0-2')), isFalse);
    }
    for (final block in ['pearl-9-1', 'chest-1', 'reef-0-1', 'moon-0-1']) {
      expect(findKind(block), isNull, reason: block);
    }
  });
}
