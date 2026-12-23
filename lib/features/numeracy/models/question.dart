/// Question model for numeracy activities
class NumeracyQuestion {
  final String id;
  final String skillId;
  final String question;
  final List<String> options;
  final int correctIndex;
  final String? hint;
  final String? explanation;
  final int difficulty; // 1-5
  final NumeracyQuestionType type;

  const NumeracyQuestion({
    required this.id,
    required this.skillId,
    required this.question,
    required this.options,
    required this.correctIndex,
    this.hint,
    this.explanation,
    this.difficulty = 1,
    this.type = NumeracyQuestionType.multipleChoice,
  });

  String get correctAnswer => options[correctIndex];

  bool isCorrect(int selectedIndex) => selectedIndex == correctIndex;

  /// Returns the difficulty as a double (0.0-5.0)
  double get difficultyValue => difficulty.toDouble();
}

/// Types of numeracy questions
enum NumeracyQuestionType {
  multipleChoice,
  counting,
  numberLine,
  visualMath,
  patternRecognition,
  dragAndDrop,
  tracing,
}
