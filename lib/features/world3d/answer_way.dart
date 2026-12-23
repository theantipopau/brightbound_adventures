import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/naplan/reading_evidence.dart';
import 'package:brightbound_adventures/features/world3d/question_picture.dart';

final _number = RegExp(r'^(\D*?)([-−]?\d[\d ]*(?:\.\d+)?)(\D*)$');
final _money = RegExp(r'^\$(\d+)(?:\.(\d\d))?$');
final _time = RegExp(r'^(\d{1,2}):(\d\d)( [ap]m)?$');
final _letters = RegExp(r'^[A-Za-z]{3,14}$');
final _word = RegExp(r"[A-Za-z'’-]+");

final _line = RegExp(r'^A number line goes from (.+) to (.+) in (\d+) equal '
    r'steps\.\nWhich number is (\d+) steps? after ');

final _blocks = RegExp(r'^Which number (has \d+ tens?|is )');
final _missing = RegExp(r'^(\d+) ([+−×]) ___ = (\d+)\n');
final _divide = RegExp(r'^(\d+) ÷ (\d+) = \?$');
final _share = RegExp(r'^(\d+) \w+ are shared equally between (\d+)');
final _groups = RegExp(r'^(\d+) \w+ are put into groups of (\d+)');
final _pages = RegExp(r'puts (\d+) photos into an album, (\d+) on each');

/// Whole number questions a child can build: a number from place value blocks,
/// a missing number on a balance, or equal rows. Null when none of them fits.
Map<String, Object>? _build(String question, String right) {
  final answer = int.tryParse(right.replaceAll(' ', ''));
  if (answer == null || answer < 1) return null;
  if (_blocks.hasMatch(question) &&
      _oneNumber.hasMatch(question) &&
      answer < 10000) {
    return {'kind': 'blocks', 'most': answer < 100 ? 10 : 1000};
  }
  Map<String, Object>? rows(int total, int each, String row) =>
      total <= 120 && each <= 12 && answer <= 12 && each * answer == total
          ? {'kind': 'array', 'total': total, 'each': each, 'row': row}
          : null;
  if (_missing.firstMatch(question) case final m?) {
    final a = int.parse(m[1]!), b = int.parse(m[3]!);
    return switch (m[2]) {
      '×' => rows(b, a, '$a in each row'),
      // 13 − ? = 7 balances when 7 and the missing number weigh 13.
      '−' => {'kind': 'scales', 'left': b, 'right': a},
      _ => {'kind': 'scales', 'left': a, 'right': b},
    };
  }
  for (final (pattern, row) in [
    (_divide, '# in each row'),
    (_share, 'One each, in a row of #'),
    (_groups, 'A group of # in each row'),
    (_pages, '# on each page'),
  ]) {
    if (pattern.firstMatch(question) case final m?) {
      return rows(
          int.parse(m[1]!), int.parse(m[2]!), row.replaceFirst('#', m[2]!));
    }
  }
  return null;
}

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
  final way = _way(q);
  final chart = _chart(q.question);
  if (chart == null) {
    final picture = pictureOf(q.question);
    return picture == null ? way : {...way, 'picture': picture};
  }
  final labels = [for (final (label, _) in chart.rows) label];
  return {
    ...way,
    // "Which has the most?" is answered by tapping the bar.
    if (q.options.every(labels.contains)) 'kind': 'bars',
    'ask': q.question.split('\n').last,
    'chart': {
      'title': chart.title,
      'rows': [
        for (final (label, value) in chart.rows) [label, value],
      ],
      'key': chart.key,
    },
  };
}

final _row = RegExp(r'^([A-Z]\w+): (\d+|■+|★+)$');

/// The title, rows and key of a data question, so the world can draw it as a
/// graph. Null when the question has no data of that shape.
({String title, List<(String, Object)> rows, String key})? _chart(String text) {
  final parts = text.split('\n\n');
  if (parts.length != 2) return null;
  final [title, ...lines] = parts.first.split('\n');
  final key = lines.isNotEmpty && lines.last.startsWith('Key: ')
      ? lines.removeLast()
      : '';
  final rows = [for (final l in lines) _row.firstMatch(l)];
  if (rows.length < 2 || rows.contains(null)) return null;
  return (
    title: title,
    rows: [
      for (final r in rows) (r![1]!, int.tryParse(r[2]!) ?? r[2]!),
    ],
    key: key,
  );
}

