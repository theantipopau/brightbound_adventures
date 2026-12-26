# BrightBound v4 roadmap: faster, wider, and new every day

v3 turned the game into one 3D world with quests, bosses, a shop, a story and parent tools. See [the v3 roadmap](BRIGHTBOUND_V3_ROADMAP.md) for what was built and the few items still open. The rules for every feature there still apply here. In short: learning is the action, no real money, nothing is lost by missing a day, original questions only, Australian English, and saved progress always loads.

## Order

| Stage | What | Size | Depends on |
|---|---|---|---|
| 1 | Fast on every device | Medium | Nothing |
| 2 | The reef, the first new place | Large | Stage 1 |
| 3 | Daily expeditions | Medium | Nothing, better with stage 2 |
| 4 | More mini games, and two players | Medium | Some belong to new places |
| 5 | The outback and the high country | Large | What we learn from the reef |
| 7 | The rainforest | Large | Stage 5 |

## Stage 1: Fast on every device

- [x] **Draw only what can be seen.** Grass is separate for each island. Small things far away and anything lost in the haze are left out.
- [x] **Look sideways too.** The view along the chain of islands was the most expensive one, and nobody had measured it.
- [x] **Gentler steps down.** Slow devices lose sharpness and grass a little at a time, in three steps, and start at the right level next time.
- [x] **A limit the checks enforce.** `node tool/world3d/budget.mjs` opens the real world in Chrome and looks three ways on every island. It runs for every push.
- [x] **Download order.** The game's own code comes first. A new player's island models wait until the hero maker is up.
- [ ] **Real devices.** One phone, one older tablet, one touchscreen laptop: walk every bridge, write down where it stutters.
- [x] **Smaller first download.** The game's own code is 963 KB zipped, down from 1,501 KB. The questions come down once the world is up, and the older screens when somebody opens one. The checks stop it growing past 1,050 KB. What is left is almost all Flutter itself.
- [x] **Simpler ground for far islands.** An island more than one bridge away is drawn with far fewer triangles. It saves 12,000 to 21,000 in the most expensive view on every island.

**Done when** an older school tablet holds 30 frames a second on every bridge.

## Stage 2: The reef

A place under the water, reached from Story Springs. It loads only when a child visits.

- [x] **A way to load places.** Leaving the islands puts them away, and coming back restores them. Every later place uses this.
- [x] **Swimming.** Up, down and along, by touch, mouse and keys. No air to run out of, so nobody has to hurry.
- [x] **The place.** Coral gardens, a sea grass meadow, a drop-off and a wreck, with turtles, rays, clownfish and a dugong.
- [x] **Learning.** Fractions and decimals, measuring, food chains and true reading passages about the reef.
- [x] **A story chapter in three parts.**
- [x] **Its own boss.** A trail of ink leads to Smudge, a shy cuttlefish.
- [x] **Things to earn.** Reef items for the shop and the home island.
- [x] **Bigger islands and clearer stars.** Asked for after playing. Quests, bosses and the reef give stars, and the game shows how to get the next one.

**Done when** a child can swim in, finish a quest, meet the boss and come home with something new.

## Stage 3: Daily expeditions

- [x] **One short trip a day.** Three stops: a question, a mini game and something to find. About ten minutes.
- [x] **Something for every third trip.** This was planned as a weekly goal. Counting every trip, whenever it happens, means a busy week costs nothing.
- [x] **Different for each child.** Stops lean towards what the child is ready to practise.
- [x] **Parents can turn it off.**

## Stage 3b: Friends and clearer questions

Asked for after the daily trips.

- [x] **Friends who remember.** Chats with choices, one favour a day and three hearts that never go down.
- [x] **Friends who help.** At two hearts a friend who walks along gives clues, as the bosses do.
- [x] **Clearer questions.** What to find stands apart, hints fit the question, hard words have a meaning and choices are read aloud.

## Stage 3c: More reasons to come back

- [x] **A map inside the world.** Every island with its stars, what opens the shut ones, and a tap to go there.
- [x] **Medals.** Bronze, silver and gold in every mini game, worked out from best scores, with prizes along the way.
- [x] **A home that plays back.** Nineteen things on the child's own island can be used.
- [x] **More to wear and do.** Eight wearables, three moves and four things for home.
- [x] **Sky.** A sun, a moon and thin cloud that follow the time of day.
- [x] **Thin topics filled.** More sequencing, grammar, shape, chance, multiplication and division questions.
- [x] **Mini games fetched when opened,** so the first download stays inside its budget as more are added.

