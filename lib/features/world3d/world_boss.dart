import 'package:brightbound_adventures/core/data/zone_boss_data.dart';
import 'package:brightbound_adventures/core/services/adaptive_difficulty_service.dart';
import 'package:brightbound_adventures/features/boss/boss_fight.dart';
import 'package:brightbound_adventures/features/world3d/world_powers.dart';
import 'package:brightbound_adventures/features/world3d/world_question.dart';

/// A boss battle inside the 3D world. [BossFight] keeps the rules; the world
/// only shows what this sends and reports what the child chose.
class WorldBoss {
  WorldBoss(
    this.zoneId, {
    required int level,
    Map<Power, int> powers = const {},
    this.pick = pickWorldQuestion,
  }) : fight = BossFight(
          level: level,
          extraHearts: powers[Power.heart] ?? 0,
          megaHit: 2 + (powers[Power.star] ?? 0),
        );

  final String zoneId;
  final BossFight fight;

  /// Tests pass known questions here.
  final BankQuestion Function(String zoneId, AdaptiveDifficultyService levels)
      pick;

  /// The question waiting for an answer, if any.
  BankQuestion? question;
  bool paid = false;
  final _asked = <String>{};

  BankQuestion? ask(AdaptiveDifficultyService levels) {
    if (fight.won || fight.lost) return null;
    if (question != null) return question;
    var next = pick(zoneId, levels);
    // Not the same one twice in a battle, unless the bank has no other.
    for (var tries = 0; tries < 8 && _asked.contains(next.question); tries++) {
      next = pick(zoneId, levels);
    }
    _asked.add(next.question);
    return question = next;
  }

  /// Scores the waiting question, once. Null when none is waiting.
  bool? answer(int choice) {
    final waiting = question;
    if (waiting == null) return null;
    question = null;
    final right = choice == waiting.correct;
    fight.answer(correct: right);
    return right;
  }

  Map<String, Object?> toMessage() {
    final boss = bossForZone(zoneId);
    return {
      'zone': zoneId,
      'taunt': boss.taunt,
      'farewell': boss.farewell,
      'hearts': fight.hearts,
      'maxHearts': fight.maxHearts,
      'health': fight.bossHealth,
      'maxHealth': BossFight.bossMaxHealth,
      'powerReady': fight.powerReady,
      'canHeal': fight.canHeal,
      'mega': fight.megaHit,
      'won': fight.won,
      'lost': fight.lost,
    };
  }
}
