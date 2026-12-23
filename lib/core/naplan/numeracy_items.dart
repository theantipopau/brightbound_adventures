import 'dart:math';

part 'numeracy_deep.dart';
part 'numeracy_wide.dart';
part 'numeracy_more.dart';

/// One question before its options are shuffled; the right answer is separate.
typedef Item = ({String text, String right, List<String> wrong, String why});

const _names = [
  'Mia', 'Noah', 'Ava', 'Leo', 'Zara', 'Kai', 'Ruby', 'Sam', 'Amira', //
  'Jack', 'Lani', 'Theo', 'Priya', 'Max', 'Billie', 'Tran',
];

/// Every numeracy topic, for levels 1 to 8 (Year 3 to Year 9).
/// Numbers are drawn fresh, so a child does not see the same sum twice.
final numeracyTopics = <String, Item Function(int level, Random r)>{
  for (final MapEntry(key: topic, value: make) in _first.entries)
    topic: (level, r) {
      // Now and then an easier one, from the lower half of the same year.
      final at = level.isEven && r.nextInt(5) == 0 ? level - 1 : level;
      if (r.nextInt(5) == 0) {
        if (topic == 'number' || topic == 'counting') return _numberLine(at, r);
        if (topic == 'fractions') return _fractionLine(at, r);
      }
      if (r.nextInt(5) < 2) {
        if (_deep(topic, at, r) case final item?) return item;
      }
      return (r.nextBool() ? make : _more[topic]!)(at, r);
    },
};

const _first = <String, Item Function(int level, Random r)>{
  'number': _number,
  'counting': _counting,
  'addition': _addition,
  'subtraction': _subtraction,
  'multiplication': _multiplication,
  'division': _division,
  'fractions': _fractions,
  'problems': _problems,
  'time': _time,
  'measurement': _measurement,
  'data': _data,
  'patterns': _patterns,
  'shape': _shape,
  'chance': _chance,
};

int _in(Random r, int low, int high) => low + r.nextInt(high - low + 1);
T _pick<T>(Random r, List<T> from) => from[r.nextInt(from.length)];

/// 12345 as "12 345", the way Australian schools print it.
String spaced(int n) {
  final digits = n.abs().toString();
  if (digits.length < 5) return '$n'.replaceAll('-', '−');
  final out = StringBuffer(n < 0 ? '−' : '');
  for (var i = 0; i < digits.length; i++) {
    if (i > 0 && (digits.length - i) % 3 == 0) out.write(' ');
    out.write(digits[i]);
  }
  return '$out';
}

/// Hundredths as a tidy decimal: 250 is 2.5 and 205 is 2.05.
String _dec(int hundredths) {
  final sign = hundredths < 0 ? '−' : '';
  final n = hundredths.abs();
  final part = (n % 100).toString().padLeft(2, '0');
  final tidy = part.replaceFirst(RegExp(r'0+$'), '');
  return '$sign${n ~/ 100}${tidy.isEmpty ? '' : '.$tidy'}';
}

/// Cents as dollars: 450 is $4.50 and 400 is $4.
String _cash(int cents) => cents % 100 == 0
    ? '\$${spaced(cents ~/ 100)}'
    : '\$${cents ~/ 100}.${(cents % 100).toString().padLeft(2, '0')}';

/// Whole-number answers. [near] holds likely mistakes; close numbers fill any
/// gap so there are always three different wrong answers.
Item _int(
  Random r,
  String text,
  int right,
  List<int> near,
  String why, {
  String Function(int)? show,
  int gap = 1,
  bool negatives = false,
}) {
  final label = show ?? spaced;
  final wrong = <int>{};
  void offer(int n) {
    if (wrong.length < 3 && n != right && (negatives || n >= 0)) wrong.add(n);
  }

  near.forEach(offer);
  final signs = r.nextBool() ? [1, -1] : [-1, 1];
  for (var i = 1; wrong.length < 3; i++) {
    for (final s in signs) {
      offer(right + s * i * gap);
    }
  }
  return (
    text: text,
    right: label(right),
    wrong: [for (final n in wrong) label(n)],
    why: why,
  );
}

Item _fixed(Random r, List<List<String>> bank) {
  final row = _pick(r, bank);
  return (
    text: row[0],
    right: row[1],
    wrong: row.sublist(2, row.length - 1),
    why: row.last,
  );
}

const _ones = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', //
  'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',
  'sixteen', 'seventeen', 'eighteen', 'nineteen',
];
const _tens = [
  '', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', //
  'eighty', 'ninety',
];

String inWords(int n) {
  if (n < 20) return _ones[n];
  if (n < 100) {
    return _tens[n ~/ 10] + (n % 10 == 0 ? '' : '-${_ones[n % 10]}');
  }
  if (n < 1000) {
    return '${_ones[n ~/ 100]} hundred'
        '${n % 100 == 0 ? '' : ' and ${inWords(n % 100)}'}';
  }
  final rest = n % 1000;
  return '${inWords(n ~/ 1000)} thousand'
      '${rest == 0 ? '' : rest < 100 ? ' and ${inWords(rest)}' : ' ${inWords(rest)}'}';
}

Item _number(int level, Random r) {
  switch (level) {
    case 1:
      final t = _in(r, 2, 9), o = _in(r, 1, 9);
      return _int(
          r,
          'Which number has $t tens and $o ones?',
          t * 10 + o,
          [if (t != o) o * 10 + t, t + o, t * 10 + o + 10],
          '$t tens is ${t * 10}. Add $o ones to make ${t * 10 + o}.');
    case 2:
      if (r.nextBool()) {
        final digits = [1, 2, 3, 4, 5, 6, 7, 8, 9]..shuffle(r);
        final h = digits[0], t = digits[1], o = digits[2];
        final n = h * 100 + t * 10 + o;
        return _int(
            r,
            'What is the value of the $t in $n?',
            t * 10,
            [t, t * 100, n],
            'The middle digit counts tens. $t tens is ${t * 10}.');
      }
      final n = _in(r, 2, 9) * 100 + _in(r, 1, 9);
      return _int(
          r,
          'Which number is ${inWords(n)}?',
          n,
          [(n ~/ 100) * 10 + n % 10, (n ~/ 100) * 1000 + n % 10, n + 90],
          '${inWords(n)} has no tens, so a 0 goes in the tens place: $n.');
    case 3:
      final th = _in(r, 2, 9), h = _in(r, 1, 8), o = _in(r, 1, 9);
      final n = th * 1000 + h * 100 + o;
      if (r.nextBool()) {
        return _int(
            r,
            'Which number is ${inWords(n)}?',
            n,
            [th * 100 + h * 10 + o, th * 1000 + h * 100 + o * 10, n + 1000],
            'There are no tens, so a 0 goes in the tens place: $n.');
      }
      return _int(r, 'What number is 100 more than $n?', n + 100,
          [n + 10, n + 1000, n + 1], 'Only the hundreds digit goes up by one.');
    case 4:
      final n = _in(r, 11, 98) * 1000 + _in(r, 101, 949);
      final up = n % 1000 >= 500;
      final answer = (n ~/ 1000 + (up ? 1 : 0)) * 1000;
      return _int(
          r,
          'Round ${spaced(n)} to the nearest thousand.',
          answer,
          [
            up ? answer - 1000 : answer + 1000,
            (n / 100).round() * 100,
            (n / 10000).round() * 10000
          ],
          'Look at the hundreds digit, ${n ~/ 100 % 10}. '
              '${up ? '5 or more rounds up' : 'Less than 5 rounds down'}.');
    case 5:
      final d = _in(r, 1, 9), h = _in(r, 1, 9), w = _in(r, 1, 30);
      return (
        text: 'In $w.$d$h, what does the last digit, $h, stand for?',
        right: '$h hundredths',
        wrong: ['$h tenths', '$h ones', '$h tens'],
        why: 'The first place after the decimal point is tenths and the '
            'second is hundredths.',
      );
    case 6:
      final w = _in(r, 0, 8);
      return (
        text: 'Which number is the largest?',
        right: '$w.7',
        wrong: ['$w.65', '$w.609', '$w.0999'],
        why: 'Compare tenths first. $w.7 has 7 tenths and the others have '
            'fewer, even though they have more digits.',
      );
    case 7:
      final a = _in(r, 2, 9), p = _in(r, 3, 6);
      return _int(
          r,
          'What is $a × 10${_power(p)}?',
          a * pow(10, p).toInt(),
          [a * pow(10, p - 1).toInt(), a * pow(10, p + 1).toInt(), a * 10 * p],
          '10${_power(p)} is a 1 followed by $p zeros.');
    default:
      final a = _in(r, 11, 98), p = _in(r, 3, 5);
      final n = a % 10 == 0 ? a + 1 : a;
      final m = '${n ~/ 10}.${n % 10}';
      return (
        text: 'Write 0.${'0' * (p - 1)}$n in scientific notation.',
        right: '$m × 10⁻${_power(p)}',
        wrong: [
          '$m × 10${_power(p)}',
          '$m × 10⁻${_power(p + 1)}',
          '$n × 10⁻${_power(p)}'
        ],
        why: 'Move the decimal point $p places right to get $m, '
            'so the power is −$p.',
      );
  }
}

