import 'package:brightbound_adventures/features/world3d/world_finds.dart';
import 'package:brightbound_adventures/ui/screens/parent_dashboard_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  testWidgets('a parent can change the rest time on a small phone',
      (tester) async {
    SharedPreferences.setMockInitialValues({});
    tester.view.physicalSize = const Size(320, 568);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(const MaterialApp(
        home: Scaffold(body: SingleChildScrollView(child: RestPicker()))));
    await tester.pumpAndSettle();
    ChoiceChip chip(String label) => tester.widget(
        find.ancestor(of: find.text(label), matching: find.byType(ChoiceChip)));
    expect(chip('30 minutes').selected, isTrue);
    await tester.tap(find.text('Off'));
    await tester.pumpAndSettle();
    expect(chip('Off').selected, isTrue);
    expect(await restMinutes(), 0);
    expect(tester.takeException(), isNull);
  });
}
