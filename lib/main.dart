import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:brightbound_adventures/ui/widgets/age_picker.dart';
import 'package:provider/provider.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/ui/themes/index.dart';
import 'package:brightbound_adventures/ui/widgets/index.dart';
import 'package:brightbound_adventures/ui/screens/index.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  // Initialize all services via registry
  final registry = ServiceRegistry();
  await registry.initializeAll();

  runApp(
    MultiProvider(
      providers: [
        Provider<LocalStorageService>(create: (_) => registry.storage),
        Provider<SoundEffectsService>(create: (_) => registry.soundEffects),
        ChangeNotifierProvider<AchievementService>.value(
            value: registry.achievements),
        ChangeNotifierProvider<ShopService>.value(value: registry.shop),
        ChangeNotifierProvider<AdaptiveDifficultyService>.value(
            value: registry.adaptiveDifficulty),
        ChangeNotifierProvider<AudioManager>.value(
            value: registry.audioManager),
        ChangeNotifierProvider<CosmeticUnlockService>.value(
            value: registry.cosmeticUnlock),
        ChangeNotifierProvider<StreakService>.value(value: registry.streak),
        ChangeNotifierProvider<AvatarProvider>(
          create: (_) {
            final provider = AvatarProvider();
            provider.setStorageService(registry.storage);
            return provider;
          },
        ),
        ChangeNotifierProvider<SkillProvider>(
          create: (_) => SkillProvider(registry.storage),
          // Lazy initialization: skills will be loaded on first zone entry
        ),
        ChangeNotifierProvider<DailyChallengeService>.value(
            value: registry.dailyChallenge),
        Provider<HapticService>(create: (_) => registry.haptic),
        ChangeNotifierProvider<SpacedRepetitionService>.value(
            value: registry.srs),
        ChangeNotifierProvider<AiQuestionService>.value(
            value: registry.aiQuestions),
        ChangeNotifierProvider<QuestSessionHistoryService>.value(
            value: registry.questSessionHistory),
        ChangeNotifierProvider<ThemeModeService>.value(
            value: registry.themeMode),
        ChangeNotifierProvider<VisualAccessibilityService>.value(
            value: registry.visualAccessibility),
        ChangeNotifierProvider<RewardTransactionService>.value(
            value: registry.rewardTransactions),
      ],
      child: const BrightBoundApp(),
    ),
  );
}

class BrightBoundApp extends StatelessWidget {
  const BrightBoundApp({super.key});

