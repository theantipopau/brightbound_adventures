import 'dart:math';

import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';
import 'package:brightbound_adventures/core/naplan/place_items.dart';

/// Questions set in the high country, for levels 1 to 8 (Year 3 to Year 9).
/// Numbers are drawn fresh, and every fact in them is true.
const snowTopics = <String, Item Function(int level, Random r)>{
  'cold': _cold,
  'slope': _slope,
  'graph': _graph,
};

Item _cold(int level, Random r) {
  switch (level) {
    case 1:
      final deep = within(r, 15, 60), more = within(r, 6, 29);
      return wholeItem(
          'The snow is $deep cm deep. Another $more cm falls. How deep is the '
              'snow now?',
          deep + more,
          [deep + more - 10, deep - more, deep + more + 1],
          '$deep + $more = ${deep + more}.',
          ' cm');
    case 2:
      final deep = within(r, 62, 98), gone = within(r, 15, 49);
      return wholeItem(
          'The snow was $deep cm deep. Then $gone cm of it melted. How deep is '
              'the snow now?',
          deep - gone,
          [deep - gone + 10, deep + gone, deep - gone - 1],
          '$deep − $gone = ${deep - gone}.',
          ' cm');
    case 3:
      final deep = within(r, 20, 60), each = within(r, 3, 8);
      final hours = within(r, 3, 7);
      return wholeItem(
          'The snow is $deep cm deep. Then $each cm falls every hour for '
              '$hours hours. How deep is the snow now?',
          deep + each * hours,
          [deep + each + hours, each * hours, deep + each * (hours - 1)],
          '$hours × $each = ${each * hours}, and $deep + ${each * hours} = '
              '${deep + each * hours}.',
          ' cm');
    case 4:
      final start = within(r, 1, 7), down = start + within(r, 2, 8);
      return tempItem(
          'It is $start °C at the ski lodge. By midnight it is $down degrees '
              'colder. What is the temperature at midnight?',
          start - down,
          [down - start, start + down, -down],
          'Count back $start to zero, then ${down - start} more: '
              '${degrees(start - down)}.');
    case 5:
      final low = -within(r, 3, 12), high = within(r, 1, 9);
      return placeItem(
          'It is ${degrees(low)} at the top of the mountain and '
              '${degrees(high)} at the bottom. How much warmer is the bottom?',
          '${high - low} degrees',
          [
            for (final w in [-low - high, high - low - 1, -low, high - low + 1])
              if (w > 0) '$w degrees',
          ],
          'From ${degrees(low)} up to zero is ${-low}, then $high more: '
              '${high - low}.');
    case 6:
      final start = -within(r, 1, 8), down = within(r, 2, 7);
      final up = within(r, 3, 12), end = start - down + up;
      return tempItem(
          'It was ${degrees(start)} at 9 pm. The temperature fell $down degrees '
              'by 3 am, then rose $up degrees by 9 am. What was it at 9 am?',
          end,
          [start + down + up, start - down - up, -end, end + 2],
          '${degrees(start)} down $down is ${degrees(start - down)}, and up '
              '$up is ${degrees(end)}.');
    case 7:
      final base = within(r, 1, 5), hundreds = within(r, 3, 12);
      final low = within(r, 10, 15) * 100, end = base * 100 - 60 * hundreds;
      String t(int v) => '${v < 0 ? '−' : ''}${tidy(v.abs())} °C';
      return placeItem(
          'The air is about 0.6 °C cooler for every 100 m you climb. It is '
              '$base °C at a hut $low m above sea level. About how cold is it '
              '${low + hundreds * 100} m above sea level?',
          t(end),
          [
            t(base * 100 + 60 * hundreds),
            t(-60 * hundreds),
            t(end - 60),
            t(end + 100),
          ],
          'You climb ${hundreds * 100} m, so it is $hundreds × 0.6 = '
              '${tidy(60 * hundreds)} degrees cooler. $base − '
              '${tidy(60 * hundreds)} = ${t(end).replaceAll(' °C', '')}.');
    default:
      final c = within(r, -8, 5) * 5, f = c * 9 ~/ 5 + 32;
      String deg(int v) => '${v < 0 ? '−${-v}' : v}';
      return tempItem(
          'To turn degrees Celsius (C) into degrees Fahrenheit (F), use '
              'F = 1.8C + 32. A sign at an American ski town says '
              '${deg(f)} °F. What is that in degrees Celsius?',
          c,
          [f - 32, c + 10, c - 5, -c],
          '${deg(f)} − 32 = ${deg(f - 32)}, and ${deg(f - 32)} ÷ 1.8 = '
              '${deg(c)}.');
  }
}

