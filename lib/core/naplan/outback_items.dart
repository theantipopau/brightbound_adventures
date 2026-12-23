import 'dart:math';

import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';
import 'package:brightbound_adventures/core/naplan/place_items.dart';

/// Questions set in the red centre, for levels 1 to 8 (Year 3 to Year 9).
/// Numbers are drawn fresh, and every fact in them is true.
const outbackTopics = <String, Item Function(int level, Random r)>{
  'heat': _heat,
  'distance': _distance,
  'sky': _sky,
};

/// A temperature, with a real minus sign.
String _deg(int t) => '${t < 0 ? '−${-t}' : t} °C';

/// Temperatures, where wrong answers may be below zero.
Item _temp(String text, int right, List<int> wrong, String why) => placeItem(
      text,
      _deg(right),
      [
        for (final w in [...wrong, right + 1, right - 2, right + 3]) _deg(w)
      ],
      why,
    );

Item _heat(int level, Random r) {
  switch (level) {
    case 1:
      final noon = within(r, 24, 38), drop = within(r, 5, 18);
      return _temp(
          'It is $noon °C in the desert at noon. At night it is $drop degrees '
              'cooler. How warm is it at night?',
          noon - drop,
          [noon + drop, noon - drop + 10, noon - drop - 1],
          '$noon − $drop = ${noon - drop}.');
    case 2:
      final air = within(r, 27, 42), sand = air + within(r, 13, 28);
      return placeItem(
          'The air is $air °C. The sand is $sand °C. How much hotter is the '
              'sand than the air?',
          '${sand - air} degrees',
          [
            for (final w in [sand - air + 10, sand + air, sand - air - 1, 9])
              '$w degrees',
          ],
          '$sand − $air = ${sand - air}.');
    case 3:
      final start = within(r, 4, 12), up = within(r, 2, 4);
      final hours = within(r, 3, 6);
      return _temp(
          'It is $start °C at 6 am. The temperature rises $up degrees every '
              'hour. What is it at ${6 + hours == 12 ? '12 noon' : '${6 + hours} am'}?',
          start + up * hours,
          [start + up, start + up * (hours + 1), up * hours, start + hours],
          '$hours hours is $hours × $up = ${up * hours} degrees, and '
              '$start + ${up * hours} = ${start + up * hours}.');
    case 4:
      final sunset = within(r, 6, 15), down = within(r, 2, 4);
      final hours = sunset ~/ down + within(r, 1, 3),
          end = sunset - down * hours;
      return _temp(
          'It is $sunset °C at sunset in winter. The temperature falls $down '
              'degrees every hour. What is it $hours hours later?',
          end,
          [-end, end - down, end + down, down * hours],
          '$hours × $down = ${down * hours} degrees. From $sunset, count back '
              'past zero to ${_deg(end)}.');
    case 5:
      final low = -within(r, 2, 6), high = within(r, 19, 36);
      final rest = [
        for (var k = 0; k < 3; k++) within(r, low + 1, high - 1),
      ];
      final all = [low, high, ...rest]..shuffle(r);
      return placeItem(
          'These are temperatures from one desert: ${all.map(_deg).join(', ')}.'
              ' What is the range, from the coldest to the warmest?',
          '${high - low} degrees',
          [
            for (final w in [high + low, high, high - low + 10, high - low - 1])
              '$w degrees',
          ],
          'From ${_deg(low)} up to zero is ${-low}, and up to $high is '
              '$high more: ${high - low}.');
    case 6:
      final mean = within(r, 1, 6), a = -within(r, 1, 4), b = within(r, 0, 9);
      final c = within(r, 0, 9), d = mean * 4 - a - b - c;
      if (d < -5 || d > 18) return _heat(level, r);
      return _temp(
          'Four winter nights were ${_deg(a)}, ${_deg(b)}, ${_deg(c)} and '
              '${_deg(d)}. What was the mean temperature?',
          mean,
          [mean * 4, mean * 2, mean + 1, mean - 1],
          'The total is ${mean * 4}, and ${mean * 4} ÷ 4 = $mean.');
    case 7:
      final top = within(r, 9, 13) * 5, step = within(r, 6, 14);
      final deep = within(r, 2, 4);
      if ((step * deep).isOdd) return _heat(level, r);
      return _temp(
        'A model for one hot afternoon says T = $top − ${step}d. T is the '
            'temperature of the sand in °C, d metres down. What is T when '
            'd = ${tidy(deep * 50)}?',
        (2 * top - step * deep) ~/ 2,
        [top - deep, top + step * deep ~/ 2, top - step * deep, top - step],
        'Put ${tidy(deep * 50)} in place of d: $step × ${tidy(deep * 50)} = '
            '${tidy(step * deep * 50)}, and $top − ${tidy(step * deep * 50)} = '
            '${tidy((2 * top - step * deep) * 50)}.',
      );
    default:
      final fall = within(r, 2, 4), hours = within(r, 3, 8);
      final start = within(r, 18, 29), end = start - fall * hours;
      return placeItem(
          'The air is ${_deg(start)} at 6 pm and cools at a steady rate of '
              '$fall degrees an hour. At what time does it reach ${_deg(end)}?',
          _clock(18 + hours, 0),
          [
            _clock(17 + hours, 0),
            _clock(19 + hours, 0),
            _clock(20 + hours, 0),
          ],
          'Solve $start − ${fall}h = ${_deg(end).replaceAll(' °C', '')}. '
              'It falls ${fall * hours} degrees, so h = ${fall * hours} ÷ $fall = '
              '$hours.');
  }
}