## Stage 4: More mini games

- [x] **Reef dive:** fractions. **Market stall:** money and change. **Scoreboard:** adding up a backyard cricket match. **Treasure map:** grid references and compass directions. **Word surf:** word meanings.
- [ ] **Two players, one screen (on hold).** Taking turns, each at their own level, and working together rather than against each other.

## Stage 5: The outback and the high country

- [x] **Red centre.** Caves to explore, desert nights and stars. Anything about First Nations culture is made with the people it belongs to, or left out.
- [x] **High country.** Snow, skiing and mountain animals.

## Stage 6: First impressions

- [x] **Hero maker in the world's own look,** with missing answers pointed out in place.
- [x] **Quest rewards that feel like prizes** and fit a phone without scrolling.
- [x] **No two quests alike.** Three things to mend and three words on every island, new finishing jobs, and quests that move on to another skill.
- [x] **Voices and sound.** Guardians and bosses speak the main story out loud with an Australian accent. Every event has its own sound, feet and swimming sound like where they are, and each place has its own air. *No child has heard the voices yet.*
- [x] **More kinds of question** in the topics that ran out soonest.
- [x] **First quest.** Story first, one clear choice, and stars that add up.
- [x] **Changes from the first play tests.** One letter at a time, quests counted, a hands-on first lesson, a quieter start, and a menu to change player or hero.
- [x] **More Australian reading.** Four texts at every level about life and nature here, 32 in all, with the evidence marked in each.
- [x] **Website shows the game as it is now,** with a film of real play.

## Stage 7: The rainforest

- [x] **The place.** A balloon from Creative Corner, a creek with a waterfall, a frog pool, giant fig trees and eight animals.
- [x] **A story in three parts and its own boss.** A storm, warm rain, a glowing night, then sunshine once Twine lets go.
- [x] **Learning.** Rainfall, growth and wildlife surveys at every level, and eight reading texts.
- [x] **A ride worth repeating.** A flying fox, with eight blue quandongs to lean out and catch.
- [x] **Things to earn.** Three things to wear, three for home and a trail.

**Done when** a child can fly in, finish the story, meet the boss and come home with something new.

## Stage 8: Fresh every time

- [x] **Two more mini games.** Frog Hop follows number patterns across a creek. Birds on the Wire puts back missing punctuation marks.
- [x] **Punctuation that lasts.** The thinnest levels had only 5 to 7 different questions. Every level now has more than 180.
- [x] **Second visits that differ.** Forty story sums, five at each level, join the questions in all four places.
- [x] **More to use at home.** Eight more things on the child's own island do something.

## Stage 9: Playing is the learning

- [x] **The sky path.** Any quest after the first can be a run with a start and a finish. Answers are blocks to jump into, and each one builds the way on.
- [x] **A puzzle to cross.** Four rows of platforms, where only the next number in the pattern or the right word holds.
- [x] **Second goes everywhere it counts.** Bosses now give a hint and a second go, which blocks the hit.
- [x] **Tricky ones come back.** A missed skill returns in a question block, with a cheer when it is right.
- [x] **A path for every island.** Seven looks, from purple crystals to snow and giant pencils.
- [x] **More puzzles to cross.** Sums that run on from each other, numbers that climb, and right spellings.
- [x] **More ways across.** Platforms that rise and fall, and pairs that blink in turn.
- [ ] **Watch children play it.** Are the jumps too easy or too hard on a phone?
- [x] **Offline and home-screen install.** A parent downloads the whole game in the Parent Dashboard. Online, every start still uses the newest version. *Tried in Chrome on a computer only, not yet on a real iPhone, iPad or Android device.*

## Alongside every stage

- [ ] **Watch children play.** Five children, 20 minutes each. Note where they stop, ask for help or smile. [The sheet](PLAYTEST_SHEET.md) is ready to print.
- [ ] **Teacher review.** A qualified teacher checks a sample from every topic and level. Nobody has yet.
- [x] **Words you can read and buttons you can press.** Contrast, button size and button names measured on every main screen, with a test that keeps them that way.
- [ ] **Access check** with a real screen reader and a switch.
- [ ] **Privacy Code review** by someone qualified.