Item _slope(int level, Random r) {
  switch (level) {
    case 1:
      const ways = ['north', 'east', 'south', 'west'];
      final from = r.nextInt(4), who = oneOf(r, ['skier', 'snowboarder']);
      final (turn, by) = oneOf(r, const [
        ('makes a quarter turn to the right', 1),
        ('makes a quarter turn to the left', 3),
        ('makes a half turn', 2),
      ]);
      return placeItem(
          'A $who is looking ${ways[from]}, then $turn. Which way is the '
              '$who looking now?',
          ways[(from + by) % 4],
          ways,
          'Going right, the order is north, east, south, west. This turn ends '
              'at ${ways[(from + by) % 4]}.');
    case 2:
      final flags = within(r, 4, 9), apart = oneOf(r, [2, 5, 10]);
      return wholeItem(
          'There are $flags flags in a straight line down a ski run. They are '
              '$apart m apart. How far is it from the first flag to the last flag?',
          (flags - 1) * apart,
          [flags * apart, (flags - 2) * apart, flags + apart],
          'There are ${flags - 1} gaps between $flags flags, and '
              '${flags - 1} × $apart = ${(flags - 1) * apart}.',
          ' m');
    case 3:
      final angle = oneOf(r, [
        for (var a = 15; a < 170; a += 5) a,
        for (var k = 0; k < 6; k++) 90,
      ]);
      final right = angle < 90 ? 'acute' : (angle == 90 ? 'right' : 'obtuse');
      return placeItem(
          'A pole and the snow make an angle of $angle°. What kind of angle is '
          'that?',
          right,
          ['acute', 'right', 'obtuse', 'straight'],
          switch (right) {
            'acute' => 'It is smaller than 90°, so it is acute.',
            'right' => 'A right angle is exactly 90°.',
            _ => 'It is between 90° and 180°, so it is obtuse.',
          });
    case 4:
      final a = within(r, 12, 78);
      return wholeItem(
          'A ski jump meets flat ground. The angle on one side is $a°. The two '
              'angles make a straight line. How big is the other angle?',
          180 - a,
          [90 - a, 180 - a + 10, 360 - a, 180 - a - 10],
          'Angles on a straight line add to 180°, and 180 − $a = ${180 - a}.',
          '°');
    case 5:
      final a = within(r, 25, 70), b = within(r, 30, 75);
      return wholeItem(
          'The end of a ski lodge roof is a triangle. Two of its angles are '
              '$a° and $b°. How big is the third angle?',
          180 - a - b,
          [180 - a, a + b, 180 - a - b + 10, 180 - b],
          'The angles of a triangle add to 180°. $a + $b = ${a + b}, and '
              '180 − ${a + b} = ${180 - a - b}.',
          '°');
    case 6:
      final base = within(r, 25, 70), top = 180 - 2 * base;
      return wholeItem(
          'A tent has two sides of the same length, so its front is an '
              'isosceles triangle. The angle at the top is $top°. How big is each '
              'angle at the bottom?',
          base,
          [180 - top, top, base + 10, 90 - top ~/ 2 + 5],
          '180 − $top = ${2 * base}, shared by two equal angles: '
              '${2 * base} ÷ 2 = $base.',
          '°');
    case 7:
      final (rise, run) = oneOf(r, const [
        ...[(1, 4), (1, 5), (2, 5), (1, 3), (3, 4), (3, 5), (2, 3), (1, 6)],
      ]);
      final k = within(r, 3, 12) * 5;
      return placeItem(
          'A straight ski run drops ${rise * k} m while it goes ${run * k} m '
              'across. How steep is it, as a fraction (drop over distance across)?',
          '$rise/$run',
          [
            '$run/$rise',
            '$rise/${rise + run}',
            '${run - rise}/${run + 1}',
            '$rise/${run + 2}',
          ],
          '${rise * k}/${run * k}. Divide the top and the bottom by $k to get '
              '$rise/$run.');
    default:
      final (a, b, c) = oneOf(r, const [
        ...[(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29)],
      ]);
      final k = within(r, 2, 9) * 10 ~/ (c > 15 ? 2 : 1);
      return wholeItem(
          'A straight ski run drops ${a * k} m and goes ${b * k} m across. How '
              'long is the run itself?',
          c * k,
          [(a + b) * k, (b - a) * k, (c + 1) * k, b * k],
          'By Pythagoras, the length squared is ${a * k}² + ${b * k}². The '
              'sides are $k times $a, $b and $c, so it is ${c * k} m.',
          ' m');
  }
}

