import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/ui/screens/daily_challenge_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';

class _Daily extends Fake with ChangeNotifier implements DailyChallengeService {
  @override
  int get todaysCompletionCount => 0;

  @override
  List<DailyChallenge> get todaysChallenges => [
        for (final z in ['word_woods', 'puzzle_peaks'])
          DailyChallenge(
            id: z,
            title: z,
            description: '',
            zoneId: z,
            skillId: '',
            targetScore: 3,
            emoji: '',
            date: DateTime(2026),
          ),
      ];
}

class _NoStars extends Fake with ChangeNotifier implements SkillProvider {
  @override
  int get worldStars => 0;

  @override
  SkillProgressionStats getProgressionStats() => SkillProgressionStats(
        totalSkills: 0,
        notStarted: 0,
        introduced: 0,
        practising: 0,
        mastered: 0,
        averageAccuracy: 0,
      );
}

void main() {
  testWidgets('a challenge opens its island only once it is unlocked',
      (tester) async {
    final went = <String?>[];
    await tester.pumpWidget(MultiProvider(
      providers: [
        ChangeNotifierProvider<DailyChallengeService>(create: (_) => _Daily()),
        ChangeNotifierProvider<SkillProvider>(create: (_) => _NoStars()),
      ],
      child: MaterialApp(
        home: const DailyChallengeScreen(),
        onGenerateRoute: (s) {
          went.add(s.name);
          return MaterialPageRoute<void>(builder: (_) => const SizedBox());
        },
      ),
    ));
    await tester.tap(find.text('puzzle_peaks'));
    await tester.pump();
    expect(went, isEmpty);
    expect(find.textContaining('still locked'), findsOneWidget);
    await tester.tap(find.text('word_woods'));
    await tester.pumpAndSettle();
    expect(went, ['/word-woods']);
  });
}
