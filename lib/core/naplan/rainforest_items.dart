import 'dart:math';

import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';
import 'package:brightbound_adventures/core/naplan/place_items.dart';

/// Questions set in the rainforest, for levels 1 to 8 (Year 3 to Year 9).
/// Numbers are drawn fresh, and every fact in them is true.
const rainforestTopics = <String, Item Function(int level, Random r)>{
  'rain': _rain,
  'growth': _growth,
  'survey': _survey,
};

Item _rain(int level, Random r) {
  switch (level) {
    case 1:
      final a = within(r, 14, 58), b = within(r, 14, 38);
      return wholeItem(
          'A rain gauge caught $a mm of rain on Monday and $b mm on Tuesday. '
              'How much rain is that altogether?',
          a + b,
          [a + b - 10, a + b + 10, (a - b).abs()],
          '$a + $b = ${a + b}.',
          ' mm');
    case 2:
      final all = within(r, 12, 40) * 5, half = all * 2;
      return wholeItem(
          'It rained $all mm at the frog pool in June, and twice as much in '
              'March. How much did it rain in March?',
          half,
          [all + 2, half - 10, half + 100, all],
          'Twice $all is $all + $all = $half.',
          ' mm');
    case 3:
      final each = within(r, 6, 14) * 10, days = within(r, 3, 8);
      return wholeItem(
          'In the wet season, $each mm of rain fell every day for $days days. '
              'How much rain fell?',
          each * days,
          [each + days, each * (days - 1), each * days ~/ 10, each * days + 10],
          '$each × $days = ${each * days}.',
          ' mm');
    case 4:
      final tenths = within(r, 12, 88) * 10 + within(r, 1, 9);
      return placeItem(
          'A rain gauge shows $tenths mm. What is that in centimetres?',
          '${tidy(tenths * 10)} cm',
          [
            '${tenths * 10} cm',
            '${tidy(tenths)} cm',
            '${tidy(tenths * 10 + 100)} cm',
          ],
          'There are 10 mm in 1 cm, and $tenths ÷ 10 = ${tidy(tenths * 10)}.');
    case 5:
      final mean = within(r, 21, 60),
          a = within(r, 3, 15),
          b = within(r, 2, 12);
      final days = [mean - a, mean + b, mean + a, mean - b]..shuffle(r);
      return wholeItem(
          'Rain fell on four days: ${days[0]} mm, ${days[1]} mm, ${days[2]} mm '
              'and ${days[3]} mm. What was the mean (average) for a day?',
          mean,
          [mean * 4, days[0], mean + 5, mean - 3],
          'The total is ${mean * 4}, and ${mean * 4} ÷ 4 = $mean.',
          ' mm');
    case 6:
      final long = within(r, 3, 9), wide = within(r, 2, 6);
      final mm = within(r, 2, 9) * 10;
      return wholeItem(
          'A flat roof is $long m long and $wide m wide. When 1 mm of rain '
              'falls on 1 m², it makes 1 litre of water. How many litres land on '
              'the roof when $mm mm falls?',
          long * wide * mm,
          [2 * (long + wide) * mm, long * wide + mm, long * wide * mm ~/ 10],
          'The roof is $long × $wide = ${long * wide} m², and '
              '${long * wide} × $mm = ${long * wide * mm}.',
          ' L');
    case 7:
      final deep = within(r, 2, 8) * 5, rate = oneOf(r, [2, 4, 5]);
      final long = within(r, 2, 6) * 10, wide = within(r, 2, 5) * 10;
      final litres = long * wide * deep ~/ 1000;
      if (long * wide * deep % (1000 * rate) != 0) return _rain(level, r);
      return wholeItem(
          'A tank is $long cm long, $wide cm wide and $deep cm deep. Water '
              'drips in at $rate litres an hour. How many hours does it take to '
              'fill? (1 litre is 1000 cm³.)',
          litres ~/ rate,
          [litres, litres * rate, litres ~/ rate + rate, litres + rate],
          '$long × $wide × $deep = ${long * wide * deep} cm³, which is $litres '
              'litres. $litres ÷ $rate = ${litres ~/ rate}.',
          ' h');
    default:
      final radius = within(r, 2, 9), high = within(r, 3, 12);
      final n = radius * radius * high;
      return placeItem(
          'A round rainwater tank has a radius of $radius m and is $high m '
              'high. What is its volume?',
          '$nπ m³',
          [
            '${2 * radius * high}π m³',
            '${4 * n}π m³',
            '${radius * high * high}π m³',
            '${3 * n}π m³',
            '${n + radius}π m³',
          ],
          'V = πr²h = π × ${radius * radius} × $high = $nπ.');
  }
}

