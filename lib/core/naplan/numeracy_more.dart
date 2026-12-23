part of 'numeracy_items.dart';

/// A second family of styles for every topic and level, so a quest is not ten
/// of the same question with new numbers.
const _more = <String, Item Function(int level, Random r)>{
  'number': _number2,
  'counting': _counting2,
  'addition': _addition2,
  'subtraction': _subtraction2,
  'multiplication': _multiplication2,
  'division': _division2,
  'fractions': _fractions2,
  'problems': _problems2,
  'time': _time2,
  'measurement': _measurement2,
  'data': _data2,
  'patterns': _patterns2,
  'shape': _shape2,
  'chance': _chance2,
};

/// [wrong] may hold spare or repeated answers: three different ones are kept.
Item _q(String text, String right, List<String> wrong, String why) => (
      text: text,
      right: right,
      wrong: ({...wrong}..remove(right)).take(3).toList(),
      why: why,
    );

/// [n] different whole numbers from [low] to [high].
List<int> _different(Random r, int n, int low, int high) {
  final out = <int>{};
  while (out.length < n) {
    out.add(_in(r, low, high));
  }
  return out.toList();
}

/// "a 7" but "an 8", "an 11", "an 18" and "an 80".
String _an(int n) =>
    '$n'.startsWith('8') || n == 11 || n == 18 ? 'an $n' : 'a $n';

String _cap(String s) => s[0].toUpperCase() + s.substring(1);

int _gcd(int a, int b) => b == 0 ? a : _gcd(b, a % b);

/// A fraction in its simplest form.
String _frac(int top, int bottom) {
  final g = _gcd(top, bottom);
  return '${top ~/ g}/${bottom ~/ g}';
}

/// A place on a number line, named here and dragged to in the 3D world.
/// Values are whole numbers that [show] turns into labels.
Item _onLine(Random r, int from, int step, int steps, String Function(int) show,
    [List<String> spare = const []]) {
  int at;
  do {
    at = _in(r, 1, steps - 1);
  } while (from + at * step == 0);
  final right = show(from + at * step);
  return _q(
    'A number line goes from ${show(from)} to ${show(from + steps * step)} '
        'in $steps equal steps.\n'
        'Which number is $at ${at == 1 ? 'step' : 'steps'} after ${show(from)}?',
    right,
    [
      for (final d in [1, -1, 2, -2, 3, -3])
        if (at + d > 0 && at + d < steps) show(from + (at + d) * step),
      ...spare,
    ],
    'Each step is worth ${show(step)}, so $at ${at == 1 ? 'step' : 'steps'} '
        'from ${show(from)} makes $right.',
  );
}

Item _numberLine(int level, Random r) {
  int hundreds() => _in(r, 1, 8) * 100;
  // From, step and number of steps. Decimals are counted in hundredths.
  final (from, step, steps, show) = switch (level) {
    1 => _pick(r, [
        (0, 1, 10, spaced),
        (0, 2, 10, spaced),
        (0, 10, 10, spaced),
        (_in(r, 1, 8) * 10, 1, 10, spaced),
      ]),
    2 => _pick(r, [
        (hundreds(), 10, 10, spaced),
        (0, 100, 10, spaced),
        (_in(r, 0, 5) * 10, 5, 10, spaced),
      ]),
    3 => _pick(r, [
        (_in(r, 1, 8) * 1000, 100, 10, spaced),
        (0, 25, 8, spaced),
        (0, 10, 10, _dec),
      ]),
    4 => _pick(r, [
        (_in(r, 1, 8) * 10000, 1000, 10, spaced),
        (_in(r, 1, 9) * 100, 10, 10, _dec),
        (_in(r, 1, 5) * 100, 20, 5, _dec),
      ]),
    5 => _pick(r, [
        (_in(r, 10, 89) * 10, 1, 10, _dec),
        (-10, 2, 10, spaced),
        (-5, 1, 10, spaced),
      ]),
    6 => _pick(r, [
        (_in(r, 10, 89) * 10, 2, 5, _dec),
        (-20, 5, 8, spaced),
        (-50, 10, 10, spaced),
      ]),
    7 => _pick(r, [
        (-100, 20, 10, _dec),
        (-100, 25, 8, _dec),
        (-_in(r, 2, 9) * 100, 10, 10, _dec),
      ]),
    _ => _pick(r, [
        (-250, 50, 10, _dec),
        (-50, 10, 10, _dec),
        (-_in(r, 11, 89) * 10, 1, 10, _dec),
      ]),
  };
  return _onLine(r, from, step, steps, show);
}

Item _fractionLine(int level, Random r) {
  final d = _pick(
      r,
      switch (level) {
        1 => [3, 4, 5],
        2 => [5, 6, 8],
        3 => [4, 6, 8, 10],
        _ => [3, 4, 5, 6, 8],
      });
  // How many whole numbers the line covers, and where it starts.
  final (from, wholes) = switch (level) {
    1 || 2 => (0, 1),
    3 => (_in(r, 0, 1), d < 6 ? 2 : 1),
    4 => (_in(r, 0, 5), d < 6 ? 2 : 1),
    5 || 6 => (_in(r, 2, 9), d < 6 ? 2 : 1),
    7 => (-1, d < 6 ? 2 : 1),
    _ => (-_in(r, 2, 6), d < 6 ? 2 : 1),
  };
  String show(int n) {
    final sign = n < 0 ? '−' : '', whole = n.abs() ~/ d, part = n.abs() % d;
    if (part == 0) return '$sign$whole';
    final small = _frac(part, d);
    return '$sign${whole == 0 ? small : _mixedNumber(whole, small)}';
  }

  return _onLine(r, from * d, 1, wholes * d, show, [
    // The usual slips: counting the marks, or the wrong number of parts.
    if (from == 0) ...['1/${d + 1}', '2/${d + 1}', '1/${d + 2}'],
  ]);
}

/// A wide space, or 1 2/5 reads as twelve fifths.
String _mixedNumber(int whole, String part) => '$whole\u2002$part';

Item _biggest(Random r, List<int> n, String Function(int) show, String why) {
  final big = r.nextBool();
  final sorted = [...n]..sort();
  if (r.nextBool()) {
    String list(Iterable<int> order) => order.map(show).join(', ');
    final [a, b, c, d] = big ? sorted.reversed.toList() : sorted;
    return _q(
      'Put these numbers in order, ${big ? 'largest' : 'smallest'} first.\n'
      '${list(n)}',
      list([a, b, c, d]),
      [
        list([a, c, b, d]),
        list([d, c, b, a]),
        list([b, a, c, d]),
      ],
      why,
    );
  }
  final right = big ? sorted.last : sorted.first;
  return _q(
    'Which number is the ${big ? 'largest' : 'smallest'}?',
    show(right),
    [
      for (final x in n)
        if (x != right) show(x)
    ],
    why,
  );
}

