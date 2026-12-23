import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/models/skill_database.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:flutter_test/flutter_test.dart';

class _Storage extends LocalStorageService {
  List<Map<String, dynamic>> saved = [];
  @override
  List<DailyChallenge> getDailyChallenges(String dateString) =>
      [for (final c in saved) DailyChallenge.fromJson(c)];
  @override
  Future<void> saveDailyChallenges(
      String dateString, List<DailyChallenge> challenges) async {
    saved = [for (final c in challenges) c.toJson()];
  }
}

void main() {
  test('right answers finish a daily challenge, and it is remembered',
      () async {
    final storage = _Storage();
    final daily = DailyChallengeService(storage);
    await daily.initialize();
    expect(daily.todaysChallenges, hasLength(3));

    final first = daily.todaysChallenges.first;
    await daily.recordCorrect(first.skillId, first.targetScore - 1);
    expect(daily.todaysCompletionCount, 0);
    await daily.recordCorrect('skill_nobody_has', 9);
    await daily.recordCorrect(first.skillId, 1);
    expect(daily.todaysCompletionCount, 1);

    final again = DailyChallengeService(storage);
    await again.initialize();
    expect(again.todaysCompletionCount, 1);
  });

  test('every challenge asks for a skill the game has', () {
    for (var d = 0; d < 400; d++) {
      final day = DateTime(2026).add(Duration(days: d));
      for (final c in DailyChallengeGenerator.generateDailyChallenges(day)) {
        expect(SkillDatabase.getSkillById(c.skillId), isNotNull,
            reason: c.skillId);
      }
    }
  });

  test('a challenge saved by an older version still loads', () {
    final old = DailyChallengeGenerator.generateDailyChallenges(DateTime(2026))
        .first
        .toJson()
      ..addAll({'xpReward': 50, 'challengeType': 'combo'});
    expect(DailyChallenge.fromJson(old).targetScore, 3);
  });
}