Item _graph(int level, Random r) {
  switch (level) {
    case 1:
      final june = within(r, 3, 9), july = june + within(r, 4, 11);
      final august = within(r, 5, 18);
      return wholeItem(
          'Days when it snowed.\nJune: $june\nJuly: $july\nAugust: $august\n'
              'How many more snowy days were there in July than in June?',
          july - june,
          [july + june, july, (july - august).abs() + 2],
          '$july − $june = ${july - june}.',
          ' days');
    case 2:
      final each = oneOf(r, [2, 5, 10]), sat = within(r, 3, 7);
      final sun = within(r, 2, 6);
      return wholeItem(
          'Each ● stands for $each skiers.\nSaturday: ${'●' * sat}\n'
              'Sunday: ${'●' * sun}\nHow many skiers came on Saturday?',
          each * sat,
          [sat, each * sun, each * (sat + 1), each + sat],
          'There are $sat dots, and $sat × $each = ${each * sat}.',
          ' skiers');
    case 3:
      final a = within(r, 12, 40), b = within(r, 12, 40), c = within(r, 45, 70);
      return wholeItem(
          'Hot chocolates sold.\nFriday: $a\nSaturday: $c\nSunday: $b\n'
          'How many fewer were sold on Friday and Sunday together than '
          '${a + b < c ? 'on Saturday' : 'on all three days'}?',
          a + b < c ? c - a - b : c,
          [a + b, a + b + c, c - a, c - b],
          a + b < c
              ? '$a + $b = ${a + b}, and $c − ${a + b} = ${c - a - b}.'
              : 'All three days are ${a + b + c}. $a + $b = ${a + b}, and '
                  '${a + b + c} − ${a + b} = $c.');
    case 4:
      final a = within(r, 21, 48), b = within(r, 35, 75), c = within(r, 35, 75);
      final want = ((a + b + c) ~/ 50 + 1) * 50, left = want - a - b - c;
      return wholeItem(
          'Visitors to a ski lodge.\nThursday: $a\nFriday: $b\nSaturday: $c\n'
              'The lodge hopes for $want visitors by the end of Sunday. How many '
              'must come on Sunday?',
          left,
          [a + b + c, left + 10, want - c, want - b - c],
          '$a + $b + $c = ${a + b + c}, and $want − ${a + b + c} = $left.');
    case 5:
      final from = within(r, 20, 60),
          steps = [
            for (var k = 0; k < 4; k++) within(r, 2, 14),
          ];
      final sorted = [from];
      for (final s in steps) {
        sorted.add(sorted.last + s);
      }
      final all = [...sorted]..shuffle(r);
      return wholeItem(
          'The depth of the snow on five days was ${all.join(' cm, ')} cm. What '
              'is the median depth?',
          sorted[2],
          [all[2], sorted[4] - sorted[0], sorted[3], sorted[1]],
          'In order: ${sorted.join(', ')}. The one in the middle is '
              '${sorted[2]}.',
          ' cm');
    case 6:
      final mean = within(r, 12, 40);
      final off = [within(r, 1, 9), within(r, 1, 9), -within(r, 1, 9)];
      final last = -(off[0] + off[1] + off[2]);
      final all = [for (final o in off) mean + o, mean + last]..shuffle(r);
      if (all.any((v) => v < 1)) return _graph(level, r);
      return wholeItem(
          'Snow fell on four days: ${all.join(' cm, ')} cm. What was the mean?',
          mean,
          [mean * 4, mean * 2, mean + 2, (all.reduce(max) - all.reduce(min))],
          'The total is ${mean * 4}, and ${mean * 4} ÷ 4 = $mean.',
          ' cm');
    case 7:
      final (snowy, of) = oneOf(r, const [
        ...[(6, 20), (9, 30), (12, 30), (8, 20), (14, 20), (18, 30), (12, 20)],
      ]);
      final next = oneOf(
          r,
          [50, 60, 80, 90, 100, 120].where((n) {
            return n * snowy % of == 0;
          }).toList());
      return wholeItem(
          'It snowed on $snowy of the last $of days. If that keeps up, about '
              'how many of the next $next days will be snowy?',
          next * snowy ~/ of,
          [
            next - of + snowy,
            next * (of - snowy) ~/ of,
            next ~/ snowy,
            next * snowy ~/ of + 5,
          ],
          '$snowy/$of of $next is $next ÷ $of × $snowy = '
              '${next * snowy ~/ of}.',
          ' days');
    default:
      final percent = oneOf(r, [10, 20, 25, 30, 40, 50, 60, 75]);
      final from = within(r, 2, 9) * 20;
      final to = from + from * percent ~/ 100;
      if (from * percent % 100 != 0) return _graph(level, r);
      return wholeItem(
          'The snow was $from cm deep on Monday and $to cm deep on Friday. What '
              'was the percentage increase?',
          percent,
          [to - from, 100 * from ~/ to, percent + 100, percent + 5],
          'It rose by ${to - from} cm, and ${to - from} ÷ $from = '
              '${tidy(percent)} out of 100, or $percent%.',
          '%');
  }
}

