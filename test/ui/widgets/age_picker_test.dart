import 'package:brightbound_adventures/core/services/adaptive_difficulty_service.dart';
import 'package:brightbound_adventures/ui/widgets/age_picker.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  testWidgets('a returning player is asked their age once', (tester) async {
    SharedPreferences.setMockInitialValues({});
    tester.view
      ..physicalSize = const Size(320, 568)
      ..devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final levels = AdaptiveDifficultyService();
    late BuildContext context;
    await tester.pumpWidget(
      ChangeNotifierProvider.value(
        value: levels,
        child: MaterialApp(
          home: Builder(builder: (c) {
            context = c;
            return const Scaffold();
          }),
        ),
      ),
    );

    askAgeIfUnknown(context);
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('11'));
    await tester.tap(find.text('11'));
    await tester.pumpAndSettle();
    expect(levels.age, 11);
    expect(levels.levelOf('reading'), 5, reason: 'the start of Year 7');

    askAgeIfUnknown(context);
    await tester.pumpAndSettle();
    expect(find.text('How old are you?'), findsNothing);
  });
}
