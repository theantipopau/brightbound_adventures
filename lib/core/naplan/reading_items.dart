import 'dart:math';

import 'package:brightbound_adventures/core/naplan/numeracy_items.dart'
    show Item;
import 'package:brightbound_adventures/core/naplan/question_pack.dart';
import 'package:brightbound_adventures/core/naplan/reading_australia.dart';
import 'package:brightbound_adventures/core/naplan/rainforest_items.dart';
import 'package:brightbound_adventures/core/naplan/reading_primary.dart';
import 'package:brightbound_adventures/core/naplan/reading_primary_more.dart';
import 'package:brightbound_adventures/core/naplan/reading_senior.dart';
import 'package:brightbound_adventures/core/naplan/reading_senior_more.dart';
import 'package:brightbound_adventures/core/naplan/reef_items.dart';
import 'package:brightbound_adventures/core/naplan/outback_items.dart';
import 'package:brightbound_adventures/core/naplan/snow_items.dart';

/// Original reading texts, levels 1 to 8 (two per NAPLAN year: 3, 5, 7, 9).
///
/// `# kind|title` starts a text, then the text itself, then its questions as
/// `? question|right|wrong|wrong|wrong|why`.
const _texts = <int, String>{
  1: r'''
# story|The Lost Boot
Ned had one red boot. He could not find the other one. He looked under his bed. He looked in the shed. Then he heard a soft noise. Pip the puppy was asleep in her basket. Under her nose was a red boot! Ned smiled. He put on his old shoes and let Pip sleep.
? What did Ned lose?|a boot|a puppy|a bed|a basket|The story says he could not find the other red boot.
? Where was the boot?|in Pip's basket|under the bed|in the shed|on Ned's foot|It was under Pip's nose in the basket.
? Why did Ned put on his old shoes?|He did not want to wake Pip.|His boots were too small.|He was going to bed.|He lost both boots.|He let Pip sleep, so he left the boot there.
? Which word best describes Ned at the end?|kind|angry|scared|bored|He smiled and let the puppy sleep.
? What happened first?|Ned looked under his bed.|Ned heard a noise.|Ned put on his shoes.|Ned looked in the shed.|He looked under the bed before the shed.
# science|Frogs
Frogs start life as eggs in water. A tadpole hatches from each egg. It has a tail and no legs. It breathes in the water like a fish. Slowly, legs begin to grow. The tail gets shorter and shorter. At last the young frog can hop onto land.
? What hatches from a frog egg?|a tadpole|a fish|a frog with legs|a tail|The text says a tadpole hatches from each egg.
? What happens to the tail?|It gets shorter.|It gets longer.|It turns green.|It grows legs.|The tail gets shorter and shorter.
? Which part grows on a tadpole?|legs|wings|fur|eggs|Slowly, legs begin to grow.
? What is this text mostly about?|how a frog grows|what frogs eat|where fish live|how to catch a frog|It follows a frog from egg to young frog.
? What can the young frog do that the tadpole could not?|hop onto land|live in water|swim|breathe|At last it can hop onto land.
# text|Come to Our Cake Stall
Come to our cake stall! It is on Friday at 3 o'clock, next to the school gate. Small cakes are $1. Big cakes are $2. We want to buy a new ball for our class. Please bring your own bag.
? When is the cake stall?|Friday|Monday|Saturday|Sunday|The notice says it is on Friday.
? How much is a big cake?|$2|$1|$3|$5|Big cakes are $2.
? Why is the class having a stall?|to buy a ball|to buy a gate|to eat cake|to get bags|They want to buy a new ball.
? What should you bring?|a bag|a cake|a ball|a plate|It asks you to bring your own bag.
? What does this notice want people to do?|come and buy cakes|bake a cake|play with a ball|walk to school|It starts with Come to our cake stall.
# story|A Tent in the Yard
Ava and Dad put up a tent in the back yard. They had soup in a cup. The sky went dark. Ava saw one star, then ten, then too many to count. A dog barked next door. "Is it a bear?" asked Ava. Dad laughed. "That is just Rex," he said.
? Where was the tent?|in the back yard|at the beach|in the park next door|in the bush|They put it up in the back yard.
? What did they eat?|soup|cake|toast|apples|They had soup in a cup.
? What made the noise?|a dog|a bear|a star|Dad|A dog barked next door.
? Who is Rex?|the dog next door|Ava's dad|a big brown bear|Ava's brother|Dad says the noise was just Rex.
? How did Ava feel when she heard the noise?|a bit scared|sleepy|hungry|very hungry|She thought it could be a bear.
# science|Rain
The sun warms the sea. Some of the water goes up into the air. We cannot see it. High in the sky it gets cold and turns into tiny drops. Many tiny drops make a cloud. When the drops get big and heavy, they fall as rain. The rain runs into rivers and back to the sea.
? What warms the sea?|the sun|the rain|a cloud|the river|The first sentence tells us.
? What is a cloud made of?|tiny drops of water|smoke|salt from the sea|sand|Many tiny drops make a cloud.
? When does rain fall?|when the drops are big and heavy|when the sea is cold|when the sun warms up the sea|when there are no clouds|Big, heavy drops fall.
? Where does rain go at the end?|back to the sea|into the sun|up to the stars|into a cup|It runs into rivers and back to the sea.
? Which word means the opposite of "heavy"?|light|big|wet|cold|Something that is not heavy is light.
''',
  2: r'''
# story|The Night Visitor
Tap. Tap. Tap. Lani sat up in the tent. Something was moving outside. Her brother Kai was fast asleep, and Dad was snoring.
"It's only the wind," she told herself, but the wind did not scratch. Lani took a deep breath, switched on her torch and unzipped the door a tiny bit.
Two round eyes stared back at her. A possum was sitting on the esky, holding a slice of bread in its paws. It took one more bite, then ran up the gum tree.
In the morning Dad scratched his head. "Who ate all the bread?" he asked. Lani just grinned.
? What was making the noise?|a possum|the wind|Dad|Kai|She saw a possum sitting on the esky.
? How do we know Lani was brave?|She opened the tent to look.|She stayed asleep.|She stayed asleep all night.|She ate the bread.|She took a deep breath and looked outside.
? Why did Lani grin at the end?|She knew who ate the bread.|She was still hungry.|She liked camping food.|She had eaten the bread.|Only Lani saw the possum.
? "The wind did not scratch" tells us that Lani|knew it was not the wind.|was too cold to get out of bed.|liked windy nights.|had hurt her arm.|Scratching meant something alive was there.
? Where does the story take place?|on a camping trip|in a kitchen at home|in a kitchen|on a boat|There is a tent, a torch and an esky.
# science|The Bilby
The bilby is a small Australian animal with very long ears. It lives in dry, hot places and sleeps in a burrow during the day, when the sun is strong. At night it comes out to dig for seeds, bulbs and insects.
Bilbies hardly ever need to drink. They get most of their water from their food. Their long ears help them hear danger, and they also let heat escape, which keeps the bilby cool.
There are not many bilbies left. Foxes and cats hunt them, and rabbits eat their food. People are building fences to keep bilbies safe.
? When does the bilby look for food?|at night|at noon|in the morning|all day|It sleeps in the day and comes out at night.
? How does a bilby get most of its water?|from its food|from rivers|from its burrow|from rain|The text says they get water from their food.
? What are two jobs of the bilby's ears?|hearing danger and staying cool|digging and hearing|staying warm and swimming|finding water and digging|Long ears hear danger and let heat escape.
? What does "burrow" mean here?|a hole in the ground|a tall tree|a nest of sticks|a fence|It is a place to sleep away from the sun.
? Why are people building fences?|to keep foxes and cats out|to stop bilbies digging|to grow seeds|to keep the sun off|Foxes and cats hunt bilbies.
# text|Why We Need a School Garden
Our school should have a vegetable garden. First, children would learn how food grows. Second, we could use the vegetables in the canteen, so lunches would be fresh. Third, working outside is fun and good for us.
Some people say a garden is too much work. But if each class looked after it for one week, nobody would have to do too much. Please help us dig in!
? What does the writer want?|a vegetable garden|a new canteen|longer lunches|more time for lunch|The first sentence tells us.
? How many reasons does the first paragraph give?|three|one|two|four|The words First, Second and Third count them.
? How does the writer answer the worry about work?|Classes could take turns.|Teachers could do it.|Gardens are easy.|The canteen would help.|Each class would look after it for a week.
? Who is "us" in "Please help us dig in"?|the children who want the garden|the canteen workers|people who dislike gardens|the vegetables|The writer speaks for the group that wants it.
? What kind of text is this?|one that tries to change your mind|one that tells a story|one that tells a story about plants|a list of rules|It gives reasons to agree.
# story|The Wobbly Tooth
Ruby's tooth had been wobbly for a week. She wiggled it at breakfast. She wiggled it in maths. It would not come out.
"Try an apple," said her friend Tom. Ruby bit into it. Crunch! She looked at the apple. There, stuck in the green skin, was one small white tooth.
"It worked!" she cried, but it sounded like "It worked-th!" Tom laughed so hard that he fell off the bench. Ruby laughed too, and the wind whistled through the new gap.
? How long had the tooth been wobbly?|a week|a day|a month|an hour|The first sentence tells us.
? What made the tooth come out?|biting an apple|wiggling it|falling over|brushing it|It came out when she bit the apple.
? Why did Ruby's words sound funny?|There was a gap in her teeth.|She was whispering to Tom.|She was eating toast.|She was whispering.|The missing tooth changed the sound.
? How did Tom show he found it funny?|He fell off the bench laughing.|He ran away.|He ran away and hid from her.|He ate the apple.|He laughed so hard that he fell off.
? What does "gap" mean here?|an empty space|a new tooth|a loud noise|a seat|The tooth left an empty space.
# science|How Seeds Travel
Plants cannot walk, but their seeds can still travel a long way.
Dandelion seeds have fluffy tops like tiny umbrellas, and the wind carries them. Coconuts float, so they can cross the sea to a new beach. Some seeds have hooks. They stick to the fur of animals, or to your socks! Birds eat berries and drop the seeds somewhere else.
Travelling helps seeds. If they all grew in one spot, they would have to share the same sun and water.
? How do dandelion seeds travel?|by wind|by sea|on socks|inside birds|The wind carries their fluffy tops.
? What helps some seeds stick to fur?|hooks|glue|fluff|water|Some seeds have hooks.
? Why is it good for seeds to travel?|They do not have to share sun and water.|They can find animals to live with.|They can see the world.|They turn into birds.|The last paragraph explains this.
? The writer says dandelion seeds are like tiny umbrellas because of their|shape.|colour.|smell.|weight.|Their fluffy tops look like open umbrellas.
? Which seed could cross an ocean?|a coconut|a dandelion|a berry|a hooked seed|Coconuts float.
''',
  3: r'''
# story|The Last Over
The scoreboard said it all: six runs to win, one ball left. Priya wiped her hands on her shirt. Her stomach felt like a washing machine.
"Just hit it," whispered her cousin from the other end. Easy for him to say.
The bowler thundered in. Priya remembered what Pa had taught her on the back lawn: watch the ball, not the crowd. The noise melted away. There was only a small red dot, growing bigger.
Crack!
She did not watch where it went. She watched Pa instead, standing at the fence with both arms in the air.
? "Her stomach felt like a washing machine" tells us Priya was|nervous.|hungry.|dirty.|bored.|The churning feeling shows her nerves.
? What advice did Pa give?|Watch the ball, not the crowd.|Run as soon as the ball is hit.|Wipe your hands.|Run to the fence.|He taught her this on the back lawn.
? What is the "small red dot"?|the ball|the scoreboard|the bowler's shirt|a light|A cricket ball grows bigger as it comes closer.
? How do we know Priya hit a six?|Pa raised both arms.|The scoreboard changed.|Her cousin cheered.|The bowler sat down.|Raising both arms is the signal for six, and he was celebrating.
? "The noise melted away" means that Priya|stopped noticing the crowd.|lost her hearing.|walked away from the crowd.|walked off the field.|She was so focused that she no longer heard it.
# science|Why the Moon Changes Shape
The Moon does not really change shape. It is always a ball of rock. What changes is how much of its sunlit side we can see.
The Moon has no light of its own. It shines because sunlight bounces off it. As the Moon travels around Earth, we see different amounts of the bright half. When we see all of it, we call it a full moon. When the bright half faces away from us, we call it a new moon, and the Moon is almost invisible.
The whole cycle takes about 29 and a half days. The word "month" comes from the word "moon".
? Why does the Moon shine?|Sunlight bounces off it.|It is on fire.|It makes its own light.|Earth lights it up at night.|The text says it has no light of its own.
? When is the Moon hardest to see?|at new moon|at full moon|in summer|every 29 minutes|The bright half faces away from us then.
? About how long is one full cycle?|a month|a day|a week|a year|It is about 29 and a half days.
? What common mistake does the text correct?|that the Moon changes shape|that the Moon is made of rock|that the Moon goes around Earth|that the Sun is bright|The first sentence corrects it.
? Why does the writer mention the word "month"?|to show a link with the Moon's cycle|to teach spelling|to teach us how to spell long words|to explain sunlight|A month is about one Moon cycle.
# text|Ban Plastic Straws at the Pool
Every weekend, our town pool gives out hundreds of plastic straws. Most are used for five minutes. Then they are thrown away, or they blow into the creek, where a straw can last for hundreds of years.
Paper straws cost only two cents more. Better still, most of us can drink without a straw at all!
Of course, some people with disabilities do need straws, so the kiosk should always keep some behind the counter. But handing one to everybody makes no sense. Let's put our creek first.
? What does the writer want the kiosk to do?|stop giving straws to everybody|close on weekends|sell more drinks|sell more drinks at the weekend|Straws would be kept only for those who need them.
? What is the effect of comparing "five minutes" with "hundreds of years"?|It shows how wasteful straws are.|It shows how strong the creek is.|It explains how straws are made.|It makes straws sound useful.|A very short use leaves very long-lasting rubbish.
? Who should still be able to get a straw?|people with disabilities who need one|people who pay extra|people who pay the kiosk two cents|people who swim|The writer says the kiosk should keep some for them.
? Which is a fact in this text that could be checked?|Paper straws cost two cents more.|It makes no sense.|We should put our creek first.|It is better to drink without one.|A price can be checked; the rest are opinions.
? What does "it" mean in "makes no sense"? It is about|handing everyone a straw.|cleaning up the creek.|the paper straw.|the counter.|The sentence says handing one to everybody makes no sense.
# story|The Substitute Goalie
"I've never played goalie in my life," said Hamish.
"Perfect," said Coach. "No bad habits."
The gloves were three sizes too big. In the first five minutes he let in two goals, one of which went straight between his boots. His ears burned.
At half-time, his little sister marched across the field and tied the gloves on with her hair ribbons, one pink and one purple. Nobody said a word. Hamish looked at the ribbons. Then he looked at the other team, who were grinning.
He did not let in another goal.
? What does Coach mean by "No bad habits"?|Hamish has nothing to unlearn.|Hamish is very polite.|Hamish is the best player.|Hamish practises often.|A beginner has not learnt to do it wrongly.
? "His ears burned" tells us Hamish was|embarrassed.|sunburnt.|tired and cold.|proud.|He had let in an easy goal.
? What problem did the ribbons solve?|The gloves were too big.|The gloves were dirty.|He had lost his boots.|His team had no colour.|They tied the loose gloves on.
? What probably made Hamish play better?|The other team's grins made him determined.|His sister took his place.|The other team went home at half-time.|The other team left.|He looked at them grinning and then let in no more goals.
? What happened just before Hamish's sister came?|He let in two goals.|He won the match.|Coach went home.|He tied his boots.|The goals were in the first half.
# science|Living Lights
Deep in the sea, where sunlight never reaches, many animals make their own light. This is called bioluminescence.
The anglerfish has a glowing lure that hangs in front of its mouth. Small fish swim closer to look, and that is the last thing they do. Some squid squirt a cloud of glowing liquid to confuse a hunter while they escape.
You do not have to dive to see living light. On some nights in Tasmania, tiny sea creatures make the waves sparkle blue when they are disturbed.
? What is bioluminescence?|light made by living things|sunlight under water|a type of squid|sunlight seen under water|Animals make their own light.
? How does the anglerfish use its light?|to attract food|to see in the dark|to find a mate|to scare hunters|Small fish swim closer and are eaten.
? "That is the last thing they do" means the small fish|are eaten.|fall asleep.|swim away.|start to glow.|They come close to the anglerfish's mouth.
? How are the squid and the anglerfish different?|The squid uses light to escape.|The squid has no light.|The squid lives on land.|The squid hunts with a lure.|One uses light to hunt, the other to get away.
? What makes the waves in Tasmania sparkle?|tiny sea creatures|lights on fishing boats|anglerfish|lamps on boats|The last sentence explains it.
''',
  4: r'''
# story|The Lighthouse Key
Grandfather never spoke about the lighthouse. If anyone mentioned it, he would find a sudden interest in his teacup.
So when Isla discovered the key taped beneath his desk drawer, long, rusted and cold as a fish, she knew exactly what it opened. She also knew she ought to put it back.
The path was steeper than it looked. Halfway up, she turned. Grandfather was standing at the gate below, not shouting, not waving. He simply took off his hat and began, slowly, to climb.
When he reached her he was breathing hard. "Forty years," he said, and held out his hand. Isla placed the key in it. He looked at it for a long moment and then, to her surprise, gave it back.
"You'd better do the door," he said. "My hands shake."
? "He would find a sudden interest in his teacup" suggests Grandfather was|avoiding the subject.|very thirsty.|proud of his teacup.|hard of hearing.|He looks at the cup so he does not have to talk.
? How did Isla feel about taking the key?|She knew it was not quite right.|She was angry.|She was bored.|She thought nobody owned it.|She knew she ought to put it back.
? What does "Forty years" most likely mean?|how long since he had been there|how old Isla's mother is|how long the climb takes|the age of the key's paint|He has kept away from the lighthouse all that time.
? Why might Grandfather's hands be shaking?|He is full of strong feelings.|He is cold from swimming.|The key is heavy.|He is angry with Isla.|Returning after so long is a big moment for him.
? Which words compare the key with something else?|cold as a fish|long, rusted|taped beneath his desk|for a long moment|It uses as to compare, so it is a simile.
# science|How Bees Talk
A honeybee that finds a good patch of flowers does not keep the news to itself. It flies home and dances.
If the flowers are close, the bee runs in small circles. If they are further away, it performs the "waggle dance", a figure-eight with a wiggling run through the middle. The direction of the wiggling run shows the other bees which way to fly, compared with the position of the Sun. The length of the run shows how far they must go: a longer waggle means a longer trip.
The scientist Karl von Frisch spent decades decoding these dances. Many people doubted him at first. In 1973 he shared a Nobel Prize for his work.
? What does a long waggle run tell the other bees?|The flowers are far away.|The flowers are close.|There is danger.|The hive is full.|A longer waggle means a longer trip.
? What do bees use to work out direction?|the position of the Sun|the smell of the hive|the colour of flowers|the wind|The dance direction is compared with the Sun.
? Which word could replace "decoding"?|working out|teaching|copying|copying down|He was finding out what the dances meant.
? Why is the Nobel Prize mentioned?|to show his work was accepted|to show bees are clever|to explain the dance|to explain how the dance works|People doubted him at first, but he was honoured later.
? What is the first paragraph's job?|to make the reader curious|to sum up the research|to list types of flowers|to describe a scientist|It ends with the surprising idea that bees dance.
# text|Should Homework Be Optional?
Imagine finishing school, only to start again at the kitchen table. For many children that is every single night.
Supporters say homework builds good habits. Perhaps it does. Yet children also need sleep, exercise and time with their families, and tired students learn less the next day.
I am not asking for homework to disappear. I am asking for choice. Those who enjoy it could carry on; those who need rest could rest. If a task is truly worthwhile, surely students will choose to do it.
? What is the writer's main argument?|Students should be able to choose.|Parents should do some of the homework.|Schools should start later.|Parents should do homework.|The writer asks for choice, not an end to homework.
? Why does the writer begin with "Imagine"?|to help the reader feel the problem|to begin a fairy tale|to describe a dream the writer once had|to give instructions|It puts the reader in the child's place.
? What does "Perhaps it does" show?|The writer admits the other side may have a point.|The writer has changed sides.|The writer has changed sides by the end.|The writer agrees completely.|It is polite doubt before the word Yet.
? Which reason does the writer give?|Tired students learn less.|Homework is expensive.|Teachers dislike marking.|Kitchen tables are small.|It is in the second paragraph.
? The word "surely" is used to|make the claim sound obvious.|show the writer is unsure.|introduce a fact.|ask a real question.|It presses the reader to agree.
# story|Eleven Minutes
The bus to camp left at seven. At eleven minutes to, Jordan was still in the driveway, staring at the open boot of the car.
"It'll be fun," said his mother, for the fourth time.
"I know," said Jordan, for the fourth time.
She did not say that he could stay home. She did not say that he was being silly. She reached into her pocket and pulled out a small, flat stone with a hole through it. "Your uncle took this on his first camp. He sent me a letter every day begging to come home. On the last day he hid so he wouldn't have to."
Jordan turned the stone over. Then he shut the boot himself.
? How does Jordan feel about camp?|worried|excited|angry|bored|He stares at the boot and repeats "I know".
? Why does his mother repeat herself?|She can tell he does not believe her.|She has forgotten what she said.|She is in a hurry.|She is talking to his uncle.|She is trying to reassure him.
? What is the point of the story about the uncle?|Fear can turn into enjoyment.|Letters home should always be true.|Letters are important.|Stones bring good luck.|He begged to leave but in the end wanted to stay.
? What does Jordan show by shutting the boot himself?|He has decided to go.|He is angry with his mother.|He wants to stay home.|The bus has left.|It means he is ready to leave.
? At what time does the story begin?|6:49 am|7:00 am|7:11 am|6:11 am|Eleven minutes to seven is 6:49.
# science|Fire and the Bush
To many people, fire is only an enemy. For some Australian plants it is also a signal.
The cones of many banksias stay tightly shut for years, sealed with resin. The heat of a fire melts the resin and the cones open. The seeds fall into soil that is rich with ash and, for once, full of sunlight.
Aboriginal and Torres Strait Islander peoples have long used small, cool fires to care for Country. These burns move slowly and clear dry leaves and grass, so there is less fuel for a dangerous fire in summer. Today, rangers in many parts of Australia work with Traditional Owners to bring this knowledge back.
? What opens many banksia cones?|the heat of fire|heavy rain|a season of heavy rain|strong wind|Heat melts the resin that seals them.
? Why is the time after a fire good for seeds?|The soil has ash and there is more sunlight.|There is more shade.|There is more shade to keep the soil cool and wet.|There are more animals.|The text lists both reasons.
? How do cool burns prevent big fires?|They remove dry leaves and grass.|They put water in the soil.|They melt resin.|They scare animals away.|There is less fuel left to burn.
? What does "fuel" mean here?|things that can burn|petrol|food for rangers|smoke|It means dry leaves and grass.
? What is the writer's main point?|Fire can be useful as well as harmful.|All fires should be put out.|Banksias are dangerous.|Rangers should plant more trees.|The first paragraph says it is not only an enemy.
''',
  5: r'''
# story|Flood Line
The water had left a brown line on the kitchen wall, as neat as if someone had drawn it with a ruler. Above it, the calendar still showed February. Below it, everything was the colour of mud.
"Well," said Mum brightly, "I always did hate that carpet."
Nobody laughed. Theo picked up a photo frame and wiped the glass with his sleeve. Underneath the dirt there was only more dirt.
Outside, a stranger in gumboots was already shovelling the driveway. Behind him came another, and then a woman with a tray of sandwiches. They did not introduce themselves. They simply began.
Mum watched from the doorway for a while. Then her shoulders, which had been square all morning, finally dropped, and she cried.
? Why does Mum joke about the carpet?|to keep everyone's spirits up|She finds the flood funny.|She wants a new house.|She dislikes Theo.|She speaks brightly even though it is hard.
? What does the photo frame suggest?|A memory has been lost.|Theo is a photographer.|The glass is strong.|The house is old.|There is only dirt where the picture was.
? Why does Mum cry at the end?|She can stop being strong because help has come.|She is angry with the strangers.|She has hurt her shoulders.|She is angry that strangers have come to the farm.|Her shoulders drop when others begin to help.
? "They simply began" emphasises that the helpers|did not wait to be asked.|were in a hurry to leave.|did not know what to do.|were being paid.|They worked without any fuss.
? What is the effect of the line being "as neat as if someone had drawn it"?|It contrasts with the mess below.|It shows Theo drew it.|It means the wall was clean.|It shows the flood was small.|A tidy line marks where the chaos starts.
# science|The Desert That Feeds a Forest
Each year, wind lifts millions of tonnes of dust from the Sahara Desert and carries it across the Atlantic Ocean. Some of it falls on the Amazon rainforest, about 5000 kilometres away.
This matters more than you might expect. Rain constantly washes nutrients out of Amazon soil, and one of them, phosphorus, is essential for plant growth. Much of the Saharan dust comes from an ancient lake bed in Chad, where the remains of tiny organisms have left the ground rich in phosphorus. Researchers using satellites estimated that the amount arriving is close to the amount the rain washes away.
A barren desert, in other words, helps to keep the world's largest rainforest alive.
? What does phosphorus do for the rainforest?|helps plants grow|makes it rain|keeps insects away|cools the air|The text calls it essential for plant growth.
? Why is dust from Chad rich in phosphorus?|It contains remains of tiny organisms.|It is washed by rain.|It is mixed with sea salt.|It has been washed by heavy rain for years.|An ancient lake bed holds them.
? How did researchers estimate the amount of dust?|with satellites|by counting trees|by crossing the ocean|by digging in Chad|The text says they used satellites.
? What makes the last sentence surprising?|A lifeless place supports a place full of life.|Deserts are hot.|Rainforests are wet.|Dust is much heavier than it seems to be.|It contrasts barren with alive.
? What is the purpose of "This matters more than you might expect"?|to signal that an important explanation follows|to give an opinion about deserts|to give the writer's own opinion about deserts|to correct a mistake|It leads into why the dust is important.
# text|In Defence of Boredom
We treat boredom like a leaking tap: something to be fixed at once. A spare minute at the bus stop, and out comes the phone.
Yet some psychologists suggest an idle mind is a busy one. In one British study, people who first did a dull task, copying numbers from a phone book, later came up with more creative uses for a plastic cup than people who had skipped it. Left with nothing to do, the mind wanders, and wandering is how it stumbles on new ideas.
This is no reason to make lessons dull. It is, however, a reason to leave some gaps in the day unfilled. Next time you are bored, try doing nothing about it.
? The comparison with "a leaking tap" suggests people see boredom as|a fault to repair quickly.|a way to save water.|something enjoyable.|something to be enjoyed every day.|Something to be fixed at once.
? What did the dull task seem to do?|It improved creative thinking.|It made people angry.|It taught them numbers.|It made people angry and tired.|They thought of more uses for a cup.
? What view does the writer reject in the last paragraph?|that lessons should be made dull|that boredom exists|that phones are useful|that phones are useful in lessons|This is no reason to make lessons dull.
? How is "an idle mind is a busy one" best described?|It seems to contradict itself but makes a point.|It is a mistake.|It is a direct quotation from a famous scientist.|It is a direct quotation.|It is a paradox: resting lets ideas come.
? What does the writer advise?|leaving some free time unfilled|copying phone books|throwing away phones|working harder in your free time|Leave some gaps in the day unfilled.
# story|The Translator
At the bank, it was Linh who did the talking. She was eleven.
"My mother would like to know why the fee has changed," she said, and the man behind the glass leaned down and answered her slowly, as if she were the one who did not understand.
Her mother spoke four languages. In Hue she had taught chemistry. Here she stood with her handbag held in front of her like a shield.
"What did he say?" she asked.
He had said it was all in the letter, dear. Linh considered this.
"He said he's sorry," she told her mother in Vietnamese, "and that he will fix it." Then she turned back to the glass and, in her most excellent English, explained to him exactly how.
? Why does Linh do the talking?|Her mother is not confident in English.|Her mother is shy about money.|Her mother does not want to pay the fee.|Her mother cannot hear.|She translates for her mother.
? "Like a shield" suggests that Linh's mother feels|she needs protection.|ready to fight.|very strong.|proud of her bag.|She holds the bag in front of herself defensively.
? Why does the writer say she taught chemistry?|to show she is more capable than she is treated|to explain the bank fee|to show she is old|to explain why the bank has changed its fee|The man's manner does not match who she is.
? Why does Linh change what the man said?|to protect her mother's dignity|She misunderstood him.|to make the man behind the glass laugh|She forgot the words.|His reply was dismissive, so she softens it.
? What does the ending show about Linh?|She will insist the problem is fixed.|She is afraid of the man and wants to leave.|She is afraid of the man.|She wants to go home.|She explains to him exactly how to fix it.
# text|Leave the Leaves
Every autumn, a noise like an angry wasp fills our street: the leaf blower. For an hour it shifts leaves from one place to another, burning fuel to do what a rake does silently.
But here is a more radical thought. Why move them at all? Left alone, leaves break down and feed the soil. They shelter beetles, skinks and spiders, which in turn feed birds. They keep moisture in the ground through dry months. We blow away this free gift, then drive to a shop to buy mulch.
I accept that a slippery footpath is a hazard and should be cleared. The garden bed is another matter. Put the blower down. Let the leaves lie.
? What does the comparison with "an angry wasp" suggest?|The noise is unpleasant.|The street has insects.|The blower stings.|The machine is small.|It makes the sound seem irritating.
? What is odd about buying mulch, according to the writer?|People throw away leaves that do the same job.|Shops do not sell enough mulch for every garden.|Mulch harms birds.|Shops sell too little.|They blow away a free gift, then pay for it.
? Which concession does the writer make?|Footpaths should be cleared.|Leaf blowers are useful.|Rakes are too slow.|Leaves are untidy.|A slippery path is a hazard.
? What is the effect of the short sentences at the end?|They sound like firm instructions.|They show the writer is unsure.|They describe a scene.|They add extra facts.|Each one tells the reader what to do.
? What does "radical" mean here?|very different from the usual|scientific|dangerous to other people|old-fashioned|It is a bold idea: do nothing.
''',
  6: r'''
# story|The Understudy
For eleven weeks Omar had known every line of a part he would never play. He mouthed the words in the wings while Callum strode about under the lights, forgetting half of them.
Then, on opening night, Callum sneezed. By six o'clock he had no voice at all.
"You're on," said the director, not quite managing to hide her alarm.
Omar had imagined this moment so often that it felt second-hand. In his imagination, though, his hands had not been wet, and there had been no enormous, breathing dark where the audience should be.
He stepped forward. The first line, faithful as a dog, was waiting for him. So was the second.
Somewhere in the third row, a croaky whisper was following along, word for word.
? What does "not quite managing to hide her alarm" suggest?|The director doubted Omar.|The director was ill.|The theatre was on fire.|The director was pleased.|She is worried about how he will do.
? Why does the moment feel "second-hand"?|He had pictured it many times already.|Callum had worn the costume.|It was borrowed from a book.|Callum had already performed it for him.|He had imagined it so often that it was not new.
? What is "faithful as a dog" describing?|a line he can rely on|a dog that waits for him|the director|the audience|The words came when he needed them.
? Who is most likely whispering in the third row?|Callum|the director|Omar's mother|a critic|He lost his voice, so it is croaky, and he knows the part.
? What does the whisper suggest about Callum?|He is supporting Omar.|He wants to ruin the play.|He has forgotten the part.|He has left the theatre.|He follows along even though he lost his chance.
# science|Immune to the Obvious
In 1982 most doctors were certain that stomach ulcers were caused by stress and spicy food. Two Australians, Barry Marshall and Robin Warren, suspected a spiral-shaped bacterium instead. Few took them seriously; bacteria, everyone knew, could not survive in stomach acid.
Unable to convince his critics, Marshall took a drastic step in 1984. He drank a broth of the bacteria himself. Within days he was ill, and tests showed inflammation in his stomach. Antibiotics cleared it up.
Even then, opinion shifted slowly. But the evidence kept mounting, and ulcers that once meant a lifetime of treatment can now often be cured within weeks. In 2005 the pair received the Nobel Prize. What "everyone knew" had been wrong.
? Why did few people believe Marshall and Warren?|They thought bacteria could not live in stomach acid.|They thought ulcers did not exist.|The scientists were too young.|They thought the two scientists had made up their results.|The text says everyone knew this.
? Which word is closest in meaning to "drastic"?|extreme|careful|secret|pointless|Drinking bacteria is a very bold thing to do.
? What did Marshall's experiment show?|The bacteria could cause stomach disease.|Stress causes ulcers.|Antibiotics are dangerous.|Spicy food makes stomach ulcers much worse.|He became ill after drinking them.
? What is the effect of repeating "everyone knew" in quotation marks at the end?|It mocks the false certainty.|It quotes a famous doctor.|It shows the writer agrees.|It introduces a new idea.|The marks show that the belief was mistaken.
? What is the main message of this text?|Widely held beliefs should be tested.|Doctors are often careless.|Nobel Prizes take too long.|Doctors are often careless with their patients.|A certain belief was overturned by evidence.
# text|Zoos: Ark or Prison?
Critics picture zoos as prisons with gift shops. It is an effective image, and for some zoos, a fair one. But it leaves out the orange-bellied parrot.
By 2016 fewer than twenty of these birds were known to be left in the wild. Today, birds bred in captivity are released each year, and without them the species would very likely be gone. The same can be said of other animals whose habitats we have ruined.
That does not excuse concrete pens or bored elephants. A zoo that exists only to entertain has no defence. The question, then, is not whether zoos should exist, but what they are for.
? What does the writer mean by "It leaves out the orange-bellied parrot"?|The image ignores the good some zoos do.|The parrot escaped.|Zoos do not keep birds.|The parrot is missing from the shop.|The parrot is an example of conservation.
? Which kind of zoo does the writer criticise?|one that only entertains|one that breeds parrots|one that is small|one with scientists|Such a zoo has no defence.
? How does the writer treat the critics?|admits they are partly right|agrees with everything they say|insults them|agrees with everything|For some zoos the image is a fair one.
? What does "Ark" suggest in the title?|a place that rescues animals|a boat ride|a very old wooden building|a very old building|It refers to a ship that saved animals from a flood.
? What does the last sentence do?|changes the question being asked|answers every criticism|introduces a new animal|answers every one of the criticisms|It moves from whether to what for.
# story|Low Water
In the ninth year of the drought, the old town came back.
First it was the church spire, poking out of the dam like a finger testing the wind. Then roofs. By February you could walk down the main street, if you did not mind the smell, and people did. They drove from everywhere to photograph it.
Mrs Adeyemi did not take photographs. She walked past the visitors, past the bakery and the school, and stopped at a rectangle of stones no different from any other. She stood inside it. She put out her hand at the height of a door handle, and turned it.
"Mum used to say, wipe your feet," she remarked to nobody.
In March it rained, and everyone was glad. Nearly everyone.
? Why does the town reappear?|The water in the dam has dropped.|Heavy rain has washed the mud away.|The visitors dug it up.|A flood washed it out.|The drought lowered the water.
? What is the rectangle of stones?|what is left of her childhood home|the bakery where she once worked|the bakery|a garden bed|She turns an unseen door handle and remembers her mother.
? How is Mrs Adeyemi different from the visitors?|The place is personal to her.|She dislikes walking.|She has a better camera.|She has never been there.|They take photographs; she remembers.
? What does "Nearly everyone" imply?|Mrs Adeyemi is sad to lose the town again.|Some people dislike getting wet.|The farmers were unhappy because the rain was too light.|The farmers were unhappy.|The rain will cover her home once more.
? The spire "like a finger testing the wind" is an example of|a simile that brings the town to life.|a metaphor that shows the anger of the town.|a fact about churches.|a metaphor for anger.|It compares using like and makes the spire seem human.
# text|A Good Loser
We tell children that winning isn't everything, then hang the winners' names on the wall in gold.
I am not arguing for prizes all round. Children see through those faster than adults do. I am arguing that losing deserves some teaching of its own. We coach the serve, the sprint and the spelling. Who coaches the walk back to the bench?
It is a skill like any other. It means looking at a result without flinching, finding the useful part and discarding the rest. Those who master it have an advantage no trophy can match: they are willing to try things they might fail at.
? What contradiction does the first sentence point out?|We say winning isn't everything but celebrate only winners.|We say children should not play sport.|We think gold is valuable.|We say children should play sport but do not let them join in.|Our words and actions do not agree.
? What does "the walk back to the bench" stand for?|dealing with defeat|physical fitness|being a substitute|good manners to coaches|It is what happens after you lose or are out.
? What does the writer think of giving everyone a prize?|It does not fool children.|It is the best solution.|It is too expensive.|It should be compulsory.|Children see through those quickly.
? What advantage do good losers have?|They dare to attempt hard things.|They win more trophies.|They train less than other people.|They are never upset.|They are willing to try things they might fail at.
? What is the purpose of the question "Who coaches the walk back to the bench?"|to show that something is being neglected|to ask for a volunteer|to criticise a coach|to ask for someone who will clean the shelf|The implied answer is nobody.
''',
  7: r'''
# story|What the Tide Keeps
My grandmother collected apologies. She kept them in a biscuit tin: letters mostly, a postcard, a napkin with one word on it.
"People think saying sorry is the end of something," she told me. "It's a receipt. It proves a thing was paid for."
After the funeral I found the tin on top of her wardrobe. I read them all, sitting on the floor with my good shoes off. Old quarrels, faded to the colour of tea. And at the bottom, an envelope in her own handwriting, sealed, stamped and addressed to a woman in Fremantle. It had never been posted.
I turned it over twice. Then I put my shoes back on.
? What does the grandmother's word "receipt" suggest?|An apology is proof that a debt was settled.|Apologies are worthless.|She worked in a shop.|She was owed a large sum of money by a shop.|She says it proves a thing was paid for.
? What is significant about the last envelope?|It holds an apology she never gave.|It is the oldest letter.|It was written by a stranger.|It is empty.|It is in her writing and was never posted.
? What does the final sentence imply?|The narrator is going to deliver the letter.|The narrator is cold.|The narrator will forget the letter.|The narrator is angry.|Putting shoes on suggests setting out to finish the task.
? "Faded to the colour of tea" suggests the quarrels|no longer matter much.|were about drinks.|are still fierce.|were hidden.|Time has made them weaker, like old paper.
? What contrast lies at the heart of the story?|She valued apologies but failed to give one.|She was rich but lived simply.|She loved letters but hated stamps.|She loved receiving letters but hated paying for stamps.|The unsent letter goes against what she taught.
# science|The Trouble with Averages
In the 1950s the United States Air Force had a problem: pilots kept losing control of their planes. Engineers suspected the cockpit, which had been built to fit the average pilot of 1926. Perhaps pilots had grown.
A young researcher, Gilbert Daniels, measured more than 4000 of them on ten dimensions, including height, chest and arm length. He then asked how many were close to average on all ten. His colleagues expected most would be. The answer was none.
There was no such thing as an average pilot. A cockpit designed for him was designed for nobody. The Air Force changed course and demanded parts that could be adjusted: seats, pedals, helmet straps. The adjustable seat in a family car follows the same idea.
? What did engineers first suspect?|Pilots' bodies had changed since 1926.|Pilots were poorly trained.|Pilots had not been properly trained since 1926.|The seats were too soft.|They thought the average might be out of date.
? What did Daniels discover?|No pilot was average on every measure.|Most pilots were average.|Pilots had become shorter since the 1920s.|Only ten pilots were average.|The answer to his question was none.
? What does "changed course" mean here?|took a different approach|turned the planes around|opened a new school|moved the airport|It is used figuratively for a new policy.
? Why does the writer mention a family car?|to show the idea still affects everyday life|to show that cars are now safer than aeroplanes|to advertise a car|to show cars are safer|The reader can connect it with something familiar.
? Which statement best sums up the text?|Designing for the average can suit nobody.|Averages are always wrong.|Pilots should be the same size.|Measuring people is a waste of time.|The cockpit for the average pilot fitted no one.
# text|The Myth of the Digital Native
It is flattering to be told you were born knowing something. Perhaps that is why the phrase "digital native" has survived so long. Young people, it claims, understand technology by instinct, as fish understand water.
The evidence is less kind. When researchers at Stanford University asked thousands of students to judge online information, more than 80 per cent of the middle schoolers mistook an advertisement labelled "sponsored content" for a news story. Being able to swipe is not the same as being able to think.
Fish, after all, have no idea that they are wet. If we want young people to question what they see on a screen, we must teach them, and stop congratulating them on a talent they do not have.
? What is the writer's view of the term "digital native"?|It is misleading.|It is accurate.|It is too modern.|It is scientific.|The evidence does not support it.
? How does the writer reuse the image of the fish?|to turn the original comparison against itself|to show that most students are able to swim well|to show students can swim|to praise young people|Fish are in water but do not understand it.
? What did the Stanford research show?|Many students could not spot an advertisement.|Students read more news than their parents do.|Students dislike advertising.|Most students can write code.|Over 80 per cent mistook it for news.
? The tone of "It is flattering to be told" is|gently mocking.|deeply sorrowful.|admiring.|sorrowful.|The writer hints that flattery hides the truth.
? What does the writer want to happen?|Young people should be taught to question sources.|Screens should be banned.|Young people should spend less time looking at screens.|Students should swipe less.|The final sentence says we must teach them.
# science|The Placebo Puzzle
Give a person a sugar pill, tell them it is a painkiller, and there is a fair chance their pain will ease. This is the placebo effect, and for a long time it was treated as a nuisance: a kind of static that had to be filtered out before a real drug could be judged.
Researchers have since found that the static has a pattern. Two pills tend to work better than one. Injections tend to beat pills. Stranger still, in some trials patients improved even when they were told outright that the pills contained nothing.
None of this means illness is imaginary, or that sugar can cure infections. Placebos change how symptoms such as pain and nausea are felt, not the disease beneath. But they suggest that the ritual of being cared for is, in a modest way, medicine.
? How was the placebo effect first regarded?|as an obstacle to testing drugs|as a miracle cure|as a type of infection|as a miracle cure for most infections|It was a nuisance to be filtered out.
? The metaphor of "static" compares the placebo effect with|unwanted noise.|electricity in the body.|a loud argument.|a broken pill.|Static hides the signal you want to hear.
? Which finding does the writer call "stranger still"?|People improved even when they knew the pill was empty.|People improved only when they believed the pill was a real drug.|Injections beat pills.|Sugar tastes sweet.|It goes against the idea that belief is needed.
? What does the last paragraph guard against?|overstating what placebos can do|the use of injections|the use of injections in hospitals|testing new drugs|It says they do not cure disease.
? What does the final sentence suggest?|Being cared for has a real, limited benefit.|Rituals are a waste of time.|Doctors should stop using drugs.|Doctors should replace most drugs with rituals.|The ritual is, in a modest way, medicine.
# text|Beige Cities
Stand in a new suburb anywhere in the country and try to say where you are. The same grey roofs, the same feature stone, the same café with the same hanging bulbs. Developers call this meeting demand. I call it giving up.
Old towns are not beautiful because people then had better taste. They are beautiful because builders were stuck with what was near: bluestone in Melbourne, sandstone in Sydney, timber on stilts in Queensland, where the breeze had to do the work of an air conditioner. Limits made them particular.
We cannot return to horse carts, nor should we want to. But we might ask of each new street a simple question. Could this be anywhere? If the answer is yes, it is nowhere yet.
? What is the writer's main complaint?|New suburbs all look alike.|Old towns are ugly.|Houses cost too much.|Cafés are too crowded.|You cannot tell where you are.
? According to the writer, why do old towns have character?|Builders had to use local materials.|People had better taste.|They were planned by artists.|They were cheap.|Limits made them particular.
? Why were Queensland houses built on stilts?|to let the breeze cool them|to look impressive|to make them look more impressive|to avoid horse carts|The breeze did the work of an air conditioner.
? What does "Developers call this meeting demand. I call it giving up." show?|the writer's rejection of the developers' excuse|agreement with developers|confusion about demand|the writer's agreement with what the developers say|The second sentence flatly contradicts the first.
? What does "it is nowhere yet" mean?|It has no identity of its own.|It has not been built.|It is too far away to visit.|It is not on a map.|A place that could be anywhere is not yet a real place.
''',
  8: r'''
# story|Inventory
The house was to be sold by Friday, and so Ruth went from room to room with a clipboard, being sensible.
One piano, upright, out of tune. She did not write that it had been out of tune since the summer Daniel learned a single waltz and inflicted it on them nightly. One dining table, scratched. One mirror, large. She avoided the mirror.
In the hall she stopped at the doorframe, where a ladder of pencil marks climbed the paint. D. aged 6. D. aged 9. D. aged 11. Above that there was only paint.
She stood for some time with the pen touching the paper.
Fixtures, she wrote at last. Not included in sale.
? What does "being sensible" suggest about Ruth?|She is holding back her feelings.|She is excited about starting again.|She is excited to move.|She is wasting time.|Listing objects lets her avoid emotion.
? What do the pencil marks imply?|Daniel did not grow up.|Daniel was very tall.|The paint was cheap.|Ruth liked ladders.|The marks stop at eleven and only paint remains above.
? What is the effect of leaving things out of the list?|It reveals what she cannot bring herself to say.|It shows she is careless.|It speeds up the plot.|It shows that she is careless with important papers.|The narrator tells us what she did not write.
? What does Ruth decide in the final line?|to keep the doorframe|to cancel the sale|to repaint the hall|to sell the piano|She marks it as not included in the sale.
? The word "inflicted" adds a note of|fond humour.|cruelty.|fear.|formality.|She teases the memory of the endless waltz.
# science|The Map That Lied
Most maps on classroom walls are based on a projection devised by Gerardus Mercator in 1569. It was a masterpiece of usefulness: a sailor could draw a straight line between two ports and follow a constant compass bearing. That convenience came at a price. A globe cannot be flattened without distortion, and Mercator chose to preserve angles at the expense of area. The nearer a place lies to the poles, the larger it swells.
Hence Greenland appears to rival Africa, though Africa is about fourteen times its size.
Some critics accuse the map of flattering Europe. Whether or not that was ever intended, the lesson is broader. Every map is an argument about what matters. The honest ones tell you what they have sacrificed.
? Why was the projection useful to sailors?|Straight lines gave constant bearings.|It showed true areas.|It showed the true areas of all countries.|It showed ocean depth.|They could follow one compass bearing.
? What was sacrificed in Mercator's projection?|accurate area|accurate angles|compass bearings|the names of ports|Angles were kept at the expense of area.
? Why does the writer compare Greenland with Africa?|to give a striking example of distortion|to describe their climates|to show Greenland is important|to show that Greenland is an important country|They look similar on the map but are not.
? "Every map is an argument about what matters" suggests that maps|reflect choices made by their makers.|cause disagreements.|should not be used in schools.|should not be used.|Something must be kept and something given up.
? How does the writer treat the claim about flattering Europe?|sets it aside without judging it|supports it strongly with new evidence|ridicules it|supports it strongly|Whether or not that was intended, the writer moves on.
# text|On Being Certain
Certainty is a pleasant sensation, and like most pleasant sensations it is a poor guide to what is good for us. We feel certain of a face in a crowd, an old memory, a lost argument, and we feel exactly the same whether we are right or wrong.
That is the difficulty. Error does not announce itself; from the inside, being wrong feels identical to being right. The person who has never changed their mind has not been fortunate enough to be always correct. They have merely stopped checking.
None of this is a case for having no opinions. It is a case for holding them as a good carpenter holds a chisel: firmly enough to work, loosely enough to adjust.
? What does the writer say about being wrong?|It feels the same as being right.|It is always painful.|It never happens to experts.|It is easy to notice.|Error does not announce itself.
? What does the writer imply about people who never change their minds?|They do not test their beliefs.|They are usually right.|They are lucky.|They are good carpenters.|They have merely stopped checking.
? What is the purpose of the chisel comparison?|to show opinions need both strength and flexibility|to argue that it is safer to hold no opinions at all|to suggest opinions are dangerous|to argue against holding opinions|Firm enough to work, loose enough to adjust.
? What does the last paragraph do?|prevents a likely misunderstanding|introduces new evidence|introduces new evidence for the claim|tells a personal story|It makes clear the writer is not against opinions.
? Which word best describes the tone?|reflective|outraged|comic|desperate|The writer calmly thinks an idea through.
# science|The Tragedy That Wasn't
In 1968 the ecologist Garrett Hardin described a pasture open to all. Each herder, reasoning sensibly, adds one more animal; each gains the whole benefit but bears only a fraction of the cost. The pasture is ruined. Shared resources, Hardin concluded, are doomed unless they are owned or policed.
The logic is elegant. It is also, as a description of real people, incomplete. Elinor Ostrom spent her career examining places where the disaster had not occurred: Swiss meadows, Japanese forests, Spanish irrigation canals, some shared successfully for centuries. The users had talked to one another. They had set limits, watched for cheats, and punished them gently at first.
Ostrom did not prove that commons never fail; plenty do. She proved that failure is not a law of nature. In 2009 she became the first woman to win the Nobel prize in economics.
? What did Hardin argue?|Shared resources will be ruined without ownership or control.|Herders will always find a way to cooperate if they are left alone.|Pastures should be larger.|People always cooperate.|He concluded that they were doomed.
? Why does each herder add an animal?|The gain is personal but the cost is shared.|The pasture improves when more animals are added.|The law requires it.|The pasture is improving.|Each gains the whole benefit but bears a fraction of the cost.
? How did Ostrom challenge Hardin?|by studying real cases where sharing worked|by finding an error in his sums|by denying that any shared pasture ever fails|by denying that commons ever fail|She examined places that had lasted for centuries.
? Why does the writer say "plenty do"?|to avoid overstating Ostrom's conclusion|to support Hardin fully|to count the failures|to show that Hardin had been right all along|It admits that some commons do fail.
? "The logic is elegant. It is also ... incomplete." The writer's attitude to Hardin's theory is|respectful but critical.|scornful and unfair.|wholly admiring.|indifferent.|It praises the reasoning, then notes what is missing.
# text|Against the Bucket List
There is something faintly accountant-like about the bucket list. Life's wonders are itemised, scheduled and struck through. Machu Picchu: done. Northern lights: done. The verb is telling. We do not say we did a friendship.
Its defenders will reply that a list at least gets people off the sofa, and so it does. My quarrel is not with going. It is with the notion that a life is a collection, and that the fullest one belongs to whoever has the most stamps.
The experiences that alter us are seldom the ones we put in for. They arrive sideways: a wrong turn, a missed train, a conversation we were too tired to avoid. No one has ever written these down in advance. That is rather the point of them.
? What does "accountant-like" imply about bucket lists?|They reduce experience to items to tick off.|They are written by experts who have never travelled.|They cost a lot of money.|They are written by experts.|Wonders are itemised and struck through.
? Why does the writer comment on the verb "done"?|It treats experiences as tasks.|It is grammatically wrong.|It is too formal.|It shows excitement.|We would never say we did a friendship.
? How does the writer respond to the list's defenders?|by granting their point but shifting the argument|by changing the subject from travel to trains|by changing the subject to trains|by agreeing completely|And so it does, but my quarrel is not with going.
? What kind of experience does the writer value most?|unplanned ones|expensive ones|famous places|solitary ones|They arrive sideways.
? What is "the point of them" in the last sentence?|that they cannot be planned|that they are written down|that they are tiring|that they are short|No one has ever written these down in advance.
''',
};