Item _number2(int level, Random r) {
  switch (level) {
    case 1:
      return _biggest(r, _different(r, 4, 11, 99), spaced,
          'Compare the tens first, then the ones.');
    case 2:
      if (r.nextBool()) {
        final h = _in(r, 1, 9);
        final d = _different(r, 4, 0, 99);
        return _biggest(r, [for (final x in d) h * 100 + x], spaced,
            'The hundreds are the same, so compare the tens, then the ones.');
      }
      final n = _in(r, 111, 989), add = _pick(r, [1, 10, 100]);
      return _int(
          r,
          'What number is $add more than $n?',
          n + add,
          [n + add * 10, n - add, n + (add == 1 ? 10 : 1)],
          'Only the ${{
            1: 'ones',
            10: 'tens',
            100: 'hundreds'
          }[add]} grow by one: $n + $add = ${n + add}.');
    case 3:
      final th = _in(r, 1, 9), h = _in(r, 1, 9), o = _in(r, 1, 9);
      return _int(
          r,
          'Which number is the same as ${th}000 + ${h}00 + $o?',
          th * 1000 + h * 100 + o,
          [
            th * 1000 + h * 100 + o * 10,
            th * 100 + h * 10 + o,
            th * 1000 + h * 10 + o
          ],
          'There are no tens, so a zero holds that place.');
    case 4:
      final d = [1, 2, 3, 4, 5, 6, 7, 8, 9]..shuffle(r);
      final n = int.parse(d.take(5).join()), t = d[1];
      return _q(
          'What is the value of the $t in ${spaced(n)}?',
          spaced(t * 1000),
          [spaced(t * 100), spaced(t * 10000), '$t'],
          'It sits in the thousands place.');
    case 5:
      final w = _in(r, 0, 9), a = _different(r, 4, 1, 9);
      return _biggest(
          r,
          [
            w * 100 + a[0],
            w * 100 + a[1] * 10,
            w * 100 + a[2] * 10 + a[3],
            w * 100 + 100
          ],
          _dec,
          'Line up the decimal points and compare from the left.');
    case 6:
      final n = _in(r, 1, 99) * 1000 + _in(r, 101, 989);
      final x = n / 1000;
      final up = (n / 10).round();
      return _q(
          'Round ${x.toStringAsFixed(3)} to two decimal places.',
          (up / 100).toStringAsFixed(2),
          [
            ((up + 1) / 100).toStringAsFixed(2),
            ((up - 1) / 100).toStringAsFixed(2),
            ((up + 10) / 100).toStringAsFixed(2)
          ],
          'Look at the third decimal place: 5 or more rounds up.');
    case 7:
      final a = _in(r, 11, 99), p = _in(r, 3, 6);
      final n = a * pow(10, p).toInt();
      final b = a % 10 == 0 ? '${a ~/ 10}' : '${a ~/ 10}.${a % 10}';
      return _q(
          'Write ${spaced(n)} in scientific notation.',
          '$b × 10${_power(p + 1)}',
          [
            '$b × 10${_power(p)}',
            '$b × 10${_power(p + 2)}',
            '$a × 10${_power(p + 1)}'
          ],
          'The first number must be from 1 up to 10. The point moves ${p + 1} places.');
    default:
      final n = _in(r, 2, 11), low = n * n;
      final x = low + _in(r, 1, 2 * n);
      return _q(
          'Between which two whole numbers is √$x?',
          '$n and ${n + 1}',
          [
            '${n - 1} and $n',
            '${n + 1} and ${n + 2}',
            '${x ~/ 2} and ${x ~/ 2 + 1}',
            '${n + 3} and ${n + 4}'
          ],
          '$n² = $low and ${n + 1}² = ${(n + 1) * (n + 1)}, and $x is between them.');
  }
}

Item _counting2(int level, Random r) {
  switch (level) {
    case 1:
      if (r.nextBool()) {
        final n = _in(r, 11, 60), odd = r.nextBool();
        final right = n.isOdd == odd ? n : n + 1;
        return _q(
            'Which number is ${odd ? 'odd' : 'even'}?',
            '$right',
            ['${right + 1}', '${right + 3}', '${right - 1}'],
            odd
                ? 'Odd numbers end in 1, 3, 5, 7 or 9.'
                : 'Even numbers end in 0, 2, 4, 6 or 8.');
      }
      final s = _in(r, 12, 60);
      return _int(
          r,
          'Count backwards. What comes next?\n${s + 3}, ${s + 2}, ${s + 1}, ___',
          s,
          [s + 2, s - 1, s + 4],
          'Each number is one less.');
    case 2:
      final by = _pick(r, [3, 4, 5]), k = _in(r, 3, 9);
      return _int(
          r,
          'Tins are packed in groups of $by. How many tins are in $k groups?',
          by * k,
          [by * (k + 1), by + k, by * (k - 1)],
          'Count by ${by}s, $k times: $by × $k = ${by * k}.');
    case 3:
      final by = _pick(r, [20, 50, 25, 100]), s = _in(r, 8, 20) * by;
      return _int(
          r,
          'Count back by ${by}s. What is missing?\n$s, ${s - by}, ___, ${s - 3 * by}',
          s - 2 * by,
          [s - 2 * by + 10, s - 4 * by, s - by - 10],
          'Take away $by each time.');
    case 4:
      final n = _in(r, 3, 12), k = _in(r, 3, 9), m = n * k;
      return _int(r, 'Which number is a multiple of $n?', m,
          [m + 1, m - 1, m + 2 == m + n ? m + 3 : m + 2], '$n × $k = $m.');
    case 5:
      final (n, count, list) = _pick(r, [
        (12, 6, '1, 2, 3, 4, 6, 12'),
        (18, 6, '1, 2, 3, 6, 9, 18'),
        (16, 5, '1, 2, 4, 8, 16'),
        (20, 6, '1, 2, 4, 5, 10, 20'),
        (15, 4, '1, 3, 5, 15'),
        (24, 8, '1, 2, 3, 4, 6, 8, 12, 24'),
        (28, 6, '1, 2, 4, 7, 14, 28'),
        (25, 3, '1, 5, 25'),
        (30, 8, '1, 2, 3, 5, 6, 10, 15, 30'),
        (17, 2, '1, 17'),
        (36, 9, '1, 2, 3, 4, 6, 9, 12, 18, 36'),
        (14, 4, '1, 2, 7, 14'),
      ]);
      return _int(r, 'How many factors does $n have?', count,
          [count + 1, count - 1, count + 2], 'The factors are $list.');
    case 6:
      if (r.nextBool()) {
        final (a, b) = _pick(r, [
          (4, 6), (6, 8), (10, 15), (8, 12), (9, 12), (4, 10), (6, 15), //
          (12, 18), (5, 8), (6, 14),
        ]);
        final m = a * b ~/ _gcd(a, b);
        return _int(
            r,
            'One light flashes every $a seconds and another every $b seconds. They flash together now. How many seconds until they flash together again?',
            m,
            [a * b == m ? m * 2 : a * b, a + b, b],
            '$m is the first number in both the ${a}s and the ${b}s.');
      }
      final n = _in(r, 4, 15);
      return _int(r, 'What is $n²?', n * n, [n * 2, n * n + n, n * n - 1],
          '$n² means $n × $n.');
    case 7:
      final n = _in(r, 3, 20);
      final cube = n <= 6 && r.nextBool();
      return cube
          ? _int(r, 'What is $n³?', n * n * n, [n * 3, n * n, n * n * n + n],
              '$n × $n × $n = ${n * n * n}.')
          : _int(r, 'What is √${n * n}?', n, [n * n ~/ 2, n + 1, n - 1],
              '$n × $n = ${n * n}.');
    default:
      final a = _in(r, 2, 5), b = _in(r, 2, 4), c = _in(r, 1, 2);
      final n = _pick(r, [2, 3, 5]);
      return _q(
          'Which is equal to ($n${_power(a)} × $n${_power(b)}) ÷ $n${_power(c)}?',
          '$n${_power(a + b - c)}',
          [
            '$n${_power(a * b - c)}',
            '$n${_power(a + b + c)}',
            '${n * n}${_power(a + b - c)}',
            '$n${_power(a + b - c + 1)}',
            '$n${_power(a + b + c + 2)}'
          ],
          'Add the powers to multiply, subtract to divide: $a + $b − $c = ${a + b - c}.');
  }
}

Item _addition2(int level, Random r) {
  switch (level) {
    case 1:
      final a = _in(r, 2, 9), b = _in(r, 2, 9);
      return _int(r, '$a + ___ = ${a + b}\nWhat is missing?', b,
          [a + b, b + 1, b - 1], 'Count up from $a to ${a + b}.');
    case 2:
      final a = _in(r, 1, 7) * 10, b = _in(r, 1, 2) * 10, c = _in(r, 2, 9);
      return _int(
          r,
          '$a + $b + $c = ?',
          a + b + c,
          [a + b + c * 10, a + b, a + b + c + 10],
          'Add the tens, then the ones.');
    case 3:
      final a = _in(r, 105, 480), b = _in(r, 105, 480);
      final who = _pick(r, _names);
      return _int(
          r,
          '$who drove $a km on Friday and $b km on Saturday. How far is that altogether?',
          a + b,
          [a + b - 10, a + b + 100, (a - b).abs()],
          'Add the two distances: $a + $b.',
          show: (n) => '$n km',
          gap: 10);
    case 4:
      final a = _in(r, 21, 89) * 100 + 98, b = _in(r, 12, 87) * 10 + 5;
      return _int(
          r,
          'Which is the best estimate of ${spaced(a)} + ${spaced(b)}?',
          ((a + b) / 100).round() * 100,
          [
            ((a + b) / 100).round() * 100 + 1000,
            a - b,
            ((a + b) / 100).round() * 100 - 1000
          ],
          'Round first: ${spaced(a + 2)} plus about ${spaced((b / 100).round() * 100)}.',
          gap: 100);
    case 5:
      final a = _in(r, 15, 95) * 10, b = _in(r, 105, 995);
      final who = _pick(r, _names);
      return _int(
          r,
          '$who buys lunch for ${_cash(a)} and a drink for ${_cash(b)}. What is the total?',
          a + b,
          [a + b + 100, a + b - 10, a + b + 10],
          'Add the dollars and the cents: ${_cash(a)} + ${_cash(b)}.',
          show: _cash,
          gap: 5);
    case 6:
      final a = _in(r, 1, 5), up = _in(r, 2, 30);
      return _int(
          r,
          'A lift is on floor −$a, below the street. It goes up $up floors. '
              'Which floor is it on now?',
          up - a,
          [-up - a, a + up, a - up],
          'Start at −$a and count up $up.',
          negatives: true);
    case 7:
      final a = _in(r, 2, 8), b = _in(r, 2, 8), x = _in(r, 2, 9);
      return _int(
          r,
          'What is ${a}x + ${b}x when x = $x?',
          (a + b) * x,
          [a + b + x, a * x + b, (a * b) * x],
          '${a}x + ${b}x = ${a + b}x, and ${a + b} × $x = ${(a + b) * x}.');
    default:
      final a = _in(r, 2, 6),
          b = _in(r, 1, 8),
          c = _in(r, 2, 6),
          d = _in(r, 1, 8);
      return _q(
          'Which is the same as (${a}x + $b) + (${c}x − $d)?',
          _line(a + c, b - d),
          {
            _line(a + c, b + d),
            _line(a - c == 0 ? a + c + 1 : a - c, b - d),
            _line(a + c, d - b),
            _line(a * c + 20, b - d)
          }.where((s) => s != _line(a + c, b - d)).take(3).toList(),
          'Add the x terms, then the numbers: $b − $d = ${spaced(b - d)}.');
  }
}