Item _growth(int level, Random r) {
  switch (level) {
    case 1:
      final step = oneOf(r, [2, 3, 5, 10]), from = within(r, 1, 9);
      final list = [for (var k = 0; k < 4; k++) from + step * k];
      return wholeItem(
          'A vine is measured every week: ${list.join(' cm, ')} cm. It keeps '
              'growing the same way. How long will it be next week?',
          from + step * 4,
          [from + step * 4 + 1, from + step * 5, from + step * 3 + 1],
          'It grows $step cm each week, and ${list.last} + $step = '
              '${from + step * 4}.',
          ' cm');
    case 2:
      final now = within(r, 21, 60), then = now + within(r, 14, 38);
      return wholeItem(
          'A seedling was $now cm tall. Now it is $then cm tall. How much has '
              'it grown?',
          then - now,
          [then + now, then - now + 10, then - now - 1],
          '$then − $now = ${then - now}.',
          ' cm');
    case 3:
      final leaves = within(r, 4, 9), extra = within(r, 2, 9);
      final weeks = within(r, 4, 9);
      return wholeItem(
          'A fern starts with $extra fronds and grows $leaves more every '
              'month. How many fronds does it have after $weeks months?',
          extra + leaves * weeks,
          [leaves * weeks, (extra + leaves) * weeks, extra + leaves + weeks],
          '$weeks × $leaves = ${leaves * weeks}, and ${leaves * weeks} + '
              '$extra = ${extra + leaves * weeks}.');
    case 4:
      final part = oneOf(r, [2, 3, 4, 5, 8]), one = within(r, 4, 15);
      return wholeItem(
          'There are ${part * one} seedlings under a tree. One out of every '
              '$part is a fig. How many figs are there?',
          one,
          [part * one - part, part * one - one, one + part, one * 2],
          '${part * one} ÷ $part = $one.');
    case 5:
      final percent = oneOf(r, [10, 20, 25, 50, 75]);
      final all = within(r, 3, 20) * 20, some = all * percent ~/ 100;
      return wholeItem(
          'A ranger plants $all trees after a cyclone, and $percent% of them '
              'are blue quandongs. How many are blue quandongs?',
          some,
          [all - some, percent, some + 10, some * 2],
          '$percent% of $all is $some.');
    case 6:
      final a = within(r, 2, 5), b = a + within(r, 1, 4), k = within(r, 3, 12);
      if (a.gcd(b) != 1) return _growth(level, r);
      return wholeItem(
          'Potting mix is made from sand and compost in the ratio $a : $b. A '
              'nursery uses ${a * k} buckets of sand. How many buckets of '
              'compost does it need?',
          b * k,
          [a * k + b - a, (a + b) * k, b * k - k, b * k + a],
          '${a * k} ÷ $a = $k, and $k × $b = ${b * k}.');
    case 7:
      final up = oneOf(r, [10, 20, 25, 40, 50]), from = within(r, 2, 15) * 20;
      final to = from + from * up ~/ 100;
      return wholeItem(
          'A young tree grew by $up% in a year. It is now $to cm tall. How '
              'tall was it a year ago?',
          from,
          [to - up, to - to * up ~/ 100, to + from * up ~/ 100, from + 10],
          '$to cm is ${100 + up}% of the old height. $to ÷ ${100 + up} × 100 = '
              '$from.',
          ' cm');
    default:
      final start = within(r, 2, 9), times = oneOf(r, [2, 3]);
      final weeks = within(r, 3, times == 2 ? 6 : 4);
      final end = start * pow(times, weeks).toInt();
      return wholeItem(
          'Weeds cover $start m² of a clearing. The area '
              '${times == 2 ? 'doubles' : 'triples'} every week. How much do they '
              'cover after $weeks weeks?',
          end,
          [start * times * weeks, end * times, end ~/ times, end + start],
          '$start × $times^$weeks = $start × ${end ~/ start} = $end.',
          ' m²');
  }
}