  @override
  Widget build(BuildContext context) {
    return Consumer2<ThemeModeService, VisualAccessibilityService>(
      builder: (context, themeModeService, visualAccessibility, _) {
        final lightTheme = visualAccessibility.highContrast
            ? _highContrastTheme(AppTheme.lightTheme())
            : AppTheme.lightTheme();
        final darkTheme = visualAccessibility.highContrast
            ? _highContrastTheme(AppTheme.darkTheme())
            : AppTheme.darkTheme();
        return MaterialApp(
          title: 'BrightBound Adventures',
          theme: lightTheme,
          darkTheme: darkTheme,
          themeMode: themeModeService.themeMode,
          builder: (context, child) {
            final mediaQuery = MediaQuery.of(context);
            final platformReducedMotion = mediaQuery.disableAnimations ||
                WidgetsBinding.instance.platformDispatcher.accessibilityFeatures
                    .disableAnimations;
            final textScale = visualAccessibility.largeText ? 1.16 : 1.0;
            // Floor of 1.0 is deliberate (never render smaller than the
            // base design, a legibility floor for young readers); the
            // ceiling used to be 1.28, which silently overrode a real
            // platform accessibility setting of up to 200% down to 128% —
            // directly against the product requirement that critical
            // journeys stay usable at 200% text. Raised to 2.0 so a real
            // 200% platform setting is actually honoured; overflow this
            // exposes is being audited and fixed screen-by-screen (see
            // docs/PROMPT_MD_EXECUTION_TRACKER.md, Phase 3).
            final adjustedMediaQuery = mediaQuery.copyWith(
              disableAnimations:
                  platformReducedMotion || visualAccessibility.reduceMotion,
              textScaler: TextScaler.linear(
                (mediaQuery.textScaler.scale(1) * textScale).clamp(1.0, 2.0),
              ),
            );
            return MediaQuery(
              data: adjustedMediaQuery,
              child: ResponsiveWrapper(
                designSize: const Size(1280, 800),
                minWidth: true,
                minHeight: true,
                child: child!,
              ),
            );
          },
          home: const SplashScreen(),
          debugShowCheckedModeBanner: false,
          onGenerateRoute: (settings) {
            final routes = <String, WidgetBuilder>{
              // Always daytime: heroes are chosen against a bright sky.
              '/avatar-creator': (_) =>
                  Theme(data: lightTheme, child: const AvatarCreatorScreen()),
              '/world-map': (_) => const WorldMapScreen(),
              '/world-entry': (_) => const WorldEntryScreen(),
              '/settings': (_) => const SettingsScreen(),
              '/shop': (_) => const ShopScreen(),
              '/profile-stats': (_) => const ProfileStatsScreen(),
              '/parent-dashboard': (_) => const ParentDashboardScreen(),
              '/word-woods': (_) => const ZoneDetailScreen(
                    zoneId: 'word_woods',
                    zoneName: '🌲 Word Woods',
                    zoneDescription:
                        'Explore literacy, reading, and communication skills',
                    zoneColor: AppColors.wordWoodsColor,
                  ),
              '/number-nebula': (_) => const ZoneDetailScreen(
                    zoneId: 'number_nebula',
                    zoneName: '🌌 Number Nebula',
                    zoneDescription:
                        'Master numeracy, maths, and problem solving',
                    zoneColor: AppColors.numberNebulaColor,
                  ),
              '/math-facts': (_) => const ZoneDetailScreen(
                    zoneId: 'math_facts',
                    zoneName: '⚡ Maths Facts',
                    zoneDescription: 'Speed rounds, combos, and fact mastery',
                    zoneColor: AppColors.numberNebulaColor,
                  ),
              '/puzzle-peaks': (_) => const ZoneDetailScreen(
                    zoneId: 'puzzle_peaks',
                    zoneName: '🧠 Puzzle Peaks',
                    zoneDescription:
                        'Challenge your logic, patterns, and reasoning',
                    zoneColor: AppColors.puzzlePeaksColor,
                  ),
              '/story-springs': (_) => const ZoneDetailScreen(
                    zoneId: 'story_springs',
                    zoneName: '📖 Story Springs',
                    zoneDescription:
                        'Create stories, express emotions, develop characters',
                    zoneColor: AppColors.storyspringsColor,
                  ),
              '/adventure-arena': (_) => const ZoneDetailScreen(
                    zoneId: 'adventure_arena',
                    zoneName: '🏟️ Adventure Arena',
                    zoneDescription:
                        'Improve hand-eye coordination and motor skills',
                    zoneColor: AppColors.adventureArenaColor,
                  ),
              '/science-explorers': (_) => const ZoneDetailScreen(
                    zoneId: 'science_explorers',
                    zoneName: '🔬 Science Explorers',
                    zoneDescription: 'Discover the world around you!',
                    zoneColor: Color(0xFF4DB6AC),
                  ),
              '/creative-corner': (_) => const ZoneDetailScreen(
                    zoneId: 'creative_corner',
                    zoneName: '🎨 Creative Corner',
                    zoneDescription: 'Express yourself with art and music',
                    zoneColor: Color(0xFFFFB74D),
                  ),
            };
            final builder = routes[settings.name];
            if (builder != null) {
              return FadeSlidePageRoute(page: Builder(builder: builder));
            }
            return null;
          },
        );
      },
    );
  }

  ThemeData _highContrastTheme(ThemeData theme) {
    final scheme = theme.colorScheme;
    final isDark = theme.brightness == Brightness.dark;
    final adjustedScheme = scheme.copyWith(
      primary: isDark ? const Color(0xFFFFD6E5) : const Color(0xFF9A003F),
      secondary: isDark ? const Color(0xFFD8C8FF) : const Color(0xFF3200A3),
      tertiary: isDark ? const Color(0xFFB9FAFF) : const Color(0xFF006B78),
      surface: isDark ? Colors.black : Colors.white,
      onSurface: isDark ? Colors.white : Colors.black,
      error: isDark ? const Color(0xFFFFB4AB) : const Color(0xFFB00020),
    );

    return theme.copyWith(
      colorScheme: adjustedScheme,
      scaffoldBackgroundColor: isDark ? Colors.black : Colors.white,
      dividerColor: adjustedScheme.onSurface.withValues(alpha: 0.42),
      focusColor: adjustedScheme.tertiary.withValues(alpha: 0.55),
      highlightColor: adjustedScheme.tertiary.withValues(alpha: 0.18),
    );
  }
}

