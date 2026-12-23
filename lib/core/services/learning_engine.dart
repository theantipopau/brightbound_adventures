import 'package:brightbound_adventures/core/models/index.dart';

class DifficultyScaler {
  /// Adjusts difficulty based on performance metrics
  /// Targets 70-80% accuracy as sweet spot
  static int calculateDifficulty({
    required double accuracy,
    required int attempts,
    required int hintsUsed,
    required int currentDifficulty,
  }) {
    // Increase difficulty if performing well
    if (accuracy > 0.85 && hintsUsed == 0 && attempts < 5) {
      return (currentDifficulty + 1).clamp(1, 5);
    }

    // Decrease difficulty if struggling
    if (accuracy < 0.60 || (attempts > 10 && accuracy < 0.70)) {
      return (currentDifficulty - 1).clamp(1, 5);
    }

    // Maintain current level
    return currentDifficulty;
  }
}

class ProgressionEngine {
  /// Updates skill state based on performance
  static Skill updateSkillProgress({
    required Skill skill,
    required double sessionAccuracy,
    required int sessionHints,
  }) {
    final newAttempts = skill.attempts + 1;
    final newAccuracy =
        (skill.accuracy * skill.attempts + sessionAccuracy) / newAttempts;
    final newHints = skill.hintsUsed + sessionHints;

    Skill updated = skill.copyWith(
      accuracy: newAccuracy,
      attempts: newAttempts,
      hintsUsed: newHints,
      lastPracticed: DateTime.now(),
    );

    // Check if state should progress
    final nextState = updated.getNextState();
    if (nextState != updated.state) {
      updated = updated.copyWith(state: nextState);
    }

    // Adjust difficulty
    final newDifficulty = DifficultyScaler.calculateDifficulty(
      accuracy: newAccuracy,
      attempts: newAttempts,
      hintsUsed: newHints,
      currentDifficulty: skill.difficulty,
    );

    return updated.copyWith(difficulty: newDifficulty);
  }

  /// Determines which skills should be available for practice
  static List<Skill> getAvailableSkills(List<Skill> allSkills) {
    return allSkills
        .where((skill) => skill.state != SkillState.mastered)
        .toList();
  }

  /// Selects next skill to practice based on spaced repetition
  static Skill? selectNextSkill(List<Skill> availableSkills) {
    if (availableSkills.isEmpty) return null;

    // Prioritize skills not practiced recently
    availableSkills.sort((a, b) => a.lastPracticed.compareTo(b.lastPracticed));

    return availableSkills.first;
  }
}
