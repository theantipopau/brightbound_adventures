import 'dart:math';

import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';
import 'package:brightbound_adventures/core/naplan/place_items.dart';

/// Story sums that fit any place to visit, five for each level. They sit
/// beside the questions written for one place, so a second visit is not the
/// same questions with new numbers.
///
/// They need words for where it happens, who is there, the animals they see,
/// what they carry and what they go on.
typedef _Words = ({
  String here,
  String crew,
  List<String> seen,
  String kit,
  String trip
});

const _places = <String, _Words>{
  'reef': (
    here: 'on the reef',
    crew: 'divers',
    seen: ['turtles', 'rays', 'clownfish', 'sea stars', 'crabs'],
    kit: 'masks',
    trip: 'boat trip',
  ),
  'outback': (
    here: 'in the red centre',
    crew: 'campers',
    seen: ['emus', 'lizards', 'kangaroos', 'camels', 'finches'],
    kit: 'water bottles',
    trip: 'desert walk',
  ),
  'snow': (
    here: 'in the high country',
    crew: 'skiers',
    seen: ['wallabies', 'cockatoos', 'wombats', 'currawongs', 'robins'],
    kit: 'gloves',
    trip: 'mountain hike',
  ),
  'rainforest': (
    here: 'in the rainforest',
    crew: 'walkers',
    seen: ['frogs', 'butterflies', 'lizards', 'bats', 'pigeons'],
    kit: 'raincoats',
    trip: 'night walk',
  ),
};

String _dollars(int cents) => '\$${(cents / 100).toStringAsFixed(2)}';
String _clock(int minutes) {
  final h = minutes ~/ 60, m = minutes % 60;
  return '${(h - 1) % 12 + 1}:${'$m'.padLeft(2, '0')} ${h < 12 ? 'am' : 'pm'}';
}

String _capital(String s) => s[0].toUpperCase() + s.substring(1);