/// name, length cm, weight g, home, food, fact (checked, rounded figures)
const _creatures = [
  (
    'numbat',
    25,
    500,
    'woodland',
    'termites',
    'It is active in the day, unlike most marsupials.'
  ),
  (
    'quokka',
    50,
    3500,
    'scrub',
    'leaves and grasses',
    'Most live on Rottnest Island.'
  ),
  (
    'platypus',
    50,
    1500,
    'rivers and creeks',
    'insects, worms and yabbies',
    'It is a mammal that lays eggs.'
  ),
  (
    'koala',
    75,
    9000,
    'eucalypt forest',
    'gum leaves',
    'It can sleep for up to 20 hours a day.'
  ),
  (
    'echidna',
    40,
    4500,
    'forest and desert',
    'ants and termites',
    'It catches insects with a long, sticky tongue.'
  ),
  (
    'common wombat',
    100,
    26000,
    'forest burrows',
    'grasses and roots',
    'Its droppings are shaped like cubes.'
  ),
  (
    'greater glider',
    40,
    1300,
    'tall eucalypt forest',
    'gum leaves',
    'It can glide up to 100 metres.'
  ),
  (
    'Tasmanian devil',
    65,
    8000,
    'forest and scrub',
    'meat and bones',
    'Its jaws can crush bone.'
  ),
];