String _power(int n) =>
    n.toString().split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[int.parse(d)]).join();

Item _counting(int level, Random r) {
  switch (level) {
    case 1:
      final n = _in(r, 12, 88);
      return r.nextBool()
          ? _int(r, 'What number comes just after $n?', n + 1,
              [n - 1, n + 10, n + 2], 'Count one more than $n.')
          : _int(r, 'What number comes just before $n?', n - 1,
              [n + 1, n - 10, n - 2], 'Count one back from $n.');
    case 2:
      final by = _pick(r, [2, 5, 10]), s = by * _in(r, 2, 9);
      return _int(
          r,
          'Count by ${by}s. What is missing?\n'
              '$s, ${s + by}, ___, ${s + 3 * by}',
          s + 2 * by,
          [s + by + 1, s + 2 * by + 1, s + 4 * by],
          'Add $by each time: ${s + by} + $by = ${s + 2 * by}.');
    case 3:
      final by = _pick(r, [25, 50, 100]), s = by * _in(r, 3, 16);
      return _int(
          r,
          'Count by ${by}s. What is missing?\n'
              '$s, ${s + by}, ___, ${s + 3 * by}',
          s + 2 * by,
          [s + by + 10, s + 4 * by, s + 2 * by + 10],
          'Add $by each time: ${s + by} + $by = ${s + 2 * by}.');
    case 4:
      final n = _pick(r, [12, 18, 20, 24, 28, 30, 32, 36]);
      final not = [5, 7, 8, 9, 10, 11].where((f) => n % f != 0).toList()
        ..shuffle(r);
      final yes = [3, 4, 6].where((f) => n % f == 0).toList();
      final f = yes.isEmpty ? 2 : _pick(r, yes);
      return (
        text: 'Which number is a factor of $n?',
        right: '$f',
        wrong: [for (final x in not.take(3)) '$x'],
        why: '$f × ${n ~/ f} = $n, so $f is a factor of $n.',
      );
    case 5:
      final p = _pick(r, [23, 29, 31, 37, 41, 43, 47, 53, 59]);
      final others = [21, 27, 33, 39, 49, 51, 57, 63]..shuffle(r);
      final o = others.first;
      final f = o % 3 == 0 ? 3 : 7;
      return (
        text: 'Which of these is a prime number?',
        right: '$p',
        wrong: [for (final x in others.take(3)) '$x'],
        why: '$p can only be divided by 1 and itself. '
            '$o is not prime because $f × ${o ~/ f} = $o.',
      );
    case 6:
      final pair = _pick(r, [
        [4, 6], [6, 8], [6, 9], [8, 12], [10, 15], [4, 10], [9, 12], //
      ]);
      final a = pair[0], b = pair[1], l = a * b ~/ a.gcd(b);
      return _int(
          r,
          'What is the lowest common multiple of $a and $b?',
          l,
          [a * b, a.gcd(b), l * 2 == a * b ? l * 3 : l * 2],
          '$l is the smallest number in both the $a and $b times tables.');
    case 7:
      final g = _in(r, 4, 9);
      final m = _pick(r, [
        [2, 3],
        [3, 4],
        [2, 5],
        [3, 5],
        [4, 5]
      ]);
      return _int(
          r,
          'What is the highest common factor of ${g * m[0]} and ${g * m[1]}?',
          g,
          [1, g * m[0], g * m[0] * m[1]],
          '${g * m[0]} = $g × ${m[0]} and ${g * m[1]} = $g × ${m[1]}. '
              'No larger number divides both.');
    default:
      final a = _in(r, 2, 4), b = _in(r, 1, 2), c = _pick(r, [5, 7]);
      final n = pow(2, a).toInt() * pow(3, b).toInt() * c;
      final three = b == 1 ? '3' : '3²';
      return (
        text: 'Write $n as a product of its prime factors.',
        right: '2${_power(a)} × $three × $c',
        wrong: [
          '2${_power(a + 1)} × $three × $c',
          '2${_power(a)} × 6 × $c',
          '$n × 1',
        ],
        why: 'Keep dividing by primes: $a twos, $b '
            '${b == 1 ? 'three' : 'threes'} and one $c multiply to $n.',
      );
  }
}

Item _addition(int level, Random r) {
  final who = _pick(r, _names);
  switch (level) {
    case 1:
      final a = _in(r, 3, 10), b = _in(r, 2, 9);
      return r.nextBool()
          ? _int(r, '$a + $b = ?', a + b, [a + b - 1, a + b + 1, (a - b).abs()],
              'Start at $a and count on $b more.')
          : _int(
              r,
              '$who has $a shells and finds $b more. '
                  'How many shells does $who have now?',
              a + b,
              [a + b + 1, a + b - 1, (a - b).abs()],
              '$a + $b = ${a + b}.');
    case 2:
      final a = _in(r, 2, 5) * 10 + _in(r, 5, 9);
      final b = _in(r, 1, 3) * 10 + _in(r, 5, 9);
      return _int(
          r,
          r.nextBool()
              ? '$a + $b = ?'
              : '$who reads $a pages on Monday and $b pages on Tuesday. '
                  'How many pages is that altogether?',
          a + b,
          [a + b - 10, a + b + 10, a + b - 1],
          'Add the ones first: ${a % 10} + ${b % 10} = ${a % 10 + b % 10}. '
          'Carry the ten.');
    case 3:
      final a = _in(r, 145, 489), b = _in(r, 156, 489);
      return _int(
          r,
          '$a + $b = ?',
          a + b,
          [a + b - 100, a + b - 10, a + b + 10],
          'Line up hundreds, tens and ones, then carry when a column passes 9.');
    case 4:
      final a = _in(r, 1250, 4890), b = _in(r, 1250, 4890);
      return _int(
          r,
          'A stadium had ${spaced(a)} visitors on Saturday and ${spaced(b)} '
              'on Sunday. How many visitors came altogether?',
          a + b,
          [a + b - 1000, a + b - 100, a + b + 10],
          '${spaced(a)} + ${spaced(b)} = ${spaced(a + b)}.');
    case 5:
      final a = _in(r, 12, 89) * 10, b = _in(r, 105, 899);
      final c = b % 10 == 0 ? b + 3 : b;
      return _int(
          r,
          '${_dec(a)} + ${_dec(c)} = ?',
          a + c,
          [a ~/ 10 + c, a + c + 100, a + c - 10],
          'Line up the decimal points before adding.',
          show: _dec,
          gap: 10);
    case 6:
      final a = _in(r, 5, 15), b = _in(r, 2, 14);
      final c = a == b ? b + 3 : b;
      return _int(r, '−$a + $c = ?', c - a, [a - c, a + c, -a - c],
          'Start at −$a on the number line and move $c to the right.',
          negatives: true);
    case 7:
      final a = _in(r, 3, 12), b = _in(r, 4, 12), c = _in(r, 2, 9);
      return _int(
          r,
          '−$a + (−$b) + $c = ?',
          c - a - b,
          [a + b + c, -a + b + c, -a - b - c],
          'Adding a negative moves left: −$a − $b = −${a + b}. Then add $c.',
          negatives: true);
    default:
      final a = _in(r, 4, 9), b = _in(r, 2, 6), c = _in(r, 2, a - 2);
      final d = _in(r, 2, 7);
      return (
        text: 'Simplify ${a}a + ${b}b − ${c}a + ${d}b.',
        right: '${a - c}a + ${b + d}b',
        wrong: [
          '${a + c}a + ${b + d}b',
          '${a - c + b + d}ab',
          '${a - c}a − ${b + d}b'
        ],
        why: 'Collect like terms: ${a}a − ${c}a = ${a - c}a and '
            '${b}b + ${d}b = ${b + d}b.',
      );
  }
}

