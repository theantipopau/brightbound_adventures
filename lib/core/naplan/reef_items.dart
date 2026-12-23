import 'dart:math';

import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';

/// Questions set on the reef, for levels 1 to 8 (Year 3 to Year 9). Numbers
/// are drawn fresh, and every animal fact in them is true.
const reefTopics = <String, Item Function(int level, Random r)>{
  'fractions': _fractions,
  'measurement': _measuring,
  'chain': _chain,
};

int _in(Random r, int low, int high) => low + r.nextInt(high - low + 1);
T _one<T>(Random r, List<T> from) => from[r.nextInt(from.length)];

/// Three different wrong answers, none of them right.
Item _item(String text, String right, List<String> wrong, String why) => (
      text: text,
      right: right,
      wrong: ({...wrong}..remove(right)).take(3).toList(),
      why: why,
    );

/// Whole answers with near misses to fill any gaps.
Item _whole(String text, int right, List<int> wrong, String why,
        [String unit = '']) =>
    _item(
      text,
      '$right$unit',
      [
        for (final w in [...wrong, right + 1, right + 2, right + 3])
          if (w > 0) '$w$unit',
      ],
      why,
    );

/// 3.5 and 12, never 3.50 or 12.0.
String _tidy(int hundredths) {
  final s = (hundredths / 100).toStringAsFixed(2);
  return s.replaceFirst(RegExp(r'\.?0+$'), '');
}

const _shoals = ['clownfish', 'damselfish', 'butterflyfish', 'angelfish'];

Item _fractions(int level, Random r) {
  final who = _one(r, _shoals);
  switch (level) {
    case 1:
      final four = r.nextBool(), d = four ? 4 : 2;
      final part = _in(r, 2, four ? 6 : 10), all = part * d;
      return _whole(
          'There are $all $who in the coral. One ${four ? 'quarter' : 'half'} '
              'of them swim out. How many swim out?',
          part,
          [all - part, all - d, part * 2],
          '$all shared into $d equal groups makes $part in each.');
    case 2:
      final d = _one(r, [3, 4, 5, 8]), part = _in(r, 2, 6), all = part * d;
      return _whole(
          'There are $all $who near a rock. 1/$d of them hide. '
              'How many do not hide?',
          all - part,
          [part, all - d, all - part - 1],
          '$all ÷ $d = $part hide, so $all − $part = ${all - part} do not.');
    case 3:
      final d = _one(r, [3, 4, 5, 6, 8]), top = _in(r, 2, d - 1);
      final part = _in(r, 3, 9), all = part * d;
      return _whole(
          'A diver counts $all $who. $top/$d of them are fully grown. '
              'How many are fully grown?',
          part * top,
          [part, all - part * top, all - top],
          '1/$d of $all is $part, so $top/$d is $part × $top = ${part * top}.');
    case 4:
      final from = _in(r, 11, 48) * 10 + 5, more = _in(r, 5, 30) * 25;
      return _item(
          'A turtle is ${_tidy(from)} m under the surface. It dives another '
              '${_tidy(more)} m. How deep is it now?',
          '${_tidy(from + more)} m',
          [
            for (final w in [100, -100, 10, -10]) '${_tidy(from + more + w)} m',
          ],
          '${_tidy(from)} + ${_tidy(more)} = ${_tidy(from + more)}. '
              'Line up the decimal points.');
    case 5:
      final p = _one(r, [15, 20, 25, 35, 40, 45, 60, 75]);
      final all = _in(r, 3, 15) * 20, part = all * p ~/ 100;
      return _whole(
          'A survey finds $all corals. $p% of them are branching corals. '
              'How many are not branching corals?',
          all - part,
          [part, all - p, all - part + 10],
          '$p% of $all is $part, and $all − $part = ${all - part}.');
    case 6:
      final d = _one(r, [3, 4, 5]), e = _one(r, [2, 3, 4]);
      final all = d * e * _in(r, 2, 9), left = all - all ~/ d;
      final then = left ~/ e * e == left ? left ~/ e : -1;
      if (then < 0) return _fractions(level, r);
      return _whole(
          'There are $all $who at a reef. 1/$d of them leave. Then 1/$e of '
              'those still there leave too. How many are left?',
          left - then,
          [left, all - all ~/ d - all ~/ e, then],
          '$all − ${all ~/ d} = $left stay at first. 1/$e of $left is $then, '
              'and $left − $then = ${left - then}.');
    case 7:
      final a = _in(r, 2, 5), b = _in(r, 1, 4) + a, unit = _in(r, 6, 24);
      return _whole(
          'The numbers of parrotfish and $who on a reef are in the ratio '
              '$a : $b. There are ${unit * (a + b)} of these fish altogether. '
              'How many are $who?',
          unit * b,
          [unit * a, unit * (a + b) ~/ 2, unit * (a + b) - b],
          'There are ${a + b} parts of $unit, and $b × $unit = ${unit * b}.');
    default:
      final p = _one(r, [10, 20, 25, 30, 40, 50]), was = _in(r, 4, 30) * 20;
      final now = was + was * p ~/ 100;
      return _whole(
          'After $p% growth, a sea grass meadow covers $now m². '
              'What area did it cover before?',
          was,
          [now - now * p ~/ 100, now - p, was + p],
          '$now m² is ${100 + p}% of the old area, and $now ÷ '
              '${_tidy(100 + p)} = $was.',
          ' m²');
  }
}

