# BrightBound Adventures - Systematic Changelog

This document tracks the production improvements made during the Codex audit and enhancement pass. It is intentionally implementation-focused so future work can continue from a clear baseline.

## 2026-12-27 - Playing without the internet

**Download the game.** The Parent Dashboard has a new part, Without the Internet. It keeps the whole game, about 21 MB, on the device. After that the game opens in the car, on a plane or when the school Wi-Fi is down, with every island, question, voice and piece of music.

**Never stuck on an old version.** With internet, every start asks what the newest version is and uses it. Only files that changed are downloaded again. The kept copy is used when there is no internet or no answer within two and a half seconds, and it brings itself up to date afterwards.

**Home screen.** The same place says how to add the game to the home screen, with a button where the browser allows one. On an iPhone or iPad the home screen game keeps its own heroes, so it also explains how to bring one along.

**No analytics.** Cloudflare was adding its visit counter to the pages of the game and the website, which our privacy page says we do not have. The pages now tell it not to.

**For developers.** `web/sw.js` does the work. `tool/offline_list.mjs` writes `files.json` after each build, and the deploy does this by itself. Deploying without `files.json` switches it all off. `web/flutter_bootstrap.js` is now our own, because Flutter's would remove the service worker.

**Checked.** A test plays through updates, a lost connection part-way through one, and a missing list. In Chrome, with the server switched off, the world opened in two seconds, a question came up and the reef could be visited. It has not been tried on a real phone or tablet yet.

## 2026-12-27 - A sky path for every island

**Seven places to run.** The sky path now looks like the island it starts from: trees, purple crystals, stacked blocks, toadstools, glowing lamps, giant pencils or snowy pines.

**New puzzles in the middle.** Maths quests now have three kinds: a number pattern, four sums where each answer starts the next, or four numbers that must each be bigger than the last. Year 3 compares hundreds, Year 5 decimals, Year 7 negative numbers and Year 9 square roots. Other quests match meanings or pick the right spelling. A test works out every sum and checks that one answer is right. No teacher has reviewed them yet.

**Two new ways across.** Platforms that rise and fall, and pairs that blink in turn. The next one is always back before the last one goes.

**Fixed.**
- One tap on an answer often walked the hero under the block without jumping. It now jumps.
- After a second wrong answer the card kept saying "Try again!" It now says which letter was found.
- On a phone held sideways, the question card no longer covers the answer blocks.
- "The story stones is coming together" is now "are".

**Checked.** The sky path with reduced motion, the returning question block and the panel after a second wrong answer were looked at on screen. A script ran all six new paths from start to balloon.

## 2026-12-26 - The sky path

**A quest you can run.** After their first quest, children choose between looking for letters on the island and taking the sky path. It is a run across floating islands with a clear start and finish. It uses the quest's own five questions, scores and rewards.

**Answers are blocks.** On each island the choices sit on blocks, and children jump up into the one they want. The answer builds the next stretch: stepping stones, sliding platforms, a toadstool to bounce on, platforms that crumble or a lawn with purple puffs to dodge or jump on. The order changes each time. Reading texts and questions with pictures still open on the usual panel.

**A puzzle in the middle.** Four rows of platforms appear one at a time, and only the right one holds. Maths quests follow a number pattern. Other quests match words that mean the same or the opposite.

**Nobody gets stuck.** A fall goes back to the last island and costs nothing. After three falls the platforms grow wider and stop moving. After six, a cloud carries the child on. Tapping an answer walks there and jumps. Stopping halfway leaves the remaining letters on the island.

**Second goes with bosses.** The first wrong answer now gives a hint and another go. Getting it right then blocks the hit, so no heart is lost and no star is won.

**Tricky ones come back.** A skill missed in a quest is remembered, and a similar question turns up later in a question block. It leaves the list once it is right first time. Old saves work as they are.

**Checked.** A test measures every jump against how far the hero can go. A script played whole runs from start to balloon without a fall. No child has played it yet.

## 2026-12-26 - Fresh every time

A count of how many different questions each topic can ask at each level found two thin spots. Both are filled, and one of the fixes became a game.

**Punctuation.** At the easiest level there were 5 different questions, and at the two hardest 6 and 7. There are now 180 sentences with one mark missing: capitals, apostrophes, commas, semicolons and colons. Every level can ask more than 180 different questions, each with a reason in plain words.

**Birds on the Wire.** The same sentences hang from a wire at Word Woods. Tap the word that needs the mark and a lorikeet lands there.

**Frog Hop.** At the maths facts island, children follow a number pattern across lily pads, four hops to a pattern. Year 3 counts on and back. Year 9 meets cubes, powers of negative two and patterns that add the last two numbers.

**The four places.** Most questions there had one wording for each topic and level, so a second visit felt the same. Forty story sums, five at each level, now make up about half of the sums.

**Home.** The frog pond, glowing log, tree fern, ice lanterns, cave crystals, wildflowers, fish tank and star dome can all be used.

**Patchy internet.** If a game or a place fails to download, the world now tries once more by itself before it asks the child to reload.

**Daily challenges.** A challenge on the flat map could open an island that was still locked. It now says how many stars open it.

**Tidier checks.** The Android and iOS build jobs are gone. The game is web only and those folders do not exist, so the jobs could only fail.

All new questions are original. No teacher has reviewed them yet.

## 2026-12-26 - The rainforest

**A fourth place to visit.** A balloon at Creative Corner flies to a tropical rainforest. A storm has been through. Children free three seedlings, wake the frogs and uncover the glowing logs, and the weather changes with each part: storm, warm rain, a night with fireflies. Then a trail of knotted leaves leads to Twine, a ball of vines who holds on too tight. When Twine lets go, the sun comes out.

**A flying fox.** From the ridge, children ride a cable through the trees and lean left and right to catch eight blue quandongs.

**Eight animals.** Cassowary, tree-kangaroo, musky rat-kangaroo, spectacled flying fox, Ulysses butterfly, white-lipped tree frog, Boyd's forest dragon and platypus, each with a true fact. They were modelled in Blender for this game.

**New questions.** Rainfall, growth and wildlife surveys at all eight levels, with new numbers each time, and eight reading texts. All are original. No teacher has reviewed them yet.

**Things to earn.** A rain hat and Ulysses wings in the shop. A vine crown, a tree fern, a frog pond, a glowing log and a blue trail from playing. The place has its own music, sounds and recorded voices.

**A smaller start.** What the world knows about its four places is now fetched when a child first needs it, so the world's own code is 293 KB zipped, down from 304 KB with the new place in it.

**Fixed.** The weather in the high country and the rainforest now clears as soon as the boss becomes a friend. Before, it waited until the next visit.

## 2026-12-26 - Lighter far islands and a play test sheet

**Far islands cost less.** Each island now has a rougher copy of its ground and landmark, made in the browser from the same points, so there is nothing more to download. It is used once the island is more than one bridge away. The most expensive view on every island is 12,000 to 21,000 triangles cheaper, which helps older tablets.

**A sheet for play tests.** `docs/PLAYTEST_SHEET.md` is one page for each child: what to say, what to watch for and what to ask at the end.

## 2026-12-26 - Thirty-two more Australian reading stories

**Life here, at every level.** 32 new texts and 160 questions, four texts at each of the eight levels: a magpie and a painted helmet, a first day at nippers, rain after a long drought, backyard cricket, a cyclone checklist, a night harvest, a town pool worth saving, the last shift at a mill. The science is Australian too: cube-shaped wombat droppings, the red crabs of Christmas Island, fairy-wrens that sing to their eggs, mountain ash and fire, quolls and cane toads, and the kitchen microwave that fooled the Parkes telescope.

**In the same form as the rest.** Most questions can be answered by tapping the sentence that tells you. Each NAPLAN year now has 68 written story, science and other texts, up from 60, as well as the ones from the reef, the desert and the snow. All are original. The main claims in the science texts were checked against published sources, and one about cuckoo chicks was softened because the researchers say it is still untested. No teacher has reviewed the texts yet. None of them tells a First Nations story.

## 2026-12-26 - What the first players told us

Three things came back from children playing, and all three are changed.

**Changing player.** The house button is now the child's own menu, with their hero's face on it. It has Change player, Change my hero, How to play, Grown-ups and My island. "Who is playing?" has a New player button, so nobody needs the parent page to start again, and Change player is always on the title screen. Somebody who starts as a new player can go back without leaving an empty player behind. Only a grown-up can delete a player.

**Changing a hero keeps everything.** The hero maker now opens with the hero they have. Before, making a hero again from the flat map quietly set the level and XP back to the start.

**One thing at a time.** All five letters of a quest used to light up at once, to be found in any order. Now there is one letter and one tall light, and the next appears when it is won, each a short walk from the last. The Go button counts them: "Find letter 2 of 5". On the way to a guardian it says "Quest 2 of 3 wins a star", then points to the boss. Older skills now come first in a quest, marked Warm-up, not mixed through it.

**A first lesson.** A new player learns by doing: walk, jump, look around, then follow the dots to the guardian. Each step waits for them, and Skip is always there. How to play brings it back.

**A quieter start.** Until the first star, the shop, moves, question blocks, chests, muddlets, favours and the first boss stay away, so the only thing to do is the first quest.

## 2026-12-24 - Easier to read, easier to press

**Words you can read.** Every main screen was measured in light, dark and high contrast. The progress page, parent dashboard, trophy room, mini games and shop had pale words on pale cards, and in light mode the trophy room's filter names were white on white. All of them now have enough contrast.

**Buttons you can press.** The difficulty buttons in the mini games were 36 pixels tall and the flat map's buttons were a little small. Back buttons and settings switches now have names, so a screen reader can say what they do.

**A test keeps it that way.** `test/ui/access_test.dart` opens 13 screens in four looks and fails if words are too pale, a button is too small or a button has no name. The title screen, map, shop, story and question panels in the 3D world were measured in a browser at three phone sizes. Nobody has tried the game with a real screen reader or switch yet.

**Daily challenges are real.** On the flat map, pressing Start used to mark a made-up challenge as done and promise XP that never came. The page now shows the day's three challenges and counts right answers from quests, and pressing one opens its island. Two challenges asked for skills that did not exist.

**Tidying.** About 3,900 lines that nothing used are gone, including the old world entry screen. Ten finished plans and old setup notes moved to `docs/archive`, and the architecture and setup guides were written again to match the game.

## 2026-12-24 - The islands find their voice

**Characters talk out loud.** 148 lines are now spoken: every part of the story, what is broken at the start of each quest, a cheer from the guardian at the end, every boss, and the hosts of the reef, the desert and the snow. Lips and words keep to the recording. Everything else still has the soft babble. Each of the 19 speakers has a voice made for this game, and the guardians' cheers were rewritten to be sillier and more Australian.

**How the voices are made.** `tool/generate_voices.py` records them on our own computer with Kokoro, an open voice model (Apache 2.0). It has no Australian voice, so the script moves British vowels to Australian ones. It is a computer's accent, not an Australian actor's. A line is loaded when it is first said, so starting the game is no slower. If a recording cannot load, the babble carries on. Sound off means voices off, and Read aloud plays the recording where there is one.

**New sounds for everything that happens.** Finding a letter, mending a piece, starting a quest, finishing one, winning a star, a coin, a crystal shard, a new level, a new island, a boss stepping up, a hit and a miss each have their own. Before, most of them shared two. Right answers in a row climb a scale. A wrong answer is now two soft wooden notes in place of a buzz.

**The world sounds like a place.** Feet sound different on grass, bridge planks, sand, snow and ice. There are sounds for jumping, landing, toadstools, swimming strokes, splashes and skis. Under the music there is a quiet breeze with birds by day, crickets at night, bubbles on the reef and wind in the snow. Music steps back for fanfares and voices.

## 2026-12-23 - No two quests alike

**Three things to mend on every island.** Every quest on an island used to spell the same word and mend the same thing. Now each of the three has its own word and its own thing: Word Woods has a signpost, a string of lanterns and a bookshelf; Number Nebula a rocket, a planet machine and a moon rover; and so on, 21 in all. Each has its own finish, so the train rolls, the gears turn each other and the windmill spins. After the third they come round again.

**New finishing jobs.** Build a sentence, count down, count back, put a life cycle in order, test things with a magnet, and mix paints. Three more stories to put in order.

**Quests move on.** A quest that went well now leads to a different skill. One that was hard comes back.

**More kinds of question** where children would have met the same ones soonest: days and hours, plane trips between Brisbane and Perth, rulers that do not start at zero, who is tallest, half of a group, comparing fractions, sale prices, warming mornings, powers, and angles round a point. Year 3 time, for example, went from 45 different questions to about 250.

**Small phones.** On a 320 pixel phone the question, number pad and Check button now fit without scrolling.

## 2026-12-23 - The first quest

**Story first, then one clear choice.** Quill used to greet a new child with a ten question level check. Now the story opens, and the choice is to start a quest or keep exploring. The level check is still there after the first star, and levels move on their own without it.

**Stars add up.** A quest can earn a star for the crystal and more for the skill, but the reward only mentioned one, and the counter jumped later. The reward now says the real number and the counter changes with it.

**Small fixes.** The goal during a level check no longer asks for a lost letter. Skipping the check no longer hides the island's boss from the goal. A new island says who lives there instead of "0 of 14 skills mastered". The number pad on small phones has no gap in it.

## 2026-12-23 - A better first five minutes, and a website that shows the game

**Making a hero looks like the game.** The hero maker now has the 3D world's own look on all four steps: plum ink, yellow buttons and chunky edges. It was a plain form in four different colours. If the name or age is missing, the message appears beside it instead of over the button.

**Quest rewards stand out.** The star, the money and the XP or new level are now three big prizes that pop in one at a time. Everything else is two short lines. Before, a first quest gave up to ten identical labels and had to be scrolled on a phone.

**The website caught up.** A 25 second film of real play, the reef, the red centre and the high country, the mini games and fresh pictures of a quest. It says plainly what BrightBound is for: if children are going to be on a device, they may as well be reading and learning. The shop, the parent page and the features list now match the game.

## 2026-12-23 - A map inside the world

**Map stays in the 3D world.** It used to swap to the old flat map, which then opened next time too. Now it shows a picture of every island, the stars won there and where the hero is. Tapping an open island goes straight there. The reef, the red centre, the high country and the child's own island are on it too.

**Shut islands say what opens them.** Tapping one shows how to win the stars.

The flat map is still there, from the bottom of the new one.

## 2026-12-23 - A smaller first download

**A third less to wait for.** The code a child downloads before anything appears is 963 KB zipped, down from 1,501 KB. The questions now come down quietly once the world is up. The practice screens, parent pages, settings and the old map download only when somebody opens them.

**When the internet drops.** If the questions cannot download, a panel says so and offers to try again or keep exploring. A page that cannot load says that progress is saved and offers to try again.

**A limit the checks enforce.** The build fails if the first download grows past 1,050 KB.

The time saved on a real phone has not been measured.

## 2026-12-23 - The high country

A hot air balloon at Puzzle Peaks now flies to the snow, the third place away from the islands.

**A story in three parts.** A blizzard has covered everything. Answer questions to dig out the burrows in the snow gum woods and see who looks out, light the ice lanterns on a frozen lake, then stand the flags up on the ski run. The sky clears with each part, and the last one brings the southern lights.

**Skiing.** Ride the ski lift up the mountain at any time. Once the run is open, ski down between eight pairs of poles, as often as you like. The lake is slippery to walk on. Children who have asked for less motion go more slowly.

**Drift.** A trail of snowballs leads to a big snowdrift who buries everything, because it thought everyone was cold and needed a blanket.

**Eight animals to meet.** A wombat, a mountain pygmy possum, a lyrebird, an echidna, a dingo, a wallaby, a broad-toothed rat and a yellow-tailed black cockatoo, each with a true fact.

**New questions.** Snow and temperature, turns, angles and slopes, tables and picture graphs, and eight texts to read about the mountains, one for each level. No teacher has reviewed them yet.

**Things to earn.** A snow gum, ice lanterns and a snow wombat for home, a little snowdrift to wear and a snowflake trail. Fluffy earmuffs and skis are in the shop. There is new music too.

**Also fixed.** An animal that wanders past no longer takes the button away from the thing a child is trying to help. This helps in the red centre too.

## 2026-12-23 - The red centre

A hot air balloon at Science Explorers now flies to a desert, the second place away from the islands.

**A story in three parts.** Rain clouds are asleep on the plain, a cave has lost its light, and five telescopes on Star Hill are covered in dust. Answer questions to wake the clouds and watch flowers come up through the sand, light the crystals one colour at a time, then clean the telescopes and look up. Night falls on the walk to the hill. The Southern Cross, the Pointers, the Scorpion, the Great Dog and Orion are where they are on an evening in late April in Central Australia.

**Dusty.** A trail of dust leads to a small whirl of wind who frightens everyone away and only wants somebody to dance with.

**Eight animals to meet.** A red kangaroo, a thorny devil, an emu, a camel, a perentie, a wedge-tailed eagle, a bilby and a bat, each with a true fact.

**New questions.** Temperatures above and below zero, distances and maps, the night sky, and eight texts to read about the desert, one for each level. No teacher has reviewed them yet.

**Things to earn.** A wildflower patch, cave crystals and a star dome for home, a little whirlwind to wear and a trail of flowers. Bilby ears are in the shop. There is new music too.

**Left out on purpose.** Nothing here tells First Nations stories or uses their art. That needs to be made with the people it belongs to.

**Under the bonnet.** The reef and the red centre now share one set of rules, so the next place needs less code. Progress on the reef is kept.

## 2026-12-23 - Five more mini games

There are twelve now, each two minutes long, with three medals to win and questions at the child's year level.

**Reef Dive (Story Springs).** Swim down a rope to a fraction and open the clam. It starts with halves and quarters, then equal fractions and decimals, then percentages and mixed numbers, then sums.

**Market Stall (Number Nebula).** Serve customers with Australian coins and notes. Younger children pay the exact price. Older ones give change, then work out several items or a discount first.

**Backyard Cricket (Adventure Arena).** Work out the score to hit the ball over the fence. It moves from one ball at a time to whole overs, chasing a target, runs an over and mean scores.

**Treasure Map (Science Explorers).** Follow compass directions and grid references, then dig. Older children use a scale and bearings.

**Word Surf (Creative Corner).** Ride a wave to the word that means nearly the same, or the opposite.

**The arena has them all.** Adventure Arena now offers every game from the islands a child has opened, as well as its own.

A test works every number and map round out again from its words alone, thousands of times, and checks the answer. No teacher has reviewed the games yet.

## 2026-12-23 - Medals, a home that plays back, and fresh questions

**Medals.** Every mini game now has a bronze, a silver and a gold to win. The start panel shows what each needs, and the end panel says how far off the next one is. Medals come from the best scores children already have, so nobody starts again from nothing. They unlock a space helmet, a guitar, a laurel wreath, a champion move and a winners podium.

**A home that does something.** The things children buy for their island used to stand there. Now they can bounce on the trampoline, splash in the pool, ride the slide and the swing, play a tune, nap in the tent, spin the globe or look through the telescope. Nineteen things can be used, and some share a fact.

**More to wear and do.** Eight things to wear: a pavlova hat, a bee hat, a shark hat, a space helmet, a laurel wreath, heart glasses, flying goggles and a guitar. Three moves: a cartwheel, juggling and a champion pose. Four things for home: a trampoline, a paddling pool, a marimba and a podium.

**A sky worth looking at.** The sun hangs low and glows at dawn and dusk, the moon comes up at night, and thin cloud drifts across.

**Fresh questions.** Some topics ran short of variety, so children could see the same question again soon. There are ten more stories to put in order in each year band, five new kinds of grammar question and nine new kinds of number question on shape, chance, multiplication and division. Each has a hint of its own. No teacher has reviewed them yet.

**Smaller download.** The mini games are now fetched when a child opens one, not at the start.

**Fixed.** About one path puzzle in ten thousand started already solved. The tip about walking was partly hidden by the yellow button on wide screens.