/// `4x + 3`, `x − 2` or `5x`.
String _line(int m, int c) {
  final x = m == 1
      ? 'x'
      : m == -1
          ? '−x'
          : '${spaced(m)}x';
  return c == 0
      ? x
      : c > 0
          ? '$x + $c'
          : '$x − ${-c}';
}

Item _subtraction2(int level, Random r) {
  switch (level) {
    case 1:
      final a = _in(r, 9, 18), b = _in(r, 2, 8);
      return _int(
          r,
          '$a − ___ = ${a - b}\nWhat is missing?',
          b,
          [a - b == b ? b + 2 : a - b, b + 1, b - 1],
          'Count back from $a to ${a - b}.');
    case 2:
      final [a, b] = _different(r, 2, 12, 95);
      final big = max(a, b), small = min(a, b);
      return _int(
          r,
          'One rope is $big cm long. Another is $small cm. How much longer is the first rope?',
          big - small,
          [big + small, big - small + 10, big - small + 1],
          'Find the difference: $big − $small.',
          show: (n) => '$n cm');
    case 3:
      final a = _in(r, 5, 9) * 100, b = _in(r, 101, 389);
      return _int(r, '$a − ___ = ${a - b}\nWhat is missing?', b,
          [b + 10, b + 100, a + b], 'Take ${a - b} from $a.',
          gap: 10);
    case 4:
      final born = _in(r, 1862, 1949), age = _in(r, 41, 89);
      return _int(
          r,
          'A bridge was built in $born and replaced in ${born + age}. How many years did it last?',
          age,
          [age + 10, age - 10, 100 - age == age ? age + 1 : 100 - age],
          '${born + age} − $born = $age.',
          show: (n) => '$n years');
    case 5:
      final cost = _in(r, 105, 1890);
      return _int(
          r,
          'What is the change from \$20 for a meal that costs ${_cash(cost)}?',
          2000 - cost,
          [2100 - cost, 1990 - cost, 2010 - cost],
          'Count up from ${_cash(cost)} to \$20.',
          show: _cash,
          gap: 5);
    case 6:
      final a = _in(r, 4, 18), b = _in(r, 3, 15);
      return _int(
          r,
          'It is $a°C outside and −$b°C in the freezer. What is the difference?',
          a + b,
          [(a - b).abs(), a + b + 10, a + b - 1],
          'Go down $a to zero, then $b more.',
          show: (n) => '$n°C');
    case 7:
      final a = _in(r, 6, 12),
          b = _in(r, 2, 5),
          x = _in(r, 2, 9),
          c = _in(r, 1, 9);
      return _int(
          r,
          'What is ${a}x − ${b}x − $c when x = $x?',
          (a - b) * x - c,
          [(a - b) * x + c, (a + b) * x - c, a - b - c + x],
          '${a}x − ${b}x = ${a - b}x, so ${(a - b) * x} − $c.',
          negatives: true);
    default:
      final a = _in(r, 4, 9),
          b = _in(r, 1, 9),
          c = _in(r, 2, 3),
          d = _in(r, 1, 9);
      final right = _line(a - c, b - d == 0 ? 0 : b + d);
      final fixed = _line(a - c, b + d);
      return _q(
          'Simplify (${a}x + $b) − (${c}x − $d).',
          fixed,
          {
            _line(a - c, b - d),
            _line(a + c, b + d),
            _line(a - c, -b - d),
            right
          }.where((s) => s != fixed).take(3).toList(),
          'Taking away −$d is the same as adding $d.');
  }
}

Item _multiplication2(int level, Random r) {
  switch (level) {
    case 1:
      final a = _in(r, 2, 5), b = _in(r, 2, 6);
      final sum = List.filled(a, '$b').join(' + ');
      return _q(
          'Which is the same as $sum?',
          '$a × $b',
          ['$a + $b', '${a + 1} × $b', '$a × ${b + 1}'],
          'There are $a groups of $b.');
    case 2:
      final a = _pick(r, [2, 3, 5, 10]), b = _in(r, 3, 10);
      return _int(
          r,
          '$a × ___ = ${a * b}\nWhat is missing?',
          b,
          [b + 1, b - 1, a * b - a],
          'Count by ${a}s until you reach ${a * b}.');
    case 3:
      final a = _in(r, 3, 9), b = _in(r, 3, 9);
      final what = _pick(r, [
        ('spiders with 8 legs each', 'legs', 8),
        ('ants with 6 legs each', 'legs', 6),
        ('weeks', 'days', 7),
        ('cartons with 6 eggs each', 'eggs', 6),
        ('tables with 4 chairs each', 'chairs', 4),
        ('teams with 9 players each', 'players', 9),
      ]);
      final n = a + b - 2 > 12 ? 12 : a + b - 2;
      return _int(
          r,
          'How many ${what.$2} do $n ${what.$1} have altogether?',
          n * what.$3,
          [n + what.$3, (n + 1) * what.$3, (n - 1) * what.$3],
          '$n × ${what.$3} = ${n * what.$3}.');
    case 4:
      final a = _in(r, 3, 9), b = _in(r, 2, 9), z = _pick(r, [10, 100]);
      return _int(
          r,
          '$a × ${b * z} = ?',
          a * b * z,
          [a * b * z * 10, a * b * z ~/ 10, a + b * z],
          '$a × $b = ${a * b}, then multiply by $z.',
          gap: z);
    case 5:
      final a = _in(r, 12, 39), b = _pick(r, [20, 30, 40, 50]);
      return _int(
          r,
          'Which is the best estimate of ${a * 10 + 1} × ${b - 1}?',
          a * 10 * b,
          [a * b, a * 100 * b, a * 10 + b],
          'Round first: ${a * 10} × $b = ${spaced(a * 10 * b)}.');
    case 6:
      final a = _in(r, 2, 9), b = _in(r, 2, 9), c = _in(r, 2, 9);
      return _int(
          r,
          '$a + $b × $c = ?',
          a + b * c,
          [(a + b) * c, a * b + c, a + b + c],
          'Multiply before you add: $b × $c = ${b * c}.');
    case 7:
      final a = _in(r, 2, 9), b = _in(r, 2, 9);
      return _q(
          'Expand $a(x + $b).',
          '${a}x + ${a * b}',
          ['${a}x + $b', 'x + ${a * b}', '${a}x + ${a * b + a}'],
          'Multiply both terms by $a.');
    default:
      final a = _in(r, 2, 9), b = _in(r, 1, 8);
      return _q(
          'Expand (x + $a)(x + $b).',
          'x² + ${a + b}x + ${a * b}',
          [
            'x² + ${a * b == a + b ? a + b + 1 : a * b}x + ${a + b}',
            'x² + ${a * b + 20}',
            'x² + ${a + b}x + ${a + b + a * b}'
          ],
          'x × x, then ${a}x + ${b}x, then $a × $b.');
  }
}

