import 'dart:math';

import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/features/world_map/services/recommendation_service.dart';

/// One quest played inside the 3D world: five questions, each hidden behind a
/// lost letter on the island. The world puts the letters out one at a time, so
/// there is always one next place to go.
///
/// ponytail: lives as long as the world screen, so closing the app ends it.
/// Save it if children lose quests that way.
class WorldQuest {
  WorldQuest({
    required this.zone,
    required this.skill,
    required this.questions,
    this.returning = const {},
    this.turn = 0,
  }) : assert(questions.isNotEmpty);

  static const length = 5;

  /// The words each island's letters spell, one for each thing there is to
  /// mend (see `sites.js`). Adventure Arena teaches movement,
  /// which questions cannot practise, so it has none.
  static const words = {
    'word-woods': ['BRAVE', 'SHINE', 'STORY'],
    'number-nebula': ['STARS', 'ORBIT', 'ROVER'],
    'math-facts': ['COUNT', 'TRAIN', 'MUSIC'],
    'story-springs': ['TALES', 'STAGE', 'WAVES'],
    'science-explorers': ['SPARK', 'POWER', 'BONES'],
    'creative-corner': ['PAINT', 'BLOOM', 'CRAFT'],
    'puzzle-peaks': ['LOGIC', 'SOLVE', 'GEARS'],
  };

  /// Picks the skill the child needs next, as the zone page would.
  static WorldQuest? start(
    ZoneData zone, {
    required List<Skill> skills,
    required AdaptiveDifficultyService levels,
    List<QuestSessionSummary> recentSessions = const [],
    Set<String> dueSkillIds = const {},
    List<String> practised = const [],
    int turn = 0,
    Random? random,
  }) {
    final taught = skills.where((s) => skillTopics.containsKey(s.id)).toList();
    if (!words.containsKey(zone.id) || taught.isEmpty) return null;
    final next = const RecommendationService().recommend(
      zoneId: zone.skillZoneId,
      zoneName: zone.name,
      zoneSkills: taught,
      recentSessions: recentSessions,
      dueSkillIds: dueSkillIds,
      // So a quest that went well leads on to something else.
      justCompletedSkillId: recentSessions
          .where((s) => taught.any((t) => t.id == s.skillId))
          .firstOrNull
          ?.skillId,
    );
    // No skill id means "try the boss"; a quest still needs a skill.
    final skill = taught.firstWhere(
      (s) => s.id == next.skillId,
      orElse: () => taught.reduce((a, b) => b.accuracy < a.accuracy ? b : a),
    );
    // Two older skills come first, as a warm-up. They share the
    // quest's subject, so its score still says how hard that subject should
    // be. A reading quest is one whole text and stays in one piece.
    final subject = subjectOfSkill(skill.id);
    final old = [
      if (topicsFor(skill.id).every((t) => subjectOf(t) != 'reading'))
        ...practised
            .where((id) =>
                id != skill.id &&
                skillTopics.containsKey(id) &&
                subjectOfSkill(id) == subject)
            .take(2),
    ];
    final questions = levels
        .questionsFor(skill.id, count: length - old.length, random: random)
        .take(length - old.length)
        .toList();
    final returning = <int, String>{};
    for (final (i, id) in old.indexed) {
      questions.insert(
          i,
          levels
              .questionsFor(id, count: 1, singles: true, random: random)
              .single);
      returning[i] = id;
    }
    return WorldQuest(
        zone: zone,
        skill: skill,
        questions: questions,
        returning: returning,
        turn: turn % 3);
  }

  final ZoneData zone;
  final Skill skill;
  final List<BankQuestion> questions;

  /// Which questions practise an older skill, and which skill.
  final Map<int, String> returning;

  /// Which of the island's three things this quest mends.
  final int turn;
  final startedAt = DateTime.now();
  late final sessionId =
      'world_${skill.id}_${startedAt.microsecondsSinceEpoch}';

  /// What the sky path needs, when this quest can be played as a run.
  Map<String, Object>? run;

  /// Which letters are home, in the order they were found.
  final List<int> found = [];
  final _firstTries = <bool>[];
  int hintsUsed = 0;

  bool get done => found.length == questions.length;
  BankQuestion? get current => done ? null : questions[found.length];
  String? get currentSkillId =>
      done ? null : returning[found.length] ?? skill.id;
  bool get currentReturns => returning.containsKey(found.length);

  /// How each older skill went, once the quest is done.
  Map<String, bool> get recalled =>
      {for (final e in returning.entries) e.value: _firstTries[e.key]};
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
        'word': words[zone.id]![turn],
        'turn': turn,
        'found': found,
        'run': run,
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
