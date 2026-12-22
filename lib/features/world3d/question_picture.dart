import 'dart:math';

/// Shapes the world can draw. `pictures.js` draws each of these names.
const _flat = 'square|rectangle|triangle|equilateral triangle|circle|oval|'
    'pentagon|hexagon|octagon|trapezium|rhombus|parallelogram|kite';
const _solid = 'cube|sphere|cylinder|cone|'
    '(?:square|rectangular|triangular|pentagonal|hexagonal) (?:prism|pyramid)';

typedef _Draw = Map<String, Object>? Function(List<int> n, List<String> text);

/// Question wording and the picture that goes with it. Each picture shows only
/// what the words already say, and a ? where the answer goes.
final _pictures = <(RegExp, _Draw)>[
  (
    RegExp('^How many (?:sides|corners|faces|edges|vertices|lines of symmetry) '
        'does an? ($_flat|$_solid) have'),
    (_, t) => {'draw': 'shape', 'name': t[0], 'says': 'a ${t[0]}'},
  ),
  (
    RegExp(r'^(?:What type of angle is|An angle measures) (\d+)°'),
    (n, _) => {
          'draw': 'angle',
          'parts': [n[0]],
          'marks': ['${n[0]}°'],
          'says': 'an angle of ${n[0]}°',
        },
  ),
  (
    RegExp(r'^Two angles make a right angle\. One is (\d+)°'),
    (n, _) => _fan(n[0], 90),
  ),
  (
    RegExp(r'^Two angles sit side by side on a straight line\. One is (\d+)°'),
    (n, _) => _fan(n[0], 180),
  ),
  (
    RegExp(r'^Two straight lines cross\. One angle is (\d+)°'),
    (n, _) => {
          'draw': 'cross',
          'n': n[0],
          'says': 'two lines crossing. One angle is ${n[0]}° and the angle '
              'opposite it is marked with a question mark',
        },
  ),
  (
    RegExp(r'^A line crosses two parallel lines and makes an angle of (\d+)°\. '
        r'What is the ([\w-]+) angle'),
    (n, t) => {
          'draw': 'parallel',
          'n': n[0],
          'name': t[1],
          'says': 'a line crossing two parallel lines, with an angle of '
              '${n[0]}° and the ${t[1]} angle marked with a question mark',
        },
  ),
  (
    RegExp(r'^Two angles of a triangle are (\d+)° and (\d+)°'),
    (n, _) => _corners(
        [n[0], n[1], 180 - n[0] - n[1]], ['${n[0]}°', '${n[1]}°', '?']),
  ),
  (
    RegExp(r'^An isosceles triangle has a top angle of (\d+)°'),
    (n, _) {
      final side = (180 - n[0]) ~/ 2;
      return _corners([side, side, n[0]], ['?', '?', '${n[0]}°']);
    },
  ),
  (
    RegExp(r'^A rectangle has (\d+) equal parts\. (\d+) parts? (?:is|are) '
        'shaded'),
    (n, _) => {
          'draw': 'bars',
          'rows': [
            [n[1], n[0]],
          ],
          'says': 'a rectangle in ${n[0]} equal parts with ${n[1]} shaded',
        },
  ),
  (
    RegExp(r'^(\d+)/(\d+) [+−-] (\d+)/(\d+) = '),
    (n, _) => n[1] > 12 || n[3] > 12 || n[0] > n[1] || n[2] > n[3]
        ? null
        : {
            'draw': 'bars',
            'rows': [
              [n[0], n[1]],
              [n[2], n[3]],
            ],
            'marks': ['${n[0]}/${n[1]}', '${n[2]}/${n[3]}'],
            'says': 'two bars the same length. ${n[0]} of ${n[1]} parts are '
                'shaded in one, and ${n[2]} of ${n[3]} in the other',
          },
  ),
  (
    RegExp(r'^An? (\w+) is cut into (halves|thirds|quarters)'),
    (_, t) => {
          'draw': 'pie',
          'n': const {'halves': 2, 'thirds': 3}[t[1]] ?? 4,
          'says': 'the whole ${t[0]} cut into ${t[1]}',
        },
  ),
  (
    RegExp(r'^A rectangle is (\d+) (cm|m) long and (\d+) (?:cm|m) wide\. '),
    (n, t) => _rect(n[0], n[2], t[1]),
  ),
  (
    RegExp(r'^Each side of a square is (\d+) (cm|m)\.'),
    (n, t) => _rect(n[0], n[0], t[1]),
  ),
  (
    RegExp(r'^An? (\d+) m by (\d+) m lawn has an? (\d+) m by (\d+) m '),
    (n, _) => {
          ..._rect(n[0], n[1], 'm'),
          'inner': [n[2], n[3]],
          'says': 'a ${n[0]} m by ${n[1]} m lawn with a ${n[2]} m by ${n[3]} m '
              'pond in it',
        },
  ),
  (
    RegExp(r'^A triangle has a base of (\d+) cm and a height of (\d+) cm'),
    (n, _) => {
          'draw': 'height',
          'w': n[0],
          'h': n[1],
          'says': 'a triangle with its base and height marked',
        },
  ),
  (
    RegExp(r'^The two short sides of a right-angled triangle are (\d+) cm '
        r'and (\d+) cm'),
    (n, _) => _rightAngled(n[0], n[1], ['${n[0]} cm', '${n[1]} cm', '?']),
  ),
  (
    RegExp(r'^A (\d+) m ladder leans on a wall\. Its foot is (\d+) m from'),
    (n, _) => _rightAngled(n[1], sqrt(n[0] * n[0] - n[1] * n[1]).round(),
        ['${n[1]} m', '?', '${n[0]} m']),
  ),
  (
    RegExp(r'^What is the (?:area|circumference) of a circle with radius '
        r'(\d+) cm'),
    (n, _) => {
          'draw': 'circle',
          'n': n[0],
          'says': 'a circle with a radius of ${n[0]} cm',
        },
  ),
  (
    RegExp(r'^A stick starts at the (\d+) cm mark on a ruler and ends at the '
        r'(\d+) cm'),
    (n, _) => {
          'draw': 'ruler',
          'from': n[0],
          'to': n[1],
          'says': 'a stick beside a ruler, from ${n[0]} cm to ${n[1]} cm',
        },
  ),
  (
    RegExp(r'^A (\w+) is (\d+) paper clips long\. A (\w+) is (\d+) paper '
        'clips? long'),
    (n, t) => {
          'draw': 'clips',
          'rows': [
            [t[0], n[1]],
            [t[2], n[3]],
          ],
          'says': 'a ${t[0]} beside ${n[1]} paper clips and a ${t[2]} beside '
              '${n[3]} paper clips',
        },
  ),
];

