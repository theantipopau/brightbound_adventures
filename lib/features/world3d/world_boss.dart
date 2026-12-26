import 'dart:math';

import 'package:brightbound_adventures/core/data/zone_boss_data.dart';
import 'package:brightbound_adventures/core/services/adaptive_difficulty_service.dart';
import 'package:brightbound_adventures/features/boss/boss_fight.dart';
import 'package:brightbound_adventures/features/world3d/world_powers.dart';
import 'package:brightbound_adventures/features/world3d/world_question.dart';
import 'package:brightbound_adventures/features/world3d/world_places.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Rematches won against each boss, saved as `zone:count`, up to three.
const _rankKey = 'world3d_rematches';
const topRank = 3;

/// 5c coins and XP the first time each rematch is won.
const rankPrize = 20;

Future<Map<String, int>> bossRanks() async => {
      for (final row
          in (await SharedPreferences.getInstance()).getStringList(_rankKey) ??
              const <String>[])
        row.split(':').first:
            (int.tryParse(row.split(':').last) ?? 0).clamp(0, topRank),
    };

/// Counts a rematch won at [rank]. True when it is a new best, so replays of
/// the last one pay nothing more.
Future<bool> winRank(String zoneId, int rank) async {
  final ranks = await bossRanks();
  if (rank < 1 || rank > topRank || rank <= (ranks[zoneId] ?? 0)) return false;
  ranks[zoneId] = rank;
  await (await SharedPreferences.getInstance()).setStringList(
      _rankKey, [for (final e in ranks.entries) '${e.key}:${e.value}']);
  return true;
}

BankQuestion _pick(
        String zoneId, AdaptiveDifficultyService levels, int harder) =>
    placeAnimals.containsKey(zoneId)
        ? levels.placeQuestion(
            findKind(
                '${zoneId == 'reef' ? 'pearl' : zoneId}-0-${Random().nextInt(5)}')!,
            harder: harder)
        : pickWorldQuestion(zoneId, levels, harder: harder);

/// A boss battle inside the 3D world. [BossFight] keeps the rules; the world
/// only shows what this sends and reports what the child chose.
class WorldBoss {
  WorldBoss(
    this.zoneId, {
    required int level,
    Map<Power, int> powers = const {},
    int rank = 0,
    this.pick = _pick,
  }) : fight = BossFight(
          level: level,
          extraHearts: powers[Power.heart] ?? 0,
          megaHit: 2 + (powers[Power.star] ?? 0),
          rank: rank,
        );

  final String zoneId;
  final BossFight fight;

  /// Tests pass known questions here.
  final BankQuestion Function(
      String zoneId, AdaptiveDifficultyService levels, int harder) pick;

  /// How many levels above the child's own the waiting question is.
  int harder = 0;
  bool _dared = false;

  /// True once the waiting question has had its first miss.
  bool second = false;

  /// The question waiting for an answer, if any.
  BankQuestion? question;
  bool paid = false;
  final _asked = <String>{};

  /// [dare] takes the harder question, if the boss is offering one.
  BankQuestion? ask(AdaptiveDifficultyService levels, {bool dare = false}) {
    if (fight.won || fight.lost) return null;
    if (question != null) return question;
    _dared = dare && fight.dares;
    harder = (fight.rank > 1 ? 1 : 0) + (_dared ? 1 : 0);
    var next = pick(zoneId, levels, harder);
    // Not the same one twice in a battle, unless the bank has no other.
    for (var tries = 0; tries < 8 && _asked.contains(next.question); tries++) {
      next = pick(zoneId, levels, harder);
    }
    _asked.add(next.question);
    second = false;
    return question = next;
  }

  /// Answers the waiting question. The first miss leaves it waiting for a
  /// second go. Null when none is waiting.
  bool? answer(int choice) {
    final waiting = question;
    if (waiting == null) return null;
    final right = choice == waiting.correct;
    if (!right && !second) {
      second = true;
      return false;
    }
    question = null;
    // Right on the second go blocks the hit: no heart lost and no star won.
    if (!right || !second) {
      fight.answer(correct: right, worth: _dared ? 2 : 1);
    }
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
      'maxHealth': fight.maxHealth,
      'rank': fight.rank,
      'bubble': fight.bubble,
      'dares': fight.dares,
      'powerReady': fight.powerReady,
      'canHeal': fight.canHeal,
      'mega': fight.megaHit,
      'won': fight.won,
      'lost': fight.lost,
    };
  }
}