Item _subtraction(int level, Random r) {
  final who = _pick(r, _names);
  switch (level) {
    case 1:
      final a = _in(r, 8, 18), b = _in(r, 2, 7);
      return r.nextBool()
          ? _int(r, '$a − $b = ?', a - b, [a - b + 1, a - b - 1, a + b],
              'Start at $a and count back $b.')
          : _int(
              r,
              'There are $a birds in a tree. $b fly away. How many are left?',
              a - b,
              [a + b, a - b + 1, a - b - 1],
              '$a − $b = ${a - b}.');
    case 2:
      final a = _in(r, 5, 9) * 10 + _in(r, 1, 4);
      final b = _in(r, 1, 3) * 10 + _in(r, 5, 9);
      final flipped = (a ~/ 10 - b ~/ 10) * 10 + (b % 10 - a % 10);
      return _int(
          r,
          r.nextBool()
              ? '$a − $b = ?'
              : '$who has $a stickers and gives away $b. How many are left?',
          a - b,
          [flipped, a - b + 10, a - b - 10],
          'You cannot take ${b % 10} from ${a % 10}, so trade a ten for ten '
          'ones.');
    case 3:
      final a = _in(r, 5, 9) * 100 + _in(r, 1, 4) * 10 + _in(r, 0, 4);
      final b = _in(r, 1, 3) * 100 + _in(r, 5, 9) * 10 + _in(r, 5, 9);
      return _int(
          r,
          '$a − $b = ?',
          a - b,
          [a - b + 100, a - b + 10, a - b - 10],
          'Check by adding: ${a - b} + $b = $a.');
    case 4:
      final a = _in(r, 4, 9) * 1000, b = _in(r, 1125, 2895);
      return _int(
          r,
          'A town has ${spaced(a)} people. ${spaced(b)} of them are children. '
              'How many are adults?',
          a - b,
          [a - b + 1000, a - b + 100, a - b + 10],
          'Check by adding: ${spaced(a - b)} + ${spaced(b)} = ${spaced(a)}.');
    case 5:
      final a = _in(r, 5, 12) * 100, b = _in(r, 105, 385);
      final c = b % 10 == 0 ? b + 5 : b;
      return _int(
          r,
          '${_dec(a)} − ${_dec(c)} = ?',
          a - c,
          [a - c + 100, a - c + 10, a - c - 10],
          'Write ${_dec(a)} as ${a ~/ 100}.00 so the places line up.',
          show: _dec,
          gap: 10);
    case 6:
      final a = _in(r, 2, 9), b = _in(r, a + 2, 18);
      return r.nextBool()
          ? _int(r, '$a − $b = ?', a - b, [b - a, a + b, -a - b],
              'Taking away more than you have goes below zero.',
              negatives: true)
          : _int(
              r,
              'It was $a°C at sunset. By morning it was $b degrees colder. '
                  'What was the morning temperature?',
              a - b,
              [b - a, a + b, -b],
              '$a − $b = −${b - a}.',
              show: (n) => '${spaced(n)}°C',
              negatives: true);
    case 7:
      final a = _in(r, 2, 12), b = _in(r, 3, 12);
      final c = a == b ? b + 2 : b;
      return _int(r, '−$a − (−$c) = ?', c - a, [-a - c, a + c, a - c],
          'Subtracting a negative is the same as adding: −$a + $c.',
          negatives: true);
    default:
      final a = _in(r, 4, 8), b = _in(r, 2, 6), c = _in(r, 2, a - 2);
      return (
        text: 'Expand and simplify $a(x + $b) − ${c}x.',
        right: '${a - c}x + ${a * b}',
        wrong: ['${a - c}x + $b', '${a + c}x + ${a * b}', '${a - c + a * b}x'],
        why: 'Multiply both parts of the bracket: ${a}x + ${a * b}. '
            'Then take away ${c}x.',
      );
  }
}

Item _multiplication(int level, Random r) {
  final who = _pick(r, _names);
  switch (level) {
    case 1:
      final a = _in(r, 2, 5), b = _pick(r, [2, 5, 3]);
      return _int(
          r,
          'There are $a bags. Each bag has $b apples. '
              'How many apples are there?',
          a * b,
          [a + b, a * b + b, a * b - 1],
          'Count $a groups of $b: ${List.filled(a, b).join(' + ')} '
              '= ${a * b}.');
    case 2:
      final a = _pick(r, [2, 3, 5, 10]), b = _in(r, 3, 10);
      return _int(r, '$b × $a = ?', a * b, [a + b, a * (b + 1), a * (b - 1)],
          '$b groups of $a make ${a * b}.');
    case 3:
      final a = _in(r, 4, 9), b = _in(r, 4, 9);
      return r.nextBool()
          ? _int(r, '$a × $b = ?', a * b, [a * (b + 1), a * (b - 1), a + b],
              '$a × $b = ${a * b}.')
          : _int(
              r,
              'Chairs are set out in $a rows of $b. How many chairs are there?',
              a * b,
              [a + b, a * (b + 1), a * (b - 1)],
              '$a rows of $b is $a × $b = ${a * b}.');
    case 4:
      final a = _in(r, 13, 48), b = _in(r, 3, 8);
      return _int(
          r,
          '$a × $b = ?',
          a * b,
          [a ~/ 10 * b * 10 + a % 10, a * b + 10, a * b - b],
          'Split it: ${a ~/ 10 * 10} × $b = ${a ~/ 10 * 10 * b} and '
              '${a % 10} × $b = ${a % 10 * b}. Add them.');
    case 5:
      final a = _in(r, 12, 35), b = _in(r, 12, 25);
      return _int(
          r,
          '$who packs $a boxes with $b oranges in each. '
              'How many oranges is that?',
          a * b,
          [a * (b ~/ 10) * 10, a * b + a, a * b - 10],
          '$a × ${b ~/ 10 * 10} = ${a * (b ~/ 10 * 10)} and '
              '$a × ${b % 10} = ${a * (b % 10)}. Add them.');
    case 6:
      final a = _in(r, 2, 9), b = _in(r, 3, 9);
      return _int(
          r,
          '0.$a × $b = ?',
          a * b * 10,
          [a * b * 100, a * b, a * b * 10 + 10],
          '$a tenths × $b = ${a * b} tenths, which is ${_dec(a * b * 10)}.',
          show: _dec,
          gap: 10);
    case 7:
      final a = _in(r, 3, 9), b = _in(r, 4, 9);
      return _int(r, '−$a × −$b = ?', a * b, [-a * b, -a - b, a * b + a],
          'A negative times a negative is positive.',
          negatives: true);
    default:
      final a = _in(r, 2, 6), b = _in(r, 3, 6), m = _in(r, 2, 5);
      final n = _in(r, 3, 6);
      return (
        text: 'Simplify ${a}x${_power(m)} × ${b}x${_power(n)}.',
        right: '${a * b}x${_power(m + n)}',
        wrong: [
          '${a + b}x${_power(m + n)}',
          '${a * b}x${_power(m * n)}',
          '${a + b}x${_power(m * n)}'
        ],
        why: 'Multiply the numbers and add the powers: $m + $n = ${m + n}.',
      );
  }
}

