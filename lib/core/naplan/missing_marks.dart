import 'dart:math';

import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';

/// Sentences with one mark left out, for levels 1 to 8. They make punctuation
/// questions and the rounds of Birds on the Wire.
///
/// Each line is `kind|sentence`, with the tested mark in braces. Only one word
/// can be right, so the rest of the sentence keeps its own marks.
const missingMarks = <int, String>{
  1: r'''
N|My friend {M}ia has a red bike.
N|We went to the zoo on {S}unday.
N|Our teacher is called Mr {P}atel.
N|I was born in {M}arch.
N|The cat next door is {T}iger.
N|Nan lives in {P}erth.
N|Our dog {B}iscuit ate my sock.
N|We have sport every {F}riday.
N|Dad took {L}uca to the park.
N|It is very hot in {J}anuary.
N|My cousin {Z}oe can swim well.
N|The bus goes to {S}ydney.
N|Pop and {A}ri made a kite.
N|School starts again on {M}onday.
N|We saw boats in {H}obart.
C|I can{'}t find my hat.
C|We don{'}t eat meat pies.
C|It{'}s time for bed.
C|She isn{'}t at school today.
C|I{'}m six years old.
C|They didn{'}t see the snake.
C|That{'}s my lunch box.
C|He won{'}t let go of the ball.
''',
  2: r'''
L|We saw emus{,} koalas and wombats.
L|I packed a hat{,} a towel and a drink.
L|The flag is red{,} white and blue.
L|Mum bought milk{,} eggs and bread.
L|We can run{,} skip or jump.
L|Bring pencils{,} paper and glue.
C|We couldn{'}t open the gate.
C|You{'}re standing on my foot.
C|The shop wasn{'}t open yet.
C|They{'}ll be here after lunch.
C|I haven{'}t finished my book.
C|Let{'}s build a cubby house.
O|This is Tom{'}s lunch box.
O|The dog{'}s bowl is empty.
O|I found my sister{'}s shoe.
O|The bird{'}s nest fell down.
O|We played at Ella{'}s house.
O|My teacher{'}s car is green.
N|We drove from Cairns to {T}ownsville.
N|The game is on {S}aturday morning.
N|Uncle {D}ave cooked the fish.
N|My birthday is in {O}ctober.
''',
  3: r'''
L|The soup has carrots{,} peas and corn in it.
L|She plays cricket{,} netball and soccer.
L|We need tents{,} torches and matches.
L|The parrot was green{,} red and yellow.
T|Come and sit here{,} Grandpa.
T|Ruby{,} please shut the door.
T|Thank you for the present{,} Aunty Jen.
T|It is time to go home now{,} Noah.
O|The farmer{'}s tractor is stuck in the mud.
O|We read about the queen{'}s crown.
O|The baby{'}s blanket is soft.
O|A wombat{'}s burrow can be very long.
O|Is that your brother{'}s guitar?
O|The boat{'}s sail was torn.
C|The boys shouldn{'}t climb on the roof.
C|We{'}ve lost the map.
C|There{'}s a spider in the bath.
C|You mustn{'}t touch the stove.
B|I wanted to swim{,} but the pool was shut.
B|It started to rain{,} so we ran inside.
B|He looked everywhere{,} but he could not find the key.
N|The ferry sails to {T}asmania at night.
''',
  4: r'''
A|After lunch{,} we walked along the beach.
A|Last winter{,} it snowed on our farm.
A|When the bell rang{,} everybody cheered.
A|In the morning{,} the tent was covered in frost.
A|If it rains tomorrow{,} we will play inside.
A|Suddenly{,} the lights went out.
B|The path was steep{,} but the view was worth it.
B|Mia forgot her hat{,} so she sat in the shade.
B|We could catch the bus{,} or we could walk.
O|The library{'}s new books arrived today.
O|Someone{'}s bag was left on the bus.
O|The volcano{'}s crater was full of water.
O|We followed the kangaroo{'}s tracks.
P|The two girls{'} bikes were stolen.
P|All of the teachers{'} cars were parked outside.
P|The birds{'} eggs were pale blue.
T|Do you know{,} Sam, where the ladder is?
T|Stand back{,} everyone, and watch the rocket.
L|The market sells honey{,} candles and old books.
L|He opened the box{,} looked inside and laughed.
C|Nobody knew that they{'}d won.
C|Who{'}s coming to the farm with us?
''',
  5: r'''
A|Although she was tired{,} Priya finished the race.
A|Before the storm arrived{,} we tied down the tent.
A|Because the road was flooded{,} the bus turned back.
A|During the holidays{,} my cousins stayed with us.
A|As the sun set{,} the bats left the cave.
A|Unfortunately{,} the last train had gone.
X|Mr Chen{,} our new coach, used to play for Australia.
X|Mr Chen, our new coach{,} used to play for Australia.
X|The dingo, a kind of wild dog{,} is a clever hunter.
X|My best friend{,} Amira, lives in Darwin.
X|Uluru, a huge sandstone rock{,} changes colour at sunset.
X|The bridge{,} which is very old, will close in May.
P|The players{'} shirts were covered in mud.
P|My grandparents{'} house is near the river.
P|The farmers{'} fences were damaged by the flood.
P|Three students{'} paintings won prizes.
O|The children{'}s playground has a new slide.
O|The women{'}s team won the final.
B|The museum was crowded{,} yet nobody was in the best room.
B|The engine coughed twice{,} and then it stopped.
K|We need three things{:} rope, water and a map.
K|The rule is simple{:} never swim alone.
''',
  6: r'''
A|Having missed the bus{,} Leila walked home.
A|Once the paint has dried{,} you can add the wheels.
A|In spite of the heat{,} the workers kept going.
A|With a loud crack{,} the branch gave way.
A|To reach the summit{,} the climbers left at midnight.
X|The author, who grew up in Broome{,} writes about pearl divers.
X|Our oldest ferry{,} built in 1938, still runs on Sundays.
X|The results, however{,} were not what we expected.
X|Saltwater crocodiles{,} the largest living reptiles, can swim far out to sea.
P|The nurses{'} station is at the end of the hall.
P|Both companies{'} profits fell last year.
P|The volunteers{'} tents were beside the oval.
O|The people{'}s choice was announced on Friday.
O|The country{'}s longest river is the Murray.
S|The tide was out{;} the boats lay on the mud.
S|Tom loves the city{;} his brother prefers the bush.
S|It was nearly dark{;} we had to turn back.
S|The shop was closed{;} there was a note on the door.
K|Only one person knew the answer{:} the caretaker.
K|She had one great fear{:} spiders.
K|The sign was clear{:} keep out.
K|Pack the following{:} a hat, sunscreen and boots.
''',
  7: r'''
S|The river was high{;} nobody dared to cross.
S|My sister studies law{;} I would rather build bridges.
S|The first test failed{;} the second was a success.
S|Some people collect stamps{;} others collect excuses.
S|The theatre was full{;} people were standing at the back.
S|We waited for an hour{;} the train never came.
S|The road is narrow{;} therefore, trucks are not allowed.
S|He had studied all week{;} however, the exam was still hard.
K|The coach gave us one piece of advice{:} start slowly.
K|There was only one way out{:} the window.
K|The recipe needs four ingredients{:} flour, butter, sugar and eggs.
K|The reason was obvious{:} nobody had checked the fuel.
X|The mayor, along with two councillors{,} visited the flooded streets.
X|The old jetty{,} once the longest in the state, was washed away.
X|Her first novel, published when she was nineteen{,} sold very few copies.
X|This plan{,} in my opinion, will not work.
A|Despite losing the first set{,} she won the match.
A|Until the smoke clears{,} the highway will stay closed.
A|By the time the ambulance arrived{,} the fire was out.
P|The witnesses{'} statements did not agree.
P|After two weeks{'} rain, the dam was full.
P|The two cities{'} mayors shook hands.
O|The committee{'}s decision surprised everyone.
''',
  8: r'''
S|The evidence was thin{;} the jury was not convinced.
S|Her argument is persuasive{;} nevertheless, it rests on a single study.
S|To plan is easy{;} to finish is not.
S|The lights failed{;} the audience, to its credit, stayed calm.
S|The factory closed in June{;} consequently, many families moved away.
S|Critics hated the film{;} audiences adored it.
S|The first draft was too long{;} the second was too careful.
S|Water was scarce{;} every drop was measured.
K|The expedition lacked one thing{:} experience.
K|His motive was the oldest of all{:} envy.
K|The report reached a blunt conclusion{:} the bridge was unsafe.
K|Two qualities set her apart{:} patience and nerve.
K|The question remains{:} who will pay for it?
X|The treaty, although signed by both sides{,} was never enforced.
X|The senator{,} whose speech had been leaked, refused to comment.
X|The theory, elegant as it is{,} does not fit the data.
X|Coral{,} despite its appearance, is an animal.
A|Were it not for the lighthouse{,} many more ships would have been lost.
A|Having read the contract twice{,} the singer refused to sign.
A|Whatever the committee decides{,} the work must begin this year.
P|The scientists{'} conclusions were published in May.
P|The refugees{'} stories fill an entire room of the museum.
P|In three months{'} time, the lease will end.
O|The Commonwealth{'}s case was heard in Canberra.
''',
};

