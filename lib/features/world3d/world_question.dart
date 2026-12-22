import 'dart:math';

import 'package:brightbound_adventures/core/models/skill_database.dart';
import 'package:brightbound_adventures/core/utils/number_nebula_generator.dart';
import 'package:brightbound_adventures/core/utils/puzzle_peaks_generator.dart';
import 'package:brightbound_adventures/core/utils/science_question_bank.dart';
import 'package:brightbound_adventures/core/utils/story_springs_generator.dart';
import 'package:brightbound_adventures/core/utils/word_woods_generator.dart';

/// A plain multiple-choice question for the "?" blocks in the 3D world.
typedef WorldQuestion = ({
  String question,
  List<String> options,
  int correct,
  String? hint,
  String? explanation,
});

/// Picks one question from the same banks the zone's own quests use.
/// Returns null when the zone's draw needs pictures or ordering, which a
/// text-only block cannot show.
WorldQuestion? pickWorldQuestion(
  String zoneId, {
  required int Function(String skillId) difficultyFor,
  Random? random,
}) {
  final rng = random ?? Random();
  // Creative Corner and Adventure Arena have no quiz bank of their own.
  const quizZones = [
    'word-woods',
    'number-nebula',
    'story-springs',
    'science-explorers',
    'puzzle-peaks',
  ];
  final zone = [...quizZones, 'math-facts'].contains(zoneId)
      ? zoneId
      : quizZones[rng.nextInt(quizZones.length)];

  final skills = SkillDatabase.getZoneSkills(zone);
  final skill = skills[rng.nextInt(skills.length)];
  final difficulty = difficultyFor(skill.id).clamp(1, 5);

  final List<WorldQuestion> pool = switch (zone) {
    'word-woods' => [
        for (final q in WordWoodsQuestionGenerator.generate(
          skill: skill.name,
          difficulty: difficulty,
        ))
          (
            question: q.question,
            options: q.options,
            correct: q.correctIndex,
            hint: q.hint,
            explanation: q.explanation,
          ),
      ],
    'puzzle-peaks' => [
        for (final q in PuzzlePeaksQuestionGenerator.generate(
          skill: skill.id,
          difficulty: difficulty,
        ))
          if (q.sequenceItems == null && q.imageEmoji == null)
            (
              question: q.question,
              options: q.options,
              correct: q.correctIndex,
              hint: q.hint,
              explanation: q.explanation,
            ),
      ],
    'story-springs' => [
        for (final q in StorySpringsQuestionGenerator.generate(
          skill: skill.id,
          difficulty: difficulty,
        ))
          if (q.storyParts == null &&
              q.sequenceItems == null &&
              q.correctOrder == null &&
              q.imageEmoji == null)
            (
              question: q.question,
              options: q.options,
              correct: q.correctIndex,
              hint: q.hint,
              explanation: q.explanation,
            ),
      ],
    'science-explorers' => [
        for (final q in ScienceQuestionBank.all)
          if (q.difficulty <= difficulty)
            (
              question: q.question,
              options: q.options,
              correct: q.correctIndex,
              hint: q.hint,
              explanation: q.explanation,
            ),
      ],
    _ => [
        for (final q in NumberNebulaQuestionGenerator.generate(
          skill: skill.name,
          difficulty: difficulty,
        ))
          if (q.imageAsset == null)
            (
              question: q.question,
              options: q.options,
              correct: q.correctIndex,
              hint: q.hint,
              explanation: q.explanation,
            ),
      ],
  };
  final usable = [
    for (final q in pool)
      if (q.options.length >= 2 &&
          q.options.length <= 5 &&
          q.options.toSet().length == q.options.length &&
          q.correct >= 0 &&
          q.correct < q.options.length)
        q,
  ];
  return usable.isEmpty ? null : usable[rng.nextInt(usable.length)];
}