/// 24-hour time to words such as 7:05 pm.
String _clock(int hour, int minute) {
  final h = hour % 24, twelve = h % 12 == 0 ? 12 : h % 12;
  return '$twelve:${'$minute'.padLeft(2, '0')} ${h < 12 ? 'am' : 'pm'}';
}

String _span(int minutes) => [
      if (minutes >= 60) '${minutes ~/ 60} h',
      if (minutes % 60 > 0) '${minutes % 60} min',
    ].join(' ');

Item _distance(int level, Random r) {
  switch (level) {
    case 1:
      final far = within(r, 6, 19) * 10,
          done = within(r, 2, far ~/ 10 - 2) * 10;
      return wholeItem(
          'The next town is $far km away. You have driven $done km of the '
              'way. How many kilometres are left?',
          far - done,
          [far + done, far - done + 10, far - done - 10, done],
          '$far − $done = ${far - done}.',
          ' km');
    case 2:
      final day = within(r, 11, 32), days = within(r, 3, 6);
      return wholeItem(
          'A line of camels walks $day km each day. How far does it walk in '
              '$days days?',
          day * days,
          [day + days, day * (days - 1), day * days + 10],
          '$day × $days = ${day * days}.',
          ' km');
    case 3:
      final one = oneOf(r, [2, 5, 10, 20, 25]), cm = within(r, 3, 9);
      return wholeItem(
          'On a map of the desert, 1 cm stands for $one km. A track is $cm cm '
              'long on the map. How long is the real track?',
          one * cm,
          [one + cm, one * (cm - 1), one * cm * 10],
          'Each centimetre is $one km, and $cm × $one = ${one * cm}.',
          ' km');
    case 4:
      final bound = oneOf(r, [6, 7, 8]), hops = within(r, 12, 40);
      return wholeItem(
          'A red kangaroo moves $bound m with every bound. How many bounds '
              'does it take to cover ${bound * hops} m?',
          hops,
          [hops + 10, bound * hops - bound, hops - 2, hops * 2],
          '${bound * hops} ÷ $bound = $hops.',
          ' bounds');
    case 5:
      final use = oneOf(r, [8, 10, 12, 14]), half = within(r, 3, 13);
      if (half.isEven && r.nextBool()) return _distance(level, r);
      return wholeItem(
          'A four-wheel drive uses $use L of fuel every 100 km. How much does '
              'it use on a ${half * 50} km trip?',
          use * half ~/ 2,
          [use * half, use * (half + 2) ~/ 2, use + half * 5, half * 5],
          '${half * 50} km is ${tidy(half * 50)} lots of 100 km, and '
              '${tidy(half * 50)} × $use = ${use * half ~/ 2}.',
          ' L');
    case 6:
      final speed = oneOf(r, [60, 80, 90, 100, 110]);
      final quarters = oneOf(r, speed % 20 == 0 ? [5, 6, 7, 9, 10] : [6, 10]);
      final minutes = quarters * 15, km = speed * minutes ~/ 60;
      return placeItem(
          'A road train drives $km km at a steady $speed km/h. How long does '
              'it take?',
          _span(minutes),
          [
            '${minutes ~/ 60} h ${minutes * 5 ~/ 3 % 100} min',
            _span(minutes + 30),
            _span(minutes - 15),
            _span(minutes + 45),
          ],
          '$km ÷ $speed = ${tidy(quarters * 25)} hours, which is '
              '${_span(minutes)}.');
    case 7:
      final scale = oneOf(r, [50, 100, 200, 250, 400, 500]);
      final half = within(r, 5, 17), km = scale * half;
      return placeItem(
          'A map has a scale of 1 : $scale 000. Two waterholes are '
              '${tidy(half * 50)} cm apart on the map. How far apart are they '
              'really?',
          '${tidy(km ~/ 2)} km',
          [
            '${tidy(km * 5)} km',
            '${tidy(km)} km',
            '${tidy(km ~/ 2 + 100)} km',
            '${tidy(km * 50)} km',
          ],
          '1 cm stands for $scale 000 cm, which is ${tidy(scale)} km. '
              '${tidy(half * 50)} × ${tidy(scale)} = ${tidy(km ~/ 2)}.');
    default:
      final (pole, shade) = oneOf(r, const [(2, 3), (3, 4), (2, 5), (3, 2)]);
      final k = within(r, 6, 26);
      return wholeItem(
          'A $pole m pole casts a shadow $shade m long. At the same moment, a '
              'red cliff casts a shadow ${shade * k} m long. How high is the '
              'cliff?',
          pole * k,
          [
            shade * k * shade ~/ pole,
            shade * k - shade + pole,
            pole * k + pole
          ],
          'The two triangles are similar. The shadow is $k times as long, so '
              'the cliff is $k × $pole = ${pole * k} m high.',
          ' m');
  }
}