String _kilos(int g) =>
    g < 1000 ? '$g g' : '${(g / 1000).toString().replaceAll('.0', '')} kg';

/// A fact file on two animals picked at random, so its answers change.
Item _factFile(Random r) {
  final all = [..._creatures]..shuffle(r);
  final a = all[0];
  final b = all.firstWhere(
      (c) => c.$2 != a.$2 && c.$3 != a.$3 && c.$5 != a.$5 && c.$4 != a.$4);
  final others = all.where((c) => c != a && c != b).toList();
  String card((String, int, int, String, String, String) c) =>
      '${c.$1[0].toUpperCase()}${c.$1.substring(1)}\nBody length: about ${c.$2} cm\n'
      'Weight: about ${_kilos(c.$3)}\nHome: ${c.$4}\nFood: ${c.$5}\n${c.$6}';
  final page = 'Animal fact file\n\n${card(a)}\n\n${card(b)}\n\n';
  switch (r.nextInt(4)) {
    case 0:
      final foods = {a.$5, b.$5, for (final o in others) o.$5}..remove(a.$5);
      return (
        text: '${page}What does the ${a.$1} eat?',
        right: a.$5,
        wrong: foods.take(3).toList(),
        why: 'Look beside Food on the ${a.$1} card.',
      );
    case 1:
      final gap = (a.$2 - b.$2).abs();
      return (
        text: '${page}About how much longer is one animal than the other?',
        right: '$gap cm',
        wrong: ['${gap + 10} cm', '${a.$2 + b.$2} cm', '${gap + 5} cm'],
        why: '${max(a.$2, b.$2)} − ${min(a.$2, b.$2)} = $gap.',
      );
    case 2:
      final heavy = a.$3 > b.$3 ? a : b, light = heavy == a ? b : a;
      return (
        text: '${page}Which statement is true?',
        right: 'The ${heavy.$1} weighs more than the ${light.$1}.',
        wrong: [
          'The ${light.$1} weighs more than the ${heavy.$1}.',
          'Both animals weigh the same.',
          'The ${light.$1} weighs ${_kilos(heavy.$3)}.',
        ],
        why: '${_kilos(heavy.$3)} is more than ${_kilos(light.$3)}.',
      );
    default:
      return (
        text: '${page}What is this text for?',
        right: 'to give facts about animals',
        wrong: [
          'to tell a funny story',
          'to persuade people to buy a pet',
          'to explain how to draw animals',
        ],
        why: 'It lists facts under headings.',
      );
  }
}