Item _survey(int level, Random r) {
  const kinds = ['frogs', 'butterflies', 'lizards', 'bats'];
  switch (level) {
    case 1:
      final each = within(r, 2, 5), pictures = within(r, 3, 9);
      final kind = oneOf(r, kinds);
      return wholeItem(
          'On a picture graph, one leaf stands for $each $kind. How many $kind '
              'do $pictures leaves stand for?',
          each * pictures,
          [each + pictures, pictures, each * pictures + each],
          '$pictures × $each = ${each * pictures}.');
    case 2:
      final n = [for (var k = 0; k < 4; k++) within(r, 5, 30)];
      final most = n.reduce(max), least = n.reduce(min);
      if (n.toSet().length < 4) return _survey(level, r);
      return wholeItem(
          'Rangers counted ${n[0]} frogs, ${n[1]} butterflies, ${n[2]} lizards '
              'and ${n[3]} bats. What is the difference between the most and the '
              'fewest?',
          most - least,
          [most + least, most, least, most - least + 1],
          'The most is $most and the fewest is $least. $most − $least = '
              '${most - least}.');
    case 3:
      final green = within(r, 1, 4), brown = green + within(r, 2, 5);
      final all = green + brown;
      return placeItem(
          'A basket holds $green green seeds and $brown brown seeds. You take '
              'one without looking. What is the chance that it is green?',
          '$green out of $all',
          [
            '$green out of $brown',
            '$brown out of $all',
            '1 out of $all',
            '$all out of $green',
          ],
          'There are $all seeds, and $green of them are green.');
    case 4:
      final squares = within(r, 4, 9), each = within(r, 6, 19);
      final area = squares * within(r, 6, 12);
      return wholeItem(
          'A scientist counts $each ferns in a square plot. The forest patch is '
              'as big as $area plots like it. About how many ferns are in the '
              'patch?',
          each * area,
          [each + area, each * (area - 1), each * area + 100, each * 10],
          '$each × $area = ${each * area}.');
    case 5:
      final base = within(r, 6, 20);
      final n = [base, base + 2, base + 5, base + 9, base + 16];
      final shown = [...n]..shuffle(r);
      return wholeItem(
          'The number of frog calls heard on five nights was '
              '${shown.take(4).join(', ')} and ${shown.last}. What is the median?',
          n[2],
          [if (shown[2] != n[2]) shown[2], n[3], n[1], n[4] - n[0]],
          'In order they are ${n.join(', ')}. The middle one is ${n[2]}.');
    case 6:
      final part = within(r, 1, 4) * 2, of = oneOf(r, [10, 20, 25]);
      return placeItem(
          'Rangers looked in $of nests and found eggs in $part of them. What '
              'percentage of the nests had eggs?',
          '${part * 100 ~/ of}%',
          [
            '$part%',
            '${100 - part * 100 ~/ of}%',
            '${of - part}%',
            '${part * 100 ~/ of + 5}%',
          ],
          '$part ÷ $of = ${tidy(part * 100 ~/ of)}, which is '
              '${part * 100 ~/ of}%.');
    case 7:
      final tagged = within(r, 2, 6) * 10, again = oneOf(r, [2, 4, 5]);
      final caught = again * within(r, 4, 9), all = tagged * caught ~/ again;
      return wholeItem(
          'A scientist marks $tagged frogs and lets them go. Later she catches '
              '$caught frogs, and $again of them are marked. About how many frogs '
              'live there?',
          all,
          [tagged + caught, tagged * again, caught * again, all + tagged],
          '$again out of $caught are marked, so about 1 in ${caught ~/ again} '
              'is. $tagged × ${caught ~/ again} = $all.');
    default:
      final red = within(r, 2, 5), blue = within(r, 2, 5), all = red + blue;
      return placeItem(
          'A bag holds $red red seeds and $blue blue seeds. You take one, put '
              'it back, and take another. What is the chance that both are red?',
          '${red * red}/${all * all}',
          [
            '${2 * red}/$all',
            '${red * (red - 1)}/${all * (all - 1)}',
            '$red/$all',
            '${red * blue}/${all * all}',
            '${blue * blue}/${all * all}',
          ],
          'The chance is $red/$all each time, and $red/$all × $red/$all = '
              '${red * red}/${all * all}.');
  }
}