const _why = {
  'N': 'It is the name of a person, a pet, a place, a day or a month, so it '
      'starts with a capital letter.',
  'C': 'The apostrophe shows where letters have been left out.',
  'O': 'The apostrophe and s show who or what something belongs to.',
  'P': 'There is more than one owner and the word already ends in s, so the '
      'apostrophe goes after the s.',
  'L': 'Commas go between the things in a list.',
  'T': 'A comma keeps the name apart when you speak to somebody.',
  'B': 'A comma goes before the joining word, because it joins two whole '
      'sentences.',
  'A': 'A comma shows where the opening words end and the main part begins.',
  'X': 'Extra information has a comma on both sides.',
  'S': 'A semicolon joins two whole sentences that belong together.',
  'K': 'A colon comes just before what the first part has promised.',
};

/// One sentence with its mark taken out, the place of the word that needs it, and
/// that word as it should be.
typedef Missing = ({
  String ask,
  List<String> words,
  int at,
  String fixed,
  String why
});

Missing _open(String line) {
  final [kind, marked] = line.split('|');
  final start = marked.indexOf('{'), mark = marked[start + 1];
  final before = marked.substring(0, start),
      after = marked.substring(start + 3);
  final words =
      '$before${kind == 'N' ? mark.toLowerCase() : ''}$after'.split(' ');
  final at = before.split(' ').length - 1;
  return (
    ask: switch (mark) {
      "'" => 'Which word needs an apostrophe?',
      ',' => 'Which word does the missing comma go after?',
      ';' => 'Which word does the missing semicolon go after?',
      ':' => 'Which word does the missing colon go after?',
      _ => 'Which word needs a capital letter?',
    },
    words: words,
    at: at,
    fixed: '$before$mark$after'.split(' ')[at],
    why: _why[kind]!,
  );
}

/// Every sentence for a level, in a new order.
List<Missing> missingFor(int level, Random r) => [
      for (final line in missingMarks[level]!.trim().split('\n')) _open(line),
    ]..shuffle(r);

/// A word without the marks around it, as an answer to choose.
String bareWord(String word) => word.replaceAll(RegExp(r'[.,!?;:]+$'), '');

/// The same sentences as a question with four choices.
Item missingMark(int level, Random r) {
  final m = missingFor(level, r).first;
  final right = bareWord(m.words[m.at]);
  final others = {
    for (var k = 0; k < m.words.length; k++)
      if (k != m.at) bareWord(m.words[k]),
  }..remove(right);
  return (
    text: '${m.ask}\n${m.words.join(' ')}',
    right: right,
    wrong: (others.toList()..shuffle(r)).take(3).toList(),
    why: 'It should be "${m.fixed}". ${m.why}',
  );
}