Item _measuring(int level, Random r) {
  switch (level) {
    case 1:
      final a = _in(r, 4, 9) * 10, b = _in(r, 1, 7) * 5;
      return _whole(
          'A coral trout is $a cm long. A moray eel is $b cm longer. '
              'How long is the eel?',
          a + b,
          [a - b, a + b + 10, a + b - 5],
          '$a + $b = ${a + b}.',
          ' cm');
    case 2:
      final m = _in(r, 1, 3), cm = _in(r, 1, 9) * 10;
      return _item(
          'A dugong is $m m $cm cm long. How long is that in centimetres?',
          '${m * 100 + cm} cm',
          [
            '${m * 10 + cm} cm',
            '${m * 100 + cm ~/ 10} cm',
            '${m * 1000 + cm} cm'
          ],
          '$m m is ${m * 100} cm, and ${m * 100} + $cm = ${m * 100 + cm}.');
    case 3:
      final a = _in(r, 4, 12), b = _in(r, 3, 9);
      final around = r.nextBool();
      return _whole(
          'A patch of sea grass is a rectangle $a m long and $b m wide. '
          '${around ? 'How far is it around the edge?' : 'What is its area?'}',
          around ? 2 * (a + b) : a * b,
          [around ? a * b : 2 * (a + b), a + b, a * b + a],
          around
              ? '$a + $b + $a + $b = ${2 * (a + b)}.'
              : '$a × $b = ${a * b}.',
          around ? ' m' : ' m²');
    case 4:
      final wide = _in(r, 21, 49) * 10, boat = _in(r, 11, 20) * 10;
      return _item(
          'A manta ray is ${_tidy(wide)} m wide. A small boat is $boat cm '
              'wide. How much wider is the ray?',
          '${wide - boat} cm',
          [
            for (final w in [wide - boat + 100, wide - boat - 10, wide + boat])
              '$w cm',
          ],
          '${_tidy(wide)} m is $wide cm, and $wide − $boat = ${wide - boat}.');
    case 5:
      final mins = _one(r, [10, 12, 15, 20, 30]), d = _in(r, 3, 24) * 50;
      return _item(
          'A turtle swims $d m in $mins minutes. At the same speed, how far '
              'does it swim in one hour?',
          '${_tidy(d * 60 ~/ mins ~/ 10)} km',
          [
            '${_tidy(d * 60 ~/ mins)} km',
            '${_tidy(d * mins ~/ 10)} km',
            '${_tidy(d * 60 ~/ mins ~/ 10 + 50)} km',
            '${_tidy(d ~/ 10)} km',
          ],
          'An hour is ${60 ~/ mins} lots of $mins minutes, and $d m × '
              '${60 ~/ mins} = ${d * 60 ~/ mins} m.');
    case 6:
      final a = _in(r, 4, 20) * 10, b = _in(r, 3, 9) * 10, c = _in(r, 3, 8) * 5;
      return _whole(
          'A fish tank is $a cm long, $b cm wide and $c cm deep. '
              'How many litres does it hold? (1 litre is 1000 cm³.)',
          a * b * c ~/ 1000,
          [a * b * c ~/ 100, a * b * c ~/ 1000 + 10, a + b + c],
          '$a × $b × $c = ${a * b * c} cm³, which is '
              '${a * b * c ~/ 1000} L.',
          ' L');
    case 7:
      final (a, b, c) = _one(r, const [
        (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29), //
      ]);
      final k = _in(r, 1, 3);
      return _whole(
          'A diver is ${a * k} m below a boat. A wreck is ${b * k} m along '
              'the sea floor from the point straight under the boat, at the '
              'same depth as the diver. How far is the wreck from the boat in '
              'a straight line?',
          c * k,
          [(a + b) * k, (b - a) * k, c * k + k],
          'By Pythagoras, ${a * k}² + ${b * k}² = ${c * k}².',
          ' m');
    default:
      final start = _in(r, 4, 40) * 1000;
      final steps = _one(r, [2, 3]);
      final right = start ~/ pow(10, steps);
      return _whole(
          'About one tenth of the energy at each step of a food chain is '
              'passed on to the next. In the chain algae → crab → octopus → '
              'moray eel, the algae hold $start kJ. About how much reaches the '
              '${steps == 2 ? 'octopus' : 'moray eel'}?',
          right,
          [right * 10, right * 100, start ~/ (steps + 1)],
          'Divide by 10 for each of the $steps steps: $start ÷ '
              '${pow(10, steps)} = $right.',
          ' kJ');
  }
}