/// Planets with their mean distances from the Sun in millions of kilometres.
const _planets = {
  'Mercury': 58, 'Venus': 108, 'Earth': 150, 'Mars': 228, 'Jupiter': 778, //
};

const _powers = '⁰¹²³⁴⁵⁶⁷⁸⁹';
String _tens(int n) =>
    '10${'$n'.split('').map((d) => _powers[int.parse(d)]).join()}';

Item _sky(int level, Random r) {
  switch (level) {
    case 1:
      final hour = within(r, 5, 7), minutes = within(r, 3, 11) * 5;
      return placeItem(
          'The sun sets at $hour:00 pm. The first stars come out $minutes '
              'minutes later. What time is that?',
          '$hour:$minutes pm',
          [
            '${hour + 1}:$minutes pm',
            '$hour:${minutes - 5} pm',
            _clock(12 + hour, minutes + 5 == 60 ? 5 : minutes + 5),
          ],
          'Start at $hour:00 and count on $minutes minutes.');
    case 2:
      final from = within(r, 1, 3) * 15, long = within(r, 4, 9) * 15;
      final hour = within(r, 6, 8), end = hour * 60 + from + long;
      if (long == 60) return _sky(level, r);
      return placeItem(
          'You watch the stars from $hour:$from pm until '
              '${_clock(12 + end ~/ 60, end % 60)}. How long is that?',
          _span(long),
          [_span(long + 15), _span(long - 15), _span(long + 60)],
          'Count on from $hour:$from to the next hour, then to '
              '${_clock(12 + end ~/ 60, end % 60)}.');
    case 3:
      final part = within(r, 3, 9) * 10, parts = within(r, 4, 9);
      return wholeItem(
          'You count $part stars in one part of the sky. The whole sky is '
              'about $parts parts like it. About how many stars could you count '
              'altogether?',
          part * parts,
          [part + parts, part * parts + 100, part * (parts - 1), part * 10],
          '$part × $parts = ${part * parts}.',
          ' stars');
    case 4:
      final hours = within(r, 2, 11), back = r.nextBool();
      return back
          ? wholeItem(
              'The stars seem to turn 15° around the sky every hour. How many '
                  'hours do they take to turn ${hours * 15}°?',
              hours,
              [hours * 15 - 15, hours + 2, 15],
              '${hours * 15} ÷ 15 = $hours.',
              ' hours')
          : wholeItem(
              'The stars seem to turn 15° around the sky every hour. How far '
                  'do they turn in $hours hours?',
              hours * 15,
              [hours * 10, hours + 15, hours * 15 + 15],
              '$hours × 15 = ${hours * 15}.',
              '°');
    case 5:
      final minutes = within(r, 2, 17) * 4;
      return wholeItem(
          'The Earth turns 360° in 24 hours. How far does it turn in $minutes '
              'minutes?',
          minutes ~/ 4,
          [minutes, minutes * 15, minutes ~/ 4 + 5, minutes ~/ 2],
          '360 ÷ 24 is 15° in an hour, which is 1° every 4 minutes. '
              '$minutes ÷ 4 = ${minutes ~/ 4}.',
          '°');
    case 6:
      final name = oneOf(r, _planets.keys.toList()), far = _planets[name]!;
      final each = oneOf(r, [2, 4, 5, 10]);
      return placeItem(
          '$name is about $far million km from the Sun. In a model, 1 cm '
              'stands for $each million km. How far from the Sun is $name in the '
              'model?',
          '${tidy(far * 100 ~/ each)} cm',
          [
            '${tidy(far * each * 100)} cm',
            '${tidy(far * 1000 ~/ each)} cm',
            '${tidy(far * 100 ~/ each + 500)} cm',
            '${far - each} cm',
          ],
          '$far ÷ $each = ${tidy(far * 100 ~/ each)}.');
    case 7:
      final first = oneOf(r, [2, 3]), zeros = within(r, 0, 5);
      final digit = 3 * first, thousands = zeros >= 3 ? ' 000' : '';
      final seconds = '$first${'0' * (zeros % 3)}$thousands';
      String far(int d, int n) => '$d × ${_tens(n)} m';
      return placeItem(
          'Light travels 3 × 10⁸ metres every second. How far does it travel '
              'in $seconds seconds?',
          far(digit, 8 + zeros),
          [
            far(digit, 8 + zeros + 1),
            far(digit, zeros == 0 ? 7 : 8 * zeros),
            far(digit, 6 + zeros),
            far(first + 3, 8 + zeros),
          ],
          '3 × $first = $digit'
              '${zeros == 0 ? ', and the power of ten stays the same.' : ', and 10⁸ × ${_tens(zeros)} = ${_tens(8 + zeros)}.'}');
    default:
      final digit = within(r, 2, 9), zeros = within(r, 7, 9);
      String time(num d, int n) => '$d × ${_tens(n)} s';
      return placeItem(
          'Light travels about 3 × 10⁵ km every second. How long does it take '
              'to travel ${tidy(digit * 300)} × ${_tens(zeros)} km?',
          time(digit, zeros - 5),
          [
            time(digit, zeros + 5),
            time(digit * 9, zeros - 5),
            time(digit, zeros - 4),
            time(digit, zeros - 6),
          ],
          'Divide the distance by the speed: ${digit * 3} ÷ 3 = $digit, and '
              '${_tens(zeros)} ÷ 10⁵ = ${_tens(zeros - 5)}.');
  }
}

