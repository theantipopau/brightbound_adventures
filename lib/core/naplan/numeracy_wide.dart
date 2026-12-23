part of 'numeracy_items.dart';

// Questions for the topics and years that ran out soonest, most of them about
// a small situation to picture. `_deep` says where each is used.

const _week = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', //
  'Sunday',
];
const _events = [
  'the school fete', 'the swimming carnival', 'the camping trip', //
  'the footy final', 'the class play', 'a birthday party',
];

Item _daysAway(Random r) {
  final today = _in(r, 0, 6), on = _in(r, 2, 4), what = _pick(r, _events);
  String day(int n) => _week[(today + n + 7) % 7];
  return (
    text: 'Today is ${day(0)}. In $on days it will be $what. '
        'What day will that be?',
    right: day(on),
    wrong: [day(on - 1), day(on + 1), day(-1)],
    why: 'Count on from ${day(0)}: ${[
      for (var i = 1; i <= on; i++) day(i)
    ].join(', ')}.',
  );
}

Item _hoursLong(Random r) {
  final long = _in(r, 2, 5), start = _in(r, 1, 12 - long);
  final (what, from, to) = _pick(r, [
    ('A movie', 'starts', 'ends'),
    ('A market', 'opens', 'closes'),
    ('A bush walk', 'starts', 'ends'),
    ('A cricket match', 'starts', 'ends'),
  ]);
  return _int(
      r,
      "$what $from at $start o'clock and $to at ${start + long} o'clock. "
          'How many hours is that?',
      long,
      [long + 1, long - 1, start + long],
      "From $start o'clock to ${start + long} o'clock is $long hours.",
      show: (n) => '$n hours');
}

String _clockAt(int minutes) {
  final m = minutes % 1440, h = m ~/ 60 % 12;
  return '${h == 0 ? 12 : h}:${(m % 60).toString().padLeft(2, '0')} '
      '${m < 720 ? 'am' : 'pm'}';
}

/// Queensland and Western Australia do not change their clocks, so Perth is
/// two hours behind Brisbane all year.
Item _landing(Random r) {
  final west = r.nextBool();
  final leaves = _in(r, 7 * 12, 14 * 12) * 5;
  final flight = (west ? 320 : 265) + _in(r, 0, 5) * 5;
  final shift = west ? -120 : 120, lands = leaves + flight + shift;
  final (from, to) = west ? ('Brisbane', 'Perth') : ('Perth', 'Brisbane');
  return (
    text: 'Perth is 2 hours behind Brisbane. A plane leaves $from at '
        '${_clockAt(leaves)} $from time and flies for ${flight ~/ 60} h '
        '${flight % 60} min. What time is it in $to when it lands?',
    right: _clockAt(lands),
    wrong: [
      _clockAt(leaves + flight),
      _clockAt(lands - shift * 2),
      _clockAt(lands + 60),
    ],
    why: 'In $from it is ${_clockAt(leaves + flight)}. $to is 2 hours '
        '${west ? 'behind' : 'ahead'}, so it is ${_clockAt(lands)} there.',
  );
}

Item _leak(Random r) {
  final ml = _pick(r, [50, 100, 150, 200, 250]);
  final every = _pick(r, [5, 10, 15, 20]), hours = _in(r, 2, 8);
  final times = 60 ~/ every * hours, total = ml * times;
  return (
    text: 'A tank leaks $ml mL of water every $every minutes. How many litres '
        'does it lose in $hours hours?',
    right: '${_dec(total ~/ 10)} L',
    wrong: [
      '${_dec(total)} L',
      '${_dec(total ~/ hours ~/ 10)} L',
      '${_dec((total + ml * 60 ~/ every) ~/ 10)} L',
    ],
    why: 'There are $times lots of $every minutes in $hours hours. '
        '$times × $ml mL = ${spaced(total)} mL.',
  );
}

