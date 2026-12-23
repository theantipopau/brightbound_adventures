// Contrast, tap size and labels on the screens around the 3D world, measured
// from what is drawn, in light, dark and high contrast at phone size.
import 'dart:async';
import 'dart:io';

import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/main.dart';
import 'package:brightbound_adventures/ui/screens/avatar_creator_screen.dart';
import 'package:brightbound_adventures/ui/screens/parent_dashboard_screen.dart';
import 'package:brightbound_adventures/ui/screens/privacy_screen.dart';
import 'package:brightbound_adventures/ui/screens/profile_stats_screen.dart';
import 'package:brightbound_adventures/ui/screens/settings_screen.dart';
import 'package:brightbound_adventures/ui/screens/shop_screen.dart';
import 'package:brightbound_adventures/ui/screens/zone_detail_screen.dart';
import 'package:brightbound_adventures/ui/themes/index.dart';
import 'package:brightbound_adventures/ui/screens/boss_battle_screen.dart';
import 'package:brightbound_adventures/ui/screens/daily_challenge_screen.dart';
import 'package:brightbound_adventures/ui/screens/mini_games_screen.dart';
import 'package:brightbound_adventures/ui/screens/trophy_room_screen.dart';
import 'package:brightbound_adventures/ui/screens/world_map_screen.dart';
import 'package:brightbound_adventures/ui/widgets/age_picker.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:hive/hive.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

late final AudioManager _audio;

class _Storage extends LocalStorageService {
  @override
  Future<Avatar?> getAvatar() async => Avatar(
        id: 'a1',
        name: 'Sunny',
        baseCharacter: 'fox',
        skinColor: '#F5D6A0',
        outfitId: 'default',
        experiencePoints: 40,
        level: 3,
        createdAt: DateTime(2026),
        lastModified: DateTime(2026),
      );
  @override
  Future<void> saveAvatar(Avatar value) async {}
  @override
  Future<List<Skill>> getAllSkills() async => [];
  @override
  Future<void> saveSkill(Skill skill) async {}
  @override
  List<DailyChallenge> getDailyChallenges(String dateString) => [];
  @override
  Future<void> saveDailyChallenges(
      String dateString, List<DailyChallenge> challenges) async {}
}

/// Fits a page of [size] to the view. A view three times as big draws it as
/// sharply as a phone does; at one to one, small ink measures too pale.
Future<Widget> _app(Widget screen, ThemeData theme,
    {required Size size}) async {
  SharedPreferences.setMockInitialValues(const {});
  final storage = _Storage();
  final avatar = AvatarProvider()..setStorageService(storage);
  await avatar.loadAvatar();
  final skills = SkillProvider(storage);
  await skills.initializeSkills();
  final shop = ShopService(), achievements = AchievementService();
  final streak = StreakService(), levels = AdaptiveDifficultyService();
  await shop.initialize();
  await achievements.initialize();
  await streak.initialize();
  await levels.initialize();
  return MultiProvider(
    providers: [
      Provider<LocalStorageService>.value(value: storage),
      Provider<HapticService>(create: (_) => HapticService()),
      ChangeNotifierProvider.value(value: avatar),
      ChangeNotifierProvider.value(value: skills),
      ChangeNotifierProvider.value(value: shop),
      ChangeNotifierProvider.value(value: achievements),
      ChangeNotifierProvider.value(value: streak),
      ChangeNotifierProvider.value(value: levels),
      // It keeps talking to its player, so it is never thrown away here.
      ChangeNotifierProvider.value(value: _audio),
      ChangeNotifierProvider(
          create: (_) => DailyChallengeService(storage)..initialize()),
      ChangeNotifierProvider(create: (_) => SpacedRepetitionService()),
      ChangeNotifierProvider(create: (_) => QuestSessionHistoryService()),
      ChangeNotifierProvider(create: (_) => ThemeModeService()),
      ChangeNotifierProvider(create: (_) => VisualAccessibilityService()),
      ChangeNotifierProvider(
          create: (_) => RewardTransactionService(
              shop: shop, achievements: achievements, streak: streak)),
    ],
    child: MaterialApp(
      theme: theme,
      home: screen,
      builder: (context, child) => FittedBox(
        child: SizedBox.fromSize(
          size: size,
          child: MediaQuery(
            data: MediaQuery.of(context)
                .copyWith(size: size, disableAnimations: true),
            child: child!,
          ),
        ),
      ),
    ),
  );
}

/// The flat map shrinks its bars on small phones, but never below 44.
AccessibilityGuideline _tapGuide(String screen) =>
    screen == 'flat map' ? iOSTapTargetGuideline : androidTapTargetGuideline;