final _map =
    RegExp(r'^A map has letters.* You are at ([A-F]\d)\. (You move.*)');

Map<String, Object> _way(BankQuestion q) {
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

  if (_line.firstMatch(q.question) case final m?) {
    return {
      'kind': 'line',
      'ask': 'Put $right on the number line.',
      'from': m[1]!,
      'to': m[2]!,
      'steps': int.parse(m[3]!),
      'at': int.parse(m[4]!),
      'right': right,
    };
  }

  if (_map.firstMatch(q.question) case final m?) {
    return {
      'kind': 'grid',
      'ask': 'You are at ${m[1]}. ${m[2]}',
      'at': m[1]!,
    };
  }

  if (turnFrom(q.question, options) case final from?) {
    return {'kind': 'turn', 'from': from};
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

  if (_build(q.question, right) case final built?) return built;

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

  final lines = q.question.split('\n');
  if (lines.length == 5 && lines[1].startsWith('A ')) {
    return {
      'kind': 'events',
      'ask': lines.first,
      'items': [for (final l in lines.skip(1)) l.substring(2)],
    };
  }

  String sorted(String o) => (o.split(', ')..sort()).join(', ');
  if (right.split(', ').length > 2 &&
      options.every((o) => sorted(o) == sorted(right))) {
    return {'kind': 'order', 'items': right.split(', ')..sort()};
  }

  if (options.every((o) => o.contains(' – ') && o.contains(', '))) {
    final pairs = [for (final p in right.split(', ')) p.split(' – ')];
    return {
      'kind': 'match',
      'left': [for (final p in pairs) p[0]],
      'items': [for (final p in pairs) p[1]]..sort(),
    };
  }

  if (q.question.startsWith('Which sentence says this in the')) {
    List<String> words(String s) =>
        s.toLowerCase().replaceAll('.', '').split(' ');
    final spare = words(lines.last), need = words(right);
    need.forEach(spare.remove);
    return {
      'kind': 'words',
      'items': [...need, ...spare]..sort()
    };
  }

  if (_fix(q) case final fix?) return fix;

  if (q.question.startsWith('Which form of') && _letters.hasMatch(right)) {
    return {'kind': 'spell', 'items': _tiles(right, options)};
  }

  if (q.question.startsWith('Choose the correct spelling.') &&
      _letters.hasMatch(right)) {
    return {
      'kind': 'spell',
      'items': _tiles(right, options),
      'ask': 'Spell the missing word.\n${lines.last}',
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
      // Only one word is wrong, so any may be tapped. A sentence can hold
      // two nouns, so there only the words on offer count.
      'any': q.question.startsWith('One word'),
    };
  }
  return {'kind': 'choose'};
}

/// One word as the "fix" controls can build it: a speech mark, the word, one
/// mark and a closing speech mark.
final _marked = RegExp(r"""^"?[A-Za-z\d][A-Za-z\d'-]*[,.;:!?]?"?$""");

/// When the choices are one sentence with different capitals and marks, the
/// child repairs a wrong one. Null when they differ in some other way.
Map<String, Object>? _fix(BankQuestion q) {
  final right = q.options[q.correct];
  String bare(String s) => s.replaceAll(RegExp(r'[^\w\s-]'), '').toLowerCase();
  bool usable(String s) =>
      bare(s) == bare(right) && s.split(' ').every(_marked.hasMatch);
  final starts = [
    for (final o in q.options)
      if (o != right && usable(o)) o,
  ];
  if (!usable(right) || starts.isEmpty) return null;
  final seen = [right, ...starts], all = seen.join();
  bool differ(RegExp ignore, [String Function(String)? as]) =>
      {for (final s in seen) (as?.call(s) ?? s).replaceAll(ignore, '')}.length >
      1;
  return {
    'kind': 'fix',
    if (q.question.contains('correct')) 'ask': 'Fix this sentence.',
    'say': starts.first,
    'start': starts.first,
    'marks': [
      for (final m in ',.?!;:'.split(''))
        if (all.contains(m)) m,
    ],
    'speech': all.contains('"'),
    'capital': differ(RegExp(r'[^\w\s]')),
    'apostrophe': differ(RegExp(r"[^\w\s']"), (s) => s.toLowerCase()),
  };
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
