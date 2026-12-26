import 'dart:async';

import 'package:brightbound_adventures/ui/widgets/offline_tools.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets(
      'a parent downloads the game, after one failure, on a small phone',
      (tester) async {
    tester.view.physicalSize = const Size(320, 568);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    late Completer<({bool whole, int mb})> answer;
    late void Function(double) tell;
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: SingleChildScrollView(
          child: OfflineTools(
            look: () async => (whole: false, mb: 24),
            keep: (t) {
              tell = t;
              return (answer = Completer()).future;
            },
            drop: () async => (whole: false, mb: 24),
            home: () => 'share',
          ),
        ),
      ),
    ));
    await tester.pumpAndSettle();
    expect(find.textContaining('about 24 MB'), findsOneWidget);
    expect(find.textContaining('Add to Home Screen'), findsOneWidget);

    await tester.tap(find.text('Download the game'));
    await tester.pump();
    tell(.4);
    await tester.pump();
    expect(find.textContaining('40%'), findsOneWidget);
    answer.completeError(Exception('offline'));
    await tester.pumpAndSettle();
    expect(find.textContaining('did not finish'), findsOneWidget);

    await tester.tap(find.text('Try again'));
    await tester.pump();
    answer.complete((whole: true, mb: 24));
    await tester.pumpAndSettle();
    expect(find.textContaining('whole game is on this device'), findsOneWidget);
    await tester.tap(find.text('Remove the download'));
    await tester.pumpAndSettle();
    expect(find.text('Download the game'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