Item _division2(int level, Random r) {
  switch (level) {
    case 1:
      final n = _in(r, 2, 6), g = _pick(r, [2, 3, 5]);
      return _int(
          r,
          '${n * g} socks are put into groups of $g. How many groups are there?',
          n,
          [n + 1, n * g - g, n - 1],
          'Count by ${g}s to reach ${n * g}.');
    case 2:
      final a = _in(r, 2, 10), b = _pick(r, [2, 5, 10, 3]);
      return _q(
          'Which number sentence helps you work out ${a * b} ÷ $b?',
          '$b × $a = ${a * b}',
          [
            '${a * b} + $b = ${a * b + b}',
            '${a * b} − $b = ${a * b - b}',
            '$a + $b = ${a + b}'
          ],
          'Division undoes multiplication.');
    case 3:
      final a = _in(r, 3, 9), b = _in(r, 4, 9);
      return _int(r, '___ ÷ $a = $b\nWhat is missing?', a * b,
          [a + b, a * b + a, a * b - b], 'Work backwards: $b × $a = ${a * b}.');
    case 4:
      final b = _in(r, 3, 9), q = _in(r, 5, 19), rem = _in(r, 1, b - 1);
      return _int(
          r,
          'What is the remainder when ${b * q + rem} is divided by $b?',
          rem,
          [rem + 1, rem == 1 ? 3 : rem - 1, q],
          '$b × $q = ${b * q}, with $rem left over.');
    case 5:
      final b = _in(r, 3, 9), each = _in(r, 21, 95) * 5;
      return _int(
          r,
          '$b friends share a bill of ${_cash(b * each)} equally. How much does each pay?',
          each,
          [each + 100, each + 10, each * 2],
          'Divide ${_cash(b * each)} by $b.',
          show: _cash,
          gap: 5);
    case 6:
      final d = _pick(r, [2, 4, 5]), q = _in(r, 11, 99);
      return _int(
          r,
          '${_dec(d * q * 10)} ÷ $d = ?',
          q * 10,
          [q * 100, q, q * 10 + 10],
          'Divide as usual and keep the decimal point in line.',
          show: _dec);
    case 7:
      final a = _in(r, 2, 9), b = _in(r, 2, 9);
      return _int(r, '−${a * b} ÷ −$b = ?', a, [-a, a * b - b, -a * b],
          'A negative divided by a negative is positive.',
          negatives: true);
    default:
      final a = _in(r, 2, 6), b = _in(r, 2, 9), c = _in(r, 2, 9);
      return _q(
          'Simplify (${a * b}x + ${a * c}) ÷ $a.',
          '${b}x + $c',
          ['${b}x + ${a * c}', '${a * b}x + $c', '${b + c}x'],
          'Divide both terms by $a.');
  }
}

Item _fractions2(int level, Random r) {
  switch (level) {
    case 1:
      final (n, name) = _pick(r, [(2, 'halves'), (4, 'quarters')]);
      final what =
          _pick(r, ['pizza', 'cake', 'sandwich', 'apple', 'pie', 'orange']);
      if (r.nextBool()) {
        return _int(
            r,
            'A $what is cut into $name. How many equal pieces are there?'
                .replaceFirst('A apple', 'An apple')
                .replaceFirst('A orange', 'An orange'),
            n,
            [n + 1, n == 2 ? 4 : 2, 8],
            'There are $n $name in one whole.');
      }
      final w = _in(r, 2, 5);
      return _int(
          r,
          'How many $name are in $w ${what == 'sandwich' ? 'sandwiches' : '${what}s'}?',
          n * w,
          [w, n + w == n * w ? n * w + 1 : n + w, n * w + n],
          'Each one has $n $name.');
    case 2:
      final d = _pick(r, [3, 4, 5, 6, 8]), n = _in(r, 1, d - 1);
      return _q(
          'A rectangle has $d equal parts. $n ${n == 1 ? 'part is' : 'parts are'} shaded. What fraction is shaded?',
          '$n/$d',
          ['$d/$n', '$n/${d + n}', '1/${d + 1}', '${n + 1}/$d'],
          '$n out of $d equal parts.');
    case 3:
      final ds = _different(r, 4, 2, 12), big = r.nextBool();
      final right = big ? ds.reduce(min) : ds.reduce(max);
      return _q(
          'Which fraction is the ${big ? 'largest' : 'smallest'}?',
          '1/$right',
          [
            for (final d in ds)
              if (d != right) '1/$d'
          ],
          'More parts means smaller parts.');
    case 4:
      final d = _in(r, 5, 12), a = _in(r, 1, d - 3), b = _in(r, 1, d - a - 1);
      return _q(
          '$a/$d + $b/$d = ?',
          '${a + b}/$d',
          [
            '${a + b}/${d * 2}',
            '${a * b == a + b ? a * b + 1 : a * b}/$d',
            '${a + b + 1}/$d',
            '${a + b - 1}/$d'
          ],
          'The parts are the same size, so add only the top numbers.');
    case 5:
      final (f, d, p) = _pick(r, [
        ('1/2', '0.5', '50%'),
        ('1/4', '0.25', '25%'),
        ('3/4', '0.75', '75%'),
        ('1/5', '0.2', '20%'),
        ('2/5', '0.4', '40%'),
        ('3/5', '0.6', '60%'),
        ('4/5', '0.8', '80%'),
        ('1/10', '0.1', '10%'),
        ('3/10', '0.3', '30%'),
        ('7/10', '0.7', '70%'),
        ('9/10', '0.9', '90%'),
        ('1/20', '0.05', '5%'),
      ]);
      final swap = r.nextBool();
      final other = p == '40%' ? '45%' : '40%';
      return swap
          ? _q(
              'Which percentage is equal to $f?',
              p,
              [
                other,
                '${int.parse(p.replaceAll('%', '')) + 15}%',
                '${int.parse(p.replaceAll('%', '')) + 3}%',
                '12%'
              ],
              '$f is $d, which is $p.')
          : _q(
              'Which decimal is equal to $f?',
              d,
              {
                f.replaceFirst('/', '.'),
                '${double.parse(d) + 1}',
                d == '0.35' ? '0.15' : '0.35'
              }.where((s) => s != d).toList(),
              'Divide the top by the bottom to get $d.');
    case 6:
      final d = _in(r, 3, 8), w = _in(r, 2, 6), n = _in(r, 1, d - 1);
      return _q(
          'Write ${w * d + n}/$d as a mixed number.',
          _mixedNumber(w, '$n/$d'),
          [
            _mixedNumber(w + 1, '$n/$d'),
            _mixedNumber(n, '$w/$d'),
            _mixedNumber(w, '${n + 1}/$d'),
            _mixedNumber(w - 1, '$n/$d')
          ],
          '$d goes into ${w * d + n} $w times with $n left over.');
    case 7:
      final from = _in(r, 2, 16) * 10, p = _pick(r, [10, 20, 30, 50]);
      return _q(
          'A fee rises from \$$from to \$${from * (100 + p) ~/ 100}. What is the percentage increase?',
          '$p%',
          ['${p + 5}%', '${100 + p}%', '${p ~/ 2}%'],
          'It rose by \$${from * p ~/ 100}, and that is $p% of \$$from.');
    default:
      final a = _pick(r, [10, 20, 50]), n = _in(r, 2, 9) * 100;
      final after = n * (100 + a) * (100 - a) ~/ 10000;
      return _int(
          r,
          'A price of \$$n goes up by $a%, then the new price goes down by $a%. What is the final price?',
          after,
          [n, n * (100 + a) ~/ 100, n * (100 - a) ~/ 100],
          'Up: \$${n * (100 + a) ~/ 100}. Then $a% comes off the bigger price.',
          show: (x) => '\$$x');
  }
}

