import 'dart:math';

import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/models/skill_database.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/features/world3d/world_quest.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  WorldQuest? quest(String zoneId,
      {int seed = 1, int turn = 0, List<String> practised = const []}) {
    final zone = ZoneCatalog.zones.firstWhere((z) => z.id == zoneId);
    return WorldQuest.start(
      zone,
      skills: SkillDatabase.getZoneSkills(zone.skillZoneId),
      levels: AdaptiveDifficultyService(),
      practised: practised,
      turn: turn,
      random: Random(seed),
    );
  }

  test('every learning island deals five questions; the arena has none', () {
    for (final zone in ZoneCatalog.zones) {
      final q = quest(zone.id);
      if (zone.id == 'adventure-arena') {
        expect(q, isNull);
        continue;
      }
      expect(q!.questions, hasLength(WorldQuest.length), reason: zone.id);
      final words = WorldQuest.words[zone.id]!;
      expect(words.toSet(), hasLength(3));
      for (final word in words) {
        expect(word, hasLength(WorldQuest.length));
      }
    }
  });

  test('each quest on an island mends something else, then they come round',
      () {
    final said = [
      for (var turn = 0; turn < 4; turn++)
        quest('word-woods', turn: turn)!.toMessage()['word'],
    ];
    expect(said.take(3).toSet(), hasLength(3));
    expect(said[3], said[0]);
  });

  test('a quest that went well leads on to another skill', () {
    final zone = ZoneCatalog.zones.first;
    final skills = SkillDatabase.getZoneSkills(zone.skillZoneId);
    WorldQuest next(double accuracy, List<QuestSessionSummary> before) =>
        WorldQuest.start(
          zone,
          skills: [
            skills.first.copyWith(attempts: 1, accuracy: accuracy),
            ...skills.skip(1),
          ],
          levels: AdaptiveDifficultyService(),
          recentSessions: before,
        )!;
    final first = next(0, const []);
    expect(first.skill.id, skills.first.id);
    expect(next(1, [first.summary(1)]).skill.id, isNot(skills.first.id));
    expect(next(.4, [first.summary(1)]).skill.id, skills.first.id);
  });

  test('letters count once, and only the first try scores', () {
    final q = quest('word-woods')!;
    expect(q.collect(3), isFalse, reason: 'nobody has answered yet');
    q
      ..answer(right: false)
      ..answer(right: true);
    expect(q.collect(3), isTrue);
    expect(q.collect(3), isFalse);
    expect(q.collect(9), isFalse);
    expect(q.current, q.questions[1]);
    for (final letter in [0, 4, 1, 2]) {
      expect(q.done, isFalse);
      q.answer(right: true);
      expect(q.collect(letter), isTrue);
    }
    expect(q.done, isTrue);
    expect(q.current, isNull);
    expect(q.correct, 4);
    expect(q.accuracy, 0.8);
    expect(q.summary(1).questionIds, hasLength(5));
  });

  test('two older skills from the same subject come back', () {
    const practised = [
      'skill_apostrophes', // another subject
      'skill_time_elapsed',
      'skill_no_longer_taught',
      'skill_shape_matching',
      'skill_measurement',
    ];
    final q = quest('number-nebula', practised: practised)!;
    expect(q.questions, hasLength(WorldQuest.length));
    expect(q.returning, {1: 'skill_time_elapsed', 3: 'skill_shape_matching'});
    for (var i = 0; i < WorldQuest.length; i++) {
      expect(q.currentReturns, i.isOdd);
      q.answer(right: i != 3);
      expect(q.collect(i), isTrue);
    }
    expect(q.recalled,
        {'skill_time_elapsed': true, 'skill_shape_matching': false});
    expect(q.accuracy, 0.8);

    // The skill being taught never counts as an old one.
    final only = quest('number-nebula', practised: [q.skill.id])!;
    expect(only.returning, isEmpty);
    // Reading stays whole.
    for (var seed = 0; seed < 5; seed++) {
      final reading =
          quest('science-explorers', seed: seed, practised: practised)!;
      expect(reading.returning, isEmpty);
    }
  });
}