Item _division(int level, Random r) {
  final who = _pick(r, _names);
  switch (level) {
    case 1:
      final a = _pick(r, [2, 3, 4]), b = _in(r, 2, 5);
      return _int(
          r,
          '${a * b} biscuits are shared equally between $a children. '
              'How many does each child get?',
          b,
          [a * b - a, b + 1, b - 1],
          '$a groups of $b make ${a * b}.');
    case 2:
      final a = _pick(r, [2, 5, 10]), b = _in(r, 3, 9);
      return _int(r, '${a * b} ÷ $a = ?', b, [b + 1, a * b - a, b - 1],
          '$a × $b = ${a * b}, so ${a * b} ÷ $a = $b.');
    case 3:
      final a = _in(r, 3, 9), b = _in(r, 4, 9);
      return _int(
          r,
          '$who puts ${a * b} photos into an album, $a on each page. '
              'How many pages are filled?',
          b,
          [b + 1, b - 1, a * b - a],
          '$a × $b = ${a * b}, so ${a * b} ÷ $a = $b.');
    case 4:
      final a = _in(r, 3, 8), b = _in(r, 21, 94);
      return _int(r, '${a * b} ÷ $a = ?', b, [b + 10, b - 10, b + 1],
          'Check by multiplying: $b × $a = ${a * b}.');
    case 5:
      final seats = _pick(r, [24, 32, 45, 48]), full = _in(r, 3, 7);
      final people = seats * full + _in(r, 3, seats - 4);
      return _int(
          r,
          '$people students are going to camp. Each bus holds $seats. '
              'How many buses are needed?',
          full + 1,
          [full, full + 2, full - 1],
          '$full buses hold only ${seats * full}. '
              'The students left over need one more bus.');
    case 6:
      final a = _in(r, 105, 989);
      final n = a % 10 == 0 ? a + 7 : a;
      return (
        text: '$n ÷ 100 = ?',
        right: _dec(n),
        wrong: ['${n ~/ 10}.${n % 10}', '0.$n', spaced(n * 100)],
        why: 'Dividing by 100 moves every digit two places to the right.',
      );
    case 7:
      final a = _in(r, 4, 12), b = _pick(r, [2, 3, 4, 5]);
      return (
        text: '$a ÷ 1/$b = ?',
        right: '${a * b}',
        wrong: ['$a/$b', '${a + b}', '1/${a * b}'],
        why: 'Each whole holds $b pieces of size 1/$b, '
            'so $a wholes hold ${a * b}.',
      );
    default:
      final a = _in(r, 3, 8), b = _in(r, 3, 5), n = _in(r, 2, 4);
      final m = n * 2 + _in(r, 1, 3);
      return (
        text: 'Simplify ${a * b}x${_power(m)} ÷ ${b}x${_power(n)}.',
        right: '${a}x${_power(m - n)}',
        wrong: [
          '${a}x${_power(m + n)}',
          '${a * b - b}x${_power(m - n)}',
          '${a}x${_power(m)}'
        ],
        why: 'Divide the numbers and subtract the powers: '
            '$m − $n = ${m - n}.',
      );
  }
}

Item _fractions(int level, Random r) {
  final who = _pick(r, _names);
  switch (level) {
    case 1:
      final half = _in(r, 2, 10);
      return _int(r, 'What is half of ${half * 2}?', half,
          [half * 2, half + 1, half - 1], '$half + $half = ${half * 2}.');
    case 2:
      final (name, d) = _pick(r, [('quarter', 4), ('third', 3), ('fifth', 5)]);
      final each = _in(r, 2, 6);
      return _int(
          r,
          '$who has ${d * each} strawberries and eats one $name of them. '
              'How many is that?',
          each,
          [d, d * each - each, each + 1],
          'Split ${d * each} into $d equal groups. Each group has $each.');
    case 3:
      final (a, b) = _pick(r, [(1, 2), (1, 3), (1, 4), (2, 3), (3, 4), (2, 5)]);
      final k = _in(r, 2, 4);
      return (
        text: 'Which fraction is equal to $a/$b?',
        right: '${a * k}/${b * k}',
        wrong: ['${a + k}/${b + k}', '${a * k}/$b', '$a/${b * k}'],
        why: 'Multiply the top and the bottom by the same number, $k.',
      );
    case 4:
      final (a, b) = _pick(r, [(2, 3), (3, 4), (2, 5), (3, 5), (5, 6), (3, 8)]);
      final unit = _in(r, 3, 9);
      return _int(
          r,
          'What is $a/$b of ${b * unit}?',
          a * unit,
          [unit, b * unit - a, a * unit + unit],
          '1/$b of ${b * unit} is $unit, so $a/$b is '
              '$a × $unit = ${a * unit}.');
    case 5:
      final p = _pick(r, [10, 20, 25, 50, 75]), base = _in(r, 2, 12) * 20;
      return _int(
          r,
          'What is $p% of $base?',
          base * p ~/ 100,
          [p, base - p, base * p ~/ 100 + 10],
          switch (p) {
            50 => '50% is one half.',
            25 => '25% is one quarter.',
            75 => '75% is three quarters.',
            _ => '10% of $base is ${base ~/ 10}'
                '${p == 20 ? ', so 20% is double that' : ''}.',
          });
    case 6:
      final (a, b, c, d) = _pick(r, [
        (1, 2, 1, 3), (1, 2, 1, 5), (1, 3, 1, 4), (2, 3, 1, 4), //
        (1, 4, 2, 5), (1, 3, 2, 5),
      ]);
      return (
        text: '$a/$b + $c/$d = ?',
        right: '${a * d + c * b}/${b * d}',
        wrong: [
          '${a + c}/${b + d}',
          '${a + c}/${b * d}',
          '${a * d + c * b}/${b + d}',
        ],
        why: 'Use ${b * d} as the bottom number: '
            '${a * d}/${b * d} + ${c * b}/${b * d}.',
      );
    case 7:
      final p = _pick(r, [15, 20, 25, 30, 40]), price = _in(r, 3, 12) * 20;
      final off = price * p ~/ 100;
      return _int(
          r,
          'A \$$price jacket is $p% off. What is the sale price?',
          price - off,
          [off, price - p, price + off],
          '$p% of \$$price is \$$off, and '
              '\$$price − \$$off = \$${price - off}.',
          show: (n) => '\$${spaced(n)}');
    default:
      final p = _pick(r, [10, 20, 25, 40]), full = _in(r, 3, 12) * 20;
      final now = full * (100 - p) ~/ 100;
      return _int(
          r,
          'After a $p% discount, a bike helmet costs \$$now. '
              'What was the original price?',
          full,
          [(now * (100 + p) / 100).round(), now + p, full + 20],
          '\$$now is ${100 - p}% of the original. '
              'Divide by ${100 - p} and multiply by 100.',
          show: (n) => '\$${spaced(n)}',
          gap: 5);
  }
}

Item _problems(int level, Random r) {
  final who = _pick(r, _names);
  switch (level) {
    case 1:
      final have = _in(r, 7, 10), a = _in(r, 2, 3), b = _in(r, 1, 3);
      return _int(
          r,
          '$who has $have grapes. $who eats $a, then eats $b more. '
              'How many grapes are left?',
          have - a - b,
          [have - a, have - a + b, have + a + b],
          '$have − $a = ${have - a}, then ${have - a} − $b = ${have - a - b}.');
    case 2:
      final a = _in(r, 3, 7), b = _in(r, 2, 6);
      return _int(
          r,
          '$who buys a book for \$$a and a pen for \$$b, and pays with a '
              '\$20 note. How much change does $who get?',
          20 - a - b,
          [a + b, 20 - a, 20 - a - b + 2],
          '\$$a + \$$b = \$${a + b}, and \$20 − \$${a + b} = '
              '\$${20 - a - b}.',
          show: (n) => '\$$n');
    case 3:
      final packs = _in(r, 3, 6), each = _in(r, 4, 8), gone = _in(r, 3, 9);
      return _int(
          r,
          '$who buys $packs packets of $each balloons. $gone balloons pop. '
              'How many are left?',
          packs * each - gone,
          [packs * each, packs * each + gone, packs + each],
          '$packs × $each = ${packs * each}, then take away $gone.');
    case 4:
      final adult = _in(r, 12, 18), child = _in(r, 6, 10), kids = _in(r, 2, 4);
      final total = 2 * adult + kids * child;
      return _int(
          r,
          'Zoo tickets cost \$$adult for adults and \$$child for children. '
              'What do 2 adults and $kids children pay?',
          total,
          [adult + child, adult + kids * child, total + child],
          '2 × \$$adult = \$${2 * adult} and $kids × \$$child = '
              '\$${kids * child}. Add them.',
          show: (n) => '\$$n');
    case 5:
      final n = _in(r, 3, 5), each = _in(r, 3, 9) * 50, want = n + _in(r, 2, 4);
      return _int(
          r,
          '$n muffins cost ${_cash(n * each)}. '
              'At the same price, what do $want muffins cost?',
          want * each,
          [n * each + (want - n) * 100, each, (want + 1) * each],
          'One muffin costs ${_cash(each)}. Multiply by $want.',
          show: _cash,
          gap: 50);
    case 6:
      final (a, b) = _pick(r, [(1, 2), (2, 3), (1, 3), (3, 4), (2, 5)]);
      final part = _in(r, 4, 12);
      return _int(
          r,
          '$who mixes red and yellow paint in the ratio $a : $b to make '
              '${(a + b) * part} mL. How much yellow paint is used?',
          b * part,
          [a * part, (a + b) * part ~/ 2, part],
          'There are ${a + b} equal parts of $part mL. '
              'Yellow is $b of them.',
          show: (n) => '$n mL');
    case 7:
      final rate = _in(r, 21, 29), h = _in(r, 3, 6), extra = _in(r, 15, 60);
      return _int(
          r,
          'A plumber charges \$$extra to visit plus \$$rate for each hour. '
              'The bill is \$${extra + rate * h}. How many hours did the job take?',
          h,
          [h + 1, h - 1, h + 2],
          'Take off the visit fee: \$${rate * h}. '
              'Then \$${rate * h} ÷ \$$rate = $h.');
    default:
      final (a, h, b) = _pick(r, [
        (3, 8, 4), (4, 6, 3), (6, 4, 8), (5, 6, 10), (2, 9, 6), (4, 9, 6), //
      ]);
      return _int(
          r,
          '$a identical pumps empty a pool in $h hours. '
              'How long would $b of these pumps take?',
          a * h ~/ b,
          [h * b ~/ a, h, a * h],
          'The job is $a × $h = ${a * h} pump-hours. '
              'Share that between $b pumps.',
          show: (n) => '$n hours');
  }
}

