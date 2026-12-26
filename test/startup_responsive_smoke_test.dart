import 'dart:io';

import 'package:hive/hive.dart';
import 'package:brightbound_adventures/core/services/avatar_provider.dart';
import 'package:brightbound_adventures/core/services/audio_manager.dart';
import 'package:brightbound_adventures/main.dart';
import 'package:brightbound_adventures/ui/screens/avatar_creator_screen.dart';
import 'package:brightbound_adventures/ui/themes/app_theme.dart';
import 'package:brightbound_adventures/ui/widgets/age_picker.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';

void main() {
  setUpAll(() => Hive.init(Directory.systemTemp.createTempSync('maker').path));
  final viewportCases = <Size>[
    const Size(390, 844),
    const Size(768, 1024),
    const Size(1366, 768),
  ];

  Future<void> pumpResponsiveShell(
    WidgetTester tester,
    Widget child, {
    Size size = const Size(390, 844),
    bool withAvatarProvider = true,
    bool withAppProviders = false,
    TextScaler textScaler = TextScaler.noScaling,
  }) async {
    tester.view.devicePixelRatio = 1;
    tester.view.physicalSize = size;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    Widget content = MediaQuery(
      data: MediaQueryData(
        size: size,
        disableAnimations: true,
        textScaler: textScaler,
      ),
      child: child,
    );

    if (withAppProviders) {
      content = MultiProvider(
        providers: [
          ChangeNotifierProvider<AudioManager>.value(value: AudioManager()),
          ChangeNotifierProvider<AvatarProvider>(
            create: (_) => _SmokeTestAvatarProvider(),
          ),
        ],
        child: content,
      );
    } else if (withAvatarProvider) {
      content = ChangeNotifierProvider<AvatarProvider>(
        create: (_) => _SmokeTestAvatarProvider(),
        child: content,
      );
    }

    await tester.pumpWidget(
      MaterialApp(
        routes: {
          '/world-map': (_) => const Scaffold(body: Text('World map loaded')),
          '/avatar-creator': (_) => const Scaffold(body: Text('Avatar route')),
        },
        home: content,
      ),
    );
    await tester.pump(const Duration(milliseconds: 120));
  }

  // The space a phone browser leaves between its own bars.
  for (final size in const [Size(390, 655), Size(375, 553), Size(320, 568)]) {
    testWidgets('name and age fit without scrolling at ${size.width}',
        (tester) async {
      // The test font is much wider than the real ones.
      await tester.runAsync(() async {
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
      await pumpResponsiveShell(
        tester,
        Theme(data: AppTheme.lightTheme(), child: const AvatarCreatorScreen()),
        size: size,
      );
      final page = find
          .ancestor(
              of: find.byType(AgePicker), matching: find.byType(Scrollable))
          .first;
      final position = tester.state<ScrollableState>(page).position;
      expect(position.maxScrollExtent, 0);
      expect(tester.takeException(), isNull);
      await tester.pumpWidget(const SizedBox.shrink());
    });
  }

  for (final size in const [Size(320, 568), Size(390, 655), Size(1366, 768)]) {
    for (final scale in const [1.0, 2.0]) {
      testWidgets('every step of the hero maker fits $size @$scale',
          (tester) async {
        await pumpResponsiveShell(
          tester,
          Theme(
              data: AppTheme.lightTheme(), child: const AvatarCreatorScreen()),
          size: size,
          textScaler: TextScaler.linear(scale),
        );
        await tester.enterText(find.byType(TextField), 'Sunny');
        tester.widget<AgePicker>(find.byType(AgePicker)).onChanged(8);
        await tester.pump();
        for (final title in ['Hero', 'Style', 'Life']) {
          await tester.tap(find.text('Continue'));
          await tester.pump();
          await tester.pump(const Duration(milliseconds: 400));
          expect(find.textContaining(title), findsWidgets);
          expect(find.byTooltip('Surprise me'), findsOneWidget);
          expect(tester.takeException(), isNull);
        }
        await tester.ensureVisible(find.text('Bunny hops'));
        await tester.pump();
        await tester.tap(find.text('Bunny hops'));
        await tester.pump();
        expect(
            tester
                .widget<ChoiceChip>(
                    find.widgetWithText(ChoiceChip, 'Bunny hops'))
                .selected,
            isTrue);
        await tester.pumpWidget(const SizedBox.shrink());
      });
    }
  }

  for (final size in viewportCases) {
    testWidgets('splash renders at ${size.width}x${size.height}',
        (tester) async {
      await pumpResponsiveShell(
        tester,
        const SplashScreen(),
        size: size,
        withAppProviders: true,
      );

      expect(find.text('Loading your adventure'), findsOneWidget);
      expect(tester.takeException(), isNull);
      await tester.pump(const Duration(milliseconds: 1100));
      await tester.pumpWidget(const SizedBox.shrink());
    });

    testWidgets('avatar creator renders at ${size.width}x${size.height}',
        (tester) async {
      await pumpResponsiveShell(
        tester,
        const AvatarCreatorScreen(),
        size: size,
      );

      expect(find.textContaining('Welcome'), findsWidgets);
      expect(find.byTooltip('Surprise me'), findsOneWidget);
      await tester.pumpWidget(const SizedBox.shrink());
    });

    testWidgets(
        'avatar creator renders without overflow at ${size.width}x${size.height} @200% text',
        (tester) async {
      await pumpResponsiveShell(
        tester,
        const AvatarCreatorScreen(),
        size: size,
        textScaler: const TextScaler.linear(2.0),
      );

      expect(find.textContaining('Welcome'), findsWidgets);
      expect(tester.takeException(), isNull);
      await tester.pumpWidget(const SizedBox.shrink());
    });
  }
}

class _SmokeTestAvatarProvider extends AvatarProvider {
  @override
  bool get hasAvatar => true;

  @override
  Future<void> loadAvatar() async {}
}