Item _problems2(int level, Random r) {
  final who = _pick(r, _names);
  switch (level) {
    case 1:
      final a = _in(r, 3, 9), b = _in(r, 2, 6), c = _in(r, 1, 4);
      return _int(
          r,
          '$a children are on a bus. $b get on and $c get off. How many are on the bus now?',
          a + b - c,
          [a + b + c, a + b, a - b + c],
          '$a + $b − $c = ${a + b - c}.');
    case 2:
      final a = _in(r, 2, 6), more = _in(r, 2, 6);
      return _int(
          r,
          '$who has $a marbles. Kim has $more more than $who. How many do they have altogether?',
          a * 2 + more,
          [a + more, a * 2 + more + 1, a * 2],
          'Kim has ${a + more}. Then $a + ${a + more} = ${a * 2 + more}.');
    case 3:
      final w = _in(r, 3, 9), save = _in(r, 4, 9), start = _in(r, 5, 20);
      return _int(
          r,
          '$who has \$$start and saves \$$save each week. How much will there be after $w weeks?',
          start + save * w,
          [save * w, start + save + w, (start + save) * w],
          '$w × \$$save = \$${w * save}. Then add \$$start.',
          show: (n) => '\$$n');
    case 4:
      final box = _in(r, 4, 9), n = _in(r, 4, 9), used = _in(r, 3, 15);
      return _int(
          r,
          'Pencils come in boxes of $box. A class needs ${box * n - used % box} pencils. How many boxes must it buy?',
          n,
          [n - 1, n + 1, n + box],
          '${n - 1} boxes hold only ${box * (n - 1)}, so $n are needed.');
    case 5:
      final sum = _in(r, 20, 60),
          diff = _in(r, 2, 9) * 2,
          small = sum - diff ~/ 2;
      return _int(
          r,
          'Two numbers add to ${sum * 2}. One is $diff more than the other. What is the smaller number?',
          small,
          [small + diff, sum, sum * 2 - diff],
          '$small + ${small + diff} = ${sum * 2}.');
    case 6:
      final people = _in(r, 2, 5),
          cups = _in(r, 2, 4),
          serves = people * _in(r, 2, 4);
      return _int(
          r,
          'A recipe for $people people uses $cups cups of rice. How many cups are needed for $serves people?',
          cups * serves ~/ people,
          [cups + serves - people, serves, cups * serves],
          '$serves is ${serves ~/ people} times $people.',
          show: (n) => '$n cups');
    case 7:
      final a = _in(r, 20, 40), b = _in(r, 5, 12), n = _in(r, 3, 9);
      return _q(
          'A phone plan costs \$$a a month plus ${b}c for each message. Which rule gives the cost, in dollars, of m messages?',
          '$a + ${_dec(b)}m',
          ['${_dec(b)} + ${a}m', '$a + ${b}m', '${_dec(a * 100 + b)}m'],
          '${b}c is \$${_dec(b)}. For example, ${n}00 messages cost \$$a + \$${_dec(b * n * 100)}.');
    default:
      final p = _pick(r, [1000, 2000, 5000]),
          rate = _pick(r, [3, 4, 5, 6]),
          y = _in(r, 2, 5);
      return _int(
          r,
          'What is the simple interest on \$${spaced(p)} at $rate% a year for $y years?',
          p * rate * y ~/ 100,
          [p * rate ~/ 100, p + p * rate * y ~/ 100, p * rate * y ~/ 1000],
          '$rate% of \$${spaced(p)} is \$${p * rate ~/ 100} a year. Multiply by $y.',
          show: (n) => '\$${spaced(n)}',
          gap: 10);
  }
}

String _ampm(int minutes) {
  final h = minutes ~/ 60 % 24, m = minutes % 60;
  return '${h % 12 == 0 ? 12 : h % 12}:${'$m'.padLeft(2, '0')} ${h < 12 ? 'am' : 'pm'}';
}

String _long(int minutes) => minutes % 60 == 0
    ? '${minutes ~/ 60} h'
    : '${minutes ~/ 60} h ${minutes % 60} min';

Item _time2(int level, Random r) {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ];
  switch (level) {
    case 1:
      if (r.nextBool()) {
        final i = _in(r, 0, 11);
        return _q(
            'Which month comes after ${months[i]}?',
            months[(i + 1) % 12],
            [months[(i + 11) % 12], months[(i + 2) % 12], months[(i + 6) % 12]],
            'Say the months in order.');
      }
      final h = _in(r, 1, 12);
      return _q(
          'The short hand points to $h and the long hand points to 12. What time is it?',
          '$h o\'clock',
          [
            '${h % 12 + 1} o\'clock',
            'half past $h',
            h == 12 ? '6 o\'clock' : '12 o\'clock'
          ],
          'The long hand on 12 means exactly on the hour.');
    case 2:
      final h = _in(r, 1, 11);
      final (hand, m, words) = _pick(r, [
        (3, 15, 'quarter past $h'),
        (6, 30, 'half past $h'),
        (9, 45, 'quarter to ${h + 1}')
      ]);
      return _q(
          'Which is another way to say $h:$m?',
          words,
          {
            'quarter past $h',
            'half past $h',
            'quarter to ${h + 1}',
            'quarter to $h'
          }.where((s) => s != words).take(3).toList(),
          'The long hand points to $hand.');
    case 3:
      final date = _in(r, 1, 14);
      const days = [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
      ];
      final i = _in(r, 0, 6), w = _in(r, 1, 2);
      return _q(
          'The $date${_nth(date)} of May is a ${days[i]}. What day is the ${date + w * 7 + 1}${_nth(date + w * 7 + 1)} of May?',
          days[(i + 1) % 7],
          [days[i], days[(i + 2) % 7], days[(i + 6) % 7]],
          'Every 7 days is a ${days[i]} again. One more day is ${days[(i + 1) % 7]}.');
    case 4:
      final n = _in(r, 2, 9);
      final (text, right, wrong) = _pick(r, [
        ('minutes are in $n hours', n * 60, n * 100),
        ('days are in $n weeks', n * 7, n * 5),
        ('seconds are in $n minutes', n * 60, n * 100),
        ('hours are in $n days', n * 24, n * 12),
        ('months are in $n years', n * 12, n * 10),
      ]);
      return _int(r, 'How many $text?', right, [wrong, right + n, right - n],
          'Multiply by $n.');
    case 5:
      final end = _in(r, 60, 130) * 10, len = _in(r, 5, 23) * 5;
      return _q(
          'A film ends at ${_ampm(end)} and runs for $len minutes. When did it start?',
          _ampm(end - len),
          [_ampm(end + len), _ampm(end - len + 10), _ampm(end - len - 60)],
          'Count back $len minutes from ${_ampm(end)}.');
    case 6:
      final (city, ahead) = _pick(r, [
        ('Auckland', 2),
        ('Tokyo', -1),
        ('Perth', -2),
        ('Singapore', -2),
        ('Suva', 2),
        ('Jakarta', -3)
      ]);
      final t = _in(r, 8, 20) * 60 + _in(r, 0, 3) * 15;
      return _q(
          'In winter, $city is ${ahead.abs()} ${ahead.abs() == 1 ? 'hour' : 'hours'} ${ahead > 0 ? 'ahead of' : 'behind'} Sydney. It is ${_ampm(t)} in Sydney. What time is it in $city?',
          _ampm(t + ahead * 60),
          [
            _ampm(t - ahead * 60),
            _ampm(t),
            _ampm(t + ahead * 60 + (ahead > 0 ? 60 : -60))
          ],
          '${ahead > 0 ? 'Add' : 'Take away'} ${ahead.abs()} ${ahead.abs() == 1 ? 'hour' : 'hours'}.');
    case 7:
      final s = _in(r, 4, 11) * 10, q = _in(r, 3, 14);
      final m = q * 15;
      return _q(
          'How long does it take to drive ${_dec(s * q * 25)} km at $s km/h?',
          _long(m),
          [_long(m + 15), _long(m + 60), _long(m + 30)],
          'Time is distance ÷ speed: ${_dec(q * 25)} hours.');
    default:
      final a = _in(r, 2, 6), b = _pick(r, [2, 3]) * a;
      return _int(
          r,
          '$a taps fill a tank in ${b * 10} minutes. How many taps would fill it in ${b * 10 * a ~/ (a * 2)} minutes?',
          a * 2,
          [a + 2 == a * 2 ? a * 2 + 1 : a + 2, a, a * 4],
          'Half the time needs twice as many taps.');
  }
}

String _nth(int n) =>
    n ~/ 10 == 1 ? 'th' : const {1: 'st', 2: 'nd', 3: 'rd'}[n % 10] ?? 'th';

