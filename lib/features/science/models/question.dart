class ScienceQuestion {
  final String id;
  final String skillId;
  final String question;
  final List<String> options;
  final int correctIndex;
  final String? explanation;
  final String? hint;
  final int difficulty; // 1-5
  final String topic;

  const ScienceQuestion({
    required this.id,
    required this.skillId,
    required this.question,
    required this.options,
    required this.correctIndex,
    required this.difficulty,
    required this.topic,
    this.explanation,
    this.hint,
  });

  String get correctAnswer => options[correctIndex];
  bool isCorrect(int selectedIndex) => selectedIndex == correctIndex;
}
