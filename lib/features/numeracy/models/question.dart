/// Question model for numeracy activities
///
/// Enhanced with support for curriculum metadata (ACARA, NAPLAN, Bloom's taxonomy)
/// via optional metadata field for Phase 7+ integration.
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
  final String? imageAsset; // Optional visual for the question
  final dynamic
      metadata; // QuestionMetadata (optional for backwards compatibility)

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
    this.imageAsset,
    this.metadata,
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