final _bag = RegExp(r'^A bag (?:has|holds) ([^.]*?) (?:counters?|marbles?)\.');
final _colours = RegExp(r'(\d+) (red|blue|green|yellow)');
const _north = ['north', 'east', 'south', 'west'];
final _turn = RegExp(r'^(?:You face|A ship sails) (north|east|south|west) and '
    r'.*(?:turn|clockwise)');

/// What to draw above [question], or null when words are enough.
Map<String, Object>? pictureOf(String question) {
  for (final (words, draw) in _pictures) {
    final m = words.firstMatch(question);
    if (m == null) continue;
    final text = [for (var i = 1; i <= m.groupCount; i++) m[i]!];
    return draw([for (final t in text) int.tryParse(t) ?? 0], text);
  }
  if (_bag.firstMatch(question) case final m?) {
    final rows = [
      for (final c in _colours.allMatches(m[1]!)) [c[2]!, int.parse(c[1]!)],
    ];
    final all = rows.fold(0, (sum, r) => sum + (r[1] as int));
    if (rows.length < 2 || all > 30) return null;
    return {
      'draw': 'bag',
      'rows': rows,
      'says': 'a bag with ${m[1]}',
    };
  }
  return null;
}

/// The way faced before a turn, when [question] asks where the turn ends.
String? turnFrom(String question, List<String> options) =>
    options.every(_north.contains)
        ? _turn.firstMatch(question)?.group(1)
        : null;

Map<String, Object> _fan(int one, int whole) => {
      'draw': 'angle',
      'parts': [one, whole - one],
      'marks': ['$one°', '?'],
      'says': 'a ${whole == 90 ? 'right angle' : 'straight line'} split in '
          'two. One part is $one° and the other is a question mark',
    };

Map<String, Object> _corners(List<int> angles, List<String> marks) => {
      'draw': 'triangle',
      'parts': angles,
      'marks': marks,
      'says': 'a triangle with corners marked ${marks.join(', ')}',
    };

Map<String, Object> _rect(int w, int h, String unit) => {
      'draw': 'rect',
      'w': w,
      'h': h,
      'unit': unit,
      'says': 'a rectangle $w $unit by $h $unit',
    };

Map<String, Object> _rightAngled(int w, int h, List<String> marks) => {
      'draw': 'right',
      'w': w,
      'h': h,
      'marks': marks,
      'says': 'a right-angled triangle with sides ${marks.join(', ')}',
    };