/// A story sum for [place] at [level].
Item placeStory(String place, int level, Random r) {
  final w = _places[place]!, seen = [...w.seen]..shuffle(r);
  final a = seen[0], b = seen[1], form = r.nextInt(5);
  Item again() => placeStory(place, level, r);
  switch ((level, form)) {
    case (1, 0):
      final x = within(r, 11, 48), y = within(r, 11, 48);
      return wholeItem(
          '${_capital(w.here)}, ${w.crew} counted $x $a and $y $b. How many did '
              'they count altogether?',
          x + y,
          [x + y - 10, x + y + 10, (x - y).abs()],
          '$x + $y = ${x + y}.');
    case (1, 1):
      final y = within(r, 6, 30), x = y + within(r, 5, 25);
      return wholeItem(
          '${_capital(w.crew)} saw $x $a and $y $b. How many more $a than $b '
              'did they see?',
          x - y,
          [x + y, x - y + 10, x],
          '$x − $y = ${x - y}.');
    case (1, 2):
      final each = oneOf(r, [2, 5, 10]), n = within(r, 3, 9);
      return wholeItem(
          'There are $n boxes with $each ${w.kit} in each one. How many '
              '${w.kit} are there?',
          n * each,
          [n + each, (n - 1) * each, (n + 1) * each],
          '$n × $each = ${n * each}.');
    case (1, 3):
      final n = oneOf(r, [2, 3, 4, 5]), each = within(r, 2, 7);
      return wholeItem(
          '${n * each} ${w.crew} make $n equal teams. How many are in each '
              'team?',
          each,
          [n * each - n, each + n, n * each],
          '${n * each} ÷ $n = $each.');
    case (1, _):
      final from = within(r, 7, 10), long = within(r, 1, 4);
      String o(int h) => "${(h - 1) % 12 + 1} o'clock";
      return placeItem(
          'The ${w.trip} starts at ${o(from)} in the morning. It takes $long '
              '${long == 1 ? 'hour' : 'hours'}. When does it finish?',
          o(from + long),
          [o(from - long), o(from + long + 1), o(from), o(from + long + 2)],
          'Count on $long from $from.');
    case (2, 0):
      final all = within(r, 5, 9) * 10, some = within(r, 12, 44);
      return wholeItem(
          'There are $all ${w.crew} on the list. So far $some have arrived. '
              'How many are still to come?',
          all - some,
          [all + some, all - some + 10, some, all - some - 1],
          '$all − $some = ${all - some}.');
    case (2, 1):
      final half = within(r, 7, 30);
      return wholeItem(
          '${_capital(w.crew)} counted ${half * 2} $a. Half of them were '
              'asleep. How many were asleep?',
          half,
          [half * 2 - 2, half * 4, half + 10],
          'Half of ${half * 2} is $half.');
    case (2, 2):
      final cost = within(r, 6, 18);
      return wholeItem(
          'A ticket for the ${w.trip} costs \$$cost. You pay with a \$20 note. '
              'How many dollars change do you get?',
          20 - cost,
          [20 + cost, cost, 30 - cost, 21 - cost],
          '20 − $cost = ${20 - cost}.');
    case (2, 3):
      final from = within(r, 8, 11) * 60 + oneOf<int>(r, [0, 15, 30]);
      final long = oneOf(r, [15, 30]);
      return placeItem(
          'The ${w.trip} starts at ${_clock(from)} and takes $long minutes. '
              'When does it finish?',
          _clock(from + long),
          [
            _clock(from + long + 15),
            _clock(from + 60),
            _clock(from - long),
            _clock(from + long + 60),
          ],
          '$long minutes after ${_clock(from)} is ${_clock(from + long)}.');
    case (2, _):
      final n = within(r, 3, 5), each = within(r, 6, 9), more = within(r, 2, 9);
      return wholeItem(
          '${_capital(w.crew)} saw $n groups of $each $a, and $more more on '
              'their own. How many $a did they see?',
          n * each + more,
          [n * each, n + each + more, n * (each + more), n * each - more],
          '$n × $each = ${n * each}, and ${n * each} + $more = '
              '${n * each + more}.');
    case (3, 0):
      final n = within(r, 12, 28),
          each = within(r, 3, 6),
          had = within(r, 3, 9);
      return wholeItem(
          '$n ${w.crew} need $each ${w.kit} each. There are $had already. How '
              'many more are needed?',
          n * each - had,
          [n * each, n * each + had, n + each - had, n * (each - 1)],
          '$n × $each = ${n * each}, and ${n * each} − $had = '
              '${n * each - had}.');
    case (3, 1):
      final seats = within(r, 5, 9), full = within(r, 4, 9);
      final all = seats * full + within(r, 1, seats - 1);
      return wholeItem(
          '$all ${w.crew} are going on the ${w.trip}. Each van holds $seats. '
              'How many vans are needed?',
          full + 1,
          [full, all - seats, full + 2],
          '$full vans hold ${full * seats}, so one more is needed for the '
              'other ${all - full * seats}.');
    case (3, 2):
      final from = within(r, 8, 10) * 60 + within(r, 1, 11) * 5;
      final long = within(r, 5, 11) * 5 + 60;
      return placeItem(
          'The ${w.trip} leaves at ${_clock(from)} and comes back at '
              '${_clock(from + long)}. How long does it take?',
          '1 h ${long - 60} min',
          [
            '1 h ${long - 55} min',
            '2 h ${long - 60} min',
            '${long - 60} min',
            '1 h ${(65 - (long - 60)) % 60} min',
          ],
          'One hour later is ${_clock(from + 60)}. Then it is ${long - 60} '
              'minutes more.');
    case (3, 3):
      final long = within(r, 6, 14), wide = within(r, 3, 5);
      return wholeItem(
          'A rope goes all the way round a resting place for $a. The place is '
              'a rectangle, $long m long and $wide m wide. How long is the rope?',
          2 * (long + wide),
          [long + wide, long * wide, 2 * long + wide],
          '$long + $wide + $long + $wide = ${2 * (long + wide)}.',
          ' m');
    case (3, _):
      final x = within(r, 120, 480), y = within(r, 120, 480);
      final z = within(r, 15, 90);
      return wholeItem(
          'In one year, visitors reported $x $a and $y $b. Then $z of the '
              'reports were found to be mistakes. How many were left?',
          x + y - z,
          [x + y, x + y + z, x + y - z + 100, x + y - z - 10],
          '$x + $y = ${x + y}, and ${x + y} − $z = ${x + y - z}.');
    case (4, 0):
      final of = oneOf(r, [3, 4, 5, 8]), up = within(r, 2, of - 1);
      final part = within(r, 4, 12), all = of * part;
      return wholeItem(
          '${_capital(w.crew)} counted $all $a. $up/$of of them were young. How '
              'many were young?',
          part * up,
          [part, all - part * up, all - up, part * up + of],
          '$all ÷ $of = $part, and $part × $up = ${part * up}.');
    case (4, 1):
      final long = within(r, 6, 15), wide = within(r, 4, 9);
      return wholeItem(
          'A patch of ground where $a feed is a rectangle, $long m by $wide m. '
              'What is its area?',
          long * wide,
          [2 * (long + wide), long + wide, long * wide + long],
          '$long × $wide = ${long * wide}.',
          ' m²');
    case (4, 2):
      final x = within(r, 11, 49) * 10, y = within(r, 11, 49) * 10;
      if (x == y || x % 100 == 0 || y % 100 == 0) return again();
      return placeItem(
          'The first part of the ${w.trip} is ${tidy(x)} km and the second is '
              '${tidy(y)} km. How far is it altogether?',
          '${tidy(x + y)} km',
          [
            '${tidy(x + y + 100)} km',
            '${tidy(x + y - 10)} km',
            '${tidy((x + y) ~/ 10)} km',
            '${tidy((x - y).abs())} km',
          ],
          '${tidy(x)} + ${tidy(y)} = ${tidy(x + y)}.');
    case (4, 3):
      final each = within(r, 5, 39) * 50, n = within(r, 3, 6);
      return placeItem(
          'A ticket for the ${w.trip} costs ${_dollars(each)}. How much do $n '
              'tickets cost?',
          _dollars(each * n),
          [
            _dollars(each * n + 100),
            _dollars(each * (n - 1)),
            _dollars(each + n * 100),
            _dollars(each * n + 50),
          ],
          '$n × ${_dollars(each)} = ${_dollars(each * n)}.');
    case (4, _):
      final from = within(r, 9, 10) * 60 + within(r, 7, 11) * 5;
      final long = within(r, 7, 11) * 5;
      return placeItem(
          'The ${w.trip} starts at ${_clock(from)} and lasts $long minutes. '
              'When does it end?',
          _clock(from + long),
          [
            _clock(from + long + 10),
            _clock(from + long + 60),
            _clock(from + long - 5),
            _clock(from + 60),
          ],
          '${60 - from % 60} minutes takes you to ${_clock(from + 60 - from % 60)}'
              ', then there are ${long - 60 + from % 60} minutes to go.');
    case (5, 0):
      final percent = oneOf(r, [10, 20, 25, 30, 40, 60, 75]);
      final all = within(r, 2, 12) * 20, some = all * percent ~/ 100;
      return wholeItem(
          '${_capital(w.here)}, $percent% of the $all visitors saw $a. How many '
              'visitors is that?',
          some,
          [all - some, percent, some + 10, some ~/ 2],
          '$percent% of $all is $some.');
    case (5, 1):
      final mean = within(r, 20, 60), x = within(r, 2, 9), y = within(r, 2, 9);
      final n = [mean - x, mean + y, mean + x - y];
      if (n.toSet().length < 3) return again();
      return wholeItem(
          '${_capital(w.crew)} counted ${n[0]}, ${n[1]} and ${n[2]} $a on three '
              'days. What was the mean for a day?',
          mean,
          [mean * 3, n[0], n[1], mean + 3],
          'The total is ${mean * 3}, and ${mean * 3} ÷ 3 = $mean.');
    case (5, 2):
      final p = within(r, 1, 3), q = p + within(r, 1, 3), k = within(r, 4, 12);
      if (p.gcd(q) != 1) return again();
      return wholeItem(
          'There are $p $a for every $q $b. ${_capital(w.crew)} count '
              '${(p + q) * k} animals in all, and every one is in '
              'those two groups. How many are $a?',
          p * k,
          [q * k, (p + q) * k ~/ 2 + 1, p * k + p, k],
          'Each group of ${p + q} has $p $a. ${(p + q) * k} ÷ ${p + q} = $k, '
              'and $k × $p = ${p * k}.');
    case (5, 3):
      final n = within(r, 3, 6), more = within(r, 2, 5), each = within(r, 3, 9);
      return wholeItem(
          '$n boxes of ${w.kit} weigh ${n * each} kg. All boxes weigh the same. '
              'What do ${n + more} boxes weigh?',
          (n + more) * each,
          [n * each + more, n * each + n + more, (n + more) * (each + 1)],
          'One box weighs ${n * each} ÷ $n = $each kg, and ${n + more} × $each '
              '= ${(n + more) * each}.',
          ' kg');
    case (5, _):
      final all = within(r, 4, 9) * 1000, cup = oneOf(r, [200, 250, 500]);
      return wholeItem(
          'A tank holds ${all ~/ 1000} litres of water. How many $cup mL cups '
              'can the ${w.crew} fill from it?',
          all ~/ cup,
          [all ~/ cup * 10, all ~/ 1000 * cup, 1000 ~/ cup, all ~/ cup + 4],
          '${all ~/ 1000} litres is $all mL, and $all ÷ $cup = ${all ~/ cup}.');
    case (6, 0):
      final pace = within(r, 3, 6), half = within(r, 3, 9);
      final km = pace * half * 50;
      return placeItem(
          'The ${w.trip} is ${tidy(km)} km long. The group moves at $pace km '
              'an hour. How long does it take?',
          '${tidy(half * 50)} h',
          [
            '${tidy(half * 50 + 50)} h',
            '${tidy(half * 50 + 100)} h',
            '${tidy(km - pace * 100)} h',
            '${tidy(half * 25 + 10)} h',
          ],
          '${tidy(km)} ÷ $pace = ${tidy(half * 50)}.');
    case (6, 1):
      final off = oneOf(r, [10, 20, 25, 30]), full = within(r, 2, 9) * 20;
      final now = full - full * off ~/ 100;
      return placeItem(
          'The ${w.trip} usually costs \$$full. Today it is $off% off. What '
              'does it cost today?',
          '\$$now',
          [
            '\$${full - now}',
            '\$${full - off}',
            '\$${full + full - now}',
            '\$${now + 5}'
          ],
          '$off% of \$$full is \$${full - now}, and $full − ${full - now} = '
              '$now.');
    case (6, 2):
      final x = within(r, 2, 7), y = within(r, 2, 7), z = within(r, 1, 6);
      final all = x + y + z;
      if (x == y || y == z || x == z || x + y == y + z) return again();
      return placeItem(
          'A bag holds one card for each find: $x show $a, $y show $b and $z '
              'show ${seen[2]}. You take a card without looking. What is the '
              'chance that it does not show $a?',
          '${y + z}/$all',
          ['$x/$all', '$y/$all', '$x/${y + z}', '$z/$all'],
          '${y + z} of the $all cards show something else.');
    case (6, 3):
      final was = within(r, 4, 20) * 10, percent = oneOf(r, [10, 20, 30, 50]);
      final now = was + was * percent ~/ 100;
      return wholeItem(
          'Last year ${w.crew} counted $was $a. This year there were $percent% '
              'more. How many were there this year?',
          now,
          [was + percent, was - was * percent ~/ 100, now - was, now + 10],
          '$percent% of $was is ${now - was}, and $was + ${now - was} = $now.');
    case (6, _):
      final base = within(r, 12, 30) * 5, each = within(r, 6, 18);
      final n = within(r, 5, 12);
      return wholeItem(
          'A guide charges \$$base for a ${w.trip}, and \$$each for each '
              'person. How many dollars does it cost for $n people?',
          base + each * n,
          [(base + each) * n, each * n, base + each + n, base + each * (n - 1)],
          '$n × $each = ${each * n}, and ${each * n} + $base = '
              '${base + each * n}.');
    case (7, 0):
      final base = within(r, 4, 12) * 10, each = within(r, 6, 15);
      final n = within(r, 4, 12);
      return wholeItem(
          'A guide charges \$$base for a ${w.trip}, and \$$each for each '
              'person. A group pays \$${base + each * n}. How many people are in '
              'the group?',
          n,
          [(base + each * n) ~/ each, n + 3, (base + each * n) ~/ (base ~/ 5)],
          '${base + each * n} − $base = ${each * n}, and ${each * n} ÷ $each = '
              '$n.');
    case (7, 1):
      final drop = oneOf(r, [10, 20, 25, 40]), was = within(r, 3, 15) * 20;
      final now = was - was * drop ~/ 100;
      return wholeItem(
          'The number of $a fell by $drop% to $now. How many were there '
              'before?',
          was,
          [now + drop, now + now * drop ~/ 100, was + 10, now - drop],
          '$now is ${100 - drop}% of the old number. $now ÷ ${100 - drop} × '
              '100 = $was.');
    case (7, 2):
      final hours = within(r, 2, 6), crew = within(r, 3, 8);
      final then = oneOf(r, [
        for (var k = 2; k <= 12; k++)
          if (hours * crew % k == 0) k
      ]);
      if (then == crew) return again();
      return wholeItem(
          '$crew ${w.crew} can clear a path in $hours hours. Working at the '
              'same pace, how many hours would $then ${w.crew} take?',
          hours * crew ~/ then,
          [hours * then ~/ crew, hours + crew - then, hours, hours * crew],
          'The job is $crew × $hours = ${hours * crew} hours of work, and '
              '${hours * crew} ÷ $then = ${hours * crew ~/ then}.');
    case (7, 3):
      final p = within(r, 2, 5), q = within(r, 1, 4), k = within(r, 4, 15);
      if (p.gcd(q) != 1 || p <= q) return again();
      return wholeItem(
          'The ratio of $a to $b is $p : $q. There are ${(p - q) * k} more $a '
              'than $b. How many $a are there?',
          p * k,
          [q * k, (p - q) * k * p, (p + q) * k, p * k + q],
          'The difference is ${p - q} ${p - q == 1 ? 'part' : 'parts'}, so one '
              'part is $k, and $p × $k = ${p * k}.');
    case (7, _):
      final ms = within(r, 1, 4) * 5;
      return placeItem(
          'The wind ${w.here} is blowing at $ms metres per second. What is that '
              'in kilometres per hour?',
          '${ms * 36 ~/ 10} km/h',
          [
            '${ms * 6} km/h',
            '${ms * 36} km/h',
            '${ms * 60 + 5} km/h',
            '${ms * 10 ~/ 36} km/h',
          ],
          '$ms m each second is ${ms * 3600} m each hour, and that is '
              '${ms * 36 ~/ 10} km.');
    case (_, 0):
      final adult = within(r, 14, 30), child = within(r, 6, 13);
      final x = within(r, 2, 6), y = within(r, 2, 7);
      return wholeItem(
          '${x + y} people pay \$${x * adult + y * child} for a ${w.trip}. An '
              'adult pays \$$adult and a child pays \$$child. How many are '
              'children?',
          y,
          [x, x + y, y + 2, y - 1],
          'If all ${x + y} were adults it would be \$${(x + y) * adult}. That '
              'is \$${y * (adult - child)} too much, and each child takes off '
              '\$${adult - child}: ${y * (adult - child)} ÷ ${adult - child} = '
              '$y.');
    case (_, 1):
      final (x, y, z) = oneOf(r, const [(3, 4, 5), (5, 12, 13), (8, 15, 17)]);
      final k = within(r, 2, 8) * 10;
      return wholeItem(
          'On a ${w.trip}, the group goes ${x * k} m north and then ${y * k} m '
              'east. How far is it straight back to the start?',
          z * k,
          [(x + y) * k, (y - x) * k, (z + 1) * k, (x + y) * k ~/ 2],
          'By Pythagoras, the distance squared is ${x * k}² + ${y * k}² = '
              '${z * k}².',
          ' m');
    case (_, 2):
      final from = within(r, 2, 9) * 100, percent = oneOf(r, [10, 20, 50]);
      final one = from + from * percent ~/ 100;
      final two = one + one * percent ~/ 100;
      return wholeItem(
          'There are $from $a, and the number grows by $percent% each year. How '
              'many will there be after 2 years?',
          two,
          [from + 2 * (one - from), one, two + from * percent ~/ 100, two - 10],
          'After one year there are $one. $percent% of $one is ${two - one}, so '
              'after two there are $two.');
    case (_, 3):
      final p = within(r, 1, 4), of = within(r, 5, 8);
      return placeItem(
          'The chance of seeing $a on a ${w.trip} is $p/$of each time. What is '
              'the chance of seeing them on both of two trips?',
          '${p * p}/${of * of}',
          [
            '${2 * p}/$of',
            '$p/$of',
            '${2 * p}/${2 * of + 1}',
            '${(of - p) * (of - p)}/${of * of}',
          ],
          '$p/$of × $p/$of = ${p * p}/${of * of}.');
    default:
      final k = within(r, 2, 9), n = oneOf(r, [4, 5, 6]);
      return placeItem(
          'A map is drawn to a scale of 1 : ${k}0 000. The ${w.trip} is $n cm '
              'long on the map. How long is it really?',
          '${tidy(n * k * 10)} km',
          [
            '${tidy(n * k * 100)} km',
            '${tidy(n * k)} km',
            '${tidy(n * k * 10 + 100)} km',
            '${tidy(k * 10)} km',
          ],
          '1 cm stands for ${k}0 000 cm, which is ${k}00 m. $n × ${k}00 m = '
              '${n * k}00 m, or ${tidy(n * k * 10)} km.');
  }
}
