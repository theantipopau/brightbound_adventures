import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/naplan/reading_evidence.dart';

final _number = RegExp(r'^(\D*?)([-−]?\d[\d ]*(?:\.\d+)?)(\D*)$');
final _money = RegExp(r'^\$(\d+)(?:\.(\d\d))?$');
final _time = RegExp(r'^(\d{1,2}):(\d\d)( [ap]m)?$');
final _letters = RegExp(r'^[A-Za-z]{3,14}$');
final _word = RegExp(r"[A-Za-z'’-]+");

/// Questions whose answer depends on the choices shown, so it cannot be typed.
final _needsChoices =
    RegExp(r'\b(which|estimate|about|closest|could)\b', caseSensitive: false);
final _oneNumber = RegExp(
    r'^Which number (has \d|is (the same as|\w+ (hundred|thousand)))',
    caseSensitive: false);

/// How the 3D world lets a child answer [q] by doing something. It is worked
/// out from the choices, so every question in the bank can use it and the
/// practice screens can still show the same question as A to D.
Map<String, Object> answerWay(BankQuestion q) {
  final options = q.options;
  final right = options[q.correct];

  if (evidenceIn(q.question) case final e?) {
    return {
      'kind': 'evidence',
      'title': e.title,
      'ask': e.ask,
      'sentences': e.sentences,
      'right': e.right,
    };
  }

  final times = [for (final o in options) _time.firstMatch(o)];
  if (times.every((t) =>
      t != null &&
      int.parse(t[1]!) <= 12 &&
      !t[1]!.startsWith('0') &&
      (t[3] == null) == (times.first![3] == null))) {
    return {
      'kind': 'clock',
      'half': times.first![3] != null,
      'step': times.every((t) => int.parse(t![2]!) % 5 == 0) ? 5 : 1,
    };
  }

  final cents = [
    for (final o in options)
      if (_money.firstMatch(o) case final m?)
        int.parse(m[1]!) * 100 + int.parse(m[2] ?? '0'),
  ];
  // Real coins only: nothing smaller than 5 cents, and not a mountain of them.
  if (cents.length == options.length &&
      cents.every((c) => c % 5 == 0) &&
      cents[q.correct] <= 5000 &&
      !_needsChoices.hasMatch(q.question)) {
    return {'kind': 'coins'};
  }

  final numbers = [for (final o in options) _number.firstMatch(o)];
  if (numbers.every((n) =>
          n != null &&
          n[1] == numbers.first![1] &&
          n[3]!.trim() == numbers.first![3]!.trim()) &&
      (!_needsChoices.hasMatch(q.question) ||
          _oneNumber.hasMatch(q.question))) {
    return {
      'kind': 'type',
      'before': numbers.first![1]!,
      'after': numbers.first![3]!.trim(),
    };
  }

  String sorted(String o) => (o.split(', ')..sort()).join(', ');
  if (right.split(', ').length > 2 &&
      options.every((o) => sorted(o) == sorted(right))) {
    return {'kind': 'order', 'items': right.split(', ')..sort()};
  }

  final lines = q.question.split('\n');
  if (q.question.startsWith('Choose the correct spelling.') &&
      _letters.hasMatch(right)) {
    return {
      'kind': 'spell',
      'items': _tiles(right, options),
      'say': 'Spell $right. ${lines.last.replaceAll('___', right)}',
    };
  }

  final words = [
    for (final m in _word.allMatches(lines.last)) m[0]!.toLowerCase(),
  ];
  if (lines.length > 1 &&
      !lines.last.contains('___') &&
      options.every((o) => words.contains(o.toLowerCase()))) {
    return {
      'kind': 'tap',
      // Only one word is misspelt, so any may be tapped. A sentence can hold
      // two nouns, so there only the words on offer count.
      'any': q.question.contains('spelling mistake'),
    };
  }
  return {'kind': 'choose'};
}

/// The letters of [right], and up to three that the misspellings add.
List<String> _tiles(String right, List<String> options) {
  final spare = <String>{};
  for (final wrong in options) {
    final left = right.toLowerCase().split('');
    for (final l in wrong.toLowerCase().split('')) {
      if (!left.remove(l)) spare.add(l);
    }
  }
  return [...right.split(''), ...spare.take(3)]..sort();
}
