import 'dart:math';

import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// An animal from a real place in Australia. One comes each day the game is
/// opened, with a puzzle, a true fact and a postcard.
typedef Visitor = ({String name, String model, String place, String fact});

const visitors = <Visitor>[
  (
    name: 'Biscuit',
    model: 'quokka',
    place: 'Rottnest Island, Western Australia',
    fact: 'Quokkas can climb small trees to reach the leaves.',
  ),
  (
    name: 'Tumble',
    model: 'wombat',
    place: 'Cradle Mountain, Tasmania',
    fact: 'Wombat poo is shaped like little cubes.',
  ),
  (
    name: 'Skipper',
    model: 'penguin',
    place: 'Phillip Island, Victoria',
    fact: 'Little penguins are the smallest penguins in the world.',
  ),
  (
    name: 'Rufus',
    model: 'cockatoo',
    place: 'Sydney, New South Wales',
    fact: 'Some cockatoos in Sydney have learned to open wheelie bins.',
  ),
  (
    name: 'Ripple',
    model: 'platypus',
    place: 'Eungella, Queensland',
    fact: 'A platypus shuts its eyes underwater and finds food with its bill.',
  ),
  (
    name: 'Strider',
    model: 'emu',
    place: 'the Flinders Ranges, South Australia',
    fact: 'Emu dads sit on the eggs for about eight weeks.',
  ),
  (
    name: 'Ruffles',
    model: 'lizard',
    place: 'Kakadu, Northern Territory',
    fact: 'A frilled lizard can run on its two back legs.',
  ),
  (
    name: 'Dozer',
    model: 'koala',
    place: 'Magnetic Island, Queensland',
    fact: 'A koala can sleep for up to 20 hours a day.',
  ),
  (
    name: 'Bramble',
    model: 'echidna',
    place: 'Kangaroo Island, South Australia',
    fact: 'Echidnas lay eggs, and a baby echidna is called a puggle.',
  ),
  (
    name: 'Chuckles',
    model: 'kookaburra',
    place: 'the Blue Mountains, New South Wales',
    fact: 'Kookaburras laugh to tell other birds whose home it is.',
  ),
  (
    name: 'Bounce',
    model: 'kangaroo',
    place: 'the Grampians, Victoria',
    fact: 'A newborn joey is about as big as a jelly bean.',
  ),
  (
    name: 'Rascal',
    model: 'devil',
    place: 'Maria Island, Tasmania',
    fact: 'A Tasmanian devil\'s ears turn red when it is upset.',
  ),
  (
    name: 'Drift',
    model: 'turtle',
    place: 'Mon Repos, Queensland',
    fact: 'Turtles come back to lay eggs near the place where they hatched.',
  ),
];