String _clock(int minutes, {bool suffix = true}) {
  final m = minutes % 1440, h = m ~/ 60;
  final twelve = h % 12 == 0 ? 12 : h % 12;
  return '$twelve:${(m % 60).toString().padLeft(2, '0')}'
      '${suffix ? (h < 12 ? ' am' : ' pm') : ''}';
}

Item _time(int level, Random r) {
  final who = _pick(r, _names);
  switch (level) {
    case 1:
      if (r.nextBool()) {
        return _fixed(r, const [
          [
            'Which day comes after Tuesday?',
            'Wednesday',
            'Monday',
            'Thursday',
            'Sunday',
            'The days go Tuesday, Wednesday, Thursday.'
          ],
          [
            'Which month comes just before June?',
            'May',
            'July',
            'April',
            'March',
            'The months go April, May, June.'
          ],
          [
            'How many days are in one week?',
            '7',
            '5',
            '10',
            '12',
            'Monday to Sunday is 7 days.'
          ],
          [
            'How many minutes are in half an hour?',
            '30',
            '15',
            '60',
            '50',
            'One hour is 60 minutes, and half of 60 is 30.'
          ],
          [
            'How many months are in one year?',
            '12',
            '10',
            '7',
            '52',
            'January to December is 12 months.'
          ],
        ]);
      }
      final h = _in(r, 1, 8), add = _in(r, 2, 3);
      return _int(
          r,
          'It is $h o\'clock. What time will it be in $add hours?',
          h + add,
          [h + add + 1, h + add - 1, if (h > add) h - add],
          'Count on $add hours from $h.',
          show: (n) => '$n o\'clock');
    case 2:
    case 3:
      final step = level == 2 ? 15 : 5;
      final start = _in(r, 8, 15) * 60 + (level == 2 ? 30 : _in(r, 7, 10) * 5);
      final add = level == 2 ? _pick(r, [15, 30, 45, 60]) : _in(r, 5, 9) * 5;
      return _int(
          r,
          '$who starts reading at ${_clock(start)} and reads for $add minutes. '
              'What time does $who stop?',
          start + add,
          [start + add + step, start + add - step, start + add + 60],
          'Count on $add minutes from ${_clock(start)}. '
              'There are 60 minutes in an hour.',
          show: _clock,
          gap: step);
    case 4:
      final start = _in(r, 8, 10) * 60 + _in(r, 6, 11) * 5;
      final long = _in(r, 1, 3) * 60 + _in(r, 3, 9) * 5;
      String show(int n) =>
          n % 60 == 0 ? '${n ~/ 60} h' : '${n ~/ 60} h ${n % 60} min';
      return _int(
          r,
          'A train leaves at ${_clock(start)} and arrives at '
              '${_clock(start + long)}. How long is the trip?',
          long,
          [long + 60, long + 40, long - 10],
          'Count on to the next hour first, then add the rest.',
          show: show,
          gap: 5);
    case 5:
      final h = _in(r, 13, 23), m = _in(r, 1, 11) * 5;
      String show(int n) => _clock(n);
      return _int(
          r,
          'A bus timetable shows '
              '$h:${m.toString().padLeft(2, '0')}. '
              'What is this in 12-hour time?',
          h * 60 + m,
          [(h - 12) * 60 + m, (h - 1) * 60 + m, (h - 10) * 60 + m],
          'After midday, take away 12 hours: $h − 12 = ${h - 12}.',
          show: show,
          gap: 60);
    case 6:
      final speed = _in(r, 6, 10) * 10, h = _in(r, 2, 5);
      return _int(
          r,
          'A car travels ${speed * h} km in $h hours. '
              'What is its average speed?',
          speed,
          [speed * h, speed + 10, speed - 10],
          '${speed * h} ÷ $h = $speed km each hour.',
          show: (n) => '$n km/h',
          gap: 5);
    case 7:
      final speed = _pick(r, [60, 80, 100, 40]), q = _pick(r, [3, 5, 6, 7, 9]);
      return _int(
          r,
          'How far does a train travel in ${q ~/ 4 == 0 ? '' : '${q ~/ 4} h '}'
              '${q % 4 == 0 ? '' : '${q % 4 * 15} min'} at $speed km/h?',
          speed * q ~/ 4,
          [speed * (q ~/ 4 + 1), speed * q ~/ 4 + speed ~/ 4, speed * q],
          '15 minutes is a quarter of an hour, so the train covers '
              '${speed ~/ 4} km every 15 minutes.',
          show: (n) => '$n km',
          gap: 5);
    default:
      final slow = _in(r, 5, 9) * 2, k = _pick(r, [2, 4]);
      final fast = slow + 3 * k;
      return _int(
          r,
          'A cyclist rides for 1 hour at $fast km/h, then for 2 hours at '
              '$slow km/h. What is the average speed for the whole ride?',
          slow + k,
          [(fast + slow) ~/ 2, fast + slow * 2, fast],
          'Total distance is $fast + ${slow * 2} = ${fast + slow * 2} km, '
              'and the total time is 3 hours.',
          show: (n) => '$n km/h');
  }
}

