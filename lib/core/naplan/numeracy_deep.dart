part of 'numeracy_items.dart';

/// More kinds of question for the topics and years that had the fewest.
/// Null where a topic already has plenty.
Item? _deep(String topic, int level, Random r) => switch ((topic, level)) {
      ('time', 1) => r.nextBool() ? _daysAway(r) : _hoursLong(r),
      ('time', 7) => _landing(r),
      ('time', 8) => r.nextBool() ? _landing(r) : _leak(r),
      ('measurement', 1) => r.nextBool() ? _taller(r) : _ribbon(r),
      ('measurement', 2) => _ruler(r),
      ('measurement', 3) => r.nextBool() ? _ruler(r) : _offcut(r),
      ('fractions', 1) => _halfLeft(r),
      ('fractions', 3) => r.nextBool() ? _someOf(r) : _unlike(r),
      ('fractions', 7) => _before(r),
      ('counting', 5) => _warming(r),
      ('counting', 7) => _doubling(r),
      ('multiplication', 7) => _powers(r, times: true),
      ('division', 7) => _powers(r, times: false),
      ('shape', 1) => r.nextBool() ? _sticks(r) : _manySides(level, r),
      ('shape', 2) => _manySides(level, r),
      ('shape', 3 || 4) => r.nextBool() ? _regular(r) : _cornerParts(r),
      ('shape', 5) => r.nextBool() ? _prism(r) : _roundPoint(r),
      ('chance', 1) => _likelier(r),
      ('chance', 7) => r.nextBool() ? _expected(r) : _inBoth(r),
      ('chance', 8) => _inBoth(r),
      ('multiplication', 1) => _bags(r),
      ('division', 1) => _sharing(r),
      _ => null,
    };

const _flat = [
  ('triangle', 3), ('square', 4), ('rectangle', 4), ('pentagon', 5), //
  ('hexagon', 6), ('octagon', 8),
];

Item _manySides(int level, Random r) {
  final known = _flat.sublist(0, level == 1 ? 5 : 6);
  final (a, sides) = _pick(r, known);
  final (b, others) = _pick(r, known.where((s) => s.$1 != a).toList());
  final n = _in(r, 1, level), what = _pick(r, ['sides', 'corners']);
  final total = n * sides + others;
  String few(int n, String s) => n == 1 ? 'one $s' : 'two ${s}s';
  return _int(
      r,
      'How many $what do ${few(n, a)} and one $b have altogether?',
      total,
      [total - 1, total + 1, n * sides],
      n == 1
          ? '$sides + $others = $total'
          : '$sides + $sides + $others = $total');
}

Item _regular(Random r) {
  final (name, sides) =
      _pick(r, _flat.where((s) => s.$1 != 'rectangle').toList());
  final cm = _in(r, 3, 12), total = cm * sides;
  return _int(
      r,
      'Every side of a $name is $cm cm long. How far is it all the way around?',
      total,
      [total - cm, total + cm, cm + sides],
      '$sides sides of $cm cm is $total cm.',
      show: (n) => '$n cm');
}

Item _cornerParts(Random r) {
  final straight = r.nextBool(), whole = straight ? 180 : 90;
  final one = _in(r, 2, whole ~/ 5 - 2) * 5, other = whole - one;
  return _int(
      r,
      'Two angles ${straight ? 'make a straight line' : 'make a right angle'}. '
          'One is $one°. How big is the other?',
      other,
      [other + 10, (straight ? 90 : 180) - one, one],
      '$whole − $one = $other',
      show: (n) => '$n°',
      gap: 5);
}

Item _prism(Random r) {
  final (base, n) = _pick(r, const [
    ('triangle', 3), ('square', 4), ('pentagon', 5), ('hexagon', 6), //
    ('octagon', 8), ('decagon', 10),
  ]);
  final (what, total, why) = _pick(r, [
    ('faces', n + 2, '$n around the sides, and one at each end.'),
    ('edges', n * 3, '$n at each end, and $n that join them.'),
    ('vertices', n * 2, '$n corners at each end.'),
  ]);
  return _int(
      r,
      'The ends of a prism are ${'aeio'.contains(base[0]) ? 'an' : 'a'} $base '
      'with $n sides. How many $what does the prism have?',
      total,
      [n, n + 2, n * 2, n * 3],
      why);
}