Item _measurement2(int level, Random r) {
  switch (level) {
    case 1:
      if (r.nextBool()) {
        final [a, b] = _different(r, 2, 3, 12);
        return _int(
            r,
            'A pen is ${max(a, b)} paper clips long. A crayon is ${min(a, b)} paper clips long. How much longer is the pen?',
            (a - b).abs(),
            [a + b, max(a, b), (a - b).abs() + 1],
            '${max(a, b)} − ${min(a, b)} = ${(a - b).abs()}.',
            show: (n) => n == 1 ? '1 paper clip' : '$n paper clips');
      }
      return _fixed(r, [
        [
          'Which is the lightest?',
          'a feather',
          'a brick',
          'a chair',
          'a bike',
          'A feather weighs almost nothing.'
        ],
        [
          'Which is the tallest?',
          'a gum tree',
          'a letterbox',
          'a dog',
          'a chair',
          'A gum tree grows far taller than a person.'
        ],
        [
          'Which is the heaviest?',
          'a car',
          'a melon',
          'a shoe',
          'a book',
          'A car weighs more than a tonne.'
        ],
        [
          'Which is about 1 metre long?',
          'a cricket bat',
          'an eraser',
          'a bus',
          'a teaspoon',
          'A cricket bat is a bit less than 1 metre.'
        ],
        [
          'Which holds the least water?',
          'a teaspoon',
          'a bucket',
          'a mug',
          'a sink',
          'A teaspoon holds only 5 mL.'
        ],
        [
          'Which is the shortest?',
          'an ant',
          'a pencil',
          'a snake',
          'a door',
          'An ant is only millimetres long.'
        ],
        [
          'Which would feel the coldest?',
          'an ice cube',
          'warm milk',
          'a sunny rock',
          'hot soup',
          'Ice is frozen water.'
        ],
        [
          'Which tool tells you how hot it is?',
          'a thermometer',
          'a ruler',
          'scales',
          'a clock',
          'A thermometer measures temperature.'
        ],
      ]);
    case 2:
      final from = _in(r, 2, 6), len = _in(r, 3, 9);
      return _int(
          r,
          'A stick starts at the $from cm mark on a ruler and ends at the ${from + len} cm mark. How long is it?',
          len,
          [from + len, len + 1, len + from * 2],
          '${from + len} − $from = $len.',
          show: (n) => '$n cm');
    case 3:
      final a = _in(r, 3, 12), b = _in(r, 2, 9);
      return _int(
          r,
          'A rectangle is $a cm long and $b cm wide. What is its perimeter?',
          2 * (a + b),
          [a + b, a * b == 2 * (a + b) ? a * b + 1 : a * b, 2 * a + b],
          'Add all four sides: $a + $b + $a + $b.',
          show: (n) => '$n cm');
    case 4:
      final (thing, right, a, b, c) = _pick(r, [
        ('the mass of an apple', '150 g', '15 g', '15 kg', '1500 g'),
        ('the height of a door', '2 m', '20 cm', '20 m', '2 cm'),
        ('the water in a full bath', '150 L', '150 mL', '15 mL', '1500 L'),
        ('the length of a school bus', '12 m', '12 cm', '120 m', '1 m'),
        ('the thickness of a coin', '2 mm', '2 cm', '20 cm', '2 m'),
        ('the mass of a loaf of bread', '700 g', '7 g', '70 kg', '7 kg'),
        (
          'the distance from Sydney to Melbourne by road',
          '880 km',
          '88 km',
          '880 m',
          '8800 km'
        ),
        ('the water in a drinking glass', '250 mL', '25 L', '2 mL', '2500 mL'),
        ('the length of a new pencil', '18 cm', '18 mm', '180 cm', '1 cm'),
        ('the mass of an adult', '70 kg', '700 g', '7 kg', '700 kg'),
      ]);
      return _q('Which is the best estimate of $thing?', right, [a, b, c],
          'Picture it beside something you know.');
    case 5:
      final n = _in(r, 12, 98) * 25;
      final (big, small) = _pick(r, [('kg', 'g'), ('L', 'mL'), ('km', 'm')]);
      return _q(
          'Write $n $small in $big.',
          '${_kilo(n)} $big',
          [
            '${_kilo(n * 10)} $big',
            '${_dec(n)} $big',
            '${_kilo(n + 1000)} $big'
          ],
          'There are 1000 $small in 1 $big, so divide by 1000.');
    case 6:
      final w = _in(r, 3, 8),
          h = _in(r, 3, 8),
          a = _in(r, 2, 6),
          b = _in(r, 2, 6);
      return _int(
          r,
          'An L-shape is made from ${_an(w)} m by $h m rectangle joined to a $a m by $b m rectangle. What is its area?',
          w * h + a * b,
          [w * h, (w + a) * (h + b), w * h + a + b],
          'Add the parts: ${w * h} + ${a * b}.',
          show: (n) => '$n m²');
    case 7:
      final rad = _in(r, 2, 12), around = r.nextBool();
      return around
          ? _q(
              'What is the circumference of a circle with radius $rad cm?',
              '${rad * 2}π cm',
              [
                '$radπ cm',
                '${rad * rad == rad * 2 ? 8 : rad * rad}π cm',
                '${rad * 4}π cm'
              ],
              'Circumference is 2 × π × radius.')
          : _q(
              'What is the area of a circle with radius $rad cm?',
              '${rad * rad}π cm²',
              [
                '${rad * 2 == rad * rad ? 6 : rad * 2}π cm²',
                '${rad * rad * 4}π cm²',
                '$radπ² cm²'
              ],
              'Area is π × radius × radius.');
    default:
      final rad = _in(r, 2, 6), h = _in(r, 3, 12);
      return _q(
          'A cylinder has radius $rad cm and height $h cm. What is its volume?',
          '${rad * rad * h}π cm³',
          {
            '${rad * h}π cm³',
            '${2 * rad * h}π cm³',
            '${rad * rad * h * 4}π cm³',
            '${rad * rad + h}π cm³'
          }.where((s) => s != '${rad * rad * h}π cm³').take(3).toList(),
          'Area of the circle is ${rad * rad}π. Multiply by the height.');
  }
}

/// Thousandths as a tidy decimal: 1250 is 1.25.
String _kilo(int n) {
  final part =
      (n % 1000).toString().padLeft(3, '0').replaceFirst(RegExp(r'0+$'), '');
  return '${n ~/ 1000}${part.isEmpty ? '' : '.$part'}';
}

Item _data2(int level, Random r) {
  const sets = [
    ('Pets in our class', ['Dogs', 'Cats', 'Fish', 'Birds']),
    ('Books read this term', ['Mia', 'Noah', 'Zara', 'Kai']),
    ('How we get to school', ['Walk', 'Bus', 'Car', 'Bike']),
    ('Goals scored', ['Reds', 'Blues', 'Greens', 'Golds']),
    ('Trees in the park', ['Gum', 'Wattle', 'Fig', 'Pine']),
  ];
  final (title, names) = _pick(r, sets);
  String table(List<int> v) =>
      [title, for (var i = 0; i < 4; i++) '${names[i]}: ${v[i]}'].join('\n');
  switch (level) {
    case 1:
      final v = _different(r, 4, 1, 12);
      final least = v.reduce(min);
      return _q(
          '${table(v)}\n\nWhich has the least?',
          names[v.indexOf(least)],
          [
            for (final n in names)
              if (n != names[v.indexOf(least)]) n
          ],
          '$least is the smallest number.');
    case 2:
      final v = _different(r, 4, 3, 20);
      return _int(
          r,
          '${table(v)}\n\nHow many altogether for ${names[0]} and ${names[2]}?',
          v[0] + v[2],
          [(v[0] - v[2]).abs(), v[0] + v[1], v[0] + v[2] + 1],
          '${v[0]} + ${v[2]} = ${v[0] + v[2]}.');
    case 3:
      final v = _different(r, 4, 4, 30), sorted = [...v]..sort();
      return _int(
          r,
          '${table(v)}\n\nHow many more does the highest have than the lowest?',
          sorted[3] - sorted[0],
          [sorted[3], sorted[3] - sorted[1], sorted[3] + sorted[0]],
          '${sorted[3]} − ${sorted[0]}.');
    case 4:
      final k = _pick(r, [4, 5, 8]),
          v = _different(r, 4, 2, 7),
          i = _in(r, 0, 3);
      return _int(
          r,
          '${[
            title,
            for (var j = 0; j < 4; j++) '${names[j]}: ${'■' * v[j]}'
          ].join('\n')}\nKey: ■ = $k\n\nWhat is the number for ${names[i]}?',
          v[i] * k,
          [v[i], v[i] * k + k, v[i] + k],
          '${v[i]} squares × $k.');
    case 5:
      final a = _different(r, 5, 2, 20)..sort();
      return _int(
          r,
          'What is the median (middle) of these numbers?\n${([
            ...a
          ]..shuffle(r)).join(', ')}',
          a[2],
          [a[1], a[3], a[4] - a[0] == a[2] ? a[0] : a[4] - a[0]],
          'In order: ${a.join(', ')}. The middle one is ${a[2]}.');
    case 6:
      final d = _different(r, 4, 2, 15),
          all = [d[0], d[0], ...d.sublist(1)]..shuffle(r);
      return _int(
          r,
          'What is the mode of these scores?\n${all.join(', ')}',
          d[0],
          [d[1], d[2], d[3]],
          '${d[0]} appears twice. The others appear once.');
    case 7:
      final a = _in(r, 5, 20),
          both = _in(r, 2, 8),
          b = _in(r, 5, 20),
          none = _in(r, 1, 9);
      final all = a + b + both + none;
      return _int(
          r,
          'In a group of $all people, ${a + both} play tennis, ${b + both} play chess and $both play both. How many play neither?',
          none,
          [none + both, all - a - b == none ? 0 : all - a - b, both],
          'Only tennis $a, only chess $b, both $both. The rest: $none.');
    default:
      final a = _different(r, 5, 10, 30)..sort();
      final out = a[4] + 60;
      return _q(
          'The scores ${a.join(', ')} get one more score of $out. Which changes the least?',
          'the median',
          ['the mean', 'the range', 'the highest score'],
          'One extreme score pulls the mean and range a long way, but hardly moves the middle.');
  }
}