Item _measurement(int level, Random r) {
  switch (level) {
    case 1:
      return _fixed(r, const [
        [
          'Which would you use to find out how heavy a pumpkin is?',
          'scales',
          'a ruler',
          'a clock',
          'a jug',
          'Scales measure how heavy something is.'
        ],
        [
          'Which would you use to measure how long a desk is?',
          'a tape measure',
          'scales',
          'a thermometer',
          'a cup',
          'A tape measure shows length.'
        ],
        [
          'Which of these is the longest?',
          'a bus',
          'a pencil',
          'a shoe',
          'a spoon',
          'A bus is many metres long.'
        ],
        [
          'Which of these holds the most water?',
          'a bathtub',
          'a mug',
          'a bucket',
          'a spoon',
          'A bathtub holds many buckets of water.'
        ],
        [
          'Which of these is the lightest?',
          'a feather',
          'a brick',
          'a chair',
          'a melon',
          'A feather weighs almost nothing.'
        ],
        [
          'A pencil is 8 paper clips long. A crayon is 5 paper clips long. How much longer is the pencil?',
          '3 paper clips',
          '13 paper clips',
          '2 paper clips',
          '5 paper clips',
          '8 − 5 = 3.'
        ],
      ]);
    case 2:
      if (r.nextBool()) {
        final m = _in(r, 2, 9);
        return _int(r, 'How many centimetres are in $m metres?', m * 100,
            [m * 10, m * 1000, m + 100], 'One metre is 100 centimetres.',
            show: (n) => '$n cm');
      }
      final s = _in(r, 3, 9);
      return _int(
          r,
          'Each side of a square is $s cm. '
              'How far is it all the way around the square?',
          s * 4,
          [s * 2, s + 4, s * s],
          'A square has 4 equal sides: 4 × $s = ${s * 4}.',
          show: (n) => '$n cm');
    case 3:
      final a = _in(r, 5, 9), b = _in(r, 2, 4);
      return _int(
          r,
          'A rectangle is $a m long and $b m wide. What is its area?',
          a * b,
          [2 * (a + b), a + b, a * b + a],
          'Area is length × width: $a × $b = ${a * b}.',
          show: (n) => '$n square metres');
    case 4:
      final (big, small, name) = _pick(r, [
        ('kg', 'g', 'kilogram'),
        ('L', 'mL', 'litre'),
        ('km', 'm', 'kilometre')
      ]);
      final n = _in(r, 11, 79);
      final h = n % 10 == 0 ? n + 5 : n;
      return _int(
          r,
          'How many $small is ${h ~/ 10}.${h % 10} $big?',
          h * 100,
          [h * 10, h * 1000, h],
          'One $name is 1000 $small, so multiply by 1000.',
          show: (n) => '${spaced(n)} $small');
    case 5:
      final w = _in(r, 3, 8), l = w + _in(r, 2, 6);
      return _int(
          r,
          'A rectangular garden has an area of ${w * l} square metres. '
              'It is $w m wide. What is its perimeter?',
          2 * (w + l),
          [l, w + l, w * l],
          'The length is ${w * l} ÷ $w = $l m, '
              'so the perimeter is 2 × ($w + $l).',
          show: (n) => '$n m');
    case 6:
      if (r.nextBool()) {
        final b = _in(r, 3, 9) * 2, h = _in(r, 5, 11);
        return _int(
            r,
            'A triangle has a base of $b cm and a height of $h cm. '
                'What is its area?',
            b * h ~/ 2,
            [b * h, b + h, b * h ~/ 2 + h],
            'Area = ½ × base × height = ½ × $b × $h.',
            show: (n) => '$n cm²');
      }
      final a = _in(r, 3, 9), b = _in(r, 2, 6), c = _in(r, 2, 5);
      return _int(
          r,
          'A box is $a cm long, $b cm wide and $c cm high. '
              'What is its volume?',
          a * b * c,
          [a + b + c, a * b, 2 * (a * b + b * c + a * c)],
          'Volume = length × width × height = $a × $b × $c.',
          show: (n) => '$n cm³');
    case 7:
      final a = _in(r, 8, 12),
          b = _in(r, 7, 10),
          c = _in(r, 2, 4),
          d = _in(r, 2, 4);
      return _int(
          r,
          '${_cap(_an(a))} m by $b m lawn has a $c m by $d m rectangular pond in it. '
              'What area is grass?',
          a * b - c * d,
          [a * b, a * b + c * d, (a - c) * (b - d)],
          '$a × $b = ${a * b}, take away the pond, $c × $d = ${c * d}.',
          show: (n) => '$n m²');
    default:
      final (x, y, z) =
          _pick(r, [(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25)]);
      final k = x == 3 ? _in(r, 2, 5) : 1;
      if (r.nextBool()) {
        return _int(
            r,
            'The two short sides of a right-angled triangle are ${x * k} cm '
                'and ${y * k} cm. How long is the longest side?',
            z * k,
            [(x + y) * k, (x * x + y * y) * k * k, (y - x) * k],
            'Pythagoras: ${x * k}² + ${y * k}² = ${z * k}².',
            show: (n) => '$n cm');
      }
      return _int(
          r,
          'A ${z * k} m ladder leans on a wall. Its foot is ${x * k} m from '
              'the wall. How high up the wall does it reach?',
          y * k,
          [(z - x) * k, (z + x) * k, y * k + 2],
          'Pythagoras: ${z * k}² − ${x * k}² = ${y * k}².',
          show: (n) => '$n m');
  }
}

Item _data(int level, Random r) {
  final (title, unit, rows) = _pick(r, [
    (
      'Birds seen on a bushwalk',
      'birds',
      ['Magpie', 'Galah', 'Kookaburra', 'Wren']
    ),
    ('Our favourite fruit', 'votes', ['Mango', 'Apple', 'Banana', 'Grapes']),
    (
      'Seedlings grown by each group',
      'seedlings',
      ['Red', 'Blue', 'Green', 'Gold']
    ),
    (
      'Shells found at the beach',
      'shells',
      ['Monday', 'Tuesday', 'Wednesday', 'Thursday']
    ),
  ]);
  List<int> four(int low, int high) {
    final all = [for (var i = low; i <= high; i++) i]..shuffle(r);
    return all.take(4).toList();
  }

  String table(List<int> v) => '$title\n${[
        for (var i = 0; i < 4; i++) '${rows[i]}: ${v[i]}'
      ].join('\n')}';
  switch (level) {
    case 1:
      final v = four(2, 12), top = v.indexOf(v.reduce(max));
      return (
        text: '${table(v)}\n\nWhich has the most?',
        right: rows[top],
        wrong: [
          for (var i = 0; i < 4; i++)
            if (i != top) rows[i]
        ],
        why: '${v[top]} is the largest number, so it is ${rows[top]}.',
      );
    case 2:
      final v = four(4, 20);
      final a = v[0] > v[1] ? 0 : 1, b = 1 - a, d = v[a] - v[b];
      return _int(
          r,
          '${table(v)}\n\nHow many more for ${rows[a]} than ${rows[b]}?',
          d,
          [v[a] + v[b], v[a], d + 1],
          '${v[a]} − ${v[b]} = $d.');
    case 3:
      final v = four(8, 25), sum = v.reduce((a, b) => a + b);
      return _int(r, '${table(v)}\n\nHow many $unit altogether?', sum,
          [sum - 10, sum - v[3], sum + 10], '${v.join(' + ')} = $sum.');
    case 4:
      final v = four(2, 7), key = _pick(r, [4, 5, 10]), i = r.nextInt(4);
      final picture =
          [for (var k = 0; k < 4; k++) '${rows[k]}: ${'★' * v[k]}'].join('\n');
      return _int(
          r,
          '$title\n$picture\nKey: ★ = $key $unit\n\n'
              'How many $unit for ${rows[i]}?',
          v[i] * key,
          [v[i], v[i] + key, (v[i] + 1) * key],
          'Each star means $key. ${v[i]} × $key = ${v[i] * key}.');
    case 5:
      final mean = _in(r, 6, 14), a = _in(r, 1, 3), b = _in(r, 2, 5);
      final v = [mean - a, mean + a, mean - b, mean + b]..shuffle(r);
      return _int(
          r,
          '${table(v)}\n\nWhat is the mean (average)?',
          mean,
          [mean * 4, v[0] == mean + 1 ? mean + 2 : mean + 1, mean - 1],
          'Add them to get ${mean * 4}, then divide by 4.');
    case 6:
      final v = [for (var i = 0; i < 5; i++) _in(r, 3, 20)];
      final s = [...v]..sort();
      if (r.nextBool() || s[2] == v[2]) {
        return _int(
            r,
            'What is the range of these scores?\n${v.join(', ')}',
            s[4] - s[0],
            [s[4], s[2], s[4] + s[0]],
            'Range is highest minus lowest: ${s[4]} − ${s[0]}.');
      }
      return _int(
          r,
          'What is the median of these scores?\n${v.join(', ')}',
          s[2],
          [v[2], s[4] - s[0], s[3]],
          'In order: ${s.join(', ')}. The middle one is ${s[2]}.');
    case 7:
      final mean = _in(r, 8, 15);
      final v = [mean + _in(r, 1, 3), mean - _in(r, 1, 5), mean + _in(r, 0, 2)];
      final last = mean * 4 - v.reduce((a, b) => a + b);
      return _int(
          r,
          'Four tests have a mean of $mean. '
              'Three of the scores are ${v.join(', ')}. What is the fourth score?',
          last,
          [mean, last + 2, last - 2],
          'The total must be 4 × $mean = ${mean * 4}. '
              'Take away the three scores you know.');
    default:
      final n = _in(r, 4, 9), mean = _in(r, 10, 20), up = _in(r, 1, 3);
      return _int(
          r,
          '$n scores have a mean of $mean. One more score is added and the '
              'mean becomes ${mean + up}. What was the new score?',
          mean + up * (n + 1),
          [mean + up, mean + up * n, mean],
          'The total goes from $n × $mean = ${n * mean} to '
              '${n + 1} × ${mean + up} = ${(n + 1) * (mean + up)}.');
  }
}