/// Real reef food chains, each starting with something that makes its own
/// food from sunlight.
const _chains = [
  ['algae', 'crab', 'octopus', 'moray eel'],
  ['algae', 'parrotfish', 'coral trout', 'reef shark'],
  ['sea grass', 'green turtle', 'tiger shark'],
  ['sea grass', 'dugong', 'tiger shark'],
  ['floating algae', 'sardine', 'squid', 'dolphin'],
  ['floating algae', 'sardine', 'coral trout', 'reef shark'],
  ['algae', 'sea snail', 'octopus', 'reef shark'],
];

String _a(String s) => RegExp('^[aeiou]').hasMatch(s) ? 'an $s' : 'a $s';
String _plural(String s) => s == 'squid' ? s : '${s}s';

Item _chain(int level, Random r) {
  final c = _one(r, _chains), n = c.length;
  final text = 'A food chain. Each arrow means "is eaten by".\n\n'
      '${c.join(' → ')}\n\n';
  final others = {for (final o in _chains) ...o.skip(1)}
    ..removeAll(c)
    ..remove('algae');
  // The rest of the chain first, then animals from somewhere else.
  List<String> not(String right) =>
      [...c, ...others.toList()..shuffle(r)]..remove(right);
  final i = _in(r, 1, n - 2); // an animal in the middle
  if (level <= 2) {
    switch (r.nextInt(level == 1 ? 3 : 4)) {
      case 0:
        return _item('${text}What eats the ${c[i]}?', c[i + 1], not(c[i + 1]),
            'The arrow goes from the ${c[i]} to the ${c[i + 1]}.');
      case 1:
        return _item('${text}What does the ${c[i + 1]} eat?', c[i], not(c[i]),
            'The arrow from the ${c[i]} goes to the ${c[i + 1]}.');
      case 2:
        return _item(
            '${text}Which one makes its own food from sunlight?',
            c.first,
            not(c.first),
            'Food chains start with something that uses sunlight.');
      default:
        return _item('${text}Which one is not eaten by anything in this chain?',
            c.last, not(c.last), 'No arrow leaves the ${c.last}.');
    }
  }
  if (level <= 4) {
    switch (r.nextInt(3)) {
      case 0:
        return _item(
            '${text}If all the ${_plural(c[i])} went away, which animal would '
                'lose its food first?',
            c[i + 1],
            not(c[i + 1]),
            'In this chain the ${c[i + 1]} eats the ${c[i]}.');
      case 1:
        return _item(
            '${text}Which statement is true?',
            'The ${c[i]} eats, and is eaten.',
            [
              'The ${c.last} is eaten by the ${c[i]}.',
              'The ${c.first} eats the ${c[1]}.',
              'The ${c.first} hunts for its food.',
            ],
            'One arrow comes to the ${c[i]} and another leaves it.');
      default:
        return _item(
            '${text}How does energy from the sun reach the ${c.last}?',
            'It is passed along by eating.',
            [
              'The ${c.last} takes it in through its skin.',
              'It moves along the chain backwards.',
              'Only the ${c.first} ever has any.',
            ],
            'The ${c.first} stores sunlight as food, and each animal gets '
                'some from what it eats.');
    }
  }
  final up = r.nextBool();
  if (level <= 6) {
    return switch (r.nextInt(3)) {
      0 => _item(
          '${text}Something removes most of the ${_plural(c[2])}. In this '
              'chain, what is most likely to happen first?',
          'There will be more ${_plural(c[1])}.',
          [
            'There will be fewer ${_plural(c[1])}.',
            'The ${c.first} will grow faster.',
            'Nothing else will change.',
          ],
          'With fewer ${_plural(c[2])} to eat them, more ${_plural(c[1])} '
              'survive.'),
      1 => _item(
          '${text}Which word describes the ${c.first}?',
          'producer',
          ['predator', 'consumer', 'scavenger'],
          'A producer makes its own food, and everything else in the chain '
              'depends on it.'),
      _ => _item(
          '${text}What is the role of the ${c[1]}?',
          'a consumer that eats a producer',
          [
            'a producer that feeds a consumer',
            'a predator that eats the ${c[2]}',
            'a producer at the start of the chain',
          ],
          'The ${c[1]} eats the ${c.first}, which is the producer.'),
    };
  }
  final many = up ? 'rises' : 'falls';
  return switch (r.nextInt(3)) {
    0 => _item(
        '${text}The number of ${_plural(c[2])} $many sharply. Using only this '
            'chain, predict what happens to the amount of ${c.first}.',
        up ? 'It increases.' : 'It decreases.',
        [
          up ? 'It decreases.' : 'It increases.',
          'It stays exactly the same.',
          'It disappears at once.',
        ],
        '${up ? 'More' : 'Fewer'} ${_plural(c[2])} means '
            '${up ? 'fewer' : 'more'} ${_plural(c[1])}, so '
            '${up ? 'less' : 'more'} ${c.first} is eaten.'),
    1 => _item(
        '${text}Why are there usually fewer ${_plural(c.last)} than '
            '${_plural(c[1])}?',
        'Energy is lost at every step.',
        [
          'Large animals live for less time.',
          'The ${c.last} makes its own food.',
          'Energy builds up along the chain.',
        ],
        'Each animal uses most of its energy to live and move, so less is '
            'left for the next.'),
    _ => _item(
        '${text}Real reefs have food webs, not single chains. Why might '
            '${_a(c.last)} survive if the ${_plural(c[n - 2])} disappeared?',
        'It may eat other animals as well.',
        [
          'It would begin to make its own food.',
          'It does not need any energy.',
          'It would eat only ${c.first} instead.',
        ],
        'In a web, most predators have more than one source of food.'),
  };
}