Item _patterns2(int level, Random r) {
  switch (level) {
    case 1:
      final s = _some3(r);
      final unit = _pick(r, [
        [0, 1],
        [0, 0, 1],
        [0, 1, 1],
        [0, 1, 2]
      ]);
      final seq = [for (var i = 0; i < 7; i++) s[unit[i % unit.length]]];
      return _q(
          'What comes next?\n${seq.take(6).join(' ')} ___',
          seq[6],
          [
            for (final x in [...s, '⭐', '🌙'])
              if (x != seq[6]) x
          ].take(3).toList(),
          'Say the pattern aloud: it repeats after ${unit.length}.');
    case 2:
      final by = _in(r, 2, 10), s = _in(r, 1, 20);
      return _q(
          'What is the rule?\n$s, ${s + by}, ${s + by * 2}, ${s + by * 3}',
          'add $by',
          ['add ${by + 1}', 'take away $by', 'add ${by * 2}'],
          '${s + by} − $s = $by.');
    case 3:
      final by = _in(r, 4, 12), s = _in(r, 5, 40), k = _in(r, 5, 7);
      return _int(
          r,
          'A pattern starts at $s and goes up by $by each time. What is the ${k}th number?',
          s + by * (k - 1),
          [s + by * k, s + by * (k - 2), by * k],
          'There are ${k - 1} jumps of $by.');
    case 4:
      final a = _in(r, 2, 5), b = _in(r, 1, 9), x = _in(r, 5, 10);
      final rows = [1, 2, 3].map((n) => '$n → ${a * n + b}').join('\n');
      return _int(
          r,
          'A machine changes each number the same way.\n$rows\nWhat does it do to $x?',
          a * x + b,
          [a * x, x + a + b - 1, a * (x + b)],
          'Multiply by $a, then add $b.');
    case 5:
      final a = _in(r, 2, 9), b = _in(r, 2, 9), x = _in(r, 3, 12);
      return _int(
          r,
          'I think of a number, multiply it by $a and add $b. I get ${a * x + b}. What was my number?',
          x,
          [x + 1, a * x, x + b],
          'Work backwards: ${a * x + b} − $b = ${a * x}, then divide by $a.');
    case 6:
      final a = _in(r, 2, 9), b = _in(r, 1, 9);
      return _q(
          'Which rule fits this table?\nx: 1, 2, 3\ny: ${a + b}, ${2 * a + b}, ${3 * a + b}',
          'y = ${a}x + $b',
          [
            'y = ${b == a ? a + 1 : b}x + ${b == a ? b + 1 : a}',
            'y = x + ${a + b - 1}',
            'y = ${a + b}x'
          ],
          'y grows by $a each time, so start with ${a}x. Then add $b.');
    case 7:
      final m = _in(r, 2, 6), c = _in(r, 1, 9);
      return _q(
          'What is the gradient of the line y = ${m}x + $c?',
          '$m',
          ['${m == c ? c + 1 : c}', '${m + c}', '−$m'],
          'In y = mx + c, the gradient is m.');
    default:
      final a = _in(r, 1, 7), b = _in(r, 1, 7);
      final (p, s) = (a * b, a + b);
      return _q(
          'Factorise x² + ${s}x + $p.',
          '(x + ${min(a, b)})(x + ${max(a, b)})',
          [
            '(x − ${min(a, b)})(x − ${max(a, b)})',
            '(x + ${min(a, b)})(x − ${max(a, b)})',
            '(x + 1)(x + ${p == a || p == b ? p + 1 : p})'
          ],
          'Find two numbers that add to $s and multiply to $p.');
  }
}

List<String> _some3(Random r) =>
    (['🐸', '🌻', '🍎', '🚀', '🐟', '🎈', '🦋']..shuffle(r)).take(3).toList();

Item _shape2(int level, Random r) {
  switch (level) {
    case 1:
      return _fixed(r, [
        [
          'Which shape has 3 sides?',
          'triangle',
          'square',
          'circle',
          'pentagon',
          'Tri means three.'
        ],
        [
          'Which shape has 4 equal sides and 4 square corners?',
          'square',
          'triangle',
          'oval',
          'pentagon',
          'All sides of a square match.'
        ],
        [
          'Which object is shaped like a ball?',
          'an orange',
          'a book',
          'a can',
          'a tent',
          'An orange is a sphere.'
        ],
        [
          'Which object is shaped like a cylinder?',
          'a tin of soup',
          'a dice',
          'a football',
          'a book',
          'A cylinder has two flat circles.'
        ],
        [
          'Which shape can roll in every direction?',
          'sphere',
          'cube',
          'pyramid',
          'box',
          'A sphere has no flat faces.'
        ],
        [
          'How many sides does a pentagon have?',
          '5',
          '4',
          '6',
          '3',
          'Penta means five.'
        ],
        [
          'Which letter looks the same in a mirror?',
          'A',
          'F',
          'G',
          'R',
          'The two halves of A match.'
        ],
        [
          'Tom is behind Ana in a line. Where is Ana?',
          'in front of Tom',
          'behind Tom',
          'next to Tom',
          'under Tom',
          'Behind is the opposite of in front.'
        ],
        [
          'Which object is shaped like a cone?',
          'a party hat',
          'a brick',
          'a coin',
          'a ball',
          'A cone has a point and a circle.'
        ],
        [
          'How many sides does a rectangle have?',
          '4',
          '3',
          '5',
          '6',
          'It has two long sides and two short sides.'
        ],
        [
          'Which 2D shape is the face of a cube?',
          'square',
          'circle',
          'triangle',
          'oval',
          'All six faces are squares.'
        ],
        [
          'You join two squares side by side. What shape do they make?',
          'rectangle',
          'triangle',
          'circle',
          'pentagon',
          'It is twice as long as it is wide.'
        ],
      ]);
    case 2:
    case 3:
      if (r.nextInt(3) == 0) {
        final (s, f, e, v) = _pick(r, [
          ('cube', 6, 12, 8),
          ('square pyramid', 5, 8, 5),
          ('triangular prism', 5, 9, 6),
          ('rectangular prism', 6, 12, 8),
          ('triangular pyramid', 4, 6, 4),
          ('hexagonal prism', 8, 18, 12),
        ]);
        final (what, n) =
            _pick(r, [('faces', f), ('edges', e), ('corners', v)]);
        return _int(
            r,
            'How many $what does a $s have?',
            n,
            [n + 2, n - 1, n + 1],
            'A $s has $f faces, $e edges and $v corners.');
      }
      // A treasure grid: letters across, numbers up.
      final c = _in(r, 0, 3),
          row = _in(r, 2, 4),
          right = _in(r, 1, 2),
          up = _in(r, 1, 3);
      const l = 'ABCDEFGH';
      return _q(
          'A map has letters across the bottom and numbers up the side. You are at ${l[c]}$row. You move $right right and $up up. Where are you?',
          '${l[c + right]}${row + up}',
          [
            '${l[c + right]}${row - 1}',
            '${l[c + right + 1]}${row + up}',
            '${l[c]}${row + up}'
          ],
          'Right changes the letter. Up changes the number.');
    case 4:
      final deg = _in(r, 2, 17) * 10 + 5;
      return _q(
          'What type of angle is $deg°?',
          deg < 90 ? 'acute' : 'obtuse',
          [deg < 90 ? 'obtuse' : 'acute', 'right', 'straight'],
          deg < 90
              ? 'It is smaller than a right angle (90°).'
              : 'It is between 90° and 180°.');
    case 5:
      final turn = _pick(r, [90, 180, 270]);
      const dirs = ['north', 'east', 'south', 'west'];
      final from = _in(r, 0, 3), clock = r.nextBool();
      final to = (from + (clock ? 1 : 3) * (turn ~/ 90)) % 4;
      return _q(
          'A ship sails ${dirs[from]} and turns $turn° ${clock ? 'clockwise' : 'anticlockwise'}. Which way is it going now?',
          dirs[to],
          [
            for (final d in dirs)
              if (d != dirs[to]) d
          ],
          '$turn° is ${turn ~/ 90} quarter ${turn == 90 ? 'turn' : 'turns'}.');
    case 6:
      if (r.nextBool()) {
        final x = _in(r, 1, 7), y = _in(r, 1, 7), across = r.nextBool();
        return _q(
            'The point ($x, $y) is reflected in the ${across ? 'x' : 'y'}-axis. Where does it go?',
            across ? '($x, −$y)' : '(−$x, $y)',
            [
              across ? '(−$x, $y)' : '($x, −$y)',
              '(−$x, −$y)',
              '(${y == x ? y + 1 : y}, $x)'
            ],
            across
                ? 'Across the x-axis, the height changes sign.'
                : 'Across the y-axis, the sideways number changes sign.');
      }
      final a = _in(r, 25, 155);
      return _int(
          r,
          'Two straight lines cross. One angle is $a°. What is the angle directly opposite?',
          a,
          [180 - a == a ? a + 10 : 180 - a, 360 - a, a + 5],
          'Vertically opposite angles are equal.',
          show: (n) => '$n°',
          gap: 5);
    case 7:
      final a = _in(r, 35, 145);
      final (name, same) = _pick(r, [
        ('corresponding', true),
        ('alternate', true),
        ('co-interior', false)
      ]);
      return _int(
          r,
          'A line crosses two parallel lines and makes an angle of $a°. What is the $name angle?',
          same ? a : 180 - a,
          [same ? 180 - a : a, 360 - a, 90 - a < 0 ? a - 90 : 90 - a],
          same
              ? 'It is equal, because the lines are parallel.'
              : 'Co-interior angles add to 180°.',
          show: (n) => '$n°',
          gap: 5);
    default:
      final n = _pick(r, [5, 6, 8, 9, 10, 12]);
      return r.nextBool()
          ? _int(
              r,
              'What is the sum of the angles inside a polygon with $n sides?',
              (n - 2) * 180,
              [n * 180, (n - 1) * 180, 360],
              'Split it into ${n - 2} triangles of 180°.',
              show: (x) => '${spaced(x)}°',
              gap: 180)
          : _int(
              r,
              'What is each angle inside a regular polygon with $n sides?',
              (n - 2) * 180 ~/ n,
              [360 ~/ n, 180 - 360 ~/ n - 10, 180],
              '(${n - 2} × 180°) ÷ $n.',
              show: (x) => '$x°',
              gap: 4);
  }
}