const _names = ['Mia', 'Noah', 'Zara', 'Kai', 'Ruby', 'Omar', 'Isla', 'Theo'];

/// A notice with a random day, time and price, read for detail and purpose.
Item _notice(int level, Random r) {
  T pick<T>(List<T> l) => l[r.nextInt(l.length)];
  const days = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday'
  ];
  final (event, bring, reason) = pick([
    ('Kite Day', 'a hat and water', 'to raise money for new library books'),
    (
      'Beach Clean-Up',
      'gloves and a bucket',
      'to protect turtles and seabirds'
    ),
    (
      'Star Night',
      'a torch and a warm coat',
      'to see Saturn through a telescope'
    ),
    (
      'Repair Cafe',
      'something that is broken',
      'to fix things and not throw them away'
    ),
    (
      'Tree Planting',
      'boots and a small spade',
      'to give native birds new homes'
    ),
    ('Chess Open', 'a pencil and a snack', 'to choose the town team'),
  ]);
  final day = pick(days), start = 1 + r.nextInt(5), long = 2 + r.nextInt(2);
  final adult = 6 + 2 * r.nextInt(5), child = adult ~/ 2;
  final organiser = pick(_names), kids = 2 + r.nextInt(3);
  final page =
      '$event\n\nJoin us this $day from $start pm to ${start + long} pm '
      'at the oval. We are doing this $reason.\n'
      'Adults \$$adult, children \$$child. Under 5s are free.\n'
      'Please bring $bring. If it rains, we will meet in the hall.\n'
      'Questions? Ask $organiser at the front desk.\n\n';
  switch (r.nextInt(level < 3 ? 4 : 6)) {
    case 0:
      return (
        text: '${page}What should people bring?',
        right: bring,
        wrong: ['a cake to share', 'their own chair', 'a signed form'],
        why: 'The notice says please bring $bring.',
      );
    case 1:
      return (
        text: '${page}What happens if it rains?',
        right: 'It moves to the hall.',
        wrong: [
          'It is cancelled.',
          'It is held next week.',
          'It starts later.'
        ],
        why: 'If it rains, they will meet in the hall.',
      );
    case 2:
      final other = [...days]
        ..remove(day)
        ..shuffle(r);
      return (
        text: '${page}Which day is it on?',
        right: day,
        wrong: other.take(3).toList(),
        why: 'Join us this $day.',
      );
    case 3:
      return (
        text: '${page}Why is the event being held?',
        right: reason,
        wrong: [
          'to welcome a new teacher',
          'to sell old furniture',
          'to practise for a concert'
        ],
        why: 'The notice gives the reason in the first paragraph.',
      );
    case 4:
      final total = adult + kids * child;
      return (
        text: '${page}What would one adult and $kids children aged 8 pay?',
        right: '\$$total',
        wrong: [
          '\$${adult + child}',
          '\$${total + child}',
          '\$${total + adult}'
        ],
        why:
            '\$$adult + $kids × \$$child = \$$total. Eight-year-olds are not free.',
      );
    default:
      return (
        text: '${page}Who would be the best person to ask about the event?',
        right: organiser,
        wrong: _names.where((n) => n != organiser).take(3).toList(),
        why: 'The last line says to ask $organiser.',
      );
  }
}