## 2026-12-23 - Friends who know you, and clearer questions

**Real conversations.** The eleven islanders used to say one of three lines. Now each has things to ask, and what the child picks changes the answer. They also tell jokes, share tips and notice things: the hero's hat, their stars, or the rare animal they found.

**Favours.** Once a day each friend needs a hand, shown by a "!" over their head. A child might work out a question together, carry something to somebody else, or find what was lost by following a clue. The Next button and the arrow lead the way.

**Hearts.** Saying hello and helping fill three hearts. The first brings a secret. At two hearts a friend who walks along can give a clue, and at three they can give two. Hearts never go down.

**What to find stands out.** The part of a question that asks is bold and on its own line, away from the story. Words that change the answer, such as "least" or "left", are underlined.

**Look up a hard word.** A question with a word such as "perimeter" or "adverb" offers its meaning in plain words. It is left out when the meaning would give the answer away.

**Hints that fit.** Hints were chosen by topic, so "How many months are in one year?" said to jump to the next whole hour. They now follow the question itself.

**Easier to hear.** Read aloud says "blank" for a gap, "take away" for a minus sign, and reads the choices too. It leaves them out for spelling, where they all sound the same.

**Plainer wording.** "Which word is spelt incorrectly?" is now "Which word has a spelling mistake?". Up to about Year 5, "closest in meaning to" is now "means nearly the same as". A few clumsy number stories were rewritten.

No teacher has reviewed the hints or the meanings yet.

## 2026-12-23 - A trip each day

**Three stops.** After their first quest, children find a compass button under the home button. Each day it offers one short trip around the islands they have open: a chest with a question lock, a mini game, and something buried. The arrow and the Go button lead from stop to stop.

**Something to find.** A clue says what the find is buried beside, and words such as "Cold" and "Hot!" say how close the child is. Go still shows the way for anyone who would like help. There are twelve finds, each with a fact about Australia or its history. No teacher has reviewed them yet.

**Made for each child.** Two stops in three lean towards what a parent chose, a skill that is due again, or the subject with the lowest level. The rest go anywhere.

**Nothing to lose.** Trips are only ever added up. Every third one brings something new, and missing a day or a week changes nothing. In order: a big globe, a head torch, a telescope, a swag, a hot air balloon and some dinosaur bones.

**Parents decide.** A switch on the parent page turns trips off.

## 2026-12-23 - Room to move, and stars that make sense

**Bigger islands.** Every island is about a quarter wider and deeper. Friends, guardians, bosses, crystals and mini games stand further apart, and the islands themselves are spread out.

**Stars from what children do.** Until now stars came only from hidden skill scores, so it was hard to see how to earn one. Every finished quest now gives a star, up to three on an island, and so does each boss who becomes a friend and each part of the reef. These are added to the stars children already have. The islands a child has open always hold enough stars to open the next one, and a test checks it.

**Seeing the way.** The star button shows a bar that fills towards the next island. Tapping it lists the quests and bosses still to do, with a button that goes to the next one. The goal says how many more stars open which island, gates count down, and each new star is announced.

**Smudge.** The trail of ink on the reef leads to a shy cuttlefish, who can be won over in a battle of reef questions. Winning brings a star.

**From the reef.** A pearl clam, a coral garden, an old anchor and a Smudge Hat for each step of the story, a rainbow ink trail for meeting all eight animals, and a turtle shell and a fish tank in the shop.

## 2026-12-23 - The reef

**The first new place.** A buoy in the Story Springs pool leads down to a coral reef. Children swim up, down and along with a stick, keys, a tap or two big buttons, and there is no air to run out of. There is a coral garden, a sea grass meadow, and a wreck at the bottom of a drop-off.

**The lost colours.** The reef starts out grey. In each of three parts, five glowing clams ask a question, and a fifth of the colour comes back for every one that opens. The colours stay back for good, and clams make new pearls to find on later visits.

**Reef questions.** Fractions and decimals, measuring and real food chains, drawn fresh at the child's own level from Year 3 to Year 9. There are eight new true reading passages, one for each level. No teacher has reviewed them yet.

**Eight animals to meet.** A clownfish, green turtle, giant clam, dugong, epaulette shark, manta ray, potato cod and octopus. Each has a true fact, pays once and goes into the child's book.

**Light to run.** The reef is built only when a child dives and is thrown away afterwards. It costs under 60 draws, and the budget check now covers it. It has its own music.

## 2026-12-23 - Faster everywhere

**Less to draw.** The view along the chain of islands was costing up to 455 draws and 339,000 triangles. It is now under 150 draws and about 210,000 triangles at most, and the picture looks the same. Grass is drawn only where the camera looks. Small things far away and islands lost in the haze are left out.

**Slow devices.** The picture steps down more gently, in three steps, and thins the grass. The next visit starts near the level that worked.

**Starting up.** The game's own code downloads before the island models. New players no longer ask for a model that does not exist.

**A limit that holds.** `node tool/world3d/budget.mjs` opens the world in Chrome, looks three ways on every island, and fails if any view costs too much. It runs for every push.

**What is next.** The v4 roadmap is in `docs/BRIGHTBOUND_V4_ROADMAP.md`.

## 2026-12-23 - The world pass

**Our own music.** Thirteen pieces, written for the game and played by our own code: one for each island, plus the title, home, boss battles, the campfire and the loading screen. They replace the 12-second hums. The BrightBound tune opens the title piece and comes back, changed, in four others. Pieces fade into each other, loop without a gap, and go quiet when the page is hidden. `tool/generate_music.py` makes them all.

**An Australian shop.** New things to wear: a cork hat, surf cap, cricket hat, galah, zinc cream and a beach towel. New for the hero's back: a surfboard, a joey and a cricket bat, as well as a backpack, wings, a cape and a jetpack. There are twelve new things for the home island, from a letterbox with a magpie to a clothes line, a water tank, a big mango and a ute with a dog in the tray. New moves, clothes colours, trails and skies join them, including a night sky with the Southern Cross. Everything is still bought with pretend money earned by playing.

**Something to play with on every island.** Knock on a hollow log and see who lives there. Jump in moon gravity. Walk along giant xylophone keys. Ride a geyser. Pop bubbles. Step in paint and leave coloured footprints. Ring the crystals. Set off fireworks. There are no questions and nothing to lose.

**A better looking world.** The sea has moving light, shallows and glints. Vines hang from the cliffs and small rocks float beside them. Each island has its own low scenery in place of the same grey rocks: banksias, star rocks, dice, reeds, flasks, paint tins, crystals and spinifex. The grass is fuller and curved, the flowers have petals, and Word Woods has gum trees.

**Fixed.** Stars never showed at night, because the sky was painted over them.

## 2026-12-23 - Parents, safety and trust

**For parents.** The start screen has a Grown-ups button. The Parent Dashboard now says what is going well in each subject, what to try next, and something to do away from the screen. It always says how many answers that is based on, and it waits for 10. Parents can set and hold levels, choose a subject to focus on, and switch on reading aloud, easier spacing, larger text, music and sounds.

**More than one child.** Up to eight children can each have their own hero, level and progress. Parents can save a child's game to a file and open it on another device. The PIN is never in the file.

**Privacy.** A page explains in plain words what the game keeps. Delete everything removes every child, setting and PIN from the device. Links that leave the game ask for a grown-up first. The game engine no longer loads from Google. Read aloud picks a voice on the device when there is one.

**Fixed.** The 3D world swallowed taps meant for a dialog on top of it. Sound and music settings were forgotten when the game restarted. Read questions aloud did nothing in the 3D world. A "Cloud AI" switch that did nothing is gone.

## 2026-12-23 - Rematches, secrets and a campfire

**Boss rematches.** Each friend can be challenged three more times. In the first rematch they blow a bubble that soaks up one hit. In the second they dare the child to try a harder question for two stars. The third has two bubbles and more dares. Each new rematch won pays $1 and 20 XP extra. Getting a harder question wrong never lowers the child's level.

**Rare animals.** One hides in a bush on every island: a numbat, bilby, eastern quoll, corroboree frog, Leadbeater's possum, Gouldian finch, mountain pygmy possum and cassowary. A hidden note says which of three bushes to try. Younger children are told the bush, and older ones rule two out. Each find pays 50c and adds a true fact to the book.

**Sound.** Every island plays its own music, and there are footsteps, rustling leaves and animal chirps. All of it is made by our own code.

**One way in and out.** A circle closes and opens when changing scenes, and every win has the same three bursts. With reduced motion on, scenes fade instead.

**A good place to stop.** After 30 minutes of play in a day the hero yawns and offers a campfire. The child can ask for 10 more minutes, and the game never locks. Parents can change the time or turn it off in the Parent Dashboard.

## 2026-12-23 - Seven mini games

A glowing ring on each island opens a two-minute game set at the child's own year level. Adventure Arena offers every game from islands that are open.

- **Word Dig** (Word Woods): see a word, then dig up its letters in order.
- **Rocket Race** (Number Nebula): fly through the ring with the right answer and stay ahead of The Muddler.
- **Bridge Builder** (Maths Facts): choose planks that fill a gap exactly. Older children mix millimetres, metres and fractions.
- **Kite Sort** (Story Springs): send each kite to its group, from naming words to rational numbers.
- **Echo Cave** (Science Explorers): copy the crystals, sometimes backwards.
- **Shape Shadows** (Creative Corner): work out how a solid looks from the front, above or the side. The model then turns to show the answer.
- **Star Maps** (Puzzle Peaks): find stars by their coordinates and draw a constellation.

A wrong answer shows the right one and play goes on. The first go of each game each day pays 5c for every right answer, up to 50c. Later goes are for fun, and the best score is kept. The games work with touch, mouse and keyboard, and the question moves beside the stage on a phone held sideways.

## 2026-12-23 - Visitors, seasons and gardens

**A visitor each day.** An animal drops in from a real place in Australia, such as Tumble the wombat from Cradle Mountain. They share a true fact and ask for help with a puzzle at the child's year level. Solving it pays 75c and leaves a postcard in the book. There are 13 visitors and 56 puzzles. The next visitor waits, so a missed day loses nothing, and no message asks a child to come back.

**The sky follows the clock.** Morning, day, sunset and night, with stars and fireflies after dark. Night stays bright enough to play. Seasons are Australian: seeds float by in summer, leaves fall in autumn, it rains more in winter, and petals drift in spring. Some days are windy and some have a rainbow. A sky from the shop replaces all of this, and nothing falls or floats when reduced motion is on.

**Gardens that grow.** Each finished quest plants a wattle, bottlebrush, kangaroo paw, banksia or daisy bush, up to five on an island. They grow from seedling to flower in four days and never wilt. Quests finished before today already have plants in flower.

## 2026-12-23 - Wake up, and open your book

**The world is the start screen.** The game now opens on the island where the child stopped, with their hero asleep under the logo. One button says Play. The hero wakes, stretches, and the view swings round to begin. New players hear that a storm has mixed up the islands; returning players see what comes next.

**My book.** The cottage door on the child's island opens a book with three pages. Skills lists only what the child has tried, as "I can do this", "Getting there" or "Just started". Friends shows the bosses they have won over. Trophies shows what they earned, what they made for the islands, and how far they are from the rest. While it is open, the hero stands in front of the cottage with every boss who became a friend.

This finishes Release 3 of the roadmap.

## 2026-12-23 - An island of your own, and a new question pack

**My island.** The house button flies the hero to an island that belongs to the child, with a cottage, a stone path and ten empty spots. Walk to a spot to put something there, swap it or put it away. The shop has 18 new things for it, which makes 80 in all: 12 are bought with pretend money, a bench is free, and five trophies are earned by befriending bosses, filling crystals, mastering skills or reaching level 9. Everything stays where it was put.

**A writing desk.** It gives an idea for a story or for changing someone's mind, at the child's year level, with three tips. The writing is done on paper, and nothing marks it.

**The pilot question pack.** 28 maths questions, 16 language questions and four reading texts now come up among the rest. Every maths answer was worked out again and matched. They keep the ids and sources they came with, and each text gained a fifth question. No teacher has checked them yet.

**Credits.** Settings, About now has Question Credits. Four maths questions are adapted from Illustrative Mathematics under CC BY 4.0, and each one says what was changed.

## 2026-12-23 - The islands have a story

**Follow the Muddle.** A purple storm has mixed up the islands, and nobody knows why. Each island is one chapter. Its guardian tells a new part before each of the three quests, and winning over the boss ends the chapter. Every boss remembers a clue, and the clues lead to the Adventure Arena.

**Choices that stay.** In part two of each chapter the child chooses what to make for the island: a reading bench or a tall lantern, a telescope or a moon flag, and so on. There are 14 things, two for each island. The one they choose stands there for good, the guardian mentions it in part three, and the ending names them all.

**What happens next?** After a quest that lights a shard, the hero walks back to the guardian to hear the next part. Children who had already finished quests start from the part they are up to, and still get every choice.

## 2026-12-23 - Every level gives a power

**Choose one to keep.** Each new level offers three powers and the child picks one. There are five, and each can be picked twice:

- Big heart: one more heart in boss battles.
- Strong star: mega hits knock off 3 stars, then 4.
- Treasure nose: a green light shows where chests are, then muddlets and blocks too.
- Fast feet: run faster.
- Sky jump: jump again in the air, then three times in a row.

A child who already has levels can choose a power for each of them. "Choose later" puts it off until the next level or visit. No power changes a question, so nobody misses school work by skipping one.

## 2026-12-23 - Bosses become companions

**Come with me!** A boss who has been won over can now join the adventure. They follow the hero over the bridges, wait nearby during other battles, and are still there the next time the game is opened. Only one can come at a time; the last one goes home to their island.

**A friend who helps.** During a question the child can ask their companion. They cross off a wrong answer, or say how the answer starts. A question has no Ask button where a clue would give the answer away. Clues return with each new quest.

**They grow.** Every right first answer given together counts. After 10 the companion grows and can help twice in each quest, and after 30, three times.

## 2026-12-23 - The hero maker is in 3D

**Turn your hero.** The hero stands on a patch of grass in 3D while they are being made. A finger or the mouse turns them, a tap makes them cheer, and every choice shows at once. Where 3D cannot run, the drawn hero stands in.

**A face, a voice and a cheer.** Seven faces (happy, big grin, brave, cheeky, sleepy, freckles, long lashes), four voices (natural, deep, squeaky, robot) and four cheers (hooray, fist pump, bunny hops, wiggle) replace the old summary page. They fit all 24 animals, go with the hero into the world, and are free. Players who already have a hero can change theirs in the shop, where dragging now turns the hero too. Saves need no change: an old hero has the happy face, natural voice and hooray cheer.

**Easier to read.** Hero tiles are smaller, so more fit on a phone. The tick on pale fur and the names of chosen clothes are dark enough to read, the buttons no longer spill over at double text size, and pressing Enter on a choice no longer also moves to the next step.

## 2026-12-23 - A faster start, and always knowing where to go

**One loading screen.** Opening the game used to flash four different screens: a walking bear, a logo, a blank page and a second loader. Now one screen with the logo, the child's own hero and a progress bar stays up until they can play. The 3D files download while the rest of the game does, the forced wait is gone, and a new player goes straight from making a hero into the world.

**Always something to do next.** A button at the top says what comes next, such as "Talk to Quill" or "Win 2 more stars to open Number Nebula". Pressing Go walks the hero there, over bridges if needed. A trail of dots and an arrow lead the way, and a tall light and a bouncing marker stand over the place. During a quest it points to the nearest lost letter. The order is quests, then the island's boss, then the next island.

**Fresh pictures.** Browsers were told to keep pictures for a year, so improved artwork never reached returning players. They are now kept for a day, and code is checked on every visit.

## 2026-12-23 - Eight Australian heroes

**New heroes to play as:** a kangaroo with a joey in the pocket, an echidna, a wombat, a kookaburra, a cockatoo, a Tasmanian devil, a frill-necked lizard and an emu. That makes 24. Each has six fur or feather colours, its own voice and habit, and a mouth, beak or bill that moves with the words. The lizard's frill flares when its ears would twitch. Hats, glasses and outfits fit them all.

**A proper cheer.** In the flat screens, raised arms were hidden behind the head. All 24 heroes now throw their arms out.

**Size.** The eight models add about 445 KB to the site, loaded only when that hero is used, and their pictures add about 320 KB.

## 2026-12-23 - Sixty texts for every year, and twice the spelling

**120 more reading texts, 600 more questions.** Every NAPLAN year now has 60 original texts, up from 30: stories, poems, science, letters, diaries, reviews, notices, speeches and opinion pieces. Years 7 and 9 have longer texts that ask about tone, irony, metaphor and how sure a writer can be.

**304 more spelling words**, about twice as many as before. The wrong choices are common misspellings, never another real word.

**Easier to read on a phone.** Paragraphs in longer texts have a gap between them. Poems and lists keep their lines together.

**Still to do:** no teacher has checked the texts yet, and the facts in the science texts were written from general knowledge.

## 2026-12-23 - Build the answer: blocks, equal rows and scales

Three new ways to answer maths questions in the 3D world. They replace typing where building shows the idea better.

- **Blocks.** Numbers such as "5 tens and 7 ones" or "9000 + 400 + 8" are built from thousands, hundreds, tens and ones.
- **Equal rows.** Sharing, grouping and missing-factor questions up to 120 are answered by adding rows until they reach the total.
- **Scales.** "9 + ___ = 15" and "900 − ___ = 708" become a balance. The child adds weights, and the scales only move when they check, so they have to work it out first. A wrong try says whether it was too light or too heavy.

All three work with touch, mouse, keyboard and a screen reader, and fit a 320 px phone without scrolling. The practice screens still show the same questions as A to D.

## 2026-12-23 - Characters that talk, and a livelier sea

**Mouths move with the words.** All 16 animals have a mouth, or a beak or bill that opens, and eyebrows. When a friend, guardian or boss speaks, the words appear as they say them and their lips take the shape of each letter: closed for m, b and p, wide for a, round for o. Read aloud moves the mouth with the voice. Tapping the card shows all the words at once, a screen reader always has the full text, and reduced motion shows everything straight away.

**Nobody stands like a statue.** Characters look around, stretch, yawn, scratch, tap a foot, sway and hop while they wait, and each animal has a favourite: the otter spins, the panda naps, the platypus does the robot. Hands move while they talk, ears twitch and flop with a run or a jump, and blinks come in ones and twos. In a chat the two turn to face each other and the camera moves closer.

**Texture.** Fur has a felt grain, ground is mottled lawn over bands of rock, and trees and stones have soft patches. It is drawn in code, so nothing extra is downloaded.

**More to see and do.** A lighthouse, windmill, palm beaches and a rock arch stand in the sea. A ship sails past, dolphins swim by, gulls circle, and a whale leaps. Each island has a toadstool that bounces the hero into a somersault.

**Speed.** Shadows are drawn every second frame. Word Woods now averages about 96 draw calls and 151,000 triangles a frame, against 90 and 158,000 before, with all of this added. It still needs measuring on a real tablet.

## 2026-12-23 - Three times as much to read

**80 new reading texts, 400 new questions.** Each NAPLAN year now has 30 texts instead of 10: stories, two poems, science, speeches, debates, reviews, an interview, notices and opinion pieces. All are original and in Australian English. Science texts cover animals, the sea, space, the history of ideas and how to weigh evidence.

**More questions answered from the text.** Where one or two sentences hold the answer, the child taps them in the 3D world. That now covers 54% of reading questions, up from 37%.

**The longest choice is no longer a clue.** The right answer was the longest choice in about three quarters of the older reading questions, so a child could guess without reading. Wrong choices were rewritten in old and new texts, and a test keeps the share under half at every level.

**Still to do:** the target is 60 texts for each year, and no teacher has checked them yet.

## 2026-12-23 - Mend the islands, see the shapes, find your trail