Item _chance2(int level, Random r) {
  final [a, b, c] = _different(r, 3, 1, 9);
  switch (level) {
    case 1:
      return _fixed(r, [
        [
          'Which is certain?',
          'Night will come after day.',
          'It will snow in Darwin.',
          'You will win a race.',
          'It will rain today.',
          'Certain means it must happen.'
        ],
        [
          'Which is impossible?',
          'A fish will drive a bus.',
          'You will see a bird.',
          'It will be windy.',
          'A dog will bark.',
          'Impossible means it can never happen.'
        ],
        [
          'All the balls in a box are blue. You take one. Which is true?',
          'It will be blue.',
          'It might be red.',
          'It will be green.',
          'It will not be blue.',
          'Every ball is blue.'
        ],
        [
          'Which will probably happen at school today?',
          'You will hear a bell.',
          'A whale will visit.',
          'The school will fly.',
          'It will be night all day.',
          'Bells ring on most school days.'
        ],
        [
          'Which word means it might or might not happen?',
          'maybe',
          'always',
          'never',
          'must',
          'Maybe leaves it open.'
        ],
        [
          'There are no red pencils in the tin. What is the chance of taking a red one?',
          'impossible',
          'certain',
          'likely',
          'maybe',
          'You cannot take what is not there.'
        ],
        [
          'A spinner is nearly all yellow with a thin strip of blue. Which is more likely?',
          'yellow',
          'blue',
          'both the same',
          'red',
          'The bigger part is more likely.'
        ],
        [
          'Which is unlikely but could happen?',
          'finding a coin on the path',
          'the sun rising',
          'turning into a frog',
          'getting older',
          'It is possible, just not often.'
        ],
      ]);
    case 2:
      final same = _in(r, 2, 8);
      return _q(
          'A bag has $same red, $same blue and $same green counters. You take one without looking. Which is true?',
          'Each colour is equally likely.',
          [
            'Red is most likely.',
            'Blue is most likely.',
            'Green is impossible.'
          ],
          'There is the same number of each.');
    case 3:
      final odd = r.nextBool();
      final (what, right) = _pick(r, [
        ('a number less than 7', 'certain'),
        ('a 7', 'impossible'),
        ('a 1', 'unlikely'),
        ('a number greater than 1', 'likely'),
        (odd ? 'an odd number' : 'an even number', 'an even chance'),
        ('a number greater than 6', 'impossible')
      ]);
      return _q(
          'You roll a six-sided dice. How likely is $what?',
          right,
          ['certain', 'impossible', 'unlikely', 'likely', 'an even chance']
              .where((s) => s != right)
              .take(3)
              .toList(),
          'The dice shows 1, 2, 3, 4, 5 or 6.');
    case 4:
      final n = _pick(r, [4, 5, 6, 8, 10, 12]), k = _in(r, 1, n - 1);
      return _q(
          'A spinner has $n equal parts numbered 1 to $n. What is the chance of a number from 1 to $k?',
          '$k out of $n',
          [
            '1 out of ${n + 1}',
            '$n out of ${n + k + 1}',
            '${k + 1} out of ${n + 2}'
          ],
          '$k of the $n parts win.');
    case 5:
      final t = a + b + c;
      return _q(
          'A bag has $a red, $b blue and $c green counters. What is the chance of not taking red?',
          '${b + c}/$t',
          [
            '$a/$t',
            '${b + c}/${t + a}',
            '${b + c + a - 1 == b + c ? b + c + 2 : b + c + a - 1}/${t + 1}'
          ],
          '$b + $c = ${b + c} counters are not red.');
    case 6:
      final p = _in(r, 1, 9), times = _pick(r, [20, 50, 100, 200]);
      return _int(
          r,
          'A spinner lands on gold with a chance of 0.$p. About how many golds would you expect in $times spins?',
          p * times ~/ 10,
          [
            p,
            times - p * times ~/ 10 == p * times ~/ 10
                ? times
                : times - p * times ~/ 10,
            p * times ~/ 10 + 5
          ],
          '0.$p × $times = ${p * times ~/ 10}.');
    case 7:
      final n = _pick(r, [2, 3, 4]);
      if (r.nextBool()) {
        return _int(
            r,
            'A coin is tossed $n times. How many different results are possible, in order?',
            pow(2, n).toInt(),
            [n * 2 == pow(2, n) ? 6 : n * 2, n * n == pow(2, n) ? 5 : n * n, n],
            'Each toss doubles the results.');
      }
      final hats = _in(r, 2, 6), tops = _in(r, 2, 6), pants = _in(r, 2, 4);
      return _int(
          r,
          'You can choose from $hats hats, $tops shirts and $pants pairs of shorts. How many outfits can you make?',
          hats * tops * pants,
          [hats + tops + pants, hats * tops, hats * tops + pants],
          'Multiply the choices: $hats × $tops × $pants.');
    default:
      final red = _in(r, 2, 5), blue = _in(r, 2, 5), t = red + blue;
      final right = _frac(red * (red - 1), t * (t - 1));
      return _q(
          'A bag has $red red and $blue blue counters. Two are taken without putting the first back. What is the chance both are red?',
          right,
          {
            _frac(red * red, t * t),
            _frac(red, t),
            _frac(2, t),
            _frac(red * (red - 1), t * t),
            _frac(1, t + 1)
          }.where((s) => s != right).take(3).toList(),
          'First: $red/$t. Then one red is gone: ${red - 1}/${t - 1}. Multiply them.');
  }
}