/// Original true texts about the reef, in the form of `reading_primary.dart`.
const reefTexts = <int, String>{
  1: r'''
# reef|Safe at Home
A clownfish lives in an anemone. An anemone looks like a flower, but it is an animal. Its long arms can sting. They do not hurt the clownfish, because the fish has slimy skin. Bigger fish stay away from the arms, so the clownfish is safe. It helps the anemone too. It chases away fish that want to nibble it.
? What does an anemone look like?|a flower|a fish|a rock|a boat|The text says it looks like a flower.|looks like a flower
? What is an anemone?|an animal|a plant|a stone|a shell|It looks like a flower, but it is an animal.|but it is an animal
? Why does the anemone not hurt the clownfish?|The fish has slimy skin.|The fish is too fast.|The arms are too short.|The arms are asleep.|Its slimy skin keeps it safe.|because the fish has slimy skin
? Why do bigger fish stay away?|The arms can sting.|The water is cold.|They are full.|They are shy.|The long arms can sting them.|Its long arms can sting
? How does the clownfish help?|It chases fish away.|It brings the anemone flowers.|It cleans the sand.|It sings all day.|It chases away fish that want to nibble the anemone.|It chases away fish
''',
  2: r'''
# reef|From the Beach to the Sea
A baby green turtle hatches at night. It digs up out of the sand and runs to the sea. It is so small that it could sit in your hand. Many years later, when she is grown up, a mother turtle comes back to the beach. She digs a hole with her back flippers. She lays about 100 eggs and covers them with sand. Then she goes back to the sea. She does not wait for the eggs to hatch.
? When does a baby turtle hatch?|at night|at lunchtime|in the morning|in the rain|The first sentence tells us.|hatches at night
? What does the baby turtle do first?|digs out of the sand|swims in the sea|lays some eggs|looks for its mother|It digs up out of the sand, then it runs.|digs up out of the sand
? What does the mother use to dig?|her back flippers|her front teeth|her shell|a stick|She digs a hole with her back flippers.|with her back flippers
? Why does she cover the eggs?|to hide them and keep them safe|to help her count them|to make a hill to play on|to stop them from rolling into the sea at night|Eggs under the sand are harder to find.
? Who looks after the eggs until they hatch?|nobody|the mother|the father|other turtles|She goes back to the sea and does not wait.|does not wait for the eggs to hatch
''',
  3: r'''
# reef|The Cleaning Shop
On some parts of a coral reef, big fish wait their turn. They have come to be cleaned. The cleaner is a wrasse, a thin blue fish about as long as your finger. It eats dead skin and tiny pests from the bigger fish. It even swims into their mouths!
A coral trout could swallow a cleaner in one gulp, but it keeps its mouth open and stays still. A clean fish is a healthy fish, and the wrasse gets a meal.
Not every little blue fish can be trusted, though. One kind of blenny looks almost the same as a cleaner. It swims up close, bites off a piece of fin and darts away.
? Why do the big fish wait?|They want to be cleaned.|They want to eat the wrasse.|They are lost.|They are looking for a place to sleep.|They have come to be cleaned.|They have come to be cleaned
? What does the wrasse get from its work?|food|a safe home|new friends|clean fins|It eats the dead skin and pests, so it gets a meal.|the wrasse gets a meal
? Why does the coral trout not eat the cleaner?|The cleaner helps it stay healthy.|The cleaner tastes bad.|The cleaner is too big to swallow.|The trout is afraid of blue fish.|A clean fish is a healthy fish.|A clean fish is a healthy fish
? What does "darts away" tell you about the blenny?|It leaves very quickly.|It is thin and sharp.|It is playing a game.|It swims in a circle.|To dart is to move suddenly and fast.
? How does the blenny trick other fish?|by looking like a cleaner|by hiding under the sand|by pretending to be asleep|by changing its colour to red|It looks almost the same as a cleaner.|looks almost the same as a cleaner
''',
  4: r'''
# reef|One Night a Year
For most of the year, corals do not seem to do very much. Then, on a few nights in late spring, soon after a full moon, something amazing happens. All over the reef, corals let go of tiny pink bundles. Thousands float up through the dark water at once. Divers say that it looks like snow falling upwards.
Each bundle can help to make new corals. At the surface, the bundles break apart and mix. A few days later, baby corals no bigger than a dot drift down to find a hard place to live.
Why do so many corals choose the same nights? Fish love to eat the bundles. If one coral let go alone, the fish could eat every one. When there are millions, the fish are soon full, and plenty get away.
? When do the corals let go of their bundles?|soon after a full moon|on the longest day|whenever it rains|every night in spring|It happens on a few nights soon after a full moon.|soon after a full moon
? What do divers compare the bundles to?|snow|stars|rain|smoke|They say it looks like snow falling upwards.|snow falling upwards
? What is unusual about this "snow"?|It rises.|It is cold.|It is heavy.|It melts.|Real snow falls down, but the bundles float up.|falling upwards
? What do baby corals need to find?|a hard place to live|a warm beach|an older coral to follow|a fish to carry them|They drift down to find a hard place.|find a hard place to live
? How does choosing the same nights help the corals?|There are too many bundles for the fish to eat.|The moon keeps all the fish away.|The bundles are too big to swallow.|The divers can protect the bundles.|The fish are soon full, and plenty get away.|the fish are soon full, and plenty get away
''',
  5: r'''
# reef|The Shark That Walks
When the tide goes out, some reef pools are cut off from the sea. The sun warms the still water, and the oxygen in it runs low. Most fish that are trapped there are in serious trouble.
The epaulette shark is not. This slender, spotted shark, usually less than a metre long, can slow its heartbeat and shut down parts of its brain that it does not need for a while. In this state it can survive far longer without oxygen than we could.
Better still, it does not have to wait to be rescued. Using its paddle-shaped fins like legs, it wriggles over the bare coral from one pool to the next. While larger hunters are kept out by the falling tide, the epaulette shark has crabs and worms almost to itself.
Being fast and fierce is one way to succeed. Being able to put up with what others cannot is another.
? Why is a cut-off pool dangerous for most fish?|The oxygen in it runs low.|The water in it is too deep.|The larger sharks are trapped there.|The coral in it is poisonous.|The still water warms, and the oxygen runs low.|the oxygen in it runs low
? How does the shark cope with little oxygen?|It uses less energy.|It breathes faster.|It leaps out to breathe air.|It hides beneath the sand.|It slows its heartbeat and shuts down parts of its brain.|slow its heartbeat
? What advantage does low tide give the shark?|It has less competition for food.|It can rest in cooler water.|It can hunt larger animals.|It is hidden from the crabs.|Larger hunters are kept out.|larger hunters are kept out by the falling tide
? What does "this state" refer to?|the shark's slowed-down body|the place where the shark lives|the condition of the coral reef|the time when the tide is high|It refers to the slower heart and brain just described.
? What is the main idea of the last paragraph?|Endurance can be as useful as strength.|Fast animals always win in the end.|Sharks are fiercer than other fish.|Every animal should learn to walk.|There is more than one way to succeed.|Being able to put up with what others cannot is another
''',
  6: r'''
# reef|Borrowed Colours
A coral's skin is almost clear. Most of its colour belongs to somebody else: tiny algae that live inside it, by the million. The coral gives them shelter. The algae use sunlight to make sugars, and hand most of the food over as a kind of rent.
The arrangement works well until the water becomes too warm. Then the algae begin to produce substances that harm the coral, and the coral pushes them out. Without its tenants, the coral's white skeleton shows through. This is called bleaching.
A bleached coral is not dead, but it is starving. If the sea cools within a few weeks, algae can return, and so can the colour. If the heat goes on, or comes back again too soon, the coral may die.
That is why scientists watch the temperature of the sea so closely. A single degree may not sound like much. To a coral, it can be the difference between summer and disaster.
? Where does most of a coral's colour come from?|algae living inside it|its hard white skeleton|sugars in the sea water|the warmth of the sun|Its skin is almost clear, and the colour belongs to the algae.|tiny algae that live inside it
? What does the word "tenants" refer to?|the algae|the scientists|the corals|the sugars|The algae live in the coral and pay "rent" in food.|a kind of rent
? Why is a bleached coral starving?|It has lost its main source of food.|It has no mouth to eat with.|The fish have taken its algae.|The cold water has slowed it down.|The algae made most of its food.|hand most of the food over
? When can a bleached coral recover?|if the sea cools soon enough|if it is moved to a warm place|if its skeleton turns white|if scientists paint it again|If the sea cools within a few weeks, algae can return.|If the sea cools within a few weeks
? Why does the writer mention "a single degree"?|to show that a small change matters|to prove that the sea is very cold|to explain how to use a thermometer|to suggest that scientists are often wrong|One degree can be the difference between summer and disaster.|the difference between summer and disaster
''',
  7: r'''
# reef|Leave Some Alone
To the editor,
My grandfather fished this coast for fifty years, and when the green zones were drawn on the map he was furious. "They have fenced off the sea," he said. I was nine, and I was furious too, because he was.
I am writing now because I have changed my mind, and I think that changing one's mind in public is only fair when one has complained in public.
A green zone is a place where nobody may fish. About a third of the Great Barrier Reef Marine Park is protected in this way. When I was at school I assumed that this meant a third fewer fish for us. What I had not understood is that fish cannot read maps. Those that grow old and large inside a zone have a great many more young than small ones do, and the young drift out across the line.
I do not say that every line is in the right place. People whose living depends on the sea should be asked, and asked early. But a farmer who eats all the seed has not had a good year.
My grandfather never did forgive the map. He did, however, take to fishing right beside the edge of it.
? What is the writer's main purpose?|to argue in favour of protected zones|to complain about unfair fishing laws|to explain how to read a map of the reef|to describe a childhood spent at sea|The writer has changed their mind and now supports the zones.|I have changed my mind
? What does "fish cannot read maps" suggest?|Fish move beyond the protected areas.|Fish are less clever than people think.|Fish prefer to live where maps are wrong.|Fish are easily caught near the lines.|The young drift out across the line.|the young drift out across the line
? What does the farmer's "seed" represent?|the fish left to breed|the food sold at markets|the money spent on boats|the maps drawn by experts|Eating all of it leaves nothing for the future.|a farmer who eats all the seed
? What does the final sentence imply about the grandfather?|He saw that fishing was better near the zone.|He had decided to break the law in secret.|He could not understand the map properly.|He had given up fishing altogether.|Fishing beside the edge shows that he noticed the benefit.|right beside the edge of it
? How does the writer deal with the opposing view?|by admitting that it deserves a hearing|by claiming that nobody really holds it|by making fun of people who fish|by refusing to mention it at all|People who depend on the sea should be asked.|should be asked, and asked early
''',
  8: r'''
# reef|What the Wreck Became
A ship is a long argument with the sea. Every plank and every coat of paint says no: no to salt, no to worm, no to weed. For as long as people are aboard to go on saying it, the argument is more or less a draw.
Then comes a night of wind, and nobody is left to speak for the ship.
The first to arrive are too small to see. A film spreads over the timber, as thin as breath on a window. Algae follow, then sponges, then the drifting young of corals, which have been looking for nothing more than something hard that keeps still. Fish come for the shelter, and larger fish come for the fish. An octopus takes the captain's cabin and is, by all accounts, tidier than the captain.
We call such places graves, and when lives were lost there we are right to lower our voices. But a diver who hangs in the blue water above the hull does not hear silence. There is crackling and grinding and grunting, as busy as a market.
The ship said no for thirty years. It has been saying yes for a hundred.
? What does the "argument" in the first paragraph represent?|the constant work of resisting decay|a disagreement between two sailors|the noise made by waves in a storm|a debate about where to sail the ship|Planks and paint hold back salt, worm and weed.|no to salt, no to worm, no to weed
? What is the effect of "as thin as breath on a window"?|It suggests something delicate and barely visible.|It suggests that the water has become very cold.|It suggests that somebody is still alive inside.|It suggests that the timber has become see-through.|The simile describes the first film of tiny life.|too small to see
? Why does the writer mention the captain's tidiness?|to add gentle humour|to criticise lazy sailors|to explain why the ship sank|to prove that octopuses are clever|The comparison is a light joke in a serious piece.|tidier than the captain
? How does the fourth paragraph change the idea of a "grave"?|It shows that the place is full of life.|It shows that nobody was lost there.|It shows that divers should keep away.|It shows that the hull has disappeared.|The diver hears sounds as busy as a market.|as busy as a market
? What does the ship "saying yes" mean?|It now welcomes the living things it once kept out.|It has been repaired and is ready to sail once more.|It gives permission for divers to enter the cabin.|It has finally been forgotten by those who built it.|The refusal of the first paragraph is reversed.|It has been saying yes for a hundred
''',
};