const _colours = ['red', 'blue', 'green', 'yellow', 'purple'];

Item _likelier(Random r) {
  final [a, b, c, d, _] = [..._colours]..shuffle(r);
  final many = _in(r, 6, 9), some = _in(r, 3, 4), few = _in(r, 1, 2);
  final most = r.nextBool();
  final mixed = [(a, many), (b, some), (c, few)]..shuffle(r);
  final said = [for (final (name, n) in mixed) '$n $name'];
  return (
    text: 'A bag has ${said[0]}, ${said[1]} and ${said[2]} counters. You take '
        'one without looking. Which colour is ${most ? 'most' : 'least'} '
        'likely?',
    right: most ? a : c,
    wrong: [b, most ? c : a, d],
    why: most
        ? 'There are more $a counters than any other colour.'
        : 'There are fewer $c counters than any other colour in the bag.',
  );
}

Item _expected(Random r) {
  final tenths = _in(r, 1, 9), days = _in(r, 2, 9) * 10;
  final right = tenths * days ~/ 10;
  final (what, times) = _pick(r, [
    ('it rains on a day in June', 'days'),
    ('a seed does not sprout', 'seeds'),
    ('a bus is late', 'buses'),
    ('a player scores from a free throw', 'throws'),
  ]);
  return _int(
      r,
      'The chance that $what is 0.$tenths. About how many of $days $times '
          'would that be?',
      right,
      [days - right, tenths, right + 5],
      '0.$tenths × $days = $right');
}

/// Two overlapping groups in one class.
Item _inBoth(Random r) {
  final both = _in(r, 2, 6), a = _in(r, 4, 11), b = _in(r, 4, 11);
  final neither = _in(r, 2, 7), all = both + a + b + neither;
  final (one, two) = _pick(r, [
    ('play sport', 'play music'),
    ('have a dog', 'have a cat'),
    ('swim', 'cycle'),
    ('study French', 'study art'),
  ]);
  final (ask, n, why) = _pick(r, [
    (
      'does neither',
      neither,
      '${a + both} + ${b + both} − $both = ${all - neither} do at least one, '
          'which leaves $neither.'
    ),
    (
      'does exactly one of them',
      a + b,
      'Take the $both who do both from each group: $a + $b = ${a + b}.'
    ),
    (
      'does at least one of them',
      all - neither,
      'Add the groups, then take away the $both counted twice: '
          '${all - neither}.'
    ),
  ]);
  return _int(
      r,
      'In a group of $all people, ${a + both} $one and ${b + both} $two. Of '
      'these, $both do both. One person is picked at random. What is the '
      'chance that they '
      '${ask.replaceFirst('does', 'do')}?',
      n,
      [a + b + both * 2, both, a + both],
      why,
      show: (n) => '$n/$all');
}

const _items = [
  'apples', 'shells', 'marbles', 'stickers', 'pencils', 'buttons', //
  'grapes', 'cards',
];

Item _bags(Random r) {
  final bags = _in(r, 2, 5), each = _pick(r, [2, 3, 4, 5, 10]);
  final what = _pick(r, _items), total = bags * each;
  return _int(
      r,
      'There are $bags bags. Each bag has $each $what in it. How many $what '
          'are there altogether?',
      total,
      [bags + each, total - each, total + each],
      '${List.filled(bags, each).join(' + ')} = $total');
}

Item _sharing(Random r) {
  final friends = _pick(r, [2, 3, 4, 5]), each = _in(r, 2, 6);
  final what = _pick(r, _items), total = friends * each;
  return _int(
      r,
      '$total $what are shared equally by $friends friends. How many does '
          'each friend get?',
      each,
      [each + 1, each - 1, friends],
      '$friends groups of $each make $total.');
}
