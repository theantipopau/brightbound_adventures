import 'dart:math';

import 'package:brightbound_adventures/core/models/skill_database.dart';
import 'package:brightbound_adventures/core/services/adaptive_difficulty_service.dart';

/// Picks one short question for a boss or a "?" block, from the bank the
/// zone's own quests use and at the child's level,
/// or [harder] levels above it.
BankQuestion pickWorldQuestion(
  String zoneId,
  AdaptiveDifficultyService levels, {
  Random? random,
  int harder = 0,
}) {
  final skills = SkillDatabase.getZoneSkills(zoneId);
  final skill = skills[(random ?? Random()).nextInt(skills.length)];
  return levels
      .questionsFor(skill.id,
          count: 1, singles: true, random: random, harder: harder)
      .single;
}

/// The question in a "?" block, and the skill it goes back to if the child
/// missed one like it before. Half the time something new comes first, so
/// tricky skills are spread out.
(BankQuestion, String?) pickBlockQuestion(
    String zoneId, AdaptiveDifficultyService levels,
    {Random? random}) {
  final r = random ?? Random(), owed = levels.toTryAgain.firstOrNull;
  if (owed == null || r.nextBool()) {
    return (pickWorldQuestion(zoneId, levels, random: r), null);
  }
  final q =
      levels.questionsFor(owed, count: 1, singles: true, random: r).single;
  return (q, owed);
}