void main() {
  setUpAll(() async {
    TestWidgetsFlutterBinding.ensureInitialized();
    // There is no sound player in a test, and it says so while it starts.
    await runZonedGuarded(() async {
      _audio = AudioManager();
      await Future<void>.delayed(const Duration(milliseconds: 100));
    }, (_, __) {});
    Hive.init(Directory.systemTemp.createTempSync('bb_access').path);
    await Hive.openBox(PlayerSaves.boxName);
    await Hive.openBox(LocalStorageService.avatarBoxName);
    for (final (family, files) in const [
      ('Fredoka', ['Regular', 'Medium', 'SemiBold']),
      ('Comfortaa', ['Regular', 'Bold']),
    ]) {
      final loader = FontLoader(family);
      for (final f in files) {
        loader.addFont(rootBundle.load('assets/fonts/$family-$f.ttf'));
      }
      await loader.load();
    }
  });

  final themes = {
    'light': AppTheme.lightTheme(),
    'dark': AppTheme.darkTheme(),
    'light, high contrast': highContrastTheme(AppTheme.lightTheme()),
    'dark, high contrast': highContrastTheme(AppTheme.darkTheme()),
  };
  Future<void> press(WidgetTester tester, Finder what) async {
    await tester.tap(what);
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 500));
  }

  Future<void> parentPin(WidgetTester tester) async {
    final sum =
        tester.widget<Text>(find.textContaining('Grown-ups: what is')).data!;
    final n = RegExp(r'\d+').allMatches(sum).map((m) => int.parse(m[0]!));
    for (final d in '${n.first * n.last}48264826'.split('')) {
      await press(tester, find.widgetWithText(InkWell, d));
    }
  }

  // Each screen, and what to press to see the rest of it.
  final screens =
      <String, (Widget Function(), List<Future<void> Function(WidgetTester)>)>{
    'splash': (() => const SplashScreen(), []),
    'hero maker': (
      () => Theme(data: themes['light']!, child: const AvatarCreatorScreen()),
      [
        (t) async {
          await t.enterText(find.byType(TextField), 'Sunny');
          t.widget<AgePicker>(find.byType(AgePicker)).onChanged(8);
          await t.pump(const Duration(milliseconds: 500));
        },
        for (var i = 0; i < 3; i++) (t) => press(t, find.text('Continue')),
      ]
    ),
    'parents': (() => const ParentDashboardScreen(), [parentPin]),
    'privacy': (() => const PrivacyScreen(), []),
    'progress': (() => const ProfileStatsScreen(), []),
    'settings': (() => const SettingsScreen(), []),
    'shop': (
      () => const ShopScreen(),
      [
        for (final i in [1, 2]) (t) => press(t, find.byType(Tab).at(i)),
      ]
    ),
    'zone': (() => ZoneDetailScreen(zone: ZoneCatalog.zones.first), []),
    'flat map': (() => const WorldMapScreen(flat: true), []),
    'daily challenges': (() => const DailyChallengeScreen(), []),
    'trophies': (() => const TrophyRoomScreen(), []),
    'mini games': (() => const MiniGamesScreen(), []),
    'boss': (
      () => const BossBattleScreen(zoneId: 'word_woods'),
      [(t) => press(t, find.text('Start the battle'))]
    ),
  };
  // Pictures drawn as text have no ink to measure.
  final onlyPictures = RegExp(r'label: "[^"\w]+"');

  for (final MapEntry(key: name, value: (screen, steps)) in screens.entries) {
    for (final MapEntry(key: look, value: theme) in themes.entries) {
      testWidgets('$name can be read and tapped in $look', (tester) async {
        // As narrow as phones get, so nothing may overflow.
        // Tall, so the whole page is measured and nothing is cut by its edge.
        final size = const {'flat map', 'splash'}.contains(name)
            ? const Size(390, 655)
            : const Size(320, 5000);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.reset);
        final problems = <String>{};
        for (final (zoom, guides) in [
          (3.0, [textContrastGuideline]),
          (1.0, [_tapGuide(name), labeledTapTargetGuideline]),
        ]) {
          tester.view.physicalSize = size * zoom;
          await tester.pumpWidget(await _app(screen(), theme, size: size));
          await tester.pump(const Duration(milliseconds: 400));
          await tester.pump(const Duration(seconds: 1));
          for (final step in [(_) async {}, ...steps]) {
            await step(tester);
            for (final guide in guides) {
              final result = await guide.evaluate(tester);
              problems.addAll((result.reason ?? '')
                  .split(RegExp(r'\n(?=SemanticsNode)'))
                  .where((p) => p.trim().isNotEmpty)
                  .where((p) => !onlyPictures.hasMatch(p)));
            }
          }
          await tester.pumpWidget(const SizedBox());
          await tester.pump(const Duration(seconds: 3));
        }
        expect(problems, isEmpty, reason: problems.join('\n'));
      });
    }
  }
}