**Every quest mends something.** Seven islands have a broken thing in the open grass: a signpost, a little rocket, counting lights, story stones, a bubble mixer, a rainbow gate and a puzzle tower. Each lost letter brings one piece back, and the camera turns to watch it go on. After the last piece the child sets it going with a hands-on job that is that island's skill, then it comes to life. Adventure Arena teaches movement and has no quests, so it has none.

| Island | The last job |
|---|---|
| Word Woods | Put the signs in alphabetical order |
| Number Nebula | Fuel the rocket to an exact amount, given in hundreds, tens and ones or in tenths |
| Maths Facts | Charge the lights by counting in equal steps |
| Story Springs | Set the story stones in order |
| Science Explorers | Test what floats, then record it |
| Creative Corner | Paint each band from a clue |
| Puzzle Peaks | Turn the tiles to join the path |

The jobs get harder with the child's level where that makes sense, are never scored, and always offer help, so nobody can get stuck.

**Pictures for shape questions.** Shapes, solids with their hidden edges, angles, triangles, parallel lines, fraction bars, rulers, areas, circles and bags of marbles are drawn to scale from the question's own numbers, with a description for screen readers. Choices that are shapes show the shape. Compass questions are answered by turning an arrow.

**Find your trail.** A guardian offers a new player ten questions, two at each light, that find a good level for maths, spelling and grammar, and reading. It is optional, there is no score, and "I haven't learnt this yet" is always a fair answer. Children who have already played keep the levels they earned.

**Clearer to play.** An arrow by the hero points to the nearest lost letter. The island's name sign hides while you stand on that island, the main button no longer touches Moves on a phone, and the number pad is shorter on low screens so Check stays in view.

## 2026-12-23 - Hero maker fits on a phone

- Step 1 was taller than its card in a phone browser, so the name box slid under the edge. Name and age now fit without scrolling, checked at the size a phone browser leaves.
- Less repeated text: one line says how long a name can be, and short screens get a one-line step title.
- "Pick your age first" no longer covers the Continue button.
- Step 3 scrolls as one page, so colours are never sliced in half on a very short phone.
- Removed the Hero Stats bars. Their numbers were made up and did nothing in the game.

## 2026-12-23 - Skills that come back

Quests in the 3D world now mix in two skills the child has practised before, chosen by the review dates the app already keeps. They are marked "Remember this?". A skill that is missed comes back the next day; one that is remembered on time comes back later and later. Both are from the quest's own subject, so the score still sets the right level. Reading quests stay one whole text, and a new player with nothing to review gets five questions on the new skill.

## 2026-12-23 - Number lines, graphs and maps

- **Slide to the spot on a number line.** A new kind of question for every level: whole numbers, tens of thousands, decimals, fractions and numbers below zero. Drag the marker, press the arrow keys, or use the two step buttons.
- **Read the graph.** Data questions are now drawn as a bar graph or a picture graph from the question's own numbers. "Which has the most?" is answered by tapping the bar.
- **Move on the map.** Grid questions show a map with a star at the start. The child taps the square where they end up.
- Mixed numbers have a wider gap, because 1 2/5 could be read as 12/5.
- The number pad is shorter under a graph on a phone, so Check stays on the screen.

## 2026-12-23 - Dress up, show off, and pay for it with maths

**Pretend money.** Every point of XP now earns 5c, the smallest Australian coin, so a good quest pays about $6. It is pretend money: nothing in the game can be bought with real money. Old saves keep their value and their purchases, because one star is now worth one 5c coin and no price went up. Coins on the paths used to do nothing. They now pay 5c each, up to 40 a day.

**A shop inside the 3D world.** The hero stands beside it and tries everything on live, including skies and trails. Paying is a sum. Year 3 players count out the price in coins and notes, and older players work out the change. A wrong answer says how far off it was, a hint is always there, and nobody is ever refused for getting it wrong.

**62 things to choose from, up from 18:**

- 14 new things to wear, modelled in Blender: cap, beanie, bush hat, sun hat, chef hat, party hat, flower crown, bike helmet, graduation cap, sunnies, star glasses, scarf, bow tie and medal.
- A hat, glasses and something round the neck can now be worn together.
- More clothes colours, special fur colours, and every natural colour of the animal for free.
- Nine moves: wave, cheer, bow, spin, nap, star jump, dance, robot and flip. Islanders nearby join in. Press Moves, M, or 1 to 9.

**Some things are earned, not sold,** by reaching a level, befriending bosses, filling crystals or mastering skills. The shop shows how far along the child is.

Fixed: rewards promised at levels 2, 4, 6 and so on were never handed out, and the map promised items that did not exist, such as Wings of Learning. Both now use the real catalogue. The star achievements count stars earned from quests instead of the purse.

## 2026-12-23 - Grammar you can put your hands on

Spelling and grammar questions answered by doing went from 19% to 61%. New in the 3D world:

- **Fix the sentence.** A sentence arrives with a mistake. Tap a word, then add or take away a capital, comma, full stop, speech mark, semicolon, colon or apostrophe. Where two styles are both right, both are accepted: a comma before the last "and" in a list, and a new sentence where a semicolon would do.
- **Match the words** to their opposites or to the closest meaning. Words too alike to tell apart are never shown together.
- **Build the sentence** in the active or passive voice from word tiles, with some that do not belong.
- **Put the sentences in order.** 48 new short texts, 12 for each NAPLAN year, each with the clue that fixes the order. They appear in the story order and plot skills.
- **Find the wrong word** and **build the right form of a word**, for tense, comparing, I and me, its and it's. The word to change is now named, so the answer is fair.

The practice screens show the same questions as A to D.

Removed: the unused `brightbound-api` and `workers/question-gen` projects and their setup guide. The game never called them. Anything already deployed on Cloudflare from them is not affected by this.

## 2026-12-23 - Answers you do, not just choose

Questions in the 3D world now ask a child to do something where they can:

- **Type it** on big number keys or a keyboard.
- **Build the word** from letter tiles, with a few letters that do not belong. Read aloud says the word.
- **Tap the word** in its own sentence.
- **Tap the sentence that tells you** in a reading text. 89 questions are marked by hand with the sentence that answers them; some accept more than one.
- **Set the clock** by dragging the hands or moving two sliders.
- **Count out the money** with Australian coins and notes.
- **Put numbers in order**, a new kind of question.

The way to answer is worked out from each question's choices, so the whole bank gains it and the practice screens still show A to D. Questions such as "Which number is even?" keep their choices, because more than one typed answer would be right. All of it works by touch, mouse and keyboard, with names for screen readers.

A first miss shows the hint. A second shows the answer and why. Only the first try changes the level.

Fixed: a spelling question could offer "twoyear" for "two-year".

72% of maths questions are now answered this way, 37% of reading, and 19% of spelling and grammar.

## 2026-12-23 - A lighter world

- Characters, islands, trees, clouds and flowers use fewer triangles, with no change you would notice in play. The busiest view, Word Woods, went from 259,000 triangles a frame to 174,000.
- Shadows are only worked out for the island the hero is on.
- The world's models download smaller as well.

At a laptop size the eight islands now take 86 to 116 draw calls (target 120) and 117,000 to 174,000 triangles (target 150,000; six of eight are under). Not yet tested on a real phone or tablet.

## 2026-12-23 - A training place with no locks

- **Every skill is open.** The old zone page showed a new child one open skill and up to thirteen locked ones. It is now a training place: the guardian says hello, the next step and the boss come first, then every skill as a big button with up to three stars.
- **Quests move on.** Locked skills only opened if a child practised them, and they could not be practised, so quests on an island kept returning to the same few skills. Quests now work through all of an island's skills, moving to a new one after mastery or three goes. Reviews still bring old ones back.
- **Lesson order fixed.** Saved skills came back in alphabetical order, which changed what was suggested next. They now stay in lesson order, and skills added in an update appear in old saves.
- **Safer loading.** If saved progress cannot be read, the app no longer writes a fresh start over it.
- The parent page counts skills as "Not started" instead of "Locked".

Old saves need no changes: skills marked locked open with their progress kept, and a test covers it. Checked in the real app at phone, tablet and laptop sizes.

## 2026-12-23 - A camera that knows where to stand

- **Conversations are framed** - talking to a guardian, friend or boss swings the camera side on, so both faces show above the panel. Anyone standing in the way steps out of the shot.
- **No more view from inside a tree** - when a tree, mountain or tower stands between the camera and the hero, the camera comes in close behind the hero instead.
- Scenery keeps clear of the space behind each landmark, and name tags no longer fill the screen when the camera is near.

Checked in screenshots from in front and behind on several islands.

## 2026-12-23 - Spring clean

Everything the game no longer uses is gone, about 47,000 lines. It can all be read in the git history.

- **Code** - screens, widgets and services nothing opens (the old onboarding, streak and level-up pop-ups, certificates, teacher sign-in, the AI question client), and 36 lists of old fixed questions that the NAPLAN banks replaced.
- **Packages** - nine unused dependencies removed.
- **Documents** - about 100 old session reports, phase summaries and build logs. The roadmap, trackers, setup guides, and the money and teacher plans stay.
- **Website and examples** - `website/worker.js` and an example file that no longer compiled.
- Cloudflare's local cache files are no longer tracked.

**Tests:** 300 pass. The 15 fewer tested only the deleted screens. Format and analysis are clean, the release web build succeeds, and the built game was started and played in a browser.

## 2026-12-23 - Characters that move like characters

**What landed:**

- **Blended movement** - walking grows into running with a forward lean, jumps tuck and stretch, landings squash, and each pose melts into the next instead of snapping.
- **New gestures** - waving, a thinking pose while a question is open, and a hopping cheer. Arms no longer vanish behind big heads.
- **Islanders notice you** - guardians, friends and bosses turn their heads to the hero who comes close, and friends and guardians wave hello.
- **Cleaner see-through shape** - the hero's outline shows only behind tall scenery, not through coins and friends.

**Tests:** 315 pass, format and analysis are clean, and the release web build succeeds. Poses were checked in screenshots; how smooth it feels on a real tablet is still to be tested.

## 2026-12-23 - Boss battles inside the 3D world

**What landed:**

- **Battles on the island** - challenging a boss no longer opens a flat screen. The camera swings side on, the hero and the boss face each other, and everyone else steps back.
- **Attacks you can see** - a right answer throws a star, a wrong one brings a blob of ink back, and star power sends three stars or gives back a heart. The question panel steps aside so the hit is visible.
- **A real ending** - the shadow lifts, the boss turns into a friend with fireworks, and the prize is shown.
- **Same rules** - Flutter still keeps the rules, the score and the prize (`lib/features/world3d/world_boss.dart`). The world never receives the right answer before the child picks. Questions do not repeat within a battle.
- The older battle screen stays for the zone page and the native apps, and both pay through the same code.

**Tests:** 315 pass, format and analysis are clean, and the release web build succeeds. A battle was played in the built game up to a loss and back to the island. The win scene was checked in the 3D world alone, with a stand-in for Flutter.

## 2026-12-23 - Bigger islands with more to do

**What landed:**

- **Bigger islands** - the land is 1.7 times wider, with the landmark at the back and open ground in front. Trees, ringed planets, block towers, mushrooms, crayons, pines and flags ring the edges, and a river crosses Story Springs.
- **Crystals** - every island has a sleeping crystal. Each finished quest lights one of its three shards while the camera watches. Progress is saved.
- **Muddlets** - three small mixed-up creatures wander each island and stop to look at the hero. A right answer cheers one up for the day. They pay XP.
- **Treasure chests** - one in the back corner of each island, with a question lock. Two stars to spend, once a day.
- **Behind things** - when a tree or tower hides the hero, their shape shows through it.
- **Speed** - the plain parts of each island are fused into one shape. At eight places checked, a frame takes 86 to 125 draw calls and 208,000 to 272,000 triangles. The triangle target of 150,000 is not met yet.
- README and website pictures show the new islands.

**Tests:** 313 pass, format and analysis are clean, and the release web build succeeds. `node tool/world3d/check.mjs` proves that every letter, friend, muddlet, chest and bridge can be walked to. Frame rate on a real tablet is not measured yet.

## 2026-12-22 - New logo, new icon and a new website

**What landed:**

- **Logo** - chunky 3D letters with the bear and fox leaning over them, rendered from the game's own models (`tool/world3d/art.js`).
- **App icon** - the browser tab and home screen icons were still the default Flutter logo, and the install manifest pointed at files that did not exist. Both now show the bear.
- **Opening screen** - a sky with the new logo replaces a dark night scene, so the first seconds match the game. About 450 lines shorter.
- **Website** - rebuilt around real pictures of the game: the islands as one long walk, how a quest goes, a question to try at each year level, and plain answers for parents. The home page downloads about 600 KB of pictures; the old logo alone was 2.4 MB.
- **True claims only** - removed a made-up 4.8 star rating, "works offline", app store listings, a school dashboard, multiple profiles and a team of educators. The privacy page now names Cloudflare and Google as companies that see web requests. Search tags point at the website instead of the game.
- The old website saved itself in the browser for good. A small script clears that for returning visitors.

**Tests:** 311 pass, format and analysis are clean, and the release web build succeeds. Every page was checked at phone or desktop width, and the home page at phone, tablet and laptop widths.

## 2026-12-22 - Quests inside the 3D world, friends to meet, and a faster picture

**What landed:**

- **Quests in the world** - a guardian picks the skill the child needs next and hides five lost letters on the island. Walking into a letter asks its question; right answers bring it home and spell the guardian's word. Works on every island except Adventure Arena. Reading quests show the passage above each question. Only the first try scores, and rewards go through the same single path as every other quest (`lib/features/world3d/world_quest.dart`, `tool/world3d/quest.js`).
- **Live unlocking** - when a child earns enough stars, the camera looks over and the new island and bridge open without a reload.
- **Friends** - Lottie, Freya, Rosa, Flynn, Addie, Mabel, Livvy, Poppy, Leo, Angus and Benny live on the islands. Each has things to say, gives high fives, and can walk along with the hero (`tool/world3d/friends.js`).
- **Quiet question card** - the number is shown once, the "Focus mode" and "Read aloud" labels that did nothing are gone, and Hint sits in the header instead of over an answer. In the 3D world, questions can be read aloud and have a Hint button.
- **Parent PIN** - the default PIN 1234 is gone. A grown-up answers a multiplication, then makes a PIN. The same question resets a forgotten one. Saved PINs keep working.
- **Speed** - each character is fused into one skinned mesh and the models are lighter (about 7,000 triangles, from 28,000). Bridge posts and rails are instanced. All models together are now 1.9 MB, from 3.4 MB.
- **Tidying** - 16 old question generators and banks deleted, about 11,000 lines with their tests. Five copies of the daily challenge loop became one method.
- Taps on a dialog above the 3D world no longer go to the world behind it.

**Tests:** 311 pass (tests for the deleted code went with it), format and analysis are clean, and the release web build succeeds. `npm test` proves every letter and friend can be reached. A whole quest, a live unlock and a walk with a friend were played in Chrome, and questions were checked at phone, tablet, laptop and landscape phone sizes.

**Not done yet:** a quest in progress is lost if the app is closed. Word Woods still draws about 212,000 triangles against a target of 150,000. Frame rate has not been measured on a real phone or school tablet.

## 2026-12-22 - Questions that fit the child: age, NAPLAN years and a very large bank

**What landed:**

- **Age** - a new player picks an age when they make a hero, a returning player is asked once, and it can be changed in Settings. Questions start at NAPLAN Year 3, 5, 7 or 9 to suit. Settings used to have a difficulty slider that changed nothing; the age picker replaces it.
- **Harder when ready** - each subject (numeracy, language, reading) has its own level from 1 to 8, two for each NAPLAN year. Strong sessions move it up, hard ones move it down, and moving up is shown with the rewards. A 7-year-old who reads well can meet Year 5 reading and keep Year 3 numeracy.
- **Question bank** - `lib/core/naplan` makes numeracy, spelling, grammar, punctuation, vocabulary and reading questions. Sampling it gave about 180,000 different questions, most of them numeracy with changing numbers. It remembers what a child has seen, so replaying a quest deals new questions first. Every one is original and in Australian English. They practise the skills in ACARA's published standards and past papers (2012 to 2016, the last released) and copy no text from them.
- **Used everywhere** - quests in the five learning zones and Creative Corner, all bosses and the "?" blocks now use the bank.
- **Honest names** - skills are named for what they ask, and saved progress keeps its place. Fixed "Difficulty n/5" labels and stars that never changed are gone.
- **Long questions** - a reading passage or table sits above its question, left aligned and never cut short. Reading time is added to the timer.
- **Parents** - the dashboard shows the current question year for each subject and whether it is ahead of age.
- **World** - the 3D world stops drawing while another screen covers it. It had kept drawing about 278,000 triangles a frame under every quest. If a device takes the graphics away, the game restarts itself instead of staying blank. With no 3D graphics at all, the illustrated map opens at once instead of after 25 seconds.

**Tests:** 324 pass, format and analysis are clean, and the release web build succeeds. Tests check the bank at every level for one right answer, no repeated options and enough variety, and the longest passage at three sizes and 200% text. The world's sleep and restart were tested in Chrome.

**Not done yet:** a teacher has not reviewed the questions, and levels are our estimate, not a NAPLAN score. Spelling and reading have far fewer distinct questions than numeracy. The older question generators are no longer used by quests but are still in the code. Frame rate has not been measured on a real phone or school tablet.

## 2026-12-22 - A boss on every island, touch controls, and a richer 3D world

**What landed:**

- **Eight bosses** - each zone has its own, standing on its island in shadow (`lib/core/data/zone_boss_data.dart`). Battles ask that zone's questions. Right answers take a star of boss health, wrong ones cost a heart, and three right answers charge a star power that the child spends on a mega hit or a heart back. Heroes get a fourth heart at level 5 and a fifth at level 10. Beaten bosses become friends and step out of the shadow. The rules live in `lib/features/boss/boss_fight.dart`.
- **Fairer boss screen** - it replaces one fixed set of ten questions that moved on after 0.9 seconds. It now waits for the child, shows the explanation, works from the keyboard and with screen readers, and scrolls on small phones. The old screen promised bonus XP but paid stars; the text now matches. The prize is 15 stars and 50 XP (75 stars in Adventure Arena), once a day for each boss. Before, the arena prize could be earned again and again.
- **Touch** - tap to walk anywhere, around scenery and across bridges; tap a character, a "?" block or a golden step to go and use it; tap the hero for a cheer; tap scenery for sparkles; drag to look around; pinch or scroll to zoom.
- **Looks** - a moving sea, a waterfall, swaying grass and flowers, butterflies, hot air balloons, light over each golden step, softer lighting and brighter colours (`tool/world3d/scenery.js`). A slow device drops to a lower resolution, then turns shadows off. The reduced motion setting stops the ambient movement.
- `npm test` in `tool/world3d` now also proves each boss can be reached, using the same path finder as the game.

**Tests:** 312 pass, format and analysis are clean, and the release web build succeeds. A widget test plays a boss battle to the end twice and checks the prize is paid once. Tapping, walking over a bridge, dragging, zooming, a "?" block and the boss screens were tried in a browser; pinch was not, because the test browser has no second finger.

**Not done yet:** Creative Corner and Adventure Arena have no question bank of their own, so their blocks and bosses use the other zones' questions. Frame rate has not been measured on a real phone or school tablet.

## 2026-12-22 - A 3D world to walk through, modelled heroes, a shop that works, and colour everywhere

Session goal: more 3D, more to do, closer to a small role-playing game, with better models, avatar creation, interface and loading screens.

**What landed:**

