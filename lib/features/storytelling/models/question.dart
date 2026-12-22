/// Question and story models for Story Springs activities
class StoryQuestion {
  final String id;
  final String skillId;
  final String question;
  final List<String> options;
  final int correctIndex;
  final String? hint;
  final String? explanation;
  final int difficulty;
  final StoryQuestionType type;
  final String? imageEmoji;
  final List<String>? storyParts; // For sequencing
  final List<String>? sequenceItems;
  final List<int>? correctOrder;

  const StoryQuestion({
    required this.id,
    required this.skillId,
    required this.question,
    required this.options,
    required this.correctIndex,
    this.hint,
    this.explanation,
    this.difficulty = 1,
    this.type = StoryQuestionType.multipleChoice,
    this.imageEmoji,
    this.storyParts,
    this.sequenceItems,
    this.correctOrder,
  });

  String get correctAnswer {
    if (type == StoryQuestionType.sequencing &&
        sequenceItems != null &&
        correctOrder != null) {
      return correctOrder!.map((index) => sequenceItems![index]).join(' -> ');
    }
    return options[correctIndex];
  }

  bool isCorrect(int selectedIndex) => selectedIndex == correctIndex;
}

enum StoryQuestionType {
  multipleChoice,
  sequencing,
  emotionMatch,
  fillInBlank,
  storyBuilder,
}
