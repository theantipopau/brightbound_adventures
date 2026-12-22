import 'dart:math';

import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/features/world_map/services/recommendation_service.dart';

/// One quest played inside the 3D world: five questions, each hidden behind a
/// lost letter on the island. The letters can be found in any order; the
/// questions stay in theirs, because a reading text builds up.
///
/// ponytail: lives as long as the world screen, so closing the app ends it.
/// Save it if children lose quests that way.
class WorldQuest {
  WorldQuest({required this.zone, required this.skill, required this.questions})
      : assert(questions.isNotEmpty);

  static const length = 5;

  /// The word each island's letters spell. Adventure Arena teaches movement,
  /// which questions cannot practise, so it has none.
  static const words = {
    'word-woods': 'BRAVE',
    'number-nebula': 'STARS',
    'math-facts': 'COUNT',
    'story-springs': 'TALES',
    'science-explorers': 'SPARK',
    'creative-corner': 'PAINT',
    'puzzle-peaks': 'LOGIC',
  };

  /// Picks the skill the child needs next, as the zone page would.
  static WorldQuest? start(
    ZoneData zone, {
    required List<Skill> skills,
    required AdaptiveDifficultyService levels,
    List<QuestSessionSummary> recentSessions = const [],
    Set<String> dueSkillIds = const {},
    Random? random,
  }) {
    final taught = skills.where((s) => skillTopics.containsKey(s.id)).toList();
    var open = taught.where((s) => s.state != SkillState.locked).toList();
    // An open island always has a quest, even before its skills are open.
    if (open.isEmpty) open = taught.take(1).toList();
    if (!words.containsKey(zone.id) || open.isEmpty) return null;
    final next = const RecommendationService().recommend(
      zoneId: zone.skillZoneId,
      zoneName: zone.name,
      zoneSkills: open,
      recentSessions: recentSessions,
      dueSkillIds: dueSkillIds,
    );
    // No skill id means "try the boss"; a quest still needs a skill.
    final skill = open.firstWhere(
      (s) => s.id == next.skillId,
      orElse: () => open.reduce((a, b) => b.accuracy < a.accuracy ? b : a),
    );
    return WorldQuest(
      zone: zone,
      skill: skill,
      questions: levels
          .questionsFor(skill.id, count: length, random: random)
          .take(length)
          .toList(),
    );
  }

  final ZoneData zone;
  final Skill skill;
  final List<BankQuestion> questions;
  final startedAt = DateTime.now();
  late final sessionId =
      'world_${skill.id}_${startedAt.microsecondsSinceEpoch}';

  /// Which letters are home, in the order they were found.
  final List<int> found = [];
  final _firstTries = <bool>[];
  int hintsUsed = 0;

  bool get done => found.length == questions.length;
  BankQuestion? get current => done ? null : questions[found.length];
  int get correct => _firstTries.where((right) => right).length;
  double get accuracy => correct / questions.length;

  /// Only the first try at a question counts towards the score.
  void answer({required bool right}) {
    if (_firstTries.length == found.length && !done) _firstTries.add(right);
  }

  /// Brings [letter] home. False if it was already, or nobody has answered.
  bool collect(int letter) {
    if (letter < 0 || letter >= questions.length) return false;
    if (found.contains(letter) || _firstTries.length <= found.length) {
      return false;
    }
    found.add(letter);
    return true;
  }

  Map<String, Object?> toMessage() => {
        'zone': zone.id,
        'skill': skill.name,
        'goal': skill.description,
        'word': words[zone.id],
        'found': found,
      };

  QuestSessionSummary summary(int difficulty) => QuestSessionSummary(
        id: sessionId,
        zoneId: zone.id,
        skillId: skill.id,
        skillName: skill.name,
        mode: 'world',
        startedAt: startedAt,
        endedAt: DateTime.now(),
        totalQuestions: questions.length,
        correctAnswers: correct,
        score: correct * 10,
        hintsUsed: hintsUsed,
        difficulty: difficulty,
        forced: false,
        questionIds: [for (final q in questions) q.id],
      );
}