- **3D world (web)** - `lib/features/world3d` hosts a three.js scene (`tool/world3d`, built to `web/world3d/world.js`). Children walk, jump, collect coins, talk to guardians, answer "?" blocks (1 star and 5 XP each, refilled daily) and step on the golden circle to enter a zone. Flutter still owns every rule and save; the scene only draws and reports events. If 3D cannot start within 25 seconds the illustrated map opens, without changing the player's saved choice. `npm test` in `tool/world3d` proves every bridge, golden step and guardian can be reached; it caught two islands where a child could have been stuck.
- **Heroes** - sixteen animals and eight wearables modelled in Blender (`tool/blender/heroes.py`), with walk, blink and cheer poses and tintable fur and clothes. They replace emoji and painted faces in the creator, map, shop, loading and zone screens.
- **Islands** - the flat zone cards on the map are now rendered islands. An entrance animation bug had been keeping zones invisible; `islands_visible_test.dart` covers it.
- **Shop** - every item now does something: accessories and outfits are worn, backgrounds change the 3D sky, effects leave a trail. Cards show the child's own hero trying the item on. The "special items" never worked, so they are gone and their stars are refunded once.
- **Hero creator** - a full-size hero beside the choices on wide screens, a bright sky, no duplicate previews, and colour swatches that are no longer cut in half.
- **Loading** - a walking hero on a green hill replaces the blank white page while the game downloads, and the in-game loading screen matches it.
- **Colour emoji** - the bundled black-and-white emoji font was overriding the coloured one, so every icon in the app drew as a grey outline. Removing it fixed them all and saved 860 KB.
- **Bright by default** - with no theme chosen, a dark-mode device got the dark theme while Settings said dark mode was off. The default is now light; dark stays a choice.

**Tests:** 305 pass, format and analysis are clean, and the release web build succeeds. The world, creator, shop, map and zone entry were also played through in a browser at desktop size, and the 3D world at phone size.

**Not done yet:** bosses for each zone (added in the entry above), and questions in Creative Corner and Adventure Arena blocks still come from the other zones' banks. Frame rate has not been measured on a real phone or school tablet.

## 2026-10-11 - Numeracy and science learn to teach: authored explanations surface in feedback, every quiz waits for the child, and the AI question worker is actually live again

Session goal (per the continuing brief): continue front- and back-end improvements, refresh the changelog, then ship the build to Cloudflare for testing.

**What landed:**