Item _patterns(int level, Random r) {
  switch (level) {
    case 1:
      final by = _pick(r, [1, 2, 5, 10]), s = _in(r, 1, 9);
      final v = [for (var i = 0; i < 4; i++) s + i * by];
      return _int(
          r,
          'What comes next?\n${v.join(', ')}, ___',
          s + 4 * by,
          [s + 4 * by + 1, s + 5 * by, s + 4 * by - 1],
          'The pattern goes up by $by each time.');
    case 2:
      final by = _in(r, 3, 6), s = _in(r, 1, 12);
      final v = [for (var i = 0; i < 4; i++) s + i * by];
      return _int(
          r,
          'What comes next?\n${v.join(', ')}, ___',
          s + 4 * by,
          [s + 4 * by + 1, s + 5 * by, s + 4 * by - 1],
          'The pattern goes up by $by each time.');
    case 3:
      final by = _in(r, 4, 9), s = _in(r, 60, 99);
      final v = [for (var i = 0; i < 4; i++) s - i * by];
      return _int(
          r,
          'What comes next?\n${v.join(', ')}, ___',
          s - 4 * by,
          [s - 4 * by + 1, s - 5 * by, s - 2 * by],
          'The pattern goes down by $by each time.');
    case 4:
      final k = _pick(r, [2, 3]), s = _in(r, 2, 5);
      final v = [for (var i = 0; i < 4; i++) s * pow(k, i).toInt()];
      return _int(
          r,
          'What comes next?\n${v.join(', ')}, ___',
          v[3] * k,
          [v[3] + (v[3] - v[2]), v[3] + k, v[3] * k + k],
          'Each number is $k times the one before.');
    case 5:
      final a = _in(r, 3, 6), b = _in(r, 1, 4), n = _in(r, 10, 20);
      return _int(
          r,
          'Matchstick patterns use ${a + b}, ${2 * a + b}, ${3 * a + b} and '
              '${4 * a + b} matches. How many matches does pattern $n need?',
          a * n + b,
          [a * n, (a + b) * n, a * n + b + a],
          'The rule is multiply by $a, then add $b: $a × $n + $b.');
    case 6:
      if (r.nextBool()) {
        final a = _in(r, 2, 7), b = _in(r, 1, 9), x = _in(r, 3, 9);
        return _int(
            r,
            'If x = $x, what is the value of ${a}x + $b?',
            a * x + b,
            [a * (x + b), a * 10 + x + b, a + x + b],
            '${a}x means $a × $x = ${a * x}. Then add $b.');
      }
      final a = _in(r, 4, 18), x = _in(r, 5, 20);
      return _int(
          r,
          'x + $a = ${x + a}. What is x?',
          x,
          [x + 2 * a, x + 1, x - 1],
          'Take $a from both sides: ${x + a} − $a = $x.');
    case 7:
      final a = _in(r, 3, 8), b = _in(r, 2, 15), x = _in(r, 3, 11);
      return _int(
          r,
          'Solve ${a}x − $b = ${a * x - b}.',
          x,
          [x + 1, x - 1, a * x],
          'Add $b to both sides: ${a}x = ${a * x}. Then divide by $a.',
          show: (n) => 'x = $n');
    default:
      final c = _in(r, 2, 4), a = c + _in(r, 2, 4), x = _in(r, 2, 9);
      final b = _in(r, 1, 9), d = (a - c) * x + b;
      return _int(r, 'Solve ${a}x + $b = ${c}x + $d.', x, [x + 1, x + 2, d - b],
          'Take ${c}x and $b from both sides: ${a - c}x = ${d - b}.',
          show: (n) => 'x = $n');
  }
}

Item _shape(int level, Random r) => switch (level) {
      6 => _angles(r, straight: true),
      7 => _angles(r, straight: false),
      8 => _ratioAngles(r),
      _ => _fixed(r, _shapes[level]!),
    };

Item _angles(Random r, {required bool straight}) {
  if (straight && r.nextBool()) {
    final a = _in(r, 5, 31) * 5;
    return _int(
        r,
        'Two angles sit side by side on a straight line. One is $a°. '
            'What is the other?',
        180 - a,
        [a < 90 ? 90 - a : 360 - a, 360 - a, a],
        'Angles on a straight line add to 180°.',
        show: (n) => '$n°',
        gap: 10);
  }
  if (straight) {
    final a = _in(r, 7, 14) * 5, b = _in(r, 7, 14) * 5;
    return _int(
        r,
        'Two angles of a triangle are $a° and $b°. What is the third?',
        180 - a - b,
        [a + b, 360 - a - b, 90],
        'The angles in a triangle add to 180°.',
        show: (n) => '$n°',
        gap: 10);
  }
  if (r.nextBool()) {
    final top = _in(r, 2, 14) * 10;
    return _int(
        r,
        'An isosceles triangle has a top angle of $top°. '
            'What size is each of its two equal angles?',
        (180 - top) ~/ 2,
        [180 - top, top, (360 - top) ~/ 2],
        '180° − $top° = ${180 - top}°, shared equally by two angles.',
        show: (n) => '$n°',
        gap: 10);
  }
  final a = _in(r, 14, 22) * 5, b = _in(r, 14, 20) * 5, c = _in(r, 12, 18) * 5;
  return _int(
      r,
      'Three angles of a quadrilateral are $a°, $b° and $c°. '
          'What is the fourth?',
      360 - a - b - c,
      [a + b + c - 180, 180 - c, 360 - a - b],
      'The angles in a quadrilateral add to 360°.',
      show: (n) => '$n°',
      gap: 10);
}

Item _ratioAngles(Random r) {
  final (a, b, c) = _pick(r, [
    (1, 2, 3), (2, 3, 4), (3, 4, 5), (2, 3, 5), (1, 3, 5), (1, 3, 6), //
  ]);
  final unit = 180 ~/ (a + b + c);
  return _int(
      r,
      'The angles of a triangle are in the ratio $a : $b : $c. '
          'What is the size of the largest angle?',
      c * unit,
      [b * unit, a * unit, 360 ~/ (a + b + c) * c],
      'There are ${a + b + c} parts in 180°, so one part is $unit°. '
          'The largest is $c parts.',
      show: (n) => '$n°',
      gap: 10);
}