/// Original true texts about the red centre, in the form of
/// `reading_primary.dart`.
const outbackTexts = <int, String>{
  1: r'''
# outback|A Drink for a Thorny Devil
A thorny devil is a small lizard. It is covered in spikes, but it is not fierce. It eats ants, and it eats a lot of them. It walks slowly, and it rocks as it goes. The desert is very dry. How does the lizard get a drink? It stands on wet sand after rain. Tiny grooves in its skin pull the water up to its mouth.
? What is a thorny devil?|a lizard|a plant|a fish|a bird|The first sentence tells us.|is a small lizard
? What does it eat?|ants|leaves|spikes|sand|It eats a lot of ants.|It eats ants
? How does it walk?|slowly|in big jumps|very fast|on two legs|It walks slowly and rocks as it goes.|It walks slowly
? Where does it stand to get a drink?|on wet sand|in a deep river|under a tap|on top of a tree|It stands on wet sand after rain.|It stands on wet sand after rain
? How does the water get to its mouth?|along grooves in its skin|in a cup|on its long tongue|in its tail|Tiny grooves pull the water up.|Tiny grooves in its skin
''',
  2: r'''
# outback|The Night Digger
It is hot in the desert by day. The bilby stays in its burrow, where it is cool. The burrow goes down in a curl, and the bilby digs it with its strong front feet. At night the bilby comes out to eat. It cannot see very well, but it has long ears and a good nose. It can hear a grub moving under the sand! It digs a small hole, licks up the grub and hops on to the next one. In the morning there are little holes everywhere.
? Why does the bilby stay in its burrow by day?|It is cool there.|It is afraid of the dark.|It is full of food.|It is raining outside.|The desert is hot by day, and the burrow is cool.|where it is cool
? What does it dig with?|its front feet|its tail|its ears|its nose|It has strong front feet.|with its strong front feet
? How does the bilby find a grub?|It hears it moving.|It sees it shining.|It follows other bilbies.|It waits in a tree.|It can hear a grub under the sand.|It can hear a grub moving under the sand
? What does it do after it eats a grub?|goes to the next one|goes back to bed|fills in the hole|has a drink|It hops on to the next one.|hops on to the next one
? What do the little holes tell you?|A bilby was there in the night.|It is going to rain.|A bird has made a nest.|Somebody lost something.|The bilby digs a small hole for each grub.|In the morning there are little holes everywhere
''',
  3: r'''
# outback|The Garden That Waits
For most of the year, parts of the desert look empty. There is red sand and not much else. But the garden is there. You just cannot see it.
When desert flowers die, they drop thousands of seeds. The seeds are small and tough, and they can lie in the sand for years. A little shower does not wake them. That is just as well, because a plant that started growing after a little shower would soon dry out.
Then a big rain comes. The water washes a kind of coating off the seeds, and they begin to grow. In a few weeks the sand is covered in white, yellow and pink. The flowers have to be quick. They must make new seeds before the ground is dry again.
? What is the "garden" in the first paragraph?|seeds under the sand|a park in a town|red sand|a painting of flowers|The seeds are in the sand, so you cannot see them.|You just cannot see it
? Why is it good that a little shower does not wake the seeds?|The new plants would dry out.|The seeds would float away.|The flowers would be the wrong colour.|The birds would see them.|There would not be enough water to keep growing.|would soon dry out
? What does the big rain do to the seeds?|It washes off a coating.|It breaks them in half.|It carries them to the sea.|It makes them heavier.|The water washes a kind of coating off.|washes a kind of coating off the seeds
? Why do the flowers have to be quick?|The ground will soon be dry again.|Winter is coming.|Animals will pick them.|The sand is moving.|They must make seeds before it is dry.|before the ground is dry again
? Which word best describes the seeds?|patient|lazy|noisy|careless|They can wait in the sand for years.|they can lie in the sand for years
''',
  4: r'''
# outback|Why the Sand Is Red
If you walk in the middle of Australia, your white socks will not stay white. The red gets into everything. Where does it come from?
The answer is something you may have seen on an old bike: rust. Rust forms when iron meets water and air. The rocks of the centre have iron in them. Over millions of years, wind and rain wore the rocks down into grains of sand, and the iron in them rusted. Each grain wears a thin coat of it. If you could wash the coat off, most of the grains would be as clear as glass.
The colour is a kind of clock, too. In many places, sand that has been lying around for longer has had more time to rust, so it is a deeper red.
? What makes the sand red?|rust|paint|clay from a river|the light of the sunset|Each grain wears a thin coat of rust.|Each grain wears a thin coat of it
? What three things are needed to make rust?|iron, water and air|sand, wind and sun|rocks, socks and rain|glass, heat and air|Rust forms when iron meets water and air.|when iron meets water and air
? Why does the writer mention socks?|to show how easily the red spreads|to tell you what to pack|to explain what sand is made of|to say that walking is hard|The red gets into everything, even your socks.|The red gets into everything
? What would most grains look like without their coat?|clear|black|deeper red|round|They would be as clear as glass.|as clear as glass
? How is the colour "a kind of clock"?|Redder sand has often been there longer.|The sand changes colour at noon.|It tells you when it will rain.|The sand moves once a year.|Older sand has had more time to rust.|has had more time to rust
''',
  5: r'''
# outback|The Longest Post Round
Most posties ride a bike. A few in the outback need an aeroplane.
Some cattle stations in the middle of Australia are bigger than small countries, and the next-door neighbour can be a hundred kilometres away. After heavy rain the dirt roads turn to mud and may stay closed for weeks. So the mail comes by air. The pilot lands on a strip of bare earth beside the house, hands over the letters and parcels, picks up what is going out, and takes off for the next stop. In a single day a mail plane may land a dozen times.
It is not only letters. The plane may bring medicine, a part for a broken pump or a new library book for a child who learns by computer from home. For somebody who has not seen a visitor all week, it also brings a chat.
You could send a message across that distance in less than a second. But nobody has yet found a way to email a water pump.
? Why does the mail come by plane?|The places are far apart and roads can close.|The posties do not like bikes.|The letters are too heavy for a car.|The planes need somewhere to land.|Neighbours are far away, and mud closes the roads.|may stay closed for weeks
? What is a "strip" in this text?|a place for a plane to land|a thin piece of paper|a kind of cartoon|a row of houses|The pilot lands on a strip of bare earth.|lands on a strip of bare earth
? What does the plane bring that is not a thing?|company|medicine|a book|a pump|It also brings a chat.|it also brings a chat
? What is the purpose of the last sentence?|to show with a joke that planes are still needed|to complain that email is too slow|to explain how a water pump works|to ask readers to invent something|A message is quick, but a pump cannot be emailed.|nobody has yet found a way to email a water pump
? Which word best describes the writer's view of the mail plane?|useful|wasteful|dangerous|old-fashioned|Every example shows how it helps people.
''',
  6: r'''
# outback|Building With the Sun in Mind
From the air, the opal town of Coober Pedy looks half finished. There are pipes sticking out of the hills, a few signs, and not many houses. The houses are there. They are simply underneath.
Summer days in this part of South Australia often pass 40 °C, and there are few trees for shade. A century ago, miners noticed that the holes they had dug in search of opal stayed comfortable whatever the weather did above. Some moved in. Today people still carve bedrooms, shops and even churches out of the sandstone.
Rock is slow to warm and slow to cool. By the time the heat of a summer day has crept far into the hill, night has come and the surface is cooling again. A few metres in, the temperature hardly moves from about 23 °C, winter or summer.
The pipes are for fresh air. As for a bigger house, you do not need a builder's crane. You pick a wall, and dig.
? Why does the town look "half finished" from the air?|Many of its homes are underground.|Its builders ran out of money.|Most of its people have left.|Its roofs were blown away.|The houses are there, but they are underneath.|They are simply underneath
? What first gave people the idea?|holes dug by miners|pipes in the hills|a cave full of animals|a very cold winter|Miners noticed that their holes stayed comfortable.|the holes they had dug in search of opal stayed comfortable
? Why does the temperature inside hardly change?|Rock takes a long time to warm or cool.|The pipes blow in cold air all day.|The hills are covered in shady trees.|The opals soak up the heat.|Heat creeps through rock slowly.|Rock is slow to warm and slow to cool
? What does "crept" suggest about the heat?|It moves slowly.|It is frightening.|It makes no sound.|It moves in circles.|To creep is to move slowly.
? What does the last paragraph show about living there?|A home can grow without new building materials.|Cranes are too expensive to bring.|Everybody has to share one house.|The walls often fall in.|You pick a wall, and dig.|You pick a wall, and dig
''',
  7: r'''
# outback|Turn the Lights Down
To the editor,
Last month my class spent three nights camping, eight hours' drive from the city. On the first night nobody slept. This was not because of the snoring, although there was snoring. It was because of the sky.
I had been told that there are thousands of stars. I had taken it on trust, as one does with such things. At home I can count eleven. It had not occurred to me that the others were being taken away.
They are, of course, still there. We have simply lit our streets so brightly, and pointed so much of that light upwards, that they are drowned. A lamp that shines into the clouds does not help anybody find their front door. It costs money, it confuses migrating birds, and it hides the oldest view there is.
I am not asking for darkness. I should like to be able to see the footpath. I ask only that new street lights be covered on top, and that shops switch off their signs when the last customer has gone home.
My little brother asked whether the stars in the desert were a different kind. I did not know how to answer him.
? What is the writer's main purpose?|to persuade people to reduce wasted light|to describe a camping trip in detail|to complain about noisy classmates|to explain how stars are formed|The writer asks for two changes to lighting.|I ask only that new street lights be covered on top
? What does "being taken away" refer to?|stars becoming impossible to see|street lights being removed|children being sent on camps|lamps being stolen at night|City light drowns the stars.|they are drowned
? Why does the writer say "I am not asking for darkness"?|to answer an objection before it is made|to admit that the argument is wrong|to show a fear of the dark|to suggest that lights are useless|Readers may worry about safety, so the writer deals with it.|I should like to be able to see the footpath
? Why is the brother's question effective?|It shows that he has never seen a dark sky.|It proves that he knows a lot about space.|It gives a fact about the desert.|It makes fun of younger children.|He thinks they must be different stars.|whether the stars in the desert were a different kind
? What is the tone of "although there was snoring"?|humorous|angry|mournful|formal|It is a light aside.|although there was snoring
''',
  8: r'''
# outback|The River That Is Not There
On the map it is a firm blue line, hundreds of kilometres long, and it has a name. On the ground it is a road of white sand between two rows of trees.
Visitors laugh. They are told that the town holds a boat race here each year, and they laugh again, until they learn that the boats have no bottoms and the crews pick them up and run.
But look at the trees. River red gums do not grow for the sake of a joke. They are drinking. Under the sand, the river goes on in the dark, moving at the pace of a rumour, and the trees have had their feet in it for three hundred years.
Every so often it remembers itself. Rain falls somewhere out of sight, and hours later, under a clear sky, there is a sound like a distant train. Then a lip of brown water comes round the bend, pushing a hem of sticks and froth, and by evening the road is a river from bank to bank. People leave their dinners and go down to stand beside it. Nobody says very much.
In a week it has gone. The visitors who come next are shown the sand, and they laugh.
The map does not. It has drawn what is true, rather than what happens to be showing.
? What is the effect of beginning with the map?|It sets up a contrast with what can be seen.|It shows that the mapmaker was careless.|It helps the reader find the river.|It proves that the river is short.|The blue line and the dry sand do not seem to match.|On the ground it is a road of white sand
? What does "the river goes on in the dark" mean?|Water flows beneath the sand.|The river only flows at night.|The river has been forgotten.|People have covered the river.|The trees are drinking from water below.|Under the sand
? What does "at the pace of a rumour" suggest here?|The water spreads gradually and unseen.|The water moves loudly and quickly.|People tell lies about the river.|The river is about to flood.|A rumour travels quietly from place to place.
? Why does "nobody say very much" when the river comes?|They are filled with wonder.|They are annoyed about their dinners.|They cannot hear over the train.|They are afraid of the visitors.|They leave dinner just to stand beside it.|go down to stand beside it
? What idea does the last paragraph express?|Something can be real without being visible.|Maps ought to be corrected every year.|Visitors understand rivers better than locals.|Rivers are more useful than roads.|The map draws what is true, not what is showing.|what is true, rather than what happens to be showing
''',
};
