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