/// Original true texts about the high country, in the form of
/// `reading_primary.dart`.
const snowTexts = <int, String>{
  1: r'''
# snow|A Bed Under the Snow
This possum is as small as a mouse. It lives high in the mountains. In spring and summer it eats a lot of moths and seeds, and it gets nice and round. When winter comes, snow covers the rocks. The possum curls up in a ball under the rocks and goes to sleep. The snow on top keeps out the icy wind. It sleeps for months!
? How big is the possum?|like a mouse|like a cat|like a horse|like a dog|It is as small as a mouse.|as small as a mouse
? What does it eat?|moths and seeds|snow and rocks|fish|grass and hay|It eats moths and seeds in spring and summer.|a lot of moths and seeds
? Where does it sleep in winter?|under the rocks|in a tall tree|in a boat|on a beach|It curls up under the rocks.|under the rocks
? What does the snow keep out?|the icy wind|the moths|the sun|the seeds|The snow is like a blanket.|keeps out the icy wind
? Why does the possum get round before winter?|so it can sleep without eating|so it can roll down hills|so it can scare a cat|so it can swim|It has to last for months.|It sleeps for months
''',
  2: r'''
# snow|The Wombat's Front Door
A wombat is strong and low to the ground, a bit like a furry barrel. It digs a long burrow with its claws and sleeps there in the day. When it snows, the wombat still has to eat. It pushes the snow away to reach the grass.
A wombat has a very hard bottom. If a dog or a fox comes into the burrow, the wombat does not turn around and fight. It just blocks the tunnel with its bottom. That is one front door you do not want to knock on!
? What does the writer say a wombat is like?|a furry barrel|a small mouse|a hard rock|a long tunnel|It is strong and low, like a barrel.|a bit like a furry barrel
? When does a wombat sleep?|in the day|only at night|only when it snows|never|It sleeps in its burrow in the day.|sleeps there in the day
? How does it find food in the snow?|It pushes the snow away.|It waits for spring.|It asks a fox.|It climbs a tree.|The grass is under the snow.|pushes the snow away to reach the grass
? What does the wombat use to block the tunnel?|its bottom|its claws|some snow|a door|Its bottom is very hard.|blocks the tunnel with its bottom
? What is the "front door" in the last sentence?|the wombat's bottom|a wooden door|the fox|a rock|It is a joke about what blocks the tunnel.|blocks the tunnel with its bottom
''',
  3: r'''
# snow|A Tree That Knows How to Bend
Not many trees can live near the top of a snowy mountain. The snow gum can.
Snow is heavy. A stiff branch would snap under it, but the branches of a snow gum bend until the snow slides off. Its leaves are smooth and tough, and they hang down, so there is not much for the snow to sit on. The wind is strong up there too. Trees in windy places grow low and twisted, as though somebody had wrung them out like a wet towel.
The best time to look at a snow gum is just after rain. The bark comes off in strips, and underneath are bands of green, cream, orange and red. When the trunk is wet, the colours shine.
? What happens to a stiff branch under heavy snow?|It snaps.|It grows.|It bends.|It changes colour.|The text says that a stiff branch would snap.|A stiff branch would snap under it
? How do hanging leaves help the tree?|Less snow can sit on them.|They keep the trunk dry.|They scare the birds away.|They catch more wind.|There is not much for the snow to sit on.|there is not much for the snow to sit on
? What are the twisted trees compared to?|a wet towel|a snapped branch|a mountain|a strip of bark|They look as though they had been wrung out.|wrung them out like a wet towel
? Why is it best to look after rain?|The colours shine when they are wet.|The snow has gone.|The leaves fall off.|The wind stops.|A wet trunk shows its colours best.|When the trunk is wet, the colours shine
? What is this text mostly about?|how a tree is suited to the snow|how to climb a mountain|why rain is good for bark|how to plant a tree|Each part tells how the tree lives in a hard place.
''',
  4: r'''
# snow|The Long Flight Up
A bogong moth is brown, plain and no longer than your thumb. You would not look at it twice. Yet every spring it does something amazing.
The moths hatch on warm plains, and before the summer heat arrives they fly to the mountains. Some travel a thousand kilometres. None of them has ever made the trip before, and there is nobody to show them the way. Scientists have found that they can steer by the stars.
In the mountains the moths crowd into cool caves, thousands to a square metre, packed like tiles on a roof. There they rest until autumn. Then they fly all the way back to lay their eggs.
For the animals of the high country, the moths are a delivery of food. In years when few moths arrive, the little mountain pygmy possum goes hungry.
? Why does the writer say "You would not look at it twice"?|The moth looks ordinary.|The moth flies too fast.|The moth is hard to find.|The moth is frightening.|It is brown and plain.|brown, plain and no longer than your thumb
? Why do the moths fly to the mountains?|to get away from the heat|to look for a mate|to lay their eggs|to eat possums|They leave before the summer heat arrives.|before the summer heat arrives
? What makes finding the way so surprising?|They have never been there before.|They fly in the daytime.|They cannot see the stars.|They follow the possums.|It is their first trip, and nobody shows them.|None of them has ever made the trip before
? What are the resting moths compared to?|tiles on a roof|stars in the sky|a delivery|a thumb|They are packed close together.|packed like tiles on a roof
? What could happen if fewer moths arrived?|Some possums would go hungry.|The caves would get hot.|The plains would freeze.|The stars would be hard to see.|The possums rely on the moths for food.|the little mountain pygmy possum goes hungry
''',
  5: r'''
# snow|Fence Posts and Gold
When people think of the history of skiing, they think of Norway. They seldom think of a muddy gold town in New South Wales.
Gold was found at Kiandra, high in the Snowy Mountains, and by 1860 thousands of people had rushed there to dig. Then winter arrived. The ground froze, the roads disappeared, and most of the miners packed up and went home. Those who stayed were cold, and, worse, they were bored.
Some of the diggers had come from Norway. They took wooden palings, the sort used for fences, turned up the ends, strapped them to their boots and slid down the hill behind the town. Soon everybody wanted to try. There were races, and a club, which some people say was among the first ski clubs in the world.
There was no lift. If you wanted to go down again, you walked back up. There was not much of a brake, either: skiers carried one long pole and sat on it.
The gold ran out long ago, and the town has almost vanished. The skiing never stopped.
? Why did most miners leave Kiandra?|Winter made it too hard to stay.|They had found enough gold.|They wanted to go to Norway.|The town had vanished.|The ground froze and the roads disappeared.|The ground froze, the roads disappeared
? What does "worse" suggest in the second paragraph?|Boredom troubled them more than the cold.|The weather was getting colder.|The miners were behaving badly.|The gold was hard to find.|They were cold and, worse, bored.|worse, they were bored
? What did the first skis there begin as?|fence palings|boot soles|a long pole|roof tiles|They were wooden palings with the ends turned up.|the sort used for fences
? How did skiers slow down?|They sat on a pole.|They walked up the hill.|They held on to a lift.|They dug in their boots.|The pole was the only brake.|carried one long pole and sat on it
? What is the effect of the last sentence?|It shows what lasted when the gold did not.|It warns people not to ski.|It explains how gold is found.|It says that the town will be rebuilt.|The gold ran out, but skiing went on.|The skiing never stopped
''',
  6: r'''
# snow|A Tunnel Built for Two
In the early 1980s, scientists studying the mountain pygmy possum at a ski resort in Victoria noticed something odd. After the breeding season, too many males were in the wrong place.
In the wild, males and females live apart for most of the year. The females keep to the best patches high on the mountain, where there is plenty of food. The males live lower down, visit in spring, and then leave, so that the mothers and their young do not have to share. At the resort, however, a road had been built between the two. Few of the possums, each lighter than a slice of bread and very shy of open ground, would cross it. The males that did get up could not easily get down. Food grew short, and fewer females lived through the winter.
The solution was cheap and rather charming. Workers dug a narrow tunnel under the road and filled it with loose rocks, so that it looked and felt like the boulder fields where the possums live. Then they waited, and put a camera inside.
Within weeks the possums were using it. Newspapers called it the Tunnel of Love. Strictly speaking, its great success was in letting the males go home.
? What problem did the road cause?|It stopped the possums moving between two areas.|It brought noisy skiers to the resort.|It destroyed the boulder fields.|It let foxes reach the possums.|Few of them would cross it.|a road had been built between the two
? Why do males normally leave after spring?|so mothers and young have enough food|so they can find warmer weather|so they can escape from foxes|so they can build new nests|They do not have to share the food.|do not have to share
? Why was the tunnel filled with rocks?|to make it feel like home to the possums|to stop it from falling in|to keep people from using it|to keep the snow out|It looked and felt like the boulder fields.|looked and felt like the boulder fields
? Why does the writer compare a possum to a slice of bread?|to help readers imagine its weight|to explain what possums eat|to show that it is flat|to make it seem unimportant|Readers know how light bread is.|each lighter than a slice of bread
? What is the point of the last sentence?|The nickname misses what the tunnel really did.|The newspapers were not told about the tunnel.|The tunnel did not work very well.|The possums preferred the road.|It mattered most because the males could leave.|letting the males go home
''',
  7: r'''
# snow|Beginner
My aunt says that skiing is just falling with style. I can now report that the style is optional.
The lesson began at nine. Our instructor, Tilda, had the calm of a person who has never been attached to two planks against her will. "Make a slice of pizza with your skis," she said, "and you will stop." I made a slice of pizza. I made, I believe, the entire pizza. I continued past Tilda, past a family having a photograph taken, and into a net that had clearly been put there by somebody who had met people like me.
Beside me, a girl of about four slid by without poles, eating a biscuit.
By eleven I had fallen eleven times. I know, because my cousin was counting aloud. By noon something had changed, although I could not have told you what. My knees had stopped arguing with the hill. I turned left on purpose. I turned right, also on purpose. For perhaps forty metres there was no noise at all but a long, soft hiss, and I understood why people get up in the dark for this.
Then I waved to my aunt, and that was twelve.
? What does "the style is optional" suggest?|The writer fell without any grace.|The writer has chosen good clothes.|The writer thinks skiing is easy.|The writer refuses to take lessons.|The writer jokes about falling badly.|skiing is just falling with style
? What does the "entire pizza" joke mean?|The writer tried hard, but did not stop.|The writer was hungry during the lesson.|The writer had misheard the instructor.|The writer made a perfect stop.|The writer kept going past everybody.|I continued past Tilda
? Why does the writer mention the girl with a biscuit?|to make the writer's trouble look funnier|to complain about litter on the snow|to show that the slope was unsafe|to suggest that she needed help|A tiny child finds it easy.|slid by without poles, eating a biscuit
? How does the mood change in the fourth paragraph?|from embarrassment to wonder|from joy to fear|from boredom to anger|from hope to disappointment|The quiet run shows why people love it.|I understood why people get up in the dark for this
? What does "that was twelve" tell the reader?|The writer fell again.|It was noon.|Twelve people were watching.|The lesson lasted twelve hours.|There had been eleven falls before.|I had fallen eleven times
''',
  8: r'''
# snow|The Rule of the Hut
You do not lock it. There is nothing to steal but a tin of matches, a broom and a book in which people have written the weather.
The hut was built by cattlemen, out of whatever a horse could carry, and it leans a little, as one leans to hear better. The cattlemen are gone. The wind has been trying the door for ninety years and has never thought of the latch.
I came to it late, with the snow going sideways and my map turned to porridge. My hands had stopped being mine. And there beside the hearth, dry, split and stacked by somebody I will never meet, was the wood.
That is the rule. You burn what you need. Before you go, however fine the morning, however long the road, you cut what you burned and a little over, and you stack it where cold hands will find it. You will not be thanked. You will not even be known.
I have been in grand houses where I was given everything and felt like a stranger. That night I sat on an upturned box, in the light of another person's kindness, and was at home.
In the morning it was blue, and still, and perfect for walking. I took down the axe.
? Why does the hut have no lock?|It is there for anyone who needs it.|Its owner has lost the key.|It is about to be pulled down.|Nobody knows where it is.|There is little to steal, and strangers rely on it.|You do not lock it
? What does "My hands had stopped being mine" mean?|They were numb with cold.|The writer had lost a pair of gloves.|Somebody was holding them.|The writer was wearing a disguise.|The writer had been in the blowing snow.|the snow going sideways
? What is meant by "the light of another person's kindness"?|the fire made with wood a stranger left|a lamp carried by a friend|the sunrise seen through the door|a kind note in the book|The wood was stacked by somebody unknown.|stacked by somebody I will never meet
? Why does the writer mention "grand houses"?|to contrast wealth with being truly welcome|to show that the writer is wealthy|to suggest that the hut needs repairs|to explain who built the hut|The writer felt like a stranger there.|given everything and felt like a stranger
? What does the final sentence show?|The writer keeps the rule.|The writer plans to destroy the hut.|The writer is afraid to leave.|The writer means to stay for good.|The axe is for cutting wood for the next person.|you cut what you burned and a little over
''',
};