class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen>
    with SingleTickerProviderStateMixin {
  late final _logo = AnimationController(
    duration: const Duration(milliseconds: 700),
    vsync: this,
  );
  bool _startedSplashMusic = false;

  @override
  void initState() {
    super.initState();

    if (WidgetsBinding
        .instance.platformDispatcher.accessibilityFeatures.disableAnimations) {
      _logo.value = 1;
    } else {
      _logo.forward();
    }

    // Best-effort splash audio: silently falls back when no bundled asset exists.
    _startSplashAudio();

    _checkAppState();
  }

  @override
  void dispose() {
    _logo.dispose();
    super.dispose();
  }

  Future<void> _checkAppState() async {
    final startedAt = DateTime.now();

    // Load avatar from storage. _checkAppState is fire-and-forget from
    // initState (not awaited there), so an uncaught exception here would
    // become an unhandled Future error and leave the splash screen showing
    // forever with no way forward for the player. LocalStorageService
    // itself now treats unreadable records as "no avatar" rather than
    // throwing, but this catch is defence-in-depth against any other
    // unexpected startup failure (e.g. storage not ready) reaching the
    // same dead end.
    try {
      await context.read<AvatarProvider>().loadAvatar();
    } catch (e) {
      debugPrint(
          'Startup: failed to load avatar, continuing as new player: $e');
    }

    // Keep the splash long enough to feel intentional, but do not force every
    // returning player to wait three seconds after the app is already ready.
    const minimumSplash = Duration(milliseconds: 900);
    final elapsed = DateTime.now().difference(startedAt);
    if (elapsed < minimumSplash) {
      await Future.delayed(minimumSplash - elapsed);
    }

    if (!mounted) return;

    final avatarProvider = context.read<AvatarProvider>();

    if (!avatarProvider.hasAvatar) {
      // First time user - go to avatar creation
      if (mounted) {
        await _stopSplashAudio();
        if (!mounted) return;
        Navigator.of(context).pushReplacementNamed('/avatar-creator');
      }
    } else {
      // Existing user - go to world map
      if (mounted) {
        await _stopSplashAudio();
        if (!mounted) return;
        await askAgeIfUnknown(context);
        if (!mounted) return;
        Navigator.of(context).pushReplacementNamed('/world-map');
      }
    }
  }

  Future<void> _startSplashAudio() async {
    if (kIsWeb) return;
    if (_startedSplashMusic) return;
    _startedSplashMusic = true;
    await context.read<AudioManager>().playSplashMusic();
  }

  Future<void> _stopSplashAudio() async {
    if (!_startedSplashMusic) return;
    await context.read<AudioManager>().stopMusic();
    _startedSplashMusic = false;
  }

  @override
  Widget build(BuildContext context) {
    // The same sky as the page that shows while the game downloads.
    const ink = Color(0xFF2B1C50);
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [Color(0xFF6EC3F4), Color(0xFFD8F2FF)],
          ),
        ),
        child: Stack(
          alignment: Alignment.center,
          children: [
            // Laid out but never shown: starts the colour emoji download now, so
            // the map does not open with empty boxes.
            const Offstage(
                child: Text('🌲🌌🔢📖🔬🎨🧠🏟️⭐🔒🐻🎯🎮🛍️🏆🌏▶️💡✨')),
            SafeArea(
              minimum: const EdgeInsets.all(24),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Flexible(
                    child: ScaleTransition(
                      scale: Tween(begin: 0.8, end: 1.0).animate(
                        CurvedAnimation(
                            parent: _logo, curve: Curves.easeOutBack),
                      ),
                      child: Image.asset(
                        'assets/images/logo.webp',
                        width: 340,
                        semanticLabel: 'BrightBound Adventures',
                      ),
                    ),
                  ),
                  const SizedBox(height: 28),
                  const SizedBox(
                    width: 220,
                    child: LinearProgressIndicator(
                      backgroundColor: Colors.white,
                      color: Color(0xFFFFB800),
                      minHeight: 12,
                      borderRadius: BorderRadius.all(Radius.circular(6)),
                    ),
                  ),
                  const SizedBox(height: 12),
                  const Text(
                    'Loading your adventure',
                    style: TextStyle(
                      color: ink,
                      fontSize: 18,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