const _shapes = {
  1: [
    [
      'Which shape has 3 sides?',
      'triangle',
      'square',
      'circle',
      'rectangle',
      'A triangle always has 3 sides.'
    ],
    [
      'Which shape has no corners?',
      'circle',
      'square',
      'triangle',
      'rectangle',
      'A circle is one curved line.'
    ],
    [
      'Which shape has 4 sides that are all the same length?',
      'square',
      'triangle',
      'circle',
      'oval',
      'All 4 sides of a square are equal.'
    ],
    [
      'Which object is shaped like a ball?',
      'an orange',
      'a book',
      'a tin can',
      'a dice',
      'An orange is round every way, like a ball.'
    ],
    [
      'Which object is shaped like a box?',
      'a brick',
      'a marble',
      'a party hat',
      'a hoop',
      'A brick has flat faces and square corners.'
    ],
    [
      'How many corners does a rectangle have?',
      '4',
      '3',
      '5',
      '2',
      'Count each corner: 1, 2, 3, 4.'
    ],
    [
      'Which shape has 5 sides?',
      'pentagon',
      'square',
      'triangle',
      'circle',
      'A pentagon has 5 sides.'
    ],
    [
      'A paper square is folded in half to match two sides. What shape do you see?',
      'rectangle',
      'circle',
      'pentagon',
      'oval',
      'Half of a square folded side to side is a rectangle.'
    ],
  ],
  2: [
    [
      'How many faces does a cube have?',
      '6',
      '4',
      '8',
      '12',
      'Top, bottom and four around the sides make 6.'
    ],
    [
      'Which shape has 6 sides?',
      'hexagon',
      'pentagon',
      'octagon',
      'square',
      'A hexagon has 6 sides.'
    ],
    [
      'Which 3D shape is a tin of soup?',
      'cylinder',
      'cone',
      'sphere',
      'cube',
      'A cylinder has two flat circles and a curved side.'
    ],
    [
      'Which 3D shape comes to a point and has a round base?',
      'cone',
      'cylinder',
      'cube',
      'sphere',
      'A cone has one round base and one point.'
    ],
    [
      'You face north and turn right one quarter turn. Which way do you face?',
      'east',
      'west',
      'south',
      'north',
      'Going clockwise from north comes east.'
    ],
    [
      'Which capital letter can be folded in half so both sides match?',
      'A',
      'F',
      'G',
      'R',
      'A has a line of symmetry down the middle.'
    ],
    [
      'How many quarter turns make a full turn?',
      '4',
      '2',
      '3',
      '8',
      'Four quarters make one whole.'
    ],
    [
      'How many corners does a cube have?',
      '8',
      '4',
      '6',
      '12',
      'A cube has 4 corners on top and 4 below.'
    ],
  ],
  3: [
    [
      'How many edges does a cube have?',
      '12',
      '6',
      '8',
      '4',
      '4 on top, 4 below and 4 standing up make 12.'
    ],
    [
      'Which shape has only one pair of parallel sides?',
      'trapezium',
      'square',
      'rectangle',
      'hexagon',
      'Squares and rectangles have two pairs.'
    ],
    [
      'How many lines of symmetry does a square have?',
      '4',
      '2',
      '1',
      '8',
      'Up-down, left-right and two diagonals.'
    ],
    [
      'An angle that is smaller than a right angle is called...',
      'acute',
      'obtuse',
      'straight',
      'reflex',
      'Acute angles are less than 90°.'
    ],
    [
      'You face south and make a half turn. Which way do you face?',
      'north',
      'east',
      'west',
      'south',
      'A half turn points you the opposite way.'
    ],
    [
      'How many faces does a triangular prism have?',
      '5',
      '3',
      '6',
      '4',
      'Two triangles and three rectangles.'
    ],
    [
      'What is the size of a right angle?',
      '90°',
      '45°',
      '180°',
      '60°',
      'A right angle is a square corner, 90°.'
    ],
    [
      'Which 3D shape has 1 square face and 4 triangular faces?',
      'square pyramid',
      'cube',
      'triangular prism',
      'cone',
      'The triangles meet at a point above the square.'
    ],
  ],
  4: [
    [
      'An angle measures 125°. What type of angle is it?',
      'obtuse',
      'acute',
      'right',
      'reflex',
      'Obtuse angles are between 90° and 180°.'
    ],
    [
      'How many lines of symmetry does an equilateral triangle have?',
      '3',
      '1',
      '2',
      '6',
      'One line runs through each corner.'
    ],
    [
      'A triangle has two equal sides and one different side. What is it called?',
      'isosceles',
      'equilateral',
      'scalene',
      'right',
      'Isosceles triangles have exactly two equal sides.'
    ],
    [
      'A map scale says 1 cm = 5 km. Two towns are 6 cm apart on the map. How far apart are they really?',
      '30 km',
      '11 km',
      '65 km',
      '12 km',
      '6 × 5 = 30.'
    ],
    [
      'You face west and turn 90° clockwise. Which way do you face?',
      'north',
      'south',
      'east',
      'west',
      'Clockwise goes west, then north.'
    ],
    [
      'Which net shape is needed to make a cube?',
      '6 squares',
      '4 squares',
      '6 triangles',
      '5 squares',
      'A cube has 6 square faces.'
    ],
    [
      'A shape slides to a new place without turning. What is this called?',
      'translation',
      'rotation',
      'reflection',
      'enlargement',
      'A slide is a translation.'
    ],
    [
      'How many sides does an octagon have?',
      '8',
      '6',
      '10',
      '7',
      'Octo means eight, like octopus.'
    ],
  ],
  5: [
    [
      'Two angles make a right angle. One is 35°. What is the other?',
      '55°',
      '145°',
      '65°',
      '45°',
      '90° − 35° = 55°.'
    ],
    [
      'A point is at (3, 5). It moves 2 right and 1 down. Where is it now?',
      '(5, 4)',
      '(4, 7)',
      '(5, 6)',
      '(1, 4)',
      'Right adds to the first number; down takes from the second.'
    ],
    [
      'What is the size of an angle on a straight line?',
      '180°',
      '90°',
      '360°',
      '270°',
      'A straight line is two right angles.'
    ],
    [
      'How many vertices does a hexagonal prism have?',
      '12',
      '6',
      '8',
      '18',
      'There are 6 on each end.'
    ],
    [
      'A shape is reflected in a mirror line. Which changes?',
      'the way it faces',
      'its size',
      'its angles',
      'its side lengths',
      'A reflection flips a shape but keeps its size.'
    ],
    [
      'What is the full turn around a point?',
      '360°',
      '180°',
      '90°',
      '100°',
      'Four right angles make 360°.'
    ],
    [
      'A quadrilateral has 4 equal sides but no right angles. What is it?',
      'rhombus',
      'square',
      'rectangle',
      'trapezium',
      'A rhombus is like a pushed-over square.'
    ],
    [
      'A photo 4 cm wide and 6 cm high is enlarged to 12 cm wide. How high is it?',
      '18 cm',
      '14 cm',
      '24 cm',
      '10 cm',
      '4 to 12 is three times bigger, so 6 × 3 = 18.'
    ],
  ],
};

Item _chance(int level, Random r) {
  switch (level) {
    case 1:
      return _fixed(r, const [
        [
          'Which of these is impossible?',
          'a cat reading a book aloud',
          'rain next week',
          'finding a red leaf',
          'seeing a dog today',
          'Cats cannot read aloud.'
        ],
        [
          'Which of these is certain?',
          'Tuesday comes after Monday',
          'it will rain today',
          'you will see a kangaroo',
          'you will win a race',
          'The days always go in the same order.'
        ],
        [
          'A bag has only blue balls. You take one out. What colour will it be?',
          'blue',
          'red',
          'green',
          'it could be any colour',
          'Every ball in the bag is blue.'
        ],
        [
          'A bag has 9 red and 1 blue counter. Which are you most likely to take?',
          'red',
          'blue',
          'both are the same',
          'green',
          'There are many more red counters.'
        ],
        [
          'You toss a coin. What can it land on?',
          'heads or tails',
          'only heads',
          'only tails',
          'a six',
          'A coin has two sides.'
        ],
      ]);
    case 2:
    case 3:
      final big = _in(r, 6, 9), mid = _in(r, 3, 5), low = _in(r, 1, 2);
      final names = ['red', 'blue', 'green']..shuffle(r);
      final most = r.nextBool();
      return (
        text: 'A bag holds $big ${names[0]}, $mid ${names[1]} and $low '
            '${names[2]} marbles. You take one without looking. '
            'Which colour is ${most ? 'most' : 'least'} likely?',
        right: most ? names[0] : names[2],
        wrong: [
          most ? names[2] : names[0],
          names[1],
          'they are all equally likely',
        ],
        why: 'There are ${most ? 'more' : 'fewer'} '
            '${most ? names[0] : names[2]} marbles than any other colour.',
      );
    case 4:
    case 5:
      final a = _in(r, 1, 4), b = _in(r, 5, 7);
      return (
        text: 'A bag holds $a red and $b blue marbles. You take one without '
            'looking. What is the chance it is red?',
        right: '$a out of ${a + b}',
        wrong: ['$a out of $b', '$b out of ${a + b}', '1 out of ${a + b + 1}'],
        why: 'There are ${a + b} marbles altogether and $a are red.',
      );
    case 6:
      final p = _in(r, 2, 17) * 5;
      final q = p == 50 ? 55 : p;
      return _int(
          r,
          'The chance of rain is $q%. What is the chance it will not rain?',
          100 - q,
          [q, 50, 100 - q + 10],
          'The two chances add to 100%.',
          show: (n) => '$n%',
          gap: 5);
    case 7:
      final each = _in(r, 2, 6) * 10;
      return _int(
          r,
          'A fair six-sided dice is rolled ${each * 6} times. '
              'About how many times should it land on 4?',
          each,
          [each * 4, each * 3, each * 2],
          'Each number has a 1 in 6 chance, and ${each * 6} ÷ 6 = $each.',
          gap: 10);
    default:
      final a = _in(r, 2, 4), t = _pick(r, [5, 7, 9]);
      return (
        text: 'A bag has $a red and ${t - a} blue counters. One is taken, '
            'put back, and another is taken. '
            'What is the chance both are red?',
        right: '${a * a}/${t * t}',
        wrong: ['${2 * a}/${2 * t}', '$a/$t', '${a * a}/$t'],
        why: 'Each draw has a $a/$t chance. '
            'Multiply: $a/$t × $a/$t = ${a * a}/${t * t}.',
      );
  }
}