Item _taller(Random r) {
  final [a, b, c, ..._] = [..._names]..shuffle(r);
  final (more, most, least) = _pick(r, [
    ('taller', 'tallest', 'shortest'),
    ('older', 'oldest', 'youngest'),
    ('faster', 'fastest', 'slowest'),
  ]);
  final top = r.nextBool(),
      clues = ['$a is $more than $b', '$b is $more than $c'];
  if (r.nextBool()) clues.insert(0, clues.removeLast());
  return (
    text: '${clues.join('. ')}. Who is the ${top ? most : least}?',
    right: top ? a : c,
    wrong: [b, top ? c : a],
    why: 'In order, starting with the $most: $a, $b, $c.',
  );
}

Item _ribbon(Random r) {
  final a = _in(r, 4, 12), by = _in(r, 2, 6), longer = r.nextBool() || a <= by;
  final [one, two, ..._] = [..._colours]..shuffle(r);
  final right = longer ? a + by : a - by;
  return _int(
      r,
      'A $one ribbon is $a blocks long. A $two ribbon is $by blocks '
          '${longer ? 'longer' : 'shorter'}. How long is the $two ribbon?',
      right,
      [longer ? (a - by).abs() : a + by, right + 1, by],
      '$a ${longer ? '+' : '−'} $by = $right',
      show: (n) => n == 1 ? '1 block' : '$n blocks');
}

/// Things measured from somewhere other than zero.
Item _ruler(Random r) {
  final from = _in(r, 1, 7), long = _in(r, 4, 14), to = from + long;
  final what = _pick(r, [
    'gum leaf', 'feather', 'crayon', 'key', 'caterpillar', 'shell', //
  ]);
  return _int(
      r,
      'A $what lies beside a ruler. It starts at the $from cm mark and ends '
          'at the $to cm mark. How long is it?',
      long,
      [to, to + from, long + 1],
      'It does not start at 0, so take away: $to − $from = $long.',
      show: (n) => '$n cm');
}

Item _offcut(Random r) {
  final cm = _in(r, 105, 295), cut = _in(r, 15, 90), left = cm - cut;
  final what = _pick(r, ['rope', 'ribbon', 'string', 'wire', 'timber']);
  return _int(
      r,
      'A piece of $what is ${cm ~/ 100} m ${cm % 100} cm long. $cut cm is cut '
          'off. How many centimetres are left?',
      left,
      [left + 10, cm + cut, left - 100].where((n) => n > 0).toList(),
      '${cm ~/ 100} m ${cm % 100} cm is $cm cm. $cm − $cut = $left',
      show: (n) => '$n cm');
}

Item _halfLeft(Random r) {
  final who = _pick(r, _names), half = _in(r, 2, 10), what = _pick(r, _items);
  final (did, ask) = _pick(r, [
    ('gives half of them to a friend', 'keep'),
    ('puts half of them in a box', 'put in the box'),
  ]);
  return _int(
      r,
      '$who has ${half * 2} $what and $did. How many does $who $ask?',
      half,
      [half * 2, half + 1, half * 2 - 2],
      'Two equal groups of $half make ${half * 2}.');
}

Item _someOf(Random r) {
  final d = _pick(r, [3, 4, 5, 6, 8, 10]), n = _in(r, 2, d - 1);
  final each = _in(r, 2, 6), all = d * each, right = n * each;
  final (who, what) = _pick(r, [
    ('children', 'ride a bike to school'),
    ('sheep', 'have been shorn'),
    ('seeds', 'have sprouted'),
    ('players', 'wear a blue shirt'),
  ]);
  return _int(
      r,
      'There are $all $who and $n/$d of them $what. How many is that?',
      right,
      [each, all - right, right + each],
      'One part out of $d is $all ÷ $d = $each. $n parts are $right.');
}

/// The biggest or smallest of four fractions with the same top number.
Item _unlike(Random r) {
  final top = _in(r, 1, 3), biggest = r.nextBool();
  final under = ([for (var d = top + 1; d <= 12; d++) d]..shuffle(r))
      .take(4)
      .toList()
    ..sort();
  final d = biggest ? under.removeAt(0) : under.removeLast();
  return (
    text: 'Which fraction is the ${biggest ? 'largest' : 'smallest'}?',
    right: '$top/$d',
    wrong: [for (final u in under) '$top/$u'],
    why: 'They all have $top on top. ${biggest ? 'Fewer' : 'More'} equal parts '
        'means ${biggest ? 'bigger' : 'smaller'} parts, so $top/$d is the '
        '${biggest ? 'largest' : 'smallest'}.',
  );
}

