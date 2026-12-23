import 'dart:async';

import 'package:brightbound_adventures/core/naplan/question_bank.dart';

/// The game downloads its questions late. Tests want them from the start.
Future<void> testExecutable(FutureOr<void> Function() testMain) async {
  await loadQuestions();
  await testMain();
}