/// Original texts about the tropical rainforest, in the form of
/// `reading_primary.dart`. Those that give facts are true.
const rainforestTexts = <int, String>{
  1: r'''
# rainforest|The Bird That Plants Trees
A cassowary is a very tall bird. It cannot fly. It walks in the rainforest and looks for fruit on the ground. It does not chew. It swallows the fruit whole! Later, the seeds come out in its poo, a long way from the tree. The poo helps the seeds to grow. One day there may be a new tree.
? What can a cassowary not do?|fly|walk|eat fruit|look for food|The text says that it cannot fly.|It cannot fly
? Where does it find its fruit?|on the ground|in the sea|in a shop|in a nest|It looks for fruit on the ground.|looks for fruit on the ground
? How does it eat fruit?|It swallows it whole.|It chews it slowly.|It cuts it up.|It cooks it.|It does not chew.|It swallows the fruit whole
? What helps the seeds to grow?|the poo|the feathers|the other birds|the sea|Seeds come out in the poo, which helps them.|The poo helps the seeds to grow
? Why is this text called "The Bird That Plants Trees"?|It drops seeds that grow.|It digs holes with a spade.|It lives in a tree.|It is as tall as a tree.|The seeds it drops may become trees.|One day there may be a new tree
''',
  2: r'''
# rainforest|Lights Out!
Tess and her uncle walked into the rainforest at night. They had a torch, because it was very dark.
"Now turn it off," said Uncle Joe.
"Off?" said Tess. She held his hand tightly. Click.
At first she could see nothing at all. She counted to fifty. Then, near her feet, she saw a tiny green light, and another, and ten more. They were mushrooms, and they were glowing!
"They were here all the time," said Uncle Joe. "Your torch was too bright for you to see them."
Tess did not turn the torch on again for a long time.
? Why did they take a torch?|It was very dark.|It was raining.|They were lost.|They wanted to read.|They walked in at night.|because it was very dark
? How did Tess feel when she turned the torch off?|a bit scared|very bored|angry|sleepy|She held on to her uncle's hand.|She held his hand tightly
? What were the green lights?|mushrooms|frogs|stars|torches|They were glowing mushrooms.|They were mushrooms
? Why could Tess not see them before?|The torch was too bright.|They were not there.|Her eyes were shut.|Uncle Joe hid them.|The bright torch hid the small lights.|Your torch was too bright
? What does the last sentence tell us?|Tess liked looking at the lights.|The torch was broken.|Tess wanted to go home.|Tess fell asleep.|She left the torch off so that she could look.|did not turn the torch on again
''',
  3: r'''
# rainforest|How to Walk Down a Tree
Kangaroos live on the ground. Everybody knows that. But nobody has told the tree-kangaroo.
Two kinds of tree-kangaroo live in the rainforests of North Queensland. They are the size of a small dog, and they spend most of their lives among the branches, eating leaves. Strong arms and curved claws help them to hold on. Their back feet are short and wide, with rough soles that grip like the tread on a tyre. A long tail hangs down behind to help them to balance.
Going up is easy. Coming down is not. A tree-kangaroo backs down the trunk, bottom first, like a person on a ladder. When it is nearly there, it often gets tired of waiting and jumps.
? Where do tree-kangaroos spend most of their time?|in the branches|on the ground|in the water|in burrows|They live among the branches.|among the branches, eating leaves
? What does "nobody has told the tree-kangaroo" mean?|It does not live as we expect.|It cannot hear very well.|It has no friends.|It is a secret.|It is a joke. Kangaroos are supposed to live on the ground.|Kangaroos live on the ground
? What are the soles of its feet compared to?|the tread on a tyre|a ladder|a small dog|a curved claw|They are rough, so they grip.|grip like the tread on a tyre
? What helps it to balance?|its tail|its ears|its leaves|its pouch|A long tail hangs down behind.|to help them to balance
? How does it come down a tree?|backwards|head first|by sliding on its tail|by flying|It goes bottom first, like a person on a ladder.|bottom first, like a person on a ladder
''',
  4: r'''
# rainforest|After the Storm
A cyclone can flatten a rainforest in one night. By morning, giant trees lie across each other like dropped pencils. The birds are quiet. It looks like the end of the forest.
It is not. For years, tiny trees have been waiting on the forest floor. Some are no taller than your knee, although they may be older than you are. They could not grow, because the big trees took nearly all of the light.
Now there is a hole in the roof. Sunshine pours in, and the race is on. The small trees shoot up. Seeds that have been lying in the soil wake and join them. Vines scramble over everything. Beetles and fungi get to work on the fallen trunks and slowly turn them back into soil.
Come back in twenty years, and you might not find the hole at all.
? What are the fallen trees compared to?|dropped pencils|a hole in the roof|a race|quiet birds|They lie across each other.|like dropped pencils
? Why had the tiny trees not grown?|They did not have enough light.|They had too much rain.|Beetles ate them.|They were too old.|The big trees took the light.|the big trees took nearly all of the light
? What is the "hole in the roof"?|a gap where big trees once stood|a broken house|a cave in the hills|a burrow under a trunk|Fallen trees leave a gap in the leaves above.|Sunshine pours in
? What do beetles and fungi do?|They turn dead wood into soil.|They stop the vines.|They plant new seeds.|They hold up the trees.|They work on the fallen trunks.|slowly turn them back into soil
? What is the writer's main point?|A storm also helps new trees to start.|Cyclones are not dangerous.|People should plant more vines.|Old trees should be cut down.|It looks like the end, but it is not.|It looks like the end of the forest
''',
  5: r'''
# rainforest|The Tree That Hugs Too Hard
It begins with a bird, a fig and a bit of bad manners. The bird eats the fig, flies to another tree and leaves a dropping on a high branch. In the dropping is a seed.
Most trees start on the ground and fight their way up to the light. The strangler fig starts at the top, where the light is, and grows down. It sends out roots as thin as string, which dangle in the air until, perhaps years later, one of them touches the soil. Then everything speeds up. The roots thicken. They wrap around the trunk of the tree that has been holding them up, and they join wherever they meet, until the first tree is inside a wooden net.
The host does not always die. When it does, it rots away, and the fig is left standing by itself, with a hollow middle where its host used to be.
It is easy to call the fig a villain. But a big fig may feed dozens of kinds of birds and animals when there is little other fruit about, and bats sleep in its hollow heart.
? What does the writer mean by "bad manners"?|the bird's dropping|the bird stealing a seed|the fig growing slowly|the tree falling over|The bird leaves a dropping on a branch.|leaves a dropping on a high branch
? How is a strangler fig different from most trees?|It grows from the top down.|It has no roots.|It grows in the dark.|It never makes fruit.|Most trees start on the ground.|starts at the top, where the light is, and grows down
? When does the fig begin to grow quickly?|when a root reaches the soil|when the host tree dies|when a bat moves in|when it is first planted|A root touches the soil, and everything speeds up.|Then everything speeds up
? Why is there a hollow in the middle of some figs?|The host tree has rotted away.|Bats have dug it out.|Birds have eaten the wood.|A storm has split the trunk.|The first tree used to be there.|a hollow middle where its host used to be
? Why does the writer include the last paragraph?|to show that the fig is useful too|to warn people about bats|to explain how to grow a fig|to prove that figs are villains|It gives the other side.|a big fig may feed dozens of kinds of birds and animals
''',
  6: r'''
# rainforest|Letter to the Council
Dear Councillors,
I am writing about the plan to raise the speed limit on Creek Road from 60 to 80 kilometres an hour. I understand why people want it. The road is straight, and the trip to town would be about two minutes shorter.
But Creek Road goes through the rainforest, and we share it with cassowaries. A cassowary does not know what a car is. It steps out from the trees when it is ready, often with its chicks behind it. A driver at 60 has a good chance of stopping. A driver at 80 needs a great deal more road, and at dusk there may not be time to notice the bird at all.
Last year our class kept a list. In ten weeks we saw cassowaries beside the road on fourteen days. That is not a rare event. It is Tuesday.
I ask you to leave the limit as it is and to add two signs near the bridge, where the birds cross most often. Two minutes is not much to give up. We can always leave home a little earlier. The cassowary has nowhere else to go.
Yours sincerely,
Ana Petrou, Year 6
? What does Ana want the council to do?|keep the limit at 60|close Creek Road|raise the limit to 80|build a new bridge|She asks them to leave the limit as it is.|leave the limit as it is
? Why does Ana say "I understand why people want it"?|to show that she has thought about both sides|to show that she has changed her mind|to thank the council for the idea|to explain that she cannot drive|It is fair to people who disagree.|The road is straight, and the trip to town would be about two minutes shorter
? What does "It is Tuesday" suggest?|It happens on ordinary days.|It only happens once a week.|The class meets on Tuesdays.|The list was wrong.|It is a joke: the birds are there so often that it is normal.|That is not a rare event
? What evidence did Ana's class collect?|the days when they saw cassowaries|the speed of passing cars|the length of the road|the number of chicks|They kept a list for ten weeks.|we saw cassowaries beside the road on fourteen days
? Why is "The cassowary has nowhere else to go" a strong way to finish?|It contrasts a small cost with a big one.|It gives a new number.|It asks the reader a question.|It repeats the first sentence.|People can leave earlier, but the bird has no choice.|The cassowary has nowhere else to go
''',
  7: r'''
# rainforest|The Leech
Our guide told us three things about leeches. They do not hurt, they do not carry disease here, and they are more frightened of us than we are of them. By lunchtime I had proof that the third was a lie.
"Do not look down," said Marcus, so of course I looked down. It was on my sock: a thin brown comma, standing on its tail and waving slowly, like somebody trying to get a waiter's attention. Then it bent over, planted its front end, pulled up its back end and took a step. It had no legs and it was walking. It was walking towards my knee.
I would like to report that I remained calm. I performed instead a kind of dance, which Marcus filmed.
It was the guide who knelt down, slid a fingernail under it and flicked it into the ferns. "She has not eaten for months, probably," he said. "You were the best thing that has happened to her all year."
I have thought about that since. I have been called many things, but it was the first time that I had been somebody's birthday.
? What does "proof that the third was a lie" suggest?|The leech did not seem frightened.|The guide had got lost.|The leech had bitten the guide.|The writer had read about leeches.|It walked straight towards the writer.|It was walking towards my knee
? Why is the leech compared to a comma?|to describe its small, curved shape|to show that it was very still|to suggest that the writer liked grammar|to explain how it feeds|It was thin and brown, and stood up in a curve.|a thin brown comma
? What really happened when the writer "performed a kind of dance"?|The writer panicked.|The writer celebrated.|The writer showed off for the camera.|The writer tried to scare Marcus.|The writer admits, as a joke, to not staying calm.|I would like to report that I remained calm
? How does the guide's comment change the writer's view?|The writer sees the meeting from the leech's side.|The writer becomes more afraid of leeches.|The writer decides that the guide is cruel.|The writer wants to keep the leech.|To the leech, it was a very good day.|You were the best thing that has happened to her all year
? What is the tone of the text?|amused and exaggerated|angry and bitter|formal and scientific|sad and quiet|The writer makes fun of their own fear.|which Marcus filmed
''',
  8: r'''
# rainforest|What the Forest Keeps
Nothing in here is finished. That is the first thing you learn. You put your hand on a log to climb over it, and your hand goes in.
In the open country a dead tree will stand for a century, silver and exact, like a monument to itself. The rainforest has no patience with monuments. A trunk comes down, and before the dust has settled the ants are holding a meeting. Moss arrives, then ferns, then a row of seedlings as straight as a classroom, each with its toes in the thing it will replace. Give it a few decades, and there will be a line of tall trees with nothing between their knees, and nobody to tell you why they stand so straight.
My grandfather, who measured forests for a living, used to say that a rainforest is not a place but an argument about light. I thought that was a gloomy way to put it. He was not a gloomy man. He was eating a mango at the time and watching a wren.
I have his notebooks now. The pages are spotted, and something has eaten the corner of 1974. He would have been delighted.
? What does "your hand goes in" show?|The log has rotted.|The log is hollow and full of water.|The writer is very strong.|The writer has missed the log.|Dead wood quickly becomes soft here.|Nothing in here is finished
? What is the contrast in the second paragraph?|Dead trees last elsewhere, but here they are quickly reused.|Dead trees are silver here, but green elsewhere.|Ants live in open country, but moss lives in forests.|Forests are quiet, but open country is noisy.|Open country keeps its dead trees as monuments.|The rainforest has no patience with monuments
? Why do some tall trees stand in a straight line?|They began as seedlings along a fallen trunk.|They were planted by the writer's grandfather.|They grew beside an old road.|They were moved by a storm.|The log they grew on has gone.|a row of seedlings as straight as a classroom
? What does "an argument about light" mean?|The plants compete for sunshine.|People disagree about cutting down trees.|The forest is too dark to measure.|The grandfather liked to argue.|Every tree is trying to reach the light.|a rainforest is not a place but an argument about light
? Why would the grandfather "have been delighted"?|His notes are being used up as a forest uses its trees.|His notes have been kept perfectly clean.|He had always disliked the year 1974.|He wanted the writer to throw them away.|Even the notebook feeds something, as everything in the forest does.|something has eaten the corner of 1974
''',
};