/// Working back to the price before a sale.
Item _before(Random r) {
  final was = _in(r, 2, 15) * 20, off = _pick(r, [10, 20, 25, 30, 40]);
  final now = was * (100 - off) ~/ 100;
  final what = _pick(r, ['tent', 'surfboard', 'jacket', 'scooter', 'guitar']);
  return _int(
      r,
      'A $what is $off% off and now costs ${_cash(now * 100)}. What did it '
          'cost before the sale?',
      was,
      [now + now * off ~/ 100, was + 20, now + off],
      '${_cash(now * 100)} is ${100 - off}% of the old price. '
          '${_cash(now * 100)} ÷ ${_dec(100 - off)} = ${_cash(was * 100)}.',
      show: (n) => _cash(n * 100),
      gap: 10);
}

Item _warming(Random r) {
  final start = -_in(r, 3, 12), by = _in(r, 2, 4), hours = _in(r, 2, 6);
  final right = start + by * hours, from = _in(r, 4, 8);
  String deg(int n) => '${n < 0 ? '−' : ''}${n.abs()} °C';
  return _int(
      r,
      'At $from am it was ${deg(start)} at the ski village. It got $by degrees '
          'warmer every hour. What was the temperature $hours hours later?',
      right,
      [start - by * hours, by * hours, start + by * (hours - 1)],
      '$hours × $by = ${by * hours} degrees warmer. '
          '${deg(start)} + ${by * hours} = ${deg(right)}.',
      show: deg,
      negatives: true);
}

Item _doubling(Random r) {
  final start = _in(r, 2, 15) * 10, k = _pick(r, [2, 3]);
  final hours = _in(r, 3, k == 2 ? 6 : 4);
  final right = start * pow(k, hours).toInt();
  return _int(
      r,
      'A dish has $start bacteria. The number ${k == 2 ? 'doubles' : 'triples'} '
          'every hour. How many are there after $hours hours?',
      right,
      [start * k * hours, right ~/ k, right * k],
      '$start × ${List.filled(hours, k).join(' × ')} = ${spaced(right)}');
}

String _up(int n) => [
      for (final d in '$n'.split('')) '⁰¹²³⁴⁵⁶⁷⁸⁹'[int.parse(d)],
    ].join();

Item _powers(Random r, {required bool times}) {
  final base = _in(r, 2, 9), b = _in(r, 2, 5);
  final a = times ? _in(r, 3, 7) : b + _in(r, 2, 6);
  final right = times ? a + b : a - b;
  return _int(
      r,
      'Write $base${_up(a)} ${times ? '×' : '÷'} $base${_up(b)} as a single '
          'power of $base.',
      right,
      [times ? a * b : a + b, right + 1, right - 1],
      '${times ? 'Add' : 'Subtract'} the powers: '
          '$a ${times ? '+' : '−'} $b = $right.',
      show: (n) => '$base${_up(n)}');
}

Item _sticks(Random r) {
  final (name, sides) = _pick(r, _flat.sublist(0, 5));
  final n = _in(r, 2, 4);
  final who = _pick(r, _names), total = n * sides;
  return _int(
      r,
      '$who uses one stick for each side of a $name. How many sticks does '
          '$who need to make $n of them?',
      total,
      [n + sides, total - 1, total + sides],
      '${List.filled(n, sides).join(' + ')} = $total');
}

Item _roundPoint(Random r) {
  final four = r.nextBool();
  final a = _in(r, 12, 26) * 5, b = _in(r, 12, 26) * 5;
  final c = four ? _in(r, 6, 14) * 5 : 0, right = 360 - a - b - c;
  return _int(
      r,
      four
          ? 'Three angles of a quadrilateral are $a°, $b° and $c°. How big is '
              'the fourth angle?'
          : 'Three angles meet at a point and make a full turn. Two of them '
              'are $a° and $b°. How big is the third?',
      right,
      [(right - 180).abs(), right + 10, a + b + c],
      'The angles add to 360°. 360 − ${a + b + c} = $right',
      show: (n) => '$n°',
      gap: 5);
}
