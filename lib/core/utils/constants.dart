class Constants {
  // Zone identifiers
  static const String zoneWordWoods = 'word_woods';
  static const String zoneNumberNebula = 'number_nebula';
  static const String zonePuzzlePeaks = 'puzzle_peaks';
  static const String zoneStorysprings = 'story_springs';
  static const String zoneAdventureArena = 'adventure_arena';

  // ACARA Strands
  static const String strandLiteracy = 'literacy';
  static const String strandNumeracy = 'numeracy';
  static const String strandCommunication = 'communication';
  static const String strandLogic = 'logic';
  static const String strandMotor = 'motor';

  // NAPLAN high-difficulty areas (Years 3 & 5)
  static const List<String> naplanHighRiskLiteracy = [
    'homophones',
    'silent_letters',
    'apostrophes',
    'commas',
    'pronoun_reference',
    'verb_tense',
    'inference',
    'main_idea',
  ];

  static const List<String> naplanHighRiskNumeracy = [
    'multi_step_problems',
    'fractions',
    'place_value',
    'time_elapsed',
    'measurements',
    'data_interpretation',
    'pattern_rules',
  ];

  // XP rewards
  static const int xpPerGameSession = 10;
  static const int xpPerSkillMastery = 50;
  static const int xpPerfectScore = 25;

  // Level progression
  static const int xpPerLevel = 100;
  static const int maxLevel = 50;
}
