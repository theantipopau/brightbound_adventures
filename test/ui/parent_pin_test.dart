import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/ui/screens/parent_dashboard_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  Future<void> open(WidgetTester tester) async {
    tester.view
      ..physicalSize = const Size(500, 1000)
      ..devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AdaptiveDifficultyService()),
      ],
      child: const MaterialApp(home: ParentDashboardScreen()),
    ));
    await tester.pump();
  }

  Future<void> type(WidgetTester tester, String digits) async {
    for (final d in digits.split('')) {
      // The pad is the last match; the grown-up check shows digits as typed.
      await tester.tap(find.widgetWithText(InkWell, d));
      await tester.pump();
    }
    await tester.pump(const Duration(milliseconds: 250));
  }

  String gate(WidgetTester tester) {
    final text =
        tester.widget<Text>(find.textContaining('Grown-ups: what is')).data!;
    final n = RegExp(r'\d+').allMatches(text).map((m) => int.parse(m[0]!));
    return '${n.first * n.last}';
  }

  testWidgets('there is no default PIN, and a new one must match', (t) async {
    SharedPreferences.setMockInitialValues({});
    await open(t);
    await type(t, '111');
    expect(find.textContaining('Grown-ups'), findsOneWidget);
    await type(t, gate(t));
    expect(find.text('Choose a 4-digit PIN'), findsOneWidget);
    await type(t, '4826');
    await type(t, '4827');
    expect(find.text('Choose a 4-digit PIN'), findsOneWidget);
    expect(
        (await SharedPreferences.getInstance()).getString('parentPin'), isNull);
  });

  testWidgets('a saved PIN still works and can be reset', (t) async {
    SharedPreferences.setMockInitialValues({'parentPin': '4826'});
    await open(t);
    expect(find.text('Enter your parent PIN'), findsOneWidget);
    await type(t, '1234');
    expect(find.text('Enter your parent PIN'), findsOneWidget);
    await t.tap(find.text('Forgot PIN?'));
    await t.pump();
    await type(t, gate(t));
    expect(find.text('Choose a 4-digit PIN'), findsOneWidget);
  });
}