/// Puzzles by year: question, right, three wrong, hint, why.
const visitorPuzzles = {
  3: '''
I have 3 hats and 2 scarves. How many ways can I wear one hat with one scarf?|6|5|3|8|Try each hat with both scarves.|Each of the 3 hats goes with 2 scarves, and 3 × 2 = 6.
I set off on Monday and landed 3 days later. What day did I land?|Thursday|Wednesday|Friday|Tuesday|Tuesday is one day later. Keep counting.|Tuesday, Wednesday, Thursday. That is 3 days.
My magic bag has 4 shells. Each time I open it, the shells double. How many are there after I open it twice?|16|8|12|6|Double 4 first. Then double again.|4 doubles to 8, and 8 doubles to 16.
Five ducks walk in a line. Dot is in the middle. How many ducks are in front of her?|2|3|1|4|Draw five dots and circle the middle one.|The middle of 5 is third place, so 2 ducks are in front.
I had 10 berries. I ate half of them, and then 2 more. How many are left?|3|5|8|2|Work out half of 10 first.|Half of 10 is 5. Then 5 − 2 = 3.
What has hands but cannot clap?|a clock|a tree|a river|a cup|It tells you something.|A clock has an hour hand and a minute hand.
A frog starts at the bottom of some steps. It jumps up 2, then slips back 1. Which step is it on after doing that twice?|2|4|3|1|After the first go it is on step 1.|Each go moves it up 1 step in the end, so two goes take it to step 2.
Which word makes a new word when you read it backwards?|pots|frog|lamp|milk|Say the letters from the end to the start.|Pots backwards is stop.
I cut a long rope into 3 bits. How many cuts did I make?|2|3|4|6|Draw a line and cut it.|The first cut makes 2 bits and the second makes 3.
Ali is taller than Bea. Cam is shorter than Bea. Who is the tallest?|Ali|Bea|Cam|They are the same|Put them in order.|From tallest to shortest it goes Ali, Bea, Cam.
What number comes next? 2, 4, 8, 16|32|18|20|24|Look at how each number grows.|Each number is double the one before, and double 16 is 32.
Two mums and two daughters each have an apple, but there are only 3 apples. How?|There are only 3 people|One apple was cut up|Someone hid an apple|Two of them shared|Can someone be a mum and a daughter?|A grandmother, her daughter and her granddaughter are 3 people.
I am an even number between 10 and 20. My digits add up to 5. What number am I?|14|16|12|18|Add the two digits of each even number.|1 + 4 = 5, and 14 is even.
How many legs do 2 emus and 2 wombats have altogether?|12|8|16|10|An emu has 2 legs. A wombat has 4.|2 emus have 4 legs and 2 wombats have 8, and 4 + 8 = 12.
''',
  5: '''
A snail climbs 3 m up a wall each day and slides down 2 m each night. The wall is 6 m high. On which day does it reach the top?|day 4|day 6|day 3|day 5|Write down how high it is at the end of each day.|After three nights it is at 3 m. On day 4 it climbs the last 3 m.
Four friends each shake hands once with every other friend. How many handshakes are there?|6|12|8|4|Draw four dots and join them all.|The first friend shakes 3 hands, the next has 2 new ones, then 1. That is 3 + 2 + 1 = 6.
A bat and a ball cost \$11 altogether. The bat costs \$10 more than the ball. How much is the ball?|50c|\$1|\$10|\$1.50|Test your answer: is the bat \$10 more?|The ball is 50c and the bat is \$10.50. Together they cost \$11.
I flew 240 km in 3 hours. At the same speed, how many kilometres would I fly in 5 hours?|400|480|360|300|Find how far I fly in 1 hour.|240 ÷ 3 = 80 km each hour, and 5 × 80 = 400.
What number comes next? 1, 1, 2, 3, 5, 8|13|11|12|16|Add two neighbours.|Each number is the sum of the two before it, and 5 + 8 = 13.
My tank was half full. I added 15 litres and now it is three-quarters full. How many litres does a full tank hold?|60|30|45|20|What part of the tank is 15 litres?|From a half to three-quarters is one quarter. So a full tank is 4 × 15 = 60.
Five birds build 5 nests in 5 minutes. How many minutes do 10 birds take to build 10 nests?|5|10|2|50|How long does one bird take for one nest?|Each bird builds one nest in 5 minutes, and they all work at the same time.
Mix up the letters of HEART. Which planet can you make?|Earth|Venus|Mars|Saturn|It is the planet you know best.|H, E, A, R, T can be moved around to spell Earth.
A square garden has sides of 4 m. There is a post every metre all the way round, with one on each corner. How many posts are there?|16|20|12|17|Walk all the way round without counting a corner twice.|The way round is 4 × 4 = 16 m, with one post for each metre.
I think of a number, double it and add 6. I get 20. What was my number?|7|13|10|8|Work backwards from 20.|20 − 6 = 14, and half of 14 is 7.
Today is Friday. What day will it be in 10 days?|Monday|Sunday|Tuesday|Friday|A week is 7 days.|7 days takes us to Friday again. Three more days is Monday.
A big square is cut into 2 rows of 2 small squares. How many squares can you find, counting every size?|5|4|6|8|Do not forget the outside.|There are 4 small squares and the big one round them.
Mia finished before Jai. Tom finished after Jai. Lee finished before Mia. Who came second?|Mia|Jai|Lee|Tom|Write the names in a line and move them.|The order is Lee, Mia, Jai, Tom.
A van seats 8 people. How many vans do 30 people need?|4|3|5|6|Nobody can be left behind.|3 vans hold only 24, so the last 6 people need a fourth van.
''',
  7: '''
A \$100 coat goes up by 10%. Then the new price goes down by 10%. What does it cost now?|\$99|\$100|\$101|\$90|The second 10% is taken from a bigger number.|\$100 becomes \$110. 10% of \$110 is \$11, so the price is \$99.
The mean of 4 numbers is 10. Three of them are 8, 9 and 11. What is the fourth?|12|10|9|14|What must all four add up to?|They add up to 40, and 40 − 28 = 12.
Three boxes are marked Red, Blue and Mixed, but every label is wrong. You may take one ball from one box. Which box tells you the most?|the one marked Mixed|the one marked Red|the one marked Blue|any of them|Which box must hold only one colour?|The box marked Mixed holds one colour, so one ball names it. Then the other two labels can be worked out.
What is the smaller angle between the hands of a clock at 3:30?|75°|90°|105°|60°|The hour hand has moved past the 3.|The minute hand is at 180°. The hour hand is halfway from 90° to 120°, at 105°. The gap is 75°.
How many whole numbers from 1 to 30 can be divided by both 2 and 3?|5|6|10|4|Numbers like that are in one times table.|They are the multiples of 6: 6, 12, 18, 24 and 30.
A rope is cut in the ratio 2 : 3. The longer piece is 18 m. How many metres long was the rope?|30|27|45|36|18 m is 3 equal parts.|One part is 6 m, and the rope is 5 parts, or 30 m.
What number comes next? 1, 4, 9, 16, 25|36|30|34|49|Multiply each counting number by itself.|These are square numbers, and 6 × 6 = 36.
A patch of lily pads doubles in size every day. It covers the pond on day 20. When did it cover half?|day 19|day 10|day 15|day 18|Go back one day at a time.|It doubles each day, so the day before it covered half.
I am a prime number less than 30. My digits add up to 8. What number am I?|17|26|19|23|List the numbers whose digits add up to 8.|17 and 26 have digits that add up to 8, and only 17 is prime.
It was −4 °C at 6 am and warmed by 2 °C each hour. What was the temperature at noon?|8 °C|12 °C|4 °C|10 °C|How many hours are there from 6 am to noon?|6 hours at 2 °C is 12 °C, and −4 + 12 = 8.
Every quokka in our club wears a hat. Moss is not wearing a hat. What must be true?|Moss is not a quokka in our club|Moss is not a quokka|Moss has lost a hat|Moss is in another club|Only pick what you can be certain of.|A club quokka would have a hat on. Moss could still be a quokka who has not joined.
Half of a third of a number is 5. What is the number?|30|15|60|10|Work backwards: undo the half first.|A third of it is 10, so the number is 30.
A rectangle is twice as long as it is wide. The distance around it is 24 cm. What is its area?|32 cm²|24 cm²|48 cm²|36 cm²|The distance around is 6 widths.|The width is 4 cm and the length is 8 cm, so the area is 32 cm².
I roll a red dice and a blue dice. How many different ways can they add up to 7?|6|7|3|12|A red 1 needs a blue 6.|Red can be any number from 1 to 6, and each has one blue partner.
''',
  9: '''
I drive 60 km at 60 km/h, then back again at 30 km/h. What is my average speed for the whole trip?|40 km/h|45 km/h|50 km/h|30 km/h|Use total distance and total time.|The trip is 120 km and takes 1 + 2 = 3 hours, so the average is 40 km/h.
What do you get if you add every whole number from 1 to 20?|210|200|190|400|Pair the first with the last.|There are 10 pairs that each make 21, and 10 × 21 = 210.
After 20% off, a tent costs \$60. What did it cost before?|\$75|\$72|\$80|\$48|\$60 is 80% of the old price.|\$60 ÷ 0.8 = \$75.
Every side of a cube is made twice as long. How many times bigger is its volume?|8|2|4|6|Length, width and height all change.|2 × 2 × 2 = 8.
Three whole numbers in a row add up to 72. What is the largest one?|25|24|26|23|The middle one is the mean.|72 ÷ 3 = 24 is the middle number, so they are 23, 24 and 25.
A 13 m ladder leans on a wall. Its foot is 5 m from the wall. How many metres up does it reach?|12|8|10|14|The ladder, wall and ground make a right-angled triangle.|13² − 5² = 169 − 25 = 144, and the square root of 144 is 12.
Two numbers add up to 10, and one is 4 more than the other. What do you get when you multiply them?|21|24|40|16|Find the two numbers first.|They are 7 and 3, and 7 × 3 = 21.
A bag holds 3 red balls and 2 blue balls. I take out two without looking. What is the chance that both are red?|3/10|9/25|3/5|1/2|After one red ball, fewer are left.|3/5 × 2/4 = 6/20, which is 3/10.
Multiply ten 2s together. What is the last digit of the answer?|4|2|8|6|Look for a pattern in 2, 4, 8, 16, 32.|The last digits repeat 2, 4, 8, 6. The tenth is 4, and the answer is 1024.
Ten machines make 10 toys in 10 minutes. How many machines make 100 toys in 100 minutes?|10|100|1|50|How long does one machine take for one toy?|One machine makes a toy in 10 minutes, or 10 toys in 100 minutes. So 10 machines make 100.
On my island some people always lie and the rest never do. One says of herself and her friend, "We both lie." What is true?|She lies and her friend does not|They both lie|Neither of them lies|She tells the truth and her friend lies|Could someone who never lies say that?|If it were true, a liar would have told the truth. So it is a lie, and at least one of them is honest. That is the friend.
The angles inside a shape with straight sides add up to 720°. How many sides does it have?|6|8|5|4|A triangle has 180°, and each extra side adds 180°.|720 ÷ 180 = 4, and a shape has 2 more sides than that.
One number is 3 more than twice another. Together they make 30. What is the smaller number?|9|12|21|10|Call the smaller number x.|x + 2x + 3 = 30, so 3x = 27 and x = 9.
A town of 800 people grows by 50%, then shrinks by 50%. How many people live there now?|600|800|400|1000|The two halves are not the same size.|800 grows to 1200, and half of 1200 is 600.
''',
};