typedef _Text = ({String kind, String body, List<List<String>> questions});

final Map<int, List<_Text>> _parsed = {
  for (final e in _texts.entries)
    e.key: [
      for (final block in [
        e.value,
        for (final more in [
          primaryTexts,
          morePrimaryTexts,
          seniorTexts,
          moreSeniorTexts,
          australianTexts,
          reefTexts,
          outbackTexts,
          snowTexts,
          rainforestTexts,
        ])
          more[e.key] ?? ''
      ].join().split(RegExp(r'^# ', multiLine: true)))
        if (block.trim().isNotEmpty) _parse(block),
      ...packTexts(e.key),
    ],
};

_Text _parse(String block) {
  final lines = block.trim().split('\n');
  final [kind, title] = lines.first.split('|');
  final questions = [
    for (final l in lines.skip(1))
      if (l.startsWith('? ')) l.substring(2).split('|'),
  ];
  final read = lines.skip(1).where((l) => !l.startsWith('? ')).toList();
  // Paragraphs get a gap; the short lines of a poem or list stay together.
  final prose = read.any((l) => l.length > 120);
  final body = read.join(prose ? '\n\n' : '\n');
  return (kind: kind, body: '$title\n\n$body', questions: questions);
}

/// The written texts at a level, each as its questions in order, so a child
/// reads once. [kind] is `story`, `science`, `text` or a place; null means any.
List<List<Item>> readingSets(int level, {String? kind}) => [
      for (final t in _parsed[level]!)
        if (kind == null || t.kind == kind)
          [
            for (final q in t.questions)
              (
                text: '${t.body}\n\n${q[0]}',
                right: q[1],
                wrong: q.sublist(2, 5),
                why: q[5],
              ),
          ],
    ];

/// Words from the sentences that answer a question, by the question's whole
/// text, for the texts that carry them.
final Map<String, List<String>> markedEvidence = {
  for (final t in _parsed.values.expand((texts) => texts))
    for (final q in t.questions)
      if (q.length > 6) '${t.body}\n\n${q[0]}': q.sublist(6),
};

Item _one(int level, Random r, String? kind) {
  final sets = readingSets(level, kind: kind);
  final set = sets[r.nextInt(sets.length)];
  return set[r.nextInt(set.length)];
}

/// Reading topics for levels 1 to 8.
final readingTopics = <String, Item Function(int level, Random r)>{
  'reading': (level, r) => level <= 4 && r.nextInt(3) == 0
      ? _notice(level, r)
      : _one(level, r, null),
  'story': (level, r) => _one(level, r, 'story'),
  'science': (level, r) => level <= 4 && r.nextInt(3) == 0
      ? _factFile(r)
      : _one(level, r, 'science'),
};
