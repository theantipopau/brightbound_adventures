/// Question models for Puzzle Peaks logic and reasoning activities
class LogicQuestion {
  final String id;
  final String skillId;
  final String question;
  final List<String> options;
  final int correctIndex;
  final String? hint;
  final String? explanation;
  final int difficulty;
  final LogicQuestionType type;
  final String? imageEmoji;
  final List<String>? sequenceItems; // For pattern/sequence questions

  const LogicQuestion({
    required this.id,
    required this.skillId,
    required this.question,
    required this.options,
    required this.correctIndex,
    this.hint,
    this.explanation,
    this.difficulty = 1,
    this.type = LogicQuestionType.multipleChoice,
    this.imageEmoji,
    this.sequenceItems,
  });

  String get correctAnswer => options[correctIndex];
  bool isCorrect(int selectedIndex) => selectedIndex == correctIndex;
}

enum LogicQuestionType {
  multipleChoice,
  patternCompletion,
  shapeMatching,
  spatialReasoning,
  logicPuzzle,
}