const _key = 'world3d_visitor';

/// How many visitors have been helped, and whether one was helped on [day].
/// Missed days change nothing: the next visitor waits.
Future<(int, bool)> visitorsHelped(String day) async {
  final saved = (await SharedPreferences.getInstance()).getStringList(_key);
  return switch (saved) {
    [final last, final count] => (int.tryParse(count) ?? 0, last == day),
    _ => (0, false),
  };
}

/// Counts today's visitor, once.
Future<void> helpVisitor(String day) async {
  final (count, today) = await visitorsHelped(day);
  if (today) return;
  await (await SharedPreferences.getInstance())
      .setStringList(_key, [day, '${count + 1}']);
}

/// Everyone who has left a postcard.
List<Visitor> postcards(int helped) => visitors.take(helped).toList();

/// Today's visitor for the 3D world.
Map<String, Object?> visitorMessage(int helped, bool today) {
  final v = visitors[(today ? helped - 1 : helped) % visitors.length];
  return {
    'name': v.name,
    'model': v.model,
    'place': v.place,
    'fact': v.fact,
    'done': today,
  };
}

/// The puzzle the next visitor brings, for a child at [year].
BankQuestion visitorPuzzle(int helped, int year, {Random? random}) {
  final rows = visitorPuzzles[year]!.trim().split('\n');
  final row = rows[helped % rows.length].split('|');
  final options = row.sublist(1, 5)..shuffle(random);
  return (
    id: 'v$year-${helped % rows.length}',
    subject: 'numeracy',
    level: year - 2,
    question: row[0],
    options: options,
    correct: options.indexOf(row[1]),
    hint: row[5],
    explanation: row[6],
  );
}
