import 'package:brightbound_adventures/core/services/index.dart';

/// Centralized service initialization and access.
class ServiceRegistry {
  static final _instance = ServiceRegistry._internal();

  factory ServiceRegistry() => _instance;

  ServiceRegistry._internal();

  late LocalStorageService _storage;
  late AchievementService _achievements;
  late ShopService _shop;
  late AdaptiveDifficultyService _adaptiveDifficulty;
  late AudioManager _audioManager;
  late StreakService _streak;
  late SoundEffectsService _soundEffects;
  late DailyChallengeService _dailyChallenge;
  late HapticService _haptic;
  late SpacedRepetitionService _srs;
  late QuestionFreshnessService _questionFreshness;
  late QuestSessionHistoryService _questSessionHistory;
  late ThemeModeService _themeMode;
  late VisualAccessibilityService _visualAccessibility;
  late RewardTransactionService _rewardTransactions;

  LocalStorageService get storage => _storage;
  AchievementService get achievements => _achievements;
  ShopService get shop => _shop;
  AdaptiveDifficultyService get adaptiveDifficulty => _adaptiveDifficulty;
  AudioManager get audioManager => _audioManager;
  StreakService get streak => _streak;
  SoundEffectsService get soundEffects => _soundEffects;
  DailyChallengeService get dailyChallenge => _dailyChallenge;
  HapticService get haptic => _haptic;
  SpacedRepetitionService get srs => _srs;
  QuestionFreshnessService get questionFreshness => _questionFreshness;
  QuestSessionHistoryService get questSessionHistory => _questSessionHistory;
  ThemeModeService get themeMode => _themeMode;
  VisualAccessibilityService get visualAccessibility => _visualAccessibility;
  RewardTransactionService get rewardTransactions => _rewardTransactions;

  /// Starts again with whichever child's game is now on the device.
  Future<void> reload() async {
    await _audioManager.stopMusic();
    await initializeAll();
    gameLoads.value++;
  }

  Future<void> initializeAll() async {
    _storage = LocalStorageService();
    await _storage.initializeHive();
    await PlayerSaves.finishSwitch();

    _achievements = AchievementService();
    await _achievements.initialize();

    _shop = ShopService();
    await _shop.initialize();

    _adaptiveDifficulty = AdaptiveDifficultyService();
    await _adaptiveDifficulty.initialize();

    _audioManager = AudioManager();
    await _audioManager.initialize();

    _streak = StreakService();
    await _streak.initialize();

    _soundEffects = SoundEffectsService();
    await _soundEffects.initialize();

    _dailyChallenge = DailyChallengeService(_storage);
    await _dailyChallenge.initialize();

    _haptic = HapticService();

    _srs = SpacedRepetitionService();
    await _srs.initialize();

    _questionFreshness = QuestionFreshnessService();
    await _questionFreshness.initialize();

    _questSessionHistory = QuestSessionHistoryService();
    await _questSessionHistory.initialize();

    _themeMode = ThemeModeService();
    await _themeMode.initialize();

    _visualAccessibility = VisualAccessibilityService();
    await _visualAccessibility.initialize();

    _rewardTransactions = RewardTransactionService(
      shop: _shop,
      achievements: _achievements,
      streak: _streak,
    );
  }
}