- **The taught-feedback half of the NEXT_STEPS item is now complete** — numeracy's and science's feedback panels surface the authored ``question.explanation`` (and fall back to the AI explanation when no authored one exists) through a shared `_teachingNote` getter, rendered in a "💡 Why?" panel identical to the literacy MCQ's. Previously these two zones only ever showed the AI explanation (and only when the AI-explanations preference was on), so the hundreds of authored explanations in the numeracy/science question banks never reached the child.
- **Every quiz now waits for the child instead of self-advancing** — the biggest teaching-contract fix of this pass. Numeracy and science previously advanced to the next question 1.5–2 s after an answer, which meant the new teaching note (and the old AI explanation) flashed on screen and vanished before a 7-year-old could read it. Both games now follow the literacy MCQ's contract: session completion is *parked* (`_pendingComplete`/`_pendingForced`, mirroring `MultipleChoiceGame._completeGame`) when the controller ends the game mid-feedback, all advance timers are cancelled, and a `quiz-continue` button ("Continue" / "See my rewards") — same style and theme-ink pairing as the literacy one — hands over to the next question or the results only when the child taps it.
- **Supporting plumbing-fixes found on the way:** `AvatarProvider.setEmotion` leaked a `Future.delayed` reset timer per call — rapid emotion changes stacked callbacks and widget tests ended with pending timers; it is now a single replaceable `Timer` cancelled in `dispose`. Numeracy's and science's answer-advance `Future.delayed` calls became tracked `_delayed()` timers cancelled on dispose and on parked completion, so leaving mid-feedback cannot advance a disposed game (same pattern as the motor countdown fix from 8 October).
- **Back-end: the AI question generator is genuinely live again** — two silent breakages found and fixed: `lib/core/services/ai_question_service.dart` still pointed at `brightbound-question-gen.workers.dev`, which does not resolve; the worker actually lives at `brightbound-question-gen.matt-hurley91.workers.dev`. And the model behind it, `@cf/meta/llama-3.1-8b-instruct`, was **deprecated by Cloudflare on 2026-05-30** — every AI request returned `AiError 5028` and an empty question list. The worker now runs `@cf/meta/llama-3.1-8b-instruct-fp8` (the catalog's same-model FP8 substitute) and was redeployed. Verified live end-to-end: POST returns real Australian-English questions with 4 unique options, correctIndex, hint, and explanation — i.e. the AI fallback path now delivers explanations that the new `_teachingNote` getter renders. The service layer (`AiQuestion.fromJson`, 7-day SharedPreferences cache) already passed `explanation` through; no change was needed there.

**Tests:** 3 new (252 → 255, all passing) in `test/ui/quiz_layout_overflow_test.dart`'s new `taught feedback` group: numeracy shows the authored explanation as a "Why?" note after answering, science does the same, and numeracy hides the note when the question has no explanation (no empty panel). The `_probe` harness gained an optional `validate` callback that asserts against the live tree *before* teardown — feedback assertions must run before `pumpWidget(SizedBox.shrink())` unmounts it. `test/numeracy_game_test.dart`'s completion test was updated to the new contract: 1.6 s after answering, `onComplete` has **not** fired and `quiz-continue` is present, and the callback fires only after tapping it.

**Verified:** `dart format` clean · `flutter analyze` 0 issues (pre-existing `onReorder` deprecation info gone from this run's output) · **255/255 tests** · AI worker verified live with a real round-trip · `flutter build web --release` succeeds.

**Deliberately not done (recorded, not hidden):** logic and storytelling already had authored-explanation surfaces but still auto-advance; matching their contract to the new wait-for-Continue pattern is a natural follow-up. Story Springs' ~46 missing explanations and the NAPLAN bank's ~42 hint-less prompts remain open (CONTENT_QUALITY_REPORT). Screenshot evidence remains impossible in this environment.

## 2026-10-08 - Every zone opens with a quest briefing, honest empty states replace every "coming soon", and the phone-width game bugs those tests found get fixed

Second entry for 8 October (the screens game-feel pass is the first). Session goal (per the continuing brief): continue with the next phases of front and back end improvements, after shipping the earlier build to Cloudflare for the user to test.

**What landed:**

- **Quest briefing on all five remaining practice screens** - the literacy slice's `intro -> activity -> results` rhythm now runs everywhere: a shared `ZoneQuestIntro` wrapper (`lib/ui/components/zone_quest_intro.dart`) gives numeracy, science, logic, storytelling and motor the same `QuestIntro` briefing the literacy zone had - zone pill with emoji, zone guardian companion line, question/round count, the shared 135 XP / 3 star reward framing, difficulty label, NAPLAN chip (via a new `findZoneSkill` lookup), and `Start quest` / `Back to zone` controls. No colour literals in the wrapper; each screen passes its own accent (zone `WorldTokens` colour or theme colour).
- **Questions and configs are now generated once per session** everywhere: numeracy was regenerating its question bank on *every rebuild* (the exact bug literacy and logic already documented - a fresh random set could swap questions under a child mid-quest), and motor was regenerating its arena config on every rebuild. Both now deal once per session and re-deal on "play again".
- **Every placeholder path is gone** - the brief's "kill the remaining placeholder paths" item: numeracy's fake fallback question ("This skill is coming soon! Would you like to practice anyway?") now yields an honest empty state; numeracy's, logic's and storytelling's "Coming Soon!" empty screens became "No questions ready yet" states; the shop's empty-category "Coming soon!" became "Nothing here yet!"; and the unused `placeholder_zone_screen.dart` was deleted along with its index export and colour-allowlist entry. A new guard test (`test/tools/no_placeholder_text_test.dart`) scans `lib/` and fails if "coming soon" ever comes back.
- **Real bugs found by the new tests and fixed:**
  - `LogicGame` overflowed a RenderFlex at phone width twice (the skill-name header row, 67 px, and the 10-question progress dots, 56 px): the header name now truncates with `Flexible`+ellipsis and the dot row scales down through a `FittedBox`.
  - `MotorGame`'s header row overflowed 54 px at phone width: the centre column is now `Expanded`.
  - `StoryGame`'s page-flip fed `Curves.easeOutBack`'s overshooting value straight into `Opacity`, tripping the `opacity <= 1.0` assertion in debug builds (release builds strip asserts and silently rendered invalid opacity); the value is now clamped.
  - `MotorGame`'s 3-second start countdown created an anonymous `Timer.periodic` that `dispose()` could not cancel - it kept ticking for up to a second after leaving the arena. It is now stored in a field and cancelled on dispose.

**Tests:** 6 new (192 -> 198, all passing): `test/features/quest_intro_flow_test.dart` pumps all five practice screens at a real phone viewport (420x900, reduced motion), asserts the briefing lands (Start quest, challenge count, skill title, back control), taps Start, and asserts the zone's real game takes over - tearing the screen down afterwards so activity timers are disposed; plus the placeholder guard test.

**Deployed for testing:** built with `flutter build web --release` and pushed via wrangler to Cloudflare Pages (`wrangler pages deploy build/web --project-name=playbrightbound`); verified live at `https://e2d2fff6.playbrightbound.pages.dev` (and the production alias) - all assets 200, Hive boxes open, zero console errors.

**Verified:** `dart format` clean (244 files) - `flutter analyze` 0 issues apart from the pre-existing `onReorder` deprecation info - **198/198 tests** - colour inventory **2,443 uses / 89 files** (down from 2,444/90 with the deleted placeholder screen) - `flutter build web --release` succeeds (known `flutter_tts_web` Wasm dry-run warning unchanged).

**Deliberately not done (recorded, not hidden):** the *taught feedback* half of the old NEXT_STEPS item is only partly covered - logic/story/MCQ show authored explanations after an answer, but numeracy and science still lean on the AI explanation panel only; NAPLAN Bank explanations/hints authoring (CONTENT_QUALITY_REPORT) is untouched; screenshots still impossible in this environment (preview browser cannot composite Flutter/CanvasKit), so eyeballing remains a manual step for Matt.

## 2026-10-08 - The screens get their thickness: extruded question cards, punch-in feedback, a pedestal for the avatar, and sphere-shaded characters

Session goal (per the continuing brief): part 2 of the visual/game-feel pass - the avatar creation screen, the question screens and the model 3D'ness - with the newly synced account skills (appllama-app-design, high-end-visual-design) as the taste bar and the repo's own [3D direction spec](docs/V2_1_3D_VISUAL_DIRECTION.md) (A3D-6 perspective tilt, top-left key light, extrusion + AO) as the style rulebook.

**What landed:**

- **`ExtrudedCard` (`lib/ui/widgets/extruded_card.dart`)** - the pass's one shared 2.5D primitive: wraps any card so it reads as a physical slab lying on the table - an extruded side face (HSL-derived from the card's accent, darker than the face, light falling off to the right) peeking `depth` px below the card, plus a soft ambient-occlusion shadow, all under `Clip.none` so nothing gets cut. Every colour derives from the accent parameter, so the file holds **zero** direct colour literals and needed no allowlist entry. Its sibling `PunchIn` is a one-shot scale+fade entrance with `easeOutBack` overshoot that stays static under reduced motion.
- **Every subject's question card now has thickness** - numeracy, science, logic and storytelling `_buildQuestionCard` plus the shared literacy `QuestionCard` all wrap in `ExtrudedCard` (accents hoisted into locals where a literal already existed, so the colour inventory went *down*, not up). The shared `QuestionCard` additionally **flips up from a backward lean** (`Matrix4.setEntry(3, 2, ...)` + rotateX driven by its existing entrance controller, skipped under reduced motion) - A3D-6's signature perspective tilt, landing like a card dealt onto a table.
- **Feedback lands instead of popping in** - `PunchIn` wraps the feedback widget in `ResponsiveQuizLayout` (covers literacy/numeracy/science) and the logic/story feedback call sites, so every correct/incorrect banner now punches in with a springy overshoot exactly once when it appears.
- **Avatar creator diorama** - the live preview banner sits on an extruded slab + AO shadow (wrapped outside the `Material` clip so the shadow survives), and the preview character now stands on a tiny extruded **pedestal disc** - the same extrusion language as the world-map board tiles - instead of floating in the bubble. The welcome showcase and review flow inherit the cleaner character rendering below.
- **Characters read as volumes** - `AnimatedCharacter`'s head is sphere-shaded (radial gradient: lighter top-left, darker bottom-right, derived from the skin tone) with a specular dot where the key light hits, the ground shadow gained a soft AO halo so contact patches feather instead of ending in a hard ellipse, and the four repeated leg-rim colours were hoisted into one local. Net colour-inventory effect: **2,447 -> 2,444 uses across 90 files**.

**Tests:** 6 new (186 -> 192, all passing): `test/ui/widgets/extruded_card_test.dart` - slab geometry + `Clip.none` contract, accent-derived side face provably darker than the accent, taps still reach the child face; `PunchIn` starts below rest and settles at 1.0, renders statically under reduced motion, and does not restart when its child updates.

**Verified:** `dart format` clean · `flutter analyze` 0 issues apart from the pre-existing `onReorder` deprecation info (local Flutter 3.47.5; CI pins 3.41.5) · **192/192 tests** · colour inventory **2,444 uses / 90 files** (down from 2,447) · `flutter build web --release` succeeds (known `flutter_tts_web` Wasm dry-run warning unchanged).

**Deliberately not done (recorded, not hidden):** screenshot evidence is still impossible here (the preview browser cannot composite Flutter/CanvasKit frames), so the new surfaces are verified structurally by widget tests; a `flutter run -d web-server` eyeball pass is the recommended manual check. `AnswerFeedbackPanel`/`QuizStatusStrip` in `quiz_widgets.dart` and `RpgCharacter` turned out to be referenced by no screen at all - left untouched rather than polished into scope. Still open from the 3D spec: the authored asset families (islands/landmarks/props, section 4-5) and the A3D-6 `TiltCard` rollout to shop/results/zone-detail.

## 2026-10-07 - The board becomes a game board: shared route geometry, a pawn that actually walks it, Mario-Party spaces, and NAPLAN identity on every quest surface

Session goal (per the continuing brief): a big visual/game-feel pass - avatar creation, the world map, the question screens, the 3D'ness, and the character moving around the map - shaped like a Mario Party board where each stage is a NAPLAN question. This entry covers the world-map + NAPLAN-identity half of that pass.

**What landed:**

- **Shared board route geometry (`lib/core/utils/board_path.dart`)** - one `BoardPath` (quadratic-bezier hops between zone anchors, lifted 30px for depth) is now the single source of truth for the route: `PathPainter`, `WorldMapBoardPainter`'s white track, and the pawn all read it, so the character always stands exactly on the painted track. The two painters previously built the same curve with different control-point lifts (-26 vs -30), i.e. a hairline apart; both now share `BoardPath.defaultLift`.
- **The pawn now genuinely walks the board** - the biggest game-feel fix of the pass. The pawn's position used to be sampled only when the parent widget rebuilt, so travel froze for the whole animation and then jumped to the destination; it now lives inside a `ListenableBuilder` on the move controller and is sampled off the shared `BoardPath` every frame - one hop arc (`-40 * sin`) **per island** instead of one arc for the whole trip, walking animation during travel, iso lerp kept for depth sorting, and the ground shadow following the exact route point via the new `ShadowPainter.avatarScreenOffset`. Travel duration scales with hop count (`700 + 550 * hops` ms) so the pawn keeps a steady pace crossing the board.
- **Mario-Party-style board spaces (`lib/ui/painters/board_tile_painter.dart`)** - 2-5 extruded 2:1 iso tiles per hop, coloured by the destination zone (greyed while locked), with a gold **question space** (amber rim + '?') in the middle of every hop: the board's promise that a NAPLAN question waits at each stage. Added to the colour allowlist as a deliberate 7-use procedural-painter exception; tile identity colours come from `ZoneData.color`, not literals.
- **NAPLAN identity on every quest surface** - `Skill.naplanAreaLabel` turns `multi_step_problems` into `Multi step problems`; `QuestIntro` shows a gold `NAPLAN · <area>` badge beside the zone chip (new optional `naplanLabel`, Wrap-based so it cannot overflow); the MCQ question card shows the same chip in its chip row; and the quest lens leads its feature tags with `NAPLAN` for any zone whose skill bank contains NAPLAN-aligned skills.
- **The world map hydrates skills itself** - cold-start bug found by the travel test: `totalStars` is gated on `SkillProvider.isInitialized`, but nothing on the map ever called `initializeSkills()` (only profile/zone-detail do), so a freshly opened map showed 0 stars, grey routes, and every zone but the first as locked even for a progressed player. `initState` now schedules the hydration in a microtask, the pattern `ProfileStatsScreen` documents for the synchronous `notifyListeners()`.

**Tests:** 18 new (168 -> 186, all passing): `test/world_map/board_path_test.dart` (11 tests: segment/control-point math, anchors at segment boundaries, hop lift, locate/clamp, forward/backward travel symmetry, path bounds), the pawn-travel widget test in `test/world_map/world_map_regression_test.dart` (seeded-storage harness + route stub: pawn position ticks frame-by-frame during travel, then arrival navigates into the zone), and `test/features/naplan_identity_test.dart` (6 tests: label formatting, quest-intro badge present/absent, question-card chip present/absent).

**Verified:** `dart format` clean · `flutter analyze` 0 issues apart from the pre-existing `onReorder` deprecation info (local Flutter 3.47.5; CI pins 3.41.5) · **186/186 tests** · colour inventory 2,447 uses / 90 files (new painter allowlisted at 7) · `flutter build web --release` succeeds (known third-party `flutter_tts_web` Wasm dry-run warning unchanged).

**Deliberately not done (recorded, not hidden):** the avatar-creation screen, the remaining question-screen game-feel, and the model 3D'ness are the next chunk of the same visual pass. Screenshot evidence is still impossible in this environment (the preview browser cannot composite Flutter/CanvasKit frames), so the board look is verified structurally - painters exercised through the world-map tests - rather than visually.

## 2026-10-07 - Every zone on the shared reward loop: session completion, reveal and idempotent transactions migrated across science, numeracy, logic, storytelling and motor

Session goal (per the continuing brief): keep improving and updating. With the tested literacy slice landed on 2026-10-06, this session migrated **all five remaining zones** onto the same proven loop so every results screen awards through one code path.

**What landed:**

- **`SessionCompletion` orchestration (`lib/ui/components/session_completion.dart`)** — `completeSession(context, ...)` is now the single post-session path for every zone: evidence updates (skill progress, spaced repetition, session history, zone mastery) run outside the transaction and are safe to repeat; then exactly one `RewardTransactionService.apply()` keyed on a per-session id; then presentation data for `RewardReveal`. Also ships `backToWorldMap()`, the honest `RewardApplyingCard` ("Packing your reward…") and `RewardErrorCard` (retry is always safe because the transaction is idempotent).
- **All five results screens migrated** — `science_results_screen`, `numeracy_results_screen`, `logic_results_screen`, `story_results_screen`, `motor_results_screen` now take a `sessionId` (+ `skillId`, `zoneId`, `zoneName`, `hintsUsed` where relevant, `history` where the game doesn't record its own) and run `completeSession` in a post-frame callback with applying/error/reveal states. Their private XP formulas (science base-95, logic `correct*18+30`, story `correct*15+25`, motor `targets*12+bonuses`) were deleted in favour of the shared `RewardBreakdown.forSession` formula; `xpEarned` params were removed as dead.
- **Practice screens own the session identity** — each practice screen generates a stable `_sessionId` (and `_sessionStartedAt`) once per session, regenerated only on retry, and logic/story generate their question set **once per session** instead of re-randomising on every rebuild (the same bug the literacy slice found). Daily-challenge tracking was kept everywhere it already existed; the duplicated streak modals and dead achievement calls (`achievement_*`, `one_hundred_correct`, `five_perfect`, `quick_learner` — ids that never existed) were removed.
- **Hints now feed the effort bonus everywhere** — science/numeracy games count hints internally and report them through a new 4th `onComplete` argument; logic/story games count `_hintsUsed` in `_showHint()` and report via `onFinish(correct, total, hintsUsed)` (dead `xpEarned` arg dropped); motor reports 0. `+10 for working it out yourself` is therefore honest on every zone.
- **`RewardTransactionService` star achievements** — the star-count achievements (`stars_10`…`stars_500`) are now fed the live `shop.starBalance` in the single award path; previously nothing ever updated them. `achievement_service.dart` id bugs fixed alongside.
- **Accent consolidation** — each results screen exposes its zone accent as one getter (`Colors.teal` logic, `Colors.purple` story, `Colors.orange` motor) reused by its buttons, keeping the colour-inventory allowlist shrinking (2,440 uses / 89 files).

**Tests:** 4 new tests (164 → 168, all passing): `test/features/zone_session_flow_test.dart` covers logic (puzzle-peaks, history path: apply once + history recorded once + reveal explanation), logic replay (never double-awards, history not duplicated), motor (adventure-arena, apply-once + replay), and science (hints path: effort bonus correctly withheld, 125 XP, replay safe) using the same seeded-storage harness as the literacy suite.

**Verified:** `dart format` clean · `flutter analyze` 0 issues apart from the pre-existing `onReorder` deprecation info (local Flutter 3.47.5; CI pins 3.41.5) · **168/168 tests** · `flutter build web --release` succeeds (known third-party `flutter_tts_web` Wasm dry-run warning unchanged).

**Deliberately not done (recorded, not hidden):** CO-1 placeholder paths remain (story/logic/numeracy "Coming Soon" surfaces, shop), the 3D map rebuild (WM-3/WM-4) and VS-2 colour burn-down are untouched, and `AnswerFeedbackPanel` in `quiz_widgets.dart` is still flagged dead code. Quest intro + taught-feedback beats still exist only on the literacy route.

## 2026-10-06 - First complete vertical slice of the core loop: quest intro → taught encounter → one atomic reward → premium reveal → changed map → explained next step

Session goal (per the current brief): stop auditing and ship one *complete* slice of `recommended quest → intro → activity → feedback → reward → reveal → persisted world change → next recommendation`, validated end to end. The audit that preceded it is in `docs/CURRENT_STATE_AUDIT.md`.

**What the audit confirmed about the loop:**

- `RewardTransactionService` (RE-1, tested, idempotent) had **zero production call sites**. One literacy session awarded XP, stars, streaks and two differently-named achievement streams from two different screens (`skill_practice_screen._onGameComplete()` *and* `quiz_results_screen._processResults()`), exactly as the roadmap tracker had recorded but never reconciled.
- The authored `question.explanation` on every question bank was **never displayed anywhere** — feedback was a praise banner, plus an AI explanation only when an online toggle was on. Correct and incorrect answers both auto-advanced on a 1.5s/2s timer, so a child was hurried past feedback they never received.
- There was no quest-introduction beat, and the map could not say *why* a quest was recommended beyond the fixed string "Recommended for your next quest."
- The results screen's own star row used different thresholds from `ShopService.awardStarsForActivity`, so it could show a star the child had not actually been given (e.g. 40–49% accuracy: 1 star displayed, 0 awarded).

**Implemented:**

- **One reward path.** `quiz_results_screen.dart` now builds a `QuestOutcome` keyed on a per-session id supplied by `skill_practice_screen.dart` and calls `RewardTransactionService.apply()` exactly once; its own `addExperience`/`awardStarsForActivity`/`trackQuestionAnswered`/`trackPerfectScore` calls and the practice screen's duplicate `streak.recordPlay()` were removed. Rebuilding, resuming or revisiting the result replays the cached `RewardResult` instead of re-awarding — proven by a widget test that unmounts and re-pumps the screen with the same session id and asserts XP/star balance are unchanged.
- **Fixed a real RE-1 bug found while wiring it up:** `CosmeticUnlockService.getNewlyUnlocked()` actually returns *every* unlocked cosmetic, so the transaction would have reported the player's whole wardrobe as "newly unlocked" on every level-up. It now snapshots unlocked ids before `updateLevel()` and reports only the difference.
- **`RewardReveal` (`lib/ui/components/reward_reveal.dart`)** — the single choreographed reward moment: session stars → star balance → XP + level bar (with the bar filling to the top and flipping the level label on a level-up) → unlocks queued one at a time → skill-accuracy movement → an "up next" card. It consumes only a persisted `RewardResult`, so it never awards anything itself. Reduced motion collapses to the finished, fully-populated state rather than hiding information; the whole reveal also carries one consolidated semantics label.
- **`RewardBreakdown` (`lib/core/models/reward_breakdown.dart`)** — the XP formula as one pure, tested value object (participation / accuracy bonus / independence bonus) so the reveal can *explain* the number instead of showing a total. The formula is byte-for-byte the one the results screen used before migration, so no child's earnings changed.
- **Quest intro (`lib/ui/components/quest_intro.dart`)** — an animated opening beat wired into `SkillPracticeScreen`: zone chip, title, child-friendly objective, the *reason* this quest is offered, guardian hook, reward preview (XP / stars / challenge count / difficulty word) and one Start action. `SkillPracticeScreen` is now an explicit three-phase session (`QuestPhase.intro → playing → results`), and it generates its question set once in `initState` instead of re-randomising it on every rebuild.
- **Instructional feedback (`multiple_choice_game.dart`)** — the authored explanation now renders after every answer in a "Why?" panel, with a learner-paced **Continue** button replacing both blind timers. The final question's feedback used to be skipped entirely (the controller ends the session from inside `submitAnswer`); completion is now parked until the child taps Continue. Hints still only forgo the optional independence bonus, never the participation reward.
- **Explainable recommendations (`lib/features/world_map/services/recommendation_service.dart`)** — pure, deterministic `review / continue / challenge / new / explore` suggestions built from spaced-repetition due dates, persisted session history and skill state, each carrying a child reason *and* an evidence-citing parent reason. Consumed by the reward reveal's "up next" card, by the world map's recommended-zone reason, and by the quest intro.
- **Living world:** the Quest Lens shows a persisted acknowledgement ("You finished a quest here today") and the zone island raises a **quest flag** (`🚩 Quest done` / `n quests`) driven by `QuestSessionHistoryService` — icon *and* words, never colour alone, and it survives reload because it derives from persisted history.

**Tests:** 26 new tests (138 → 164, all passing): `test/core/reward_breakdown_test.dart`, `test/features/recommendation_service_test.dart` (11 cases incl. determinism), `test/features/literacy_session_flow_test.dart` (intro → encounter → explanation → Continue → results, plus the exactly-once reward assertions), `test/world_map/world_map_world_change_test.dart` (flag, lens acknowledgement, no-history baseline, no generic-reason fallback).

**Verified:** `dart format --set-exit-if-changed` clean · `flutter analyze` 0 issues apart from the pre-existing `onReorder` deprecation info that only appears on the local Flutter 3.47.5 (CI pins 3.41.5) · **164/164 tests** · `flutter build web --release` succeeds (known third-party `flutter_tts_web` Wasm dry-run warning unchanged).

**Deliberately not done (recorded, not hidden):** the other five practice screens still award XP/stars/streaks directly; CO-1 placeholder paths outside the literacy route (story/logic/numeracy/science "Coming Soon", shop) remain; the 3D map rebuild (WM-3/WM-4) and VS-2 colour burn-down are untouched. `AnswerFeedbackPanel` in `quiz_widgets.dart` turned out to be dead code (defined, never referenced) — flagged rather than deleted in this pass. Full list in `docs/CURRENT_STATE_AUDIT.md` §3.

## 2026-09-16 - Fixed the 200% text-scale clamp properly: raised the ceiling, then found and fixed every real overflow it exposed

Picked up Phase 3's flagged starting point from yesterday's session (`docs/PROMPT_MD_EXECUTION_TRACKER.md`): the global text-scale clamp in `lib/main.dart` was capping the real platform accessibility setting at 1.28x, silently defeating a genuine 200% request. Raised it to `.clamp(1.0, 2.0)` (kept the 1.0 floor deliberately — a legibility minimum for young readers, not part of the bug).

Rather than guess which of the app's many screens would overflow once real 200% scaling was actually reaching them, added genuine `TextScaler.linear(2.0)` coverage to both existing responsive-smoke test suites and fixed every real failure they turned up:

- **`world_map/world_map_quest_lens.dart`'s header Row**: the "Quest Board" eyebrow label was `Expanded`, but the status chip (e.g. "Recommended") and the expand/collapse icon button were fixed-size. At 200% scale the chip's own text needed more room than was left regardless of how far the label shrank — overflowed by 82px. Made the chip `Flexible` too, with its own ellipsis, so both compete for space instead of only one being adjustable.
- **`world_map_screen.dart`'s zone-island badge**: the zone's emoji/lock icon `Text` had no `textScaler` override, so its 44/32px `fontSize` doubled to 88/64px at 200% scale — a purely decorative icon-glyph alone consuming the zone island's entire fixed-height badge, overflowing by 60px (unlocked) / 3.3px (locked). Added `textScaler: TextScaler.noScaling` to that one `Text`: it stands in for an icon, not reading content, so it should stay a fixed visual size regardless of the accessibility text setting. The zone name label right below it is real reading content and correctly keeps respecting scaling (already safely bounded by its own `FittedBox`).
- **`avatar_creator_screen.dart`'s "✅ Ready!" / "✍️ Add 2+ letters" status chip Row**: both `Text` children were fixed-size with no `Expanded`/`Flexible` anywhere in the Row — overflowed by 145px at 200% scale on a 390px-wide phone. Wrapped the status label in `Flexible` with ellipsis.
- Test coverage: `test/world_map/world_map_regression_test.dart` gained 6 tests (light+dark, 200% scale, at the narrowest phone breakpoint); `test/startup_responsive_smoke_test.dart` gained 9 (200% variants of onboarding/avatar-creator/world-entry across all 3 viewport sizes it already covers — onboarding needed no fix).
- **Found, not fixed**: at 200% scale and desktop width, `WorldEntryScreen`'s "Enter now" button hit-tests outside the visible render-tree bounds — a genuine Flutter test-framework warning, not a guess. The screen's content is already wrapped in a scrollable, so it's reachable by scrolling rather than a hard failure, but it's flagged in the tracker for the next pass rather than assumed fine because nothing threw.
- Verified: `dart format` clean, `flutter analyze` 0 issues, **138/138 tests passing** (was 123), `flutter build web --release` succeeds.

## 2026-09-15 - Fixed two real bugs the user found live in the deployed app (dark-mode text field, world map overlap)

User feedback on the deployed build: "lots of clipping, and the text boxes to enter names etc has weird colours." This is the first pass in this review that actually ran the app in a live browser rather than working from static code/test review — worked through the avatar creator and world map at phone width in a real dev-server session.

- **Avatar name field showed a hardcoded white box in dark mode**: `lib/ui/screens/avatar_creator_screen.dart`'s name `TextField` had `filled: true, fillColor: Colors.white` on its `InputDecoration`, completely overriding the app's theme, which already has a correct `InputDecorationTheme` for both light (white) and dark (`0xFF2A2E43`) — defined in `app_theme.dart` but never reached because of this override. Combined with the input text colour correctly following the theme (near-white in dark mode), this produced a bright white field with barely-visible text. Removed the override entirely so the field inherits the already-correct theme default. Verified visually in-browser in both light and dark mode after the fix.
- **A real overlap on the world map's compact (phone) layout**: `_buildWorldSelectBanner()` (`Positioned(top: 72)`) and `WorldMapQuestLens` (`Positioned(top: 92)`) occupy overlapping regions on phone-width screens; the Quest Lens paints on top (added later in the same `Stack`), visually clipping the World Select banner. Fixed by hiding the World Select banner on compact layouts — its content (the current zone name) is already shown prominently in the Quest Lens's own header there, so it was redundant as well as overlapping. Verified in-browser at both compact and desktop widths: no overlap at phone width, unchanged and correct at desktop width.
- **Investigated and ruled out, with evidence, two other things that looked like bugs**:
  - A bottom action row that appeared to have a button cut off at the phone-width screen edge. Traced to a deliberate horizontal `SingleChildScrollView` in `_buildBottomActions()`; manually dragging it in-browser confirmed it scrolls correctly and reveals all 5 actions. Not a bug, but flagged as a UX discoverability gap (nothing signals it's scrollable) worth a lighter follow-up.
  - A garbled duplicated-looking name string ("AlAlexex") seen mid-testing. Root-caused to this session's own automated-browser interaction (a click landing mid-string on the canvas-rendered text field, immediately followed by typing without confirming the field's current value first), not an app defect — reproduced the exact mechanism, then confirmed a normal single click-and-type sequence works correctly every time.
- Verified: `dart format` clean, `flutter analyze` 0 issues, 123/123 tests passing, `flutter build web --release` succeeds. The two real fixes were also re-verified visually in a live browser session, not just by the automated test suite.
- Full detail, including what's still open for Phase 3 (a systematic clipping/text-scale audit, and the discoverability polish noted above), in `docs/PROMPT_MD_EXECUTION_TRACKER.md`.

## 2026-09-15 - Typography audit: fixed a font-constant duplication, found a serious global text-scale clamp

Continuing Phase 2 of the `prompt.md` review after the contrast audit above.

- **Font declarations audited and confirmed clean**: all 10 files declared in `pubspec.yaml` (`Fredoka` x3, `Comfortaa` x2, `NotoEmoji` x5) exist under `assets/fonts/` and match exactly — no bundled-but-undeclared or declared-but-missing assets. Every `fontFamily:` reference across `lib/` goes through a named constant; no stray literal font-name strings or typos anywhere.
- **Fixed a small duplication**: `fontPrimary`/`fontBody` string constants were independently declared twice — once in `AppTypography`, again with matching values in `AppTheme` — the same drift-risk pattern as the zone-catalog/companion-emoji duplications fixed earlier this session. `AppTheme` now references `AppTypography`'s constants instead of re-declaring them. Also fixed `main.dart`, which used a raw `'NotoEmoji'` literal instead of `AppTheme.fontEmoji` for the CanvasKit emoji-fallback style.
- **Found, but deliberately did not fix in this pass, a significant defect**: `lib/main.dart:87-93` clamps the app's effective text scale to a hard maximum of 1.28x — `(mediaQuery.textScaler.scale(1) * textScale).clamp(1.0, 1.28)` — regardless of the platform's actual accessibility text-size setting. A user with their OS set to 200% text has it silently forced down to 128%, app-wide. This directly contradicts the brief's own explicit rule: "Do not block text scaling globally." Confirmed via `test/startup_responsive_smoke_test.dart` that the app currently has zero test coverage at any scaled text size (that test explicitly forces `TextScaler.noScaling`), so raising or removing the clamp risks exposing real, currently-invisible overflow across many screens with no existing safety net to catch regressions automatically. Fixing this properly means the systematic clipping/portrait audit that is Phase 3's own mandate, not a same-session token-level change made right before a deploy intended for live testing. Recorded as Phase 3's concrete first task.
- Verified: `dart format` clean, `flutter analyze` 0 issues, 123/123 tests passing (no count change — this pass fixed constants and documented a finding, added no new tests), `flutter build web --release` succeeds.

## 2026-09-15 - WCAG contrast audit for the design tokens: found and fixed 3 real AA failures

Started Phase 2 of the `prompt.md` review (design system) with the contrast requirement it explicitly calls for: "Check meaningful text/icon combinations against WCAG contrast expectations. Include the measured ratios in the audit or test output where feasible."

- Added `test/tools/contrast_audit_test.dart`: computes real WCAG 2.1 contrast ratios using the standard relative-luminance formula (no external dependency needed) for every meaningful `SemanticColors` text/icon/border pair against its background, across both light and dark, and prints every measured ratio to test output rather than asserting silently.
- **Found 3 real AA failures, all in light mode** (dark mode passed every pair measured):
  - `onSuccess` (white) on `success`: 2.24:1, needs 4.5:1 for text/icons. Changed `onSuccess` to black — matches the convention dark mode already used for the same reason — now 9.39:1.
  - `onInfo` (white) on `info` (`0xFF2979FF`, Material Blue A400): 3.98:1. Darkened `info` to `0xFF1976D2` (Blue 700) rather than switching text colour, preserving the conventional white-on-blue look — now 4.60:1.
  - `correctFeedbackBorder` (`0xFF4CAF50`, Green 500) on `correctFeedbackSurface`: 2.47:1, needs 3:1 for a non-text UI boundary. Darkened the border to `0xFF2E7D32` (Green 800) — now 4.56:1.
- Confirmed via grep that none of these three `SemanticColors` values had a production consumer yet — only the separate legacy `AppColors.correctFeedbackBorder`/`.info` constants are what `animated_answer_option.dart`/`quiz_widgets.dart`/`zone_detail_screen.dart` actually render today. Fixing the `SemanticColors` values had zero visual impact on any shipped screen; it closes the gap before anything starts depending on the wrong numbers, ahead of the VS-2 migration that will eventually point those screens at these tokens instead.
- **Not measured by this pass, noted as follow-up:** the legacy `AppColors` equivalents that are actually live in the quiz/zone-detail screens today. Worth the same measurement once VS-2 migrates those call sites, or sooner if a similar defect is suspected there.
- Verified: `dart format` clean, `flutter analyze` 0 issues, **123/123 tests passing** (was 116, +7), `flutter build web --release` succeeds.

## 2026-09-15 - Avatar save/restore race-condition audit: a real startup-hang risk and a silent-persistence-failure bug

Continuation of working through `prompt.md` (see `docs/PROMPT_MD_EXECUTION_TRACKER.md`) — this completes Phase 1's last item, the avatar save/restore/equip audit, following directly from the Player Profile fix above.

- **Startup hang risk (high severity):** `LocalStorageService._mapToAvatar()` (`lib/core/services/local_storage_service.dart`) deserialized a stored avatar record with unguarded direct map access (`data['name']`, `DateTime.parse(data['createdAt'])`, etc.) and no error handling anywhere in the call chain above it — `getAvatar()` → `AvatarProvider.loadAvatar()` → `main.dart`'s fire-and-forget `_checkAppState()` (called from `initState()`, never awaited or wrapped there). A corrupt or partially-written avatar record — app killed mid-write, an old/incompatible schema missing a field — would throw during startup and **hang the splash screen forever**, with no error shown and no way forward for the player. Fixed at both layers: `getAvatar()` now catches deserialization failures and treats them as "no avatar" (the player can create a new one) rather than propagating; `_checkAppState()` also wraps the call defensively as defence-in-depth against any other unexpected startup failure reaching the same dead end.
- **Silent persistence-failure inconsistency (medium severity):** all six `AvatarProvider` mutators (`createAvatar`, `updateAvatarName`, `changeOutfit`, `unlockOutfit`, `unlockAccessory`, `addExperience`) assigned the new value to `_avatar` *before* awaiting `saveAvatar()`. If the save failed (storage error, disk full), the in-memory avatar already reflected a change that was never persisted — a level-up, outfit change, or unlock could appear to work, then silently vanish on the next app restart, with no indication anything had gone wrong in between. Reordered every mutator to build the new value, await the save, and only then commit it to `_avatar` — in-memory state can no longer drift ahead of what's actually on disk.
- Both bugs were in files with **zero prior test coverage** — every existing test used a stub `LocalStorageService` subclass that overrode `getAvatar()`/`saveAvatar()` directly, bypassing the real code entirely. Added `test/services/local_storage_service_test.dart` (5 tests, using a real temp-directory-backed Hive instance — the first test in the repo to exercise the actual deserialization path) and `test/services/avatar_provider_test.dart` (3 tests, using a fake storage service that can be told to fail on demand) to prove both fixes and guard against regression.
- Verified: `dart format` clean, `flutter analyze` 0 issues, **116/116 tests passing** (was 108; +5, +3), `flutter build web --release` succeeds.
- **Phase 1 of the `prompt.md` review (build/runtime/persistence defects) is now complete.** Continuing with Phase 2 onward (design-system token audit, systematic clipping/portrait pass, avatar renderer consolidation, question UI unification) in subsequent work.

## 2026-09-15 - Fixed Player Profile: it was reading a dead, always-empty data model

Root-caused and fixed the long-reported "Player Profile doesn't work" defect, as the first task of working through `prompt.md`'s full product/UX/engineering review (see `docs/PROMPT_MD_EXECUTION_TRACKER.md`, the working checklist for that larger effort — this session covered its Phase 0 baseline and the top of Phase 1; the rest is substantial remaining work, not claimed complete).

- **Root cause**: `lib/ui/screens/profile_stats_screen.dart` read from `StatsService`/`PlayerStats` (`lib/core/services/stats_service.dart`), a legacy data model that nothing else in the app writes to — no quest-completion path, `RewardTransactionService`, or game screen calls any of its mutating methods. `StatsService.getStats()` auto-creates and persists a fresh all-zero record the first time it's queried, so Player Profile always showed Level 1 / 0 XP / 0 stars / 0 activities / all zones but the starter locked, regardless of real play. Confirmed by grep: `StatsService` had exactly two referencing files in `lib/` — itself and the profile screen.
- **Fix**: rewired `ProfileStatsScreen` onto the app's real canonical sources — `AvatarProvider` (identity/level/XP), `SkillProvider` (zone/mastery progress, via the same `WorldMapViewModel.evaluateZoneState`/`calculateTotalStars`/`recommendedZoneIndex` the world map itself already uses, rather than a third reimplementation of the unlock rule), `ShopService` (star balance), `StreakService` (day streak), `QuestSessionHistoryService` (quests completed). Loading/empty/error/content states are now distinct — a hydration failure shows a retry action instead of silently rendering "No progress yet" over a real error. All 8 zones now appear (the old hard-coded list had drifted to 5, missing math_facts/science_explorers/creative_corner). Zone state is shown via label + icon + colour together, not colour alone.
- **Two duplicated/drifted models found and fixed along the way** (same failure class the brief calls out generally):
  - Companion-emoji mapping was independently duplicated in three places and had drifted apart: `world_map_adventure_bar.dart` recognised only 4 of the 16 real companion IDs (the other 12 showed a generic 🧭 in the world map HUD); `world_entry_screen.dart` recognised 12 of 16 (the other 4 incorrectly showed a bear 🐻). Consolidated into `lib/core/models/companion_catalog.dart`. Also fixed `avatar_creator_screen.dart`'s own list, which used placeholder letters ('D', 'T') for dragon/turtle instead of the real emoji (🐉/🐢) that exist for them.
  - The 8-zone catalog was hand-duplicated in `world_map_screen.dart`, `profile_stats_screen.dart` (stale, only 5 zones), `world_entry_screen.dart` and `fantasy_map.dart`. Extracted into `lib/core/models/zone_catalog.dart`; converged `world_map_screen.dart` onto it as a low-risk pure extraction (identical values, verified by the existing world-map test suite). The other two files' copies are noted as remaining debt, not converged in this change.
  - Decoupled `XpBar` (`lib/ui/widgets/xp_widgets.dart`) from the dead `PlayerStats` model — it now takes plain level/XP values, so it isn't tied to one specific stats model.
- **Two real bugs the rewrite introduced, caught by the verification loop before shipping** (worth noting since it demonstrates why the mandated format/analyze/test loop matters, not just "it compiles"): a zone-name + status-chip `Row` overflowed at 390px width (fixed with `Flexible`+ellipsis); a fixed-`childAspectRatio` stats `GridView` overflowed as soon as a label needed two lines and would have overflowed again at larger accessibility text scales regardless of tuning (replaced with a content-sized `Wrap`). Also found and fixed a latent Provider hazard unrelated to this screen specifically: `SkillProvider.initializeSkills()` calls `notifyListeners()` synchronously before its first `await`, which throws "setState() or markNeedsBuild() called during build" if a widget calls it directly from `initState()` — fixed by deferring via `Future.microtask`.
- **Test coverage**: `test/profile_stats_screen_test.dart` was rewritten, not extended — the previous version only pumped a `LocalStorageService` mock and never touched any of the providers the screen actually reads from, so it could pass while the screen displayed entirely fake data (exactly the "simplified mock that conceals hydration failures" pattern to watch for). The new version pumps the real provider graph (matching `test/world_map/world_map_regression_test.dart`'s established pattern) and seeds genuine non-zero state in `ShopService`/`StreakService`/`QuestSessionHistoryService`, asserting the screen shows those exact values.
- Verified: `dart format --set-exit-if-changed` clean, `flutter analyze` 0 issues, **108/108 tests passing** (was 107), `flutter build web --release` succeeds (pre-existing non-blocking `flutter_tts_web` WASM dry-run warning only).
- Not yet done: `docs/CURRENT_PRODUCT_AUDIT.md` write-up, screenshot baseline, avatar save/restore race-condition audit, and the remaining ~9 phases of `prompt.md` (design system audit, portrait/clipping systematic pass, avatar renderer consolidation, question UI unification, full visual asset programme). Tracked in `docs/PROMPT_MD_EXECUTION_TRACKER.md`.

## 2026-09-10 - Extracted Living Board scene depth layer

- Added `lib/ui/screens/world_map/world_map_scene_layer.dart` to own depth ordering for zone nodes and the avatar pawn while preserving parent-provided rendering callbacks.
- `WorldMapScreen` still owns zone/pawn visuals, selection, movement animation, providers, and navigation; the new layer only sorts scene items and preserves per-zone accessibility labels/hints.
- No visible redesign or interaction behavior changed. Existing zone semantics, touch/pointer activation, keyboard navigation, and painter composition remain covered by the integration suite.
- Verified: map/presentation integration (**28 tests**), full Flutter suite (**107 tests**), `flutter analyze --no-pub`, formatting, colour inventory (**2438 usages**), and `flutter build web --release` pass.
- Current parent reduction: `world_map_screen.dart` decreased from 4,227 to 4,203 lines; the new scene-layer boundary is 68 lines. Terrain, shadow, route, pawn, and zone rendering remain the next decomposition targets.

## 2026-09-10 - Moved board-base painter into Living Board module

- Moved the existing board-base `CustomPainter` implementation into `lib/ui/screens/world_map/world_map_living_board.dart` as `WorldMapBoardPainter` without changing its geometry, gradients, route track, selection pulse, or repaint behavior.
- `WorldMapScreen` now supplies the painter as an explicit dependency while `WorldMapLivingBoard` owns the ordered board/terrain/shadow/route layer composition.
- Updated the shrinking colour inventory deliberately: the parent screen budget decreased to 217 and the new Living Board module records its inherited 11 painter colour literals; total inventory remains **2438 usages across 88 files**.
- Verified: map/presentation integration (**28 tests**), full Flutter suite (**107 tests**), `flutter analyze --no-pub`, formatting, colour inventory, and `flutter build web --release` pass.
- Remaining coupling: zone/pawn scene widgets and terrain/route/shadow painters remain active dependencies of the Living Board. Authored assets and deeper scene decomposition remain open.

## 2026-09-10 - Extracted Living Board layer composition seam

- Added `lib/ui/screens/world_map/world_map_living_board.dart` as a narrow composition boundary for the existing board base, terrain, shadow, route, and scene layers.
- Modified `lib/ui/screens/world_map_screen.dart` to provide immutable positions, painter inputs, zoom, avatar position, and the existing scene widget. Providers, selection, travel animation, pawn/zone rendering, callbacks, and navigation remain parent-owned.
- No visual redesign or persistence/state-management change was introduced. Existing painters and map interaction behavior remain active.
- Verified: map/presentation integration (**28 tests**), full Flutter suite (**107 tests**), `flutter analyze --no-pub`, formatting, colour inventory (**2438 usages**), and `flutter build web --release` pass.
- Scope boundary: board painter, terrain painter, route painter, pawn rendering, and orchestration remain coupled to the parent. Authored assets, scene-layer decomposition, and performance budgets remain open.

## 2026-09-09 - Removed legacy commented map presentation code

- Removed the non-executable legacy Adventure Bar and Quest Lens implementations left inside `lib/ui/screens/world_map_screen.dart` after the presentation extraction.
- Runtime behavior is unchanged: the active `WorldMapAdventureBar` and `WorldMapQuestLens` widgets remain the presentation seams, while parent-owned selection, providers, travel, and navigation are untouched.
- Reduced `world_map_screen.dart` from 5,634 to 4,410 lines by removing 1,244 comment-only lines. Colour inventory improved from 2505 to **2438 direct colour usages across 87 files**.
- Verified: full Flutter suite (**107 tests**), map regression (**26 tests**), `flutter analyze --no-pub`, formatting, and colour inventory pass. The normal web release remains verified from the preceding extraction slice; the known third-party `flutter_tts_web` Wasm dry-run warning is unchanged.

## 2026-09-09 - Extracted Adventure Bar and Quest Lens presentation seams

- Added `lib/ui/screens/world_map/world_map_adventure_bar.dart` as a presentation-only Adventure Bar. It receives player/progress snapshots and intent callbacks; the parent retains provider reads, destination behavior, and navigation.
- Added `lib/ui/screens/world_map/world_map_quest_lens.dart` as a presentation-only Quest Lens. It receives selected-zone state, progress, reward preview, and action callbacks; `_moveToZone`, selection, expansion state, and navigation remain parent-owned.
- Added `test/world_map/world_map_presentation_test.dart` covering compact Adventure Menu availability, Quest Lens state copy, expansion, primary action, semantics, and the 48px action target.
- Preserved the committed Adventure Bar and Quest Lens behavior: compact destinations, desktop detail, compact summary, expand/collapse, reward/progress presentation, and travel callbacks remain covered by the parent integration suite.
- Verified: extracted presentation tests plus map regression (**28 focused tests**), full Flutter suite (**107 tests**), `flutter analyze --no-pub`, formatting, colour inventory (**2505 usages**), and `flutter build web --release` pass.
- Remaining coupling: `world_map_screen.dart` still owns the Living Board, painters, pawn travel, and orchestration. Temporary commented legacy presentation bodies remain in the monolith as historical extraction context; they are non-executable and should be removed in a follow-up cleanup once review accepts the new seams.
- The release build retains the unchanged third-party `flutter_tts_web` Wasm dry-run warning; the normal web bundle succeeds.

## 2026-09-09 - Responsive world-map Quest Lens (WM-4 responsive slice)

- Extended the existing `_buildZoneSpotlightPanel` in `lib/ui/screens/world_map_screen.dart` into a responsive Quest Lens without creating a competing navigation or state system.
- Compact layouts now provide a collapsed lens summary with truthful zone state, state reason, mastered-skill progress, XP/reward preview, and one primary Enter/Travel action. Existing detail content remains available through an accessible expand/collapse control.
- Desktop retains the persistent detailed panel. Existing selected-zone state, `WorldMapViewModel` status evaluation, `SkillProvider` progress, `CosmeticUnlockService` reward data, and `_moveToZone` travel/navigation are preserved.
- Added regression coverage for compact expansion/collapse and primary action visibility in `test/world_map/world_map_regression_test.dart`. The compact Adventure Bar remains unchanged.
- Verified: Quest Lens/map regression (**26 tests**), full Flutter suite (**105 tests**), `flutter analyze --no-pub`, full formatting, colour inventory (**2505 usages**), and `flutter build web --release` pass.
- The release build retains the known third-party `flutter_tts_web` Wasm dry-run warning; the normal web bundle succeeds.
- Scope boundary: recommendation reasons remain based on available zone state, not learner-history evidence. Full map decomposition, authored map assets, reward migration, and golden coverage remain open.

## 2026-09-09 - Compact world-map adventure bar (WM-4 responsive slice)

- Reworked the compact branch of `_buildTopHUD` in `lib/ui/screens/world_map_screen.dart` into a responsive identity/progress bar with avatar identity, stars, streak, and an accessible `Adventure menu` for profile, settings, parent dashboard, daily challenges, mini-games, Star Shop, and achievements.
- Removed the pre-existing 360x640 phone HUD overflow allowlist from `test/world_map/world_map_regression_test.dart` and added compact-menu coverage for phone and tablet-width layouts.
- Preserved the desktop HUD and all existing navigation/progression callbacks; the change is limited to the compact presentation path.
- Verified: compact map regression (**22 tests**), full Flutter suite (**101 tests**), `flutter analyze --no-pub`, formatting, and colour inventory pass. The release build remains the final gate for this slice.

## 2026-09-09 - Avatar readability and world-map visual hierarchy pass

- Improved `lib/ui/screens/avatar_creator_screen.dart`: the name field now requests focus on the first step, uses explicit name/length guidance, configures the name keyboard, exposes a clear action, and resolves text colours through `SemanticColors`.
- Improved `lib/ui/widgets/animated_character.dart`: enlarged the head and face treatment so the selected companion remains recognisable in the creator, live preview, and map contexts.
- Improved `lib/ui/screens/world_map_screen.dart`: zone nodes now receive the semantic state calculated by `WorldMapViewModel` and visibly label non-default states such as Recommended, In progress, Boss ready, and Mastered. Landmark placement was adjusted to avoid the state badge, and idle bobbing/selection pulsing was reduced for easier scanning.
- The visual pass reuses existing landmark and character assets; it does not introduce an untracked asset pipeline or new direct-colour budget. Colour inventory is now **2505 direct colour usages across 87 files**.
- Verified after the pass: `dart format`, `flutter analyze --no-pub`, full Flutter suite (**97 tests**), colour inventory, responsive/map smoke tests, and `flutter build web --release` all pass. The known `flutter_tts_web` Wasm dry-run warning remains third-party and does not block the normal web build.
- Scope boundary: the map remains a large active screen. The three-region responsive shell, full direct-colour migration, authored map asset families, and removal of the known narrow-phone HUD overflow remain tracked under WM-3/WM-4/VS-2/WM-7.

## 2026-09-09 - Story Springs drag-to-order vertical slice (IN-1/IN-2 prototype)

- Added `lib/features/interactions/types/drag_to_order.dart`: a reusable ordering interaction with drag handles, forgiving card targets, move-up/move-down controls for keyboard-equivalent access, semantic labelling, and a single submission callback.
- Extended `StoryQuestion` with structured `sequenceItems` and `correctOrder` data. Sequencing questions now derive a safe ordered `correctAnswer` for shared explanation paths instead of assuming every question is multiple-choice.
- Added a curated seed-to-flower ordering question to Story Springs and routed structured sequencing questions through the new interaction while preserving the existing MCQ path for legacy questions.
- Added `test/interactions/drag_to_order_test.dart` covering correct/incorrect submission, move controls, and the structured answer contract.
- Verified: format, `flutter analyze --no-pub`, and the full Flutter suite pass. The colour inventory remains at 2506 direct colour usages across 87 files; the new interaction adds no direct colour debt.
- Scope boundary: this is the first production interaction slice, not completion of the full IN-1 framework or IN-2 rollout across every storytelling sequencing question. Number-line, sorting, evidence-tap, and generator-wide interaction wiring remain open.

## 2026-08-02 - Synced `main` with Sprint 2 work (MO-3, WM-2 pt.1, VS-2); fixed a real CI format/lint failure

- Fast-forward merged `codex/rpg-map-ui-loop` into `main` (clean ancestor, 0 behind/5 ahead) and pushed, bringing MO-3, WM-2 part 1, and VS-2 onto the default branch.
- Watching the resulting CI run surfaced a real failure: 3 files (`world_map_view_model.dart`, `color_inventory_test.dart`, `world_map_view_model_test.dart`) were committed without running `dart format`, failing the `Format check` step. A follow-up commit ran `dart format` on all three, and separately cleaned up two lint warnings (unused `dart:ui show Tristate` imports left over from simplifying disabled-button semantics assertions in `pressable_test.dart`/`juicy_button_test.dart`, and a dead `tapped` variable in the latter, replaced with a real tap+`takeException` assertion).
- Re-ran the workflow after the fix: **Analyze, Test, and Build Web all pass.** Only `Deploy Website to Cloudflare Pages` and `Deploy Flutter Game to Cloudflare Pages` fail, and only because `CLOUDFLARE_API_TOKEN`/`CLOUDFLARE_ACCOUNT_ID` repo secrets are still unset (confirmed via `gh secret list` — empty) — not a code or workflow defect. Setting those secrets requires repo admin access to GitHub Settings → Secrets and variables → Actions; not something fixable from code.
- Attempted a local `wrangler pages deploy` as an alternative path and found the local Windows environment's `PATH` has a malformed entry (`C:\Program Files\nodejs"` — a literal stray trailing quote), which breaks `cmd.exe`'s resolution of `node` when `npm`/`npx` spawn install scripts as subprocesses. Every attempt to install `wrangler` locally (`npx wrangler`, `npm install -g wrangler`) failed partway through for this reason. Did not attempt to fix the system `PATH` directly (an environment/system-settings change, left for the user). Local wrangler deploy remains blocked until either the PATH is corrected or the CI secrets are set and the GitHub Actions path is used instead.

## 2026-07-28 - Colour inventory CI check (VS-2, start)

- Added `test/tools/color_inventory_test.dart`: counts every direct `Color(0x...)` / `Colors.foo` usage under `lib/`, per file, and asserts each stays within a committed allowlist. The allowlist is shrinking-only by design — a count is allowed to drop (as call sites migrate to `SemanticColors`/`ZonePalettes`/`ShapeTokens` from VS-1) but never silently rise, and any new file with direct color usage that isn't already in the allowlist fails the test outright, forcing a deliberate reviewed addition rather than quiet drift.
- **Baseline recorded 2026-07-28: 2506 direct colours across 87 files.** The three largest offenders are `world_map_screen.dart` (295 — mostly its own zone/HUD styling, a WM-3/WM-4 rebuild target), `app_theme.dart` (158 — largely legitimate, it's the token-definition file itself), and `fantasy_map.dart` (126).
- Deliberately did **not** exempt `app_theme.dart`/`semantic_colors.dart`/`zone_palettes.dart` from counting even though they're the token *definitions* and legitimately need literal colors — the test's job is total visibility, not letting any file opt out; their ceilings just aren't expected to shrink much.
- This is the CI-visibility half of VS-2. The actual migration of the 58 `AppColors.textPrimary`/`textSecondary`/`surface` call sites flagged in MO-3/VS-1 notes (bypassing light/dark entirely) is separate follow-on work — this task's job was making regressions in that debt visible and blocked, not fixing it in one pass.

## 2026-07-28 - WorldMapViewModel extraction foundation (WM-2, part 1)

- Created `lib/features/world_map/models/world_map_view_model.dart`: pure model logic extracted from the 5570-line `world_map_screen.dart`, zero Flutter imports. Methods: `calculateTotalStars()`, `isZoneUnlocked()`, `recommendedZoneIndex()`, `zoneProgressFraction()`, `zoneMoodText()`, `zoneFeatureTags()`. All are unit-testable pure functions.
- Created `test/world_map/world_map_view_model_test.dart`: 8 tests covering zone unlock logic (boundary conditions, star requirements), progress calculation, and flavor text. All passing.
- **Scope note:** This is the foundation layer of WM-2. The monolithic `world_map_screen.dart` still contains the view model logic; next step is to refactor the screen to *read* the extracted ViewModel instead of implementing that logic inline. That refactoring (modifying world_map_screen.dart to use the new ViewModel) is a separate followup — this commit extracts the pure logic and proves it's testable.
- All 91 tests passing (84 existing + 8 new, - 1 from ViewModel test naming).

## 2026-07-28 - Pressable component + JuicyButton rebuild (MO-3)

- Added `lib/ui/components/pressable.dart`: headless interaction primitive owns a single `AnimationController` driving press-scale, keyboard activation (Enter/Space), hover/focus tracking, and optional haptic feedback — but draws nothing itself. Callers provide a `builder` to render decoration (gradient, shadow, border) driven by `PressableState` (scale/isPressed/isHovered/isFocused/enabled). This exists so all pressable surfaces in the app (buttons, cards, answer options, zone nodes) share one interaction implementation instead of hand-rolling separate `GestureDetector` + `AnimationController` + focus logic.
- Rebuilt `lib/ui/widgets/juicy_button.dart` on top of `Pressable`: removed dual `AnimationController`s (press + shimmer), kept shimmer as a separate 2s loop, and derived tilt from the shared press scale (`tilt = -(1.0 - state.scale) * 0.3` to preserve the 0.9 press-scale feel). Uses `MotionTokens.of(context).quick` for the AnimatedContainer's color/shadow transitions instead of hard-coded 200ms.
- Tests for both: `test/ui/components/pressable_test.dart` (6 tests covering tap, disabled semantics, press animation, reduced motion, long press) and `test/ui/widgets/juicy_button_test.dart` (8 baseline safety-net tests — label/emoji render, tap trigger, disabled state, loading indicator, press without throw, label ellipsis, shimmer, factories). All 70+ tests passing; JuicyButton rebuild verified backward-compatible by the safety-net suite.
- Updated `lib/ui/components/` and `test/ui/components/` as new directories, mirroring the existing `widgets/` structure for reusable interaction primitives.

## 2026-07-21 - Shared transition kit (MO-2)

- Added `lib/ui/transitions/app_routes.dart`: `ZoneEntryRoute` (scale-up entry, from a tapped element's `originRect` if given, else center), `SheetRoute` (modal-feeling slide-up with a spring overshoot), `CelebrationRoute` (bigger playful scale+fade, for reward reveals). All three read `MotionTokens.of(context)` from the pushing context, so reduced motion is handled automatically. Tests in `test/ui/transitions/app_routes_test.dart` (4 tests) cover navigation for each route plus a reduced-motion completion case.
- Moved `lib/ui/widgets/transitions.dart` to `lib/ui/transitions/transitions.dart`. While moving it, deleted two confirmed-dead classes it contained: `AnswerFeedbackAnimation` and a duplicate `ResponsiveHelper` (a same-named, unrelated class already exists and is actively used at `lib/core/utils/responsive_helper.dart`) — grepped the whole of `lib/` first to confirm neither had any consumer.
- Migrated every real ad-hoc `PageRouteBuilder` and semantically-fitting `FadeSlidePageRoute` call site to the new kit: the one true ad-hoc route (`mini_games_screen.dart`'s game launch) and 9 `FadeSlidePageRoute` call sites across `world_map_screen.dart`/`zone_detail_screen.dart` — modal-feeling navigations (profile, settings, parent dashboard, achievements) to `SheetRoute`; activity/quest entries (boss battle, practice screens, mini-games menu, daily challenges) to `ZoneEntryRoute`.
- Left `main.dart`'s `onGenerateRoute` catch-all on `FadeSlidePageRoute`: it has no `BuildContext` to resolve `MotionTokens` from (`onGenerateRoute: (settings) => ...` doesn't receive one), and mixes both zone-entry and modal-style destinations in one generic handler. `FadeSlidePageRoute` now lives in the transitions folder, so this still satisfies "no ad-hoc `PageRouteBuilder` outside `lib/ui/transitions/`" — it just isn't using a *semantic* route yet.

## 2026-07-21 - Synced `main` with Sprint 1 work; fixed real CI failures found by watching it run

- Fast-forward merged `codex/rpg-map-ui-loop` into `main` (main was 19 commits behind, cleanly ancestor-of, no divergence) and pushed, so the GitHub repo's default branch/README now reflects the rebuilt README, all v2.1 planning docs, and Sprint 1's code changes instead of the pre-audit state.
- Watching the resulting `Build & Deploy` Actions run surfaced two real, previously-failing issues (the two most recent runs on `main` before this had also failed, for the same reasons — not something this session introduced, just newly visible):
  1. `actions/upload-artifact@v3`/`download-artifact@v3` are hard-blocked by GitHub now ("automatically failed because it uses a deprecated version"), not just deprecated — this was failing the `Build Web`/`Build Android`/`Build iOS` jobs outright. Bumped all to `@v4` in `.github/workflows/build-deploy.yml`.
  2. `wrangler` requires Node >= 20; the workflow's `setup-node` steps were pinned to `'18'`. Bumped to `'20'` (and `setup-node` itself from `@v3` to `@v4`).
  3. `Format check` had been failing on `main` prior to this session (`dart format --set-exit-if-changed lib`, no `test/`) — already fixed by the CO-4 change in this session's Sprint 1 work; confirmed the `Analyze` job now passes on the real runner.
- **Still failing, not fixable from code:** `Deploy Website to Cloudflare Pages` fails because `CLOUDFLARE_API_TOKEN`/`CLOUDFLARE_ACCOUNT_ID` repo secrets are empty. `Deploy Flutter Game` will hit the same wall. These need to be set in the repo's Settings -> Secrets and variables -> Actions by someone with admin access; not something fixable in this session.
- Verified the rebuilt README's links resolve: the live-demo badge (`playbrightbound.matthurley.dev`) loads, and the `docs/V2_1_PREMIUM_AUDIT_AND_ROADMAP.md`/`CHANGELOG_CODEX.md` relative links resolve correctly on GitHub's `main` branch view.

## 2026-07-20 - Procedural 3D map painter upgrade (A3D-7) + stale SDK path fix

- Upgraded `lib/ui/painters/terrain_painter.dart`: each zone island is now an extruded isometric platform (24px thickness) with two shaded side faces (HSL lightness -16%/-26%, faking a top-left light source), a rounded bottom seam, a tight ambient-occlusion ellipse under the extrusion, and a darker rim inset on the top face — replacing the previous flat rhombus-plus-glow look. Zero new assets required.
- Polished `lib/ui/painters/path_painter.dart`'s animated travel dots with a drop shadow + top-left highlight (glossy "bead" look).
- Could not capture a before/after screenshot: the app served correctly (`flutter run -d web-server`, clean console/server logs, 200s on all asset requests) but the available screenshot tooling timed out in this environment, reproducing on a fresh tab. Confidence instead comes from `flutter analyze` being clean, the full 66-test suite passing (including the WM-1 structural tests that exercise this painter through `WorldMapScreen`), and the extrusion being straightforward vertex geometry.
- Fixed a stale documented Flutter SDK path: `docs/`, `README.md` said `F:\Flutter\flutter`; the SDK is actually at `E:\Flutter\flutter` on this machine now. Updated all current-instruction docs (README, NEXT_STEPS, the roadmap tracker, FLUTTER_TOOLING_SETUP, VS_CODE_PROBLEMS_TRIAGE) to the correct path; left the historical changelog entry from when `F:\` was correct untouched.
- Added `.claude/launch.json` (`flutter run -d web-server --web-port 5959`) so a future session can preview the app via the Browser pane without rediscovering the SDK location.

## 2026-07-20 - Atomic reward transaction service (RE-1, foundation only)

- Added `lib/core/services/reward_transaction_service.dart`: `RewardTransactionService.apply(QuestOutcome) -> RewardResult` applies XP/level, stars (via `ShopService`), streak (via `StreakService`), and achievement/cosmetic unlock detection as one operation, idempotent by `outcomeId`. Persists to SharedPreferences *before* returning, so a killed-and-relaunched app replays the same result instead of re-earning anything — verified directly in `test/services/reward_transaction_test.dart` by constructing a second service instance against the same prefs.
- Modified `ShopService.awardStarsForActivity` to return the star count awarded (`Future<int>`, was `Future<void>`); confirmed backward-compatible (all 3 existing callers discard the return value).
- Registered via `ServiceRegistry`/`main.dart` alongside the other app-lifetime services.
- **Explicitly not done in this pass:** rerouting existing quest-completion call sites to use the new service. Attempted to migrate the literacy results screen and discovered `skill_practice_screen.dart` and `quiz_results_screen.dart` each run their *own independent* achievement/streak/daily-challenge tracking for the same quiz completion — two divergent fragmented paths, not one. Reconciling both safely is real work that deserves its own focused pass with proper before/after verification, not a bolt-on to this task. Tracked as part of Sprint 5's IN-7/MO-4, which already touch these screens for session pacing and reward reveal.

## 2026-07-20 - World map safety-net tests + real bug fixes found by them (WM-1)

- Added `test/world_map/world_map_regression_test.dart`: 18 tests (3 viewports x 2 themes x 3 checks) covering `WorldMapScreen` renders without exceptions, shows HUD/zone/quest content, and exposes accessible zone semantics. Recorded *before* the WM-2..WM-6 map rebuild so that work has a regression net.
- Scope note: does not use `matchesGoldenFile` pixel comparison — CI runs on ubuntu-latest while this suite was authored on Windows, and font/AA differences would likely fail a Windows-baselined golden on first CI run for reasons unrelated to real regressions. Pixel goldens should be baselined from the CI runner as a fast-follow.
- Writing this test surfaced and fixed a real crash: `_ZoneIslandState`'s keyboard-navigation focus halo used `Container(margin: EdgeInsets.all(-(16 * pulse)))`, which is *always* negative and therefore always fails `Container`'s `margin.isNonNegative` assertion — the app would crash in debug mode any time a zone had keyboard focus (which happens on initial map load via autofocus). Fixed by replacing the negative margin with `Transform.scale` (`world_map_screen.dart`).
- Fixed two real `RenderFlex` overflows: `JuicyButton`'s label wasn't `Flexible` (`juicy_button.dart`), and the "Quest reward" preview row's label wasn't `Flexible` (`world_map_screen.dart`) — both now ellipsize instead of overflowing when their container is narrow.
- Shaved two small fixed gaps (6px→4px) in the zone-card icon column that were causing sub-2px `RenderFlex` bottom overflows at certain viewport/scale combinations.
- Two pre-existing overflows remain, explicitly allowlisted in the test by exact size + message (so anything new or larger still fails):
  1. A 1.00px hairline overflow at the 1366x768 desktop breakpoint (non-compact layout branch) — debug-assertion-only, invisible in release builds, not worth patching blindly without knowing which of many Columns is 1px too tall.
  2. A ~176px overflow in the top HUD Row at the 360x640 phone breakpoint — the top HUD packs a player chip, 3 nav buttons, and 4 stat badges into one non-`Flexible` Row with no width budget. This is not a small patch; it is *exactly* the P0 acceptance criterion ("no overlap/clipping at 360x640") that task **WM-4** (three-region responsive shell) exists to fix properly. Redesigning the HUD ahead of that rebuild risks new bugs in a screen about to be replaced. This allowlist entry should be deleted the moment WM-4 lands.
- Fixed an unrelated test-scaffolding bug found while building the harness: `CosmeticUnlockService` is a process-wide singleton (`factory` constructor); providing it via `ChangeNotifierProvider(create: ...)` instead of `.value(value: ...)` caused Provider to call `dispose()` on the shared singleton when the first test's tree unmounted, permanently poisoning it for every test that ran afterward in the same process. This is a trap any test touching `CosmeticUnlockService` or `AudioManager` (also a singleton) can hit.

## 2026-07-20 - Semantic theme extensions (VS-1)

- Added `lib/ui/themes/semantic_colors.dart`: `SemanticColors` `ThemeExtension` with light/dark values for success/warning/info/reward, text tones, correct/incorrect feedback, and subtle/disabled surfaces. Dark values are tonally separated (own dark palette), not the light palette darkened by alpha.
- Added `lib/ui/themes/zone_palettes.dart`: `ZonePalettes` `ThemeExtension` with light/dark primary/secondary/glow/route colours for all 8 zones, keyed by the snake_case zone ids already used by `skill_database.dart`/`player_stats.dart`/`daily_challenge.dart` (`word_woods`, `number_nebula`, ...). `forZone()` normalizes kebab-case input too.
- Added `lib/ui/themes/shape_tokens.dart`: `ShapeTokens` extension mirroring the existing `AppBorders`/`AppSpacing` constants, so the future component kit (VS-3) can read radii/spacing/elevation the same way it reads colours.
- Registered all three extensions on both `AppTheme.lightTheme()` and `darkTheme()`.
- Marked `AppColors`, `AppMotion`, and `WorldTokens` in `app_theme.dart` with doc comments pointing at their replacements; a grep confirms 58 existing call sites still read `AppColors.textPrimary`/`textSecondary`/`surface` directly, bypassing brightness — that migration is scoped to VS-2 (Sprint 2+), not this task.
- Discovered `AppMotion` was already in active use in 10 files; it cannot be reduced-motion-aware (static consts, no `BuildContext`), which is exactly why `MotionTokens` (MO-1) exists. Call-site migration is scoped to MO-2/MO-3.

## 2026-07-20 - Motion tokens (MO-1)

- Added `lib/ui/themes/motion_tokens.dart`: named durations (instant/quick/standard/emphasised/celebration), named curves (standard/enter/exit/bounce/elastic), and press/hover distances, all resolved via `MotionTokens.of(context)`.
- Reduced motion is resolved through the existing `MediaQuery.disableAnimations` flag (already combines platform preference and the in-app accessibility toggle in `main.dart`) rather than re-reading `VisualAccessibilityService` directly, so there is exactly one source of truth.
- Celebration timing intentionally collapses to `standard` (not zero) under reduced motion, since reward-reveal sequences carry information, not just decoration.
- New animation code should consume these tokens instead of hard-coding `Duration`/`Curve` literals; this is the foundation the transition kit, juice pass, and reward reveal (MO-2..4) build on.

## 2026-07-20 - CI: test gate and full-branch coverage (CO-4)

- `build-deploy.yml`: format check now covers `test/` as well as `lib/`, matching the local verification commands.
- Added a dedicated `test` job (`flutter test`) that gates the web build; `build-web` now depends on `test` passing, not just `analyze`.
- Pull requests from any branch now trigger CI (previously only `main`/`develop` PRs did), so feature branches get the same signal before merge.
- Regenerated `.dart_tool/package_config.json` via `flutter pub get`; it had stale absolute paths from a different machine/user (`Charlotte Hurley` profile) that broke `dart format`/`analyze` locally.

## 2026-07-20 - v2.1 Release Planning Suite

- Added `docs/V2_1_RELEASE_EXECUTION_PLAN.md`: workstreams, task IDs, owners, and a 7-sprint roadmap for the v2.1 "Living World" release.
- Added `docs/V2_1_3D_VISUAL_DIRECTION.md`: a self-contained 3D/game-visual spec — pre-rendered 2.5D isometric art direction, asset pipeline, per-zone art bible, and 8 runtime rendering tasks (A3D-1..8) building on the existing `isometric_engine.dart`.
- Added `docs/V2_1_ROADMAP_TRACKER.md`: the working checklist mapping every sprint task to exact files to create/modify/delete, plus the target end-state directory structure.
- Repointed `docs/NEXT_STEPS.md` at the tracker as the day-to-day source of truth.

## 2026-06-19 - GitHub README and v2.1 Premium Audit

- Rebuilt the GitHub README with current positioning, colourful badges, live/documentation links, asset galleries, status tables, architecture, verification, deployment, and honest release status.
- Added `docs/V2_1_PREMIUM_AUDIT_AND_ROADMAP.md`, covering unfinished functionality, a major world-map redesign, visual system, assets, motion, themes, accessibility, content, progression, parent trust, performance, architecture, delivery phases, and acceptance criteria.
- Designated the audit as the current source of truth in `docs/NEXT_STEPS.md`.
- Prioritised reachable placeholders, map test gaps, partial semantic-theme adoption, and the active map's monolithic structure as release risks.

## 2026-06-19 - Profile Progress Empty-State Fix

- Fixed `ProfileStatsScreen` so it clears loading when no avatar exists instead of showing a spinner indefinitely.
- Added a centered empty state that explains how progress begins once an avatar and quest exist.
- Made the profile header title ellipsize safely on narrow screens.
- Added `test/profile_stats_screen_test.dart` to lock the no-avatar empty state without touching Hive storage.

## 2026-06-18 - First-Run Interaction and Viewport Smoke Tests

- Added a `Surprise me` avatar creator action that randomizes character, color, starter outfit, and preview animation.
- Added a visible onboarding Back control to match the existing keyboard back navigation.
- Added an `Enter now` world-entry action so users can skip the timed intro handoff.
- Fixed world-entry badge/loading row constraints found by viewport smoke testing.
- Reworked `AnimatedCharacter` blink scheduling from uncancelable `Future.delayed` calls to a cancelable `Timer`, preventing pending animation timers after disposal.
- Added `test/startup_responsive_smoke_test.dart` covering splash, onboarding, avatar creator, and world-entry at phone portrait, tablet portrait, and laptop sizes.
- Updated `README.md` with the current first-run/replayability state and the focused viewport smoke-test command.

## 2026-06-18 - Startup, Onboarding, and Avatar GUI Polish

- Turned `ResponsiveWrapper` into a real app-level interaction wrapper with reading-order focus traversal and mouse/touch/stylus/trackpad drag support.
- Made the splash screen scroll-safe, centered, max-width constrained, and less cluttered on cramped portrait/short viewports.
- Added keyboard navigation to onboarding, centered the onboarding frame, and made static/interactive onboarding pages scroll and scale for phones, portrait tablets, and laptop windows.
- Smoothed avatar creation with a centered max-width wizard frame, trimmed two-letter name validation, reduced-motion-aware page changes, and reduced particle work.
- Changed avatar character selection to use a vertical grid on narrow portrait devices while preserving the wider paged selector.
- Shortened and centered the world-entry handoff, added reduced-motion handling for its looping animations, and constrained the intro stage for tablet/desktop readability.
- Verification: `dart format lib test`, `flutter analyze`, `flutter test`, and `flutter build web --release` pass. The release build still reports known third-party `flutter_tts_web.dart` Wasm dry-run warnings.

## 2026-06-18 - Replayability Data Spine

- Completed the Phase 0 verification loop: `dart format lib test`, `flutter analyze`, `flutter test`, and `flutter build web --release` all pass.
- Added `QuestSessionSummary` and `QuestSessionHistoryService` for local, privacy-first session history.
- Registered quest session history through `ServiceRegistry` and the app provider tree.
- Wired Numeracy, Literacy, and Science quiz completions to record session summaries with zone, skill, score, accuracy, hints used, difficulty, question IDs, and fresh/repeated question counts.
- Added `QuestionVariationHelper.buildSessionQuestionSetWithStats` so replayability systems can track novelty during question selection without breaking existing callers.
- Added tests for quest session history and question freshness stats.
- Verification: release web build successful. Remaining Wasm dry-run warnings are from third-party `flutter_tts_web.dart`.

## 2026-06-18 - Replayable RPG Roadmap

- Added `docs/REPLAYABLE_RPG_POLISH_ROADMAP.md` as the current product/engineering roadmap for replayability, RPG progression, customization, interaction variety, visual polish, parent insight, and performance hardening.
- Updated `docs/NEXT_STEPS.md` to point at the new roadmap and align the next product layer around quest replayability, reward visibility, interaction variety, and cosmetic collection loops.

## 2026-06-18 - Quiz Responsiveness, Motion, and Question Quality Pass

- Made the shared quiz layout choose side-by-side mode only when both width and height can support it, with scrollable columns to avoid clipped question/answer content.
- Reduced hover/card shadow work in shared responsive quiz controls and made those transitions respect reduced-motion preferences.
- Lightened shared answer-option shadows, skipped decorative entrance/shake effects in reduced-motion mode, and allowed longer answer labels.
- Updated the shared question card so longer prompts are no longer truncated and the card is cheaper to paint.
- Changed adaptive difficulty to start new skills at level 3 and adjust more steadily based on recent performance.
- Hardened enhanced question helpers so shuffled options are unique, correct answers are always included, and plausible wrong-answer generation cannot stall in tight ranges.
- Reworked generated homophone questions into sentence-completion prompts with meaningful distractors and explanations.
- Added focused tests for adaptive difficulty and enhanced question helper behavior.

## 2026-06-14 - Responsiveness and Animation Optimisation

- Stopped Star Shop item cards from running continuous idle pulse animations while the grid is static.
- Reduced Mini Games idle animation work by disabling always-on card floating and only pulsing the game timer during the final 10 seconds.
- Capped web particle counts and wrapped particle/cloud painters in repaint boundaries to limit background repaint cost.
- Disabled world-map ambient float/path animations on compact layouts while preserving travel and interaction animations.

## 2026-06-14 - Repository Sync and GitHub README

- Added a root `README.md` for GitHub with app overview, current product direction, local development commands, Cloudflare deployment notes, and links to current planning docs.
- Prepared the remaining local worktree changes for an intentional broad GitHub sync after the RPG map/shop branch work.
- Added a Star Shop gear summary strip using existing inventory/chest/gold visual assets to surface owned rewards, current outfit, and star balance.
- Upgraded the world-map quest reward card with cosmetic reward progress, tappable reward previews, and direct Avatar/Star Shop actions.
- Replaced the mixed legacy root `wrangler.toml` with a minimal Cloudflare Pages config using `pages_build_output_dir`.

## 2026-06-14 - RPG Loop Stabilization Start

- Added `/shop` as a first-class app route and surfaced the Star Shop from the world-map action dock.
- Added a Star Shop shortcut to the world-map avatar info sheet so character progression and item rewards are easier to discover.
- Connected successful shop outfit/accessory purchases to `AvatarProvider` unlocks.
- Added shop outfit IDs to `CosmeticsLibrary.defaultOutfits` so purchased shop outfits can resolve to visible avatar/map-pawn styling.
- Reworked the world-map safe field so zones and the avatar avoid the right quest board and bottom action dock.
- Replaced the sparse top-left HUD badge with a compact character card showing avatar, level, and XP.
- Aligned the map control rail to the quest board dimensions and spread the world positions across the playable map area.
- Updated Star Shop item details with reward-impact previews and direct outfit equip actions.
- Made purchased shop outfits auto-equip so the reward is immediately visible on the map character.
- Replaced the stale Phase 6 `docs/NEXT_STEPS.md` with a current RPG-loop stabilization plan.
- Added `test/shop_rpg_loop_test.dart` coverage for shop purchase behavior and shop outfit/avatar visual ID consistency.

## 2026-05-21 - Zone Routing and Progression Consistency Pass

- Fixed the `/number-nebula` and `/math-facts` routes so each opens the correct zone skill set.
- Added canonical zone ID normalization to `SkillProvider`, accepting route-style kebab IDs, curriculum snake IDs, display names, and emoji-prefixed names.
- Changed zone skill lookup to use `SkillDatabase` skill IDs rather than broad strand filters, preventing unrelated communication skills from leaking between Word Woods and Story Springs.
- Normalized zone IDs when launching skill practice screens so progress metadata and guardian/result flows receive consistent IDs.
- Updated literacy/creative practice AI prefetching to use the active zone instead of always prefetching Word Woods.
- Hardened `SkillDatabase` zone lookups, names, and descriptions for kebab-case route IDs, Math Facts, Science Explorers, and Creative Corner.
- Added regression coverage for zone ID normalization and the Math Facts subset.
- Verification: `dart format` successful, `flutter analyze` clean, `flutter test` passing, and `flutter build web --release` successful. Remaining Wasm dry-run warnings are from third-party `flutter_tts_web.dart`.

## 2026-05-21 - Zone Detail Flow and World Token Functionality Pass

- Fixed `WorldTokens.fromZoneId` so snake_case route IDs, kebab-case token IDs, display names, and subject strings resolve to the correct zone identity instead of falling back to Word Woods.
- Passed canonical zone IDs into `ZoneProgressCard` so each zone progress panel now uses the right themed colors and progress styling.
- Added a zone-detail `Recommended Next` card that chooses an unlocked, not-yet-mastered skill and offers direct start/details actions.
- Added skill sorting controls for recommended order, progress, difficulty, and fewest attempts.
- Added a proper empty-filter state with a reset action when a selected filter has no matching skills.
- Verification: `dart format` successful, `flutter analyze` clean, `flutter test` passing, and `flutter build web --release` successful. Remaining Wasm dry-run warnings are from third-party `flutter_tts_web.dart`.

## 2026-05-21 - Zone Detail and Skill Progression Visual Step

- Upgraded skill cards with richer layered surfaces, asset-backed state watermarks, clearer status pills, stronger progress bars, improved mini stats, and more premium play/lock actions.
- Refreshed the zone progress card with quest artwork, stronger percentage typography, themed progress coloring, and a cleaner summary layout.
- Enhanced the zone header avatar presentation with a larger dimensional character frame and more polished name badge styling.
- Verification: covered by the follow-up `dart format`, `flutter analyze`, `flutter test`, and `flutter build web --release` run. Remaining Wasm dry-run warnings are from third-party `flutter_tts_web.dart`.

## 2026-05-21 - Visual System, Map, Player, and Quiz GUI Pass

- Tightened global typography tokens by removing stray letter spacing from core display, label, and button styles for cleaner Fredoka/Comfortaa rendering.
- Upgraded shared answer options with stronger card depth, rounder option badges, clearer selected/correct/incorrect surfaces, larger answer text, and smoother visual hierarchy.
- Reworked the shared `QuestionCard` with richer gradients, a scroll asset motif, improved question metadata chips, and larger Fredoka question text.
- Polished Numeracy, Science, Puzzle Peaks, and Story Springs question panels with consistent Fredoka question typography and cleaner compact labels.
- Improved the shared `AnimatedCharacter` renderer with brighter head rings, dimensional body gradients, outfit highlights, and more finished leg styling.
- Enhanced the world map static backdrop with a sun glow, soft clouds, and meadow contour lines for reduced-motion/static layouts.
- Refined the board-game world-map avatar pawn with a stronger base, dimensional body, brighter character frame, and consistent nameplate typography.
- Verification: `flutter analyze` clean, `flutter test` passing, and `flutter build web --release` successful. Remaining Wasm dry-run warnings are from third-party `flutter_tts_web.dart`.

## 2026-05-21 - Reduced-Motion and Animation Stability Sweep

- Added reduced-motion handling to Numeracy, Puzzle Peaks, Adventure Arena, and Story Springs result screens so celebratory animations render immediately and stop looping when calmer motion is requested.
- Hardened delayed result-screen animation callbacks so they do not resume after disposal or after reduced-motion mode has been enabled.
- Removed wall-clock sampling from Story Game floating background elements, using controller progress instead for deterministic repaint behavior.
- Updated shared `AnimatedCharacter` to stop bounce, walk, blink, and particle loops in reduced-motion mode, giving avatar and guide visuals a static presentation across the app.
- Verification: `flutter analyze` clean and `flutter test` passing.

## 2026-05-20 - Science Lab Visual Polish and Motion Cleanup

- Replaced plain Science Explorers loading, error, and empty-question states with branded lab cards, themed progress, retry/back actions, and clearer child-facing copy.
- Updated the new Science Explorers results screen to respect reduced-motion mode by stopping the looping pulse and rendering the score summary immediately.
- Made Story Springs floating result decorations deterministic from their animation controller instead of sampling wall-clock time during paint.
- Verification: `flutter analyze` clean and `flutter test` passing.

## 2026-05-20 - End-to-End Gameplay Completion Sweep

- Added a dedicated Science Explorers results screen so science sessions now finish with accuracy, stars, XP, retry, and back-to-zone actions instead of immediately popping out of the activity.
- Connected Science Explorers completion to skill progress, spaced repetition, avatar XP, star rewards, achievements, daily challenges, streak milestones, and zone mastery checks.
- Passed the selected science skill name through from the zone detail route into the science game and results flow.
- Hardened literacy, numeracy, and science answer selection so keyboard Enter cannot submit an invalid answer index before a choice is selected.
- Fixed the app-side web Wasm dry-run warning in Settings by removing explicit `double`/`int` runtime checks from setting persistence.
- Verification: `flutter analyze` clean, `flutter test` passing, and `flutter build web --release` successful. The remaining Wasm dry-run warnings are in the third-party `flutter_tts_web.dart` package code.

## 2026-05-20 - Avatar Creator, Unlocks, and Touch Scaling Pass

- Expanded avatar creation with four additional companions: Quinn Quokka, Perry Platypus, Tara Turtle, and Nova Dragon.
- Added renderer/color support for the new companion IDs in `AnimatedCharacter`.
- Added two extra starter outfits, `Sky Scout` and `Garden Hero`, and made avatar creation persist the selected starter outfit.
- Added an outfit selector directly into the style step so customization is more than just color choice.
- Added a visible unlock preview strip showing starter styles and future level-based outfit/accessory rewards.
- Reworked the character picker into a horizontal, swipe-friendly grid with larger touch cards to reduce unintuitive vertical scrolling on touch devices.
- Repaired and verified the mini-games card semantic/tool-tip polish from the previous pass.
- Verification: `flutter analyze` clean and `flutter test` passing.

## 2026-05-20 - Premium World Map Board-Game Pass

- Added a raised board-game base under the world islands with layered side depth, soft shadowing, route track glow, and per-world landing pads.
- Added a central `World Select` banner that reflects the currently selected world and makes zone selection feel more intentional.
- Reworked the map avatar into a pseudo-3D board-game pawn with pedestal, body, character head, nameplate, and level badge.
- Tied the pawn visual identity to the avatar's selected outfit color so avatar creation choices carry into the world map.
- Kept the implementation in Flutter's existing isometric map stack rather than introducing a full 3D engine, preserving performance and maintainability for mobile/web/tablet.
- Verification: `flutter analyze` clean.

## 2026-05-20 - Clipping and UI Lag Stabilization Pass

- Preserved Copilot/user edits in `world_map_screen.dart` and built on the existing short-viewport/static-effects direction.
- Added world-map ambient animation gating so floating/path animations stop on web, short viewports, and reduced-motion mode.
- Replaced expensive static world-map background fallback with a lightweight non-repainting painter.
- Reduced world-map particle load on animated layouts and removed it from static/performance layouts.
- Updated shared `AnimatedCloudBackground` to stop its ticker when animations are disabled and to repaint only when time changes.
- Updated shared `ParticleBackground` to stop its ticker in reduced-motion mode, use deterministic animation progress instead of wall-clock time in paint, and repaint only when input/progress changes.
- Reworked the mini-games hub grid so cards use stable scrollable sizing instead of being squeezed into short viewports.
- Made mini-game cards internally responsive so icon, text, and play button scale down instead of clipping.
- Verification: `flutter analyze` clean and `flutter test` passing.

## 2026-05-19 - Technical, Gameplay, UI, UX, and Safety Upgrade Pass

### Architecture and Data Flow

- Added `QuizPreferencesService` to centralize quiz preference loading for auto-read, AI hints, AI explanations, and AI cloud mode.
- Exported quiz preferences through the core services index.
- Replaced duplicated SharedPreferences quiz preference loading across numeracy, literacy, science, logic, and storytelling game widgets.
- Added `ZoneData.skillZoneId` as the canonical conversion point from route/map kebab-case IDs to curriculum snake_case IDs.
- Updated world map and zone detail skill routing to use the canonical skill zone ID mapping.
- Added explicit `math_facts` skill database and route handling so Math Facts opens the correct numeracy flow.
- Fixed `science_explorers` skill grouping so science progression resolves to the science strand instead of an unrelated fallback.

### Performance and Runtime Stability

- Reduced splash delay from a forced 3 seconds to a shorter minimum delay after avatar loading.
- Reworked `AudioManager` sound effects to use a small reusable SFX player pool instead of allocating temporary players per sound.
- Converted Memory Match timer logic to a cancellable `Timer` and ensured it is cancelled on dispose, win, and exit.
- Removed noisy avatar/local-storage debug logs that could expose player profile details.
- Kept game visual layers such as terrain, paths, shadows, and map objects behind `RepaintBoundary` where already established by the map architecture.

### Question and Answer Systems

- Added `GameSessionController.lastPointsEarned` so feedback reflects the actual score awarded rather than estimated values.
- Added `lastTimeBonus`, `lastAnswerCorrect`, `accuracy`, and `streakLabel` to support richer feedback and summary UI.
- Updated numeracy, literacy, and science feedback flows to use actual points earned.
- Added a reusable `AnswerFeedbackPanel` for consistent feedback with explanation, points, speed bonus, and streak chips.
- Improved `QuestionCard` visual hierarchy with semantic labels, clearer question context, a “Choose one answer” affordance, and richer card styling.
- Upgraded `TtsSpeakerButton` with keyboard activation, hover/focus styling, larger touch target handling, semantics, and stop/read toggle behavior.
- Improved `AnimatedAnswerOption` with focus, hover, semantics, keyboard activation, stronger selected/correct/incorrect visuals, and larger touch targets.

### Mini-Games

- Fixed Pattern Puzzle easy shape option generation so it reliably produces four distinct choices.
- Added keyboard navigation to Pattern Puzzle: arrow keys move answer focus, Enter/Space submits.
- Added visible selected answer styling and semantics to Pattern Puzzle options.
- Added keyboard navigation to Memory Match: arrow keys move card focus, Enter/Space flips.
- Added visible focus rings and semantic hints to Memory Match cards.
- Added keyboard navigation to Word Search: arrows move the active cell, Space selects, Enter checks, Escape clears.
- Improved Word Search selection validation so selected letters must form a straight line.
- Added reversed-word matching to Word Search.
- Improved Word Search, Pattern Puzzle, and Memory Match stat rows with wrapping layouts for small screens.

### World Map

- Added asset-backed landmarks to zone islands using existing project assets such as crystals, scrolls, keys, chests, quest art, logs, and gold.
- Added map zoom state and controls.
- Added keyboard zoom shortcuts.
- Added previous/next zone map controls.
- Added a recommended “Next Quest” route and quick action.
- Fixed numeric keyboard shortcuts so zones 1-8 are reachable instead of only zones 1-5.
- Scaled terrain, paths, shadows, and map object layers together during zoom.
- Added stronger visual identity to zone spotlight and island affordances.

### Avatar and Character Creation

- Added keyboard navigation across avatar character choices.
- Added keyboard navigation across color choices.
- Added Escape/back and Enter/Space continue/create behavior where appropriate.
- Added asset props to character cards and the color preview area.
- Improved character card visual presentation with richer gradients, stronger selection states, semantic labels, and clearer character identity.
- Improved color swatch semantics and touch/keyboard affordances.

### Backend and Worker Safety

- Added request validation to the question generation worker for zone, skill, age group, count, difficulty, and length/character constraints.
- Added `ALLOWED_AGE_GROUPS` validation to the worker.
- Added timing-safe password comparison to the API.
- Added minimum password length checks for registration and password change paths where available.
- Verified JavaScript syntax for `workers/question-gen/index.js` and `brightbound-api/src/index.js` when tooling was available.

### Accessibility and Child UX

- Added semantics to answer options, Memory Match cards, Pattern Puzzle options, Word Search cells, avatar cards, color swatches, map controls, and zone islands.
- Added larger touch targets and focus rings for shared buttons and question controls.
- Added keyboard flows for mouse/keyboard users across major quiz and mini-game interactions.
- Improved mobile responsiveness of repeated stat bars by replacing fragile fixed rows with wrapping layouts.
- Improved visual feedback for correct answers, incorrect answers, streaks, score gains, and selected/focused controls.

### Known Verification Limits

- `flutter` and `dart` were not available on PATH in the current environment, so `flutter analyze`, `dart format`, and Flutter test runs could not be executed locally.
- Later command execution was blocked by the environment usage/approval gate, so final shell verification of the last patch set could not be completed.
- VS Code reports 318 problems. These should be triaged with `flutter analyze` once Flutter SDK access is restored.

### Documentation Added

- Added this systematic changelog.
- Added `README_CODEX_AUDIT.md` as a concise audit summary and handoff note.
- Updated `README.md` with links to the changelog, audit note, and VS Code triage guide.
- Added `docs/VS_CODE_PROBLEMS_TRIAGE.md` with a repeatable plan for reducing the reported 318 VS Code problems.

### Follow-Up Enhancement Pass

- Hardened `GameSessionController.submitAnswer` and timeout handling so answers cannot be submitted while the game is not actively playing.
- Added score-change callback support for normal correct answers.
- Added `hasPerfectRun` and `isOnFinalQuestion` summary flags for result and feedback screens.
- Added `QuizStatusStrip`, a reusable status component for question progress, score, lives, streak, and timer display.
- Added `LearningFeedbackHelper` for consistent child-friendly encouragement, mastery messages, hint prompts, and adaptive difficulty delta suggestions.
- Surfaced `LearningFeedbackHelper` through `GameSessionController` with `encouragement`, `masteryMessage`, and `suggestedDifficultyDelta` getters.
- Added `docs/FLUTTER_TOOLING_SETUP.md` with the exact Flutter/Dart setup needed to run formatting, analysis, and builds locally.

### Analyzer and Test Cleanup

- Confirmed Flutter SDK is installed at `F:\Flutter\flutter`.
- Ran `flutter pub get` successfully using the explicit SDK path.
- Fixed analyzer-blocking syntax in `question_variation_engine.dart`.
- Fixed shuffled numeracy variation questions so `correctIndex` matches the shuffled option position.
- Removed invalid `@override` annotations from static variation-generator methods.
- Used the literacy variation context/reference pools so they are no longer dead fields.
- Removed unused AI cloud-mode fields from quiz widgets where the preference is applied through `QuizPreferencesService`.
- Removed an unused confetti data class from literacy results.
- Fixed async `BuildContext` usage in startup navigation.
- Ran `dart format lib test`.
- Fixed remaining curly-brace lints surfaced after formatting.
- Made `NumeracyGame` tolerant of missing `AvatarProvider` for standalone widget tests and embedded usage.
- Updated the numeracy widget test expectation to match the actual scored-points feedback.
- Verification:
  - `flutter analyze`: no issues found.
  - `flutter test`: all tests passed.

### Premium Polish Pass

- Improved the shared loading screen to use BrightBound avatar character IDs instead of generic fantasy archetypes.
- Made loading tips scroll-safe on smaller screens and aligned typography with app theme tokens.
- Reworked the loading background painter so animated shapes are deterministic per frame instead of mutating `Random` state during paint.
- Added keyboard focus activation and stronger focus visuals to shared `HoverCard` and `HoverButton` components.
- Added semantics wrappers to shared hover cards/buttons so desktop, web, and assistive-technology users get clearer affordances.

Verification for this last polish pass was not rerun because the command environment hit the usage/approval limit immediately afterward. The previous verified baseline was:

- `flutter analyze`: no issues found.
- `flutter test`: all tests passed.

## Recommended Next Triage

1. Run `dart format lib test` after restoring Dart/Flutter SDK access.
2. Run `flutter analyze` and group the 318 problems into:
   - compile errors from syntax/API mismatches,
   - deprecations,
   - lint/style issues,
   - missing imports,
   - dead code or unused members,
   - package/version incompatibilities.
3. Fix all compile errors before continuing feature polish.
4. Add golden/widget smoke tests for:
   - world map rendering,
   - avatar creator step flow,
   - shared question card,
   - answer option keyboard activation,
   - mini-game keyboard paths.
# Visual Accessibility & Premium Polish Pass

- Added `VisualAccessibilityService` for persistent Reduce Motion, High Contrast, and Larger Text preferences.
- Registered the service in `ServiceRegistry` and the app-level provider tree so visual preferences are available globally.
- Applied Larger Text and Reduce Motion through the root `MediaQuery`, allowing screens and widgets to respect a single app-wide accessibility signal.
- Added a high-contrast theme transform for stronger surfaces, focus/highlight colors, and readable color roles.
- Extended Settings with child/parent-facing toggles for High Contrast, Larger Text, and Reduce Motion.
- Updated `LoadingScreen` to respect reduced-motion preferences by stopping bounce/background loops and rendering a calmer static presentation.
- Began tightening the Mini Games hub for reduced-motion behavior and stronger semantic/tool-tip affordances on play cards.
