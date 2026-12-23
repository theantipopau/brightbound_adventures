import 'dart:math';

/// Daily challenge system that provides a rotating set of activities
class DailyChallenge {
  final String id;
  final String title;
  final String description;
  final String zoneId;
  final String skillId;
  final int targetScore;
  final String emoji;
  final DateTime date;
  final bool isCompleted;
  final int currentProgress;

  const DailyChallenge({
    required this.id,
    required this.title,
    required this.description,
    required this.zoneId,
    required this.skillId,
    required this.targetScore,
    required this.emoji,
    required this.date,
    this.isCompleted = false,
    this.currentProgress = 0,
  });

  double get progressPercent => (currentProgress / targetScore).clamp(0.0, 1.0);

  DailyChallenge copyWith({
    String? id,
    String? title,
    String? description,
    String? zoneId,
    String? skillId,
    int? targetScore,
    String? emoji,
    DateTime? date,
    bool? isCompleted,
    int? currentProgress,
  }) {
    return DailyChallenge(
      id: id ?? this.id,
      title: title ?? this.title,
      description: description ?? this.description,
      zoneId: zoneId ?? this.zoneId,
      skillId: skillId ?? this.skillId,
      targetScore: targetScore ?? this.targetScore,
      emoji: emoji ?? this.emoji,
      date: date ?? this.date,
      isCompleted: isCompleted ?? this.isCompleted,
      currentProgress: currentProgress ?? this.currentProgress,
    );
  }

  /// Serialize to JSON
  Map<String, dynamic> toJson() => {
        'id': id,
        'title': title,
        'description': description,
        'zoneId': zoneId,
        'skillId': skillId,
        'targetScore': targetScore,
        'emoji': emoji,
        'date': date.toIso8601String(),
        'isCompleted': isCompleted,
        'currentProgress': currentProgress,
      };

  /// Deserialize from JSON
  static DailyChallenge fromJson(Map<String, dynamic> json) {
    return DailyChallenge(
      id: json['id'] as String,
      title: json['title'] as String,
      description: json['description'] as String,
      zoneId: json['zoneId'] as String,
      skillId: json['skillId'] as String,
      targetScore: json['targetScore'] as int,
      emoji: json['emoji'] as String,
      date: DateTime.parse(json['date'] as String),
      isCompleted: json['isCompleted'] as bool? ?? false,
      currentProgress: json['currentProgress'] as int? ?? 0,
    );
  }
}

class DailyChallengeGenerator {
  /// Challenge templates for each zone
  static const List<Map<String, dynamic>> _challengeTemplates = [
    // Word Woods challenges
    {
      'zone': 'word_woods',
      'titles': [
        'Word Warrior',
        'Spelling Champion',
        'Reading Rocket',
        'Grammar Guardian',
      ],
      'descriptions': ['Get {count} questions right'],
      'emoji': '📚',
      'skillIds': [
        'skill_homophones',
        'skill_apostrophes',
        'skill_comma_usage',
        'skill_letter_recognition',
      ],
    },
    // Number Nebula challenges
    {
      'zone': 'number_nebula',
      'titles': [
        'Maths Master',
        'Number Ninja',
        'Calculation Champion',
        'Fraction Friend',
      ],
      'descriptions': ['Get {count} questions right'],
      'emoji': '🔢',
      'skillIds': [
        'skill_addition',
        'skill_fractions',
        'skill_multi_step',
        'skill_place_value',
      ],
    },
    // Story Springs challenges
    {
      'zone': 'story_springs',
      'titles': [
        'Story Star',
        'Tale Teller',
        'Narrative Navigator',
        'Character Creator',
      ],
      'descriptions': ['Get {count} questions right'],
      'emoji': '📖',
      'skillIds': [
        'skill_story_sequencing',
        'skill_emotion_recognition',
        'skill_character_development',
        'skill_plot_structure',
      ],
    },
    // Puzzle Peaks challenges
    {
      'zone': 'puzzle_peaks',
      'titles': [
        'Puzzle Pro',
        'Logic Legend',
        'Pattern Finder',
        'Brain Builder',
      ],
      'descriptions': ['Get {count} questions right'],
      'emoji': '🧩',
      'skillIds': [
        'skill_pattern_recognition',
        'skill_shape_matching',
        'skill_spatial_reasoning',
        'skill_logic_puzzles',
      ],
    },
  ];

  /// Generate today's challenges (3 challenges, one easy, one medium, one hard)
  static List<DailyChallenge> generateDailyChallenges(DateTime date) {
    final seed = date.year * 10000 + date.month * 100 + date.day;
    final random = Random(seed); // Deterministic for same day

    final challenges = <DailyChallenge>[];

    // Generate 3 challenges from different zones
    final shuffledTemplates = List.from(_challengeTemplates)..shuffle(random);

    for (var i = 0; i < 3 && i < shuffledTemplates.length; i++) {
      final template = shuffledTemplates[i];
      final difficulty = i; // 0=easy, 1=medium, 2=hard

      final titles = template['titles'] as List;
      final descriptions = template['descriptions'] as List;
      final skillIds = template['skillIds'] as List;

      final targetScore = switch (difficulty) {
        0 => 3,
        1 => 5,
        _ => 7,
      };

      final description =
          (descriptions[random.nextInt(descriptions.length)] as String)
              .replaceAll('{count}', targetScore.toString());

      challenges.add(DailyChallenge(
        id: 'daily_${date.toIso8601String()}_$i',
        title: titles[random.nextInt(titles.length)],
        description: description,
        zoneId: template['zone'] as String,
        skillId: skillIds[random.nextInt(skillIds.length)] as String,
        targetScore: targetScore,
        emoji: template['emoji'] as String,
        date: date,
      ));
    }

    return challenges;
  }
}
