# BrightBound v3 roadmap: a real little RPG that teaches

Written 22 December 2026. This is the plan for the whole game, from the start screen to parent mode. It replaces the older roadmaps as the list of what comes next. Tick items here in the same commit as the work.

## The idea in one paragraph

Today a child walks through a lovely 3D world, then steps into flat menus and quiz cards to do the learning. The world and the learning feel like two apps. v3 joins them: **the question is the action.** Building the bridge is the fractions question. Reading the map is the reading question. The islands change because the child worked something out, and stay changed.

## What other games teach us

| Game or study | What we saw | What BrightBound will do |
|---|---|---|
| [Matific](https://www.matific.com/us/en-us/home/blog/2021/08/26/7-reasons-to-love-matifics-new-student-experience/) (its own description) | Islands to explore, a mentor, an avatar, new areas opened by mastery, levels that adapt both ways, an optional placement test inside the story, old skills returning over time, and a zone for free practice | Copy the shape: placement inside the first adventure, returning skills, and a training place where nothing is locked. Go further with a world the child walks in |
| [Prodigy, reviewed by Common Sense Media](https://www.commonsensemedia.org/app-reviews/prodigy-kids-math-game) | Children love the battles, pets and spells. The maths can feel like an afterthought, long stretches pass between questions, and wrong answers get little help | Keep pets and battles. Never let more than a minute of play pass without thinking. Teach after a wrong answer |
| [Prodigy, criticised by Fairplay](https://fairplayforkids.org/pf/prodigy/) (a campaign group) | Paid members get better rewards, which leaves other children feeling left out | No pay-to-win, no paid pets, no upgrade messages shown to children |
| [Zombie Division study](https://www.learntechlib.org/p/53591/), Habgood and Ainsworth, 2011 | Children learned more when the maths was the game action than when it was a quiz between levels. In free choice they played that version seven times longer. The studies were small: 58 and 16 children | This is the strongest reason for the plan below. Build the skill into the action |
| [Children's Online Privacy Code](https://www.oaic.gov.au/news/media-centre/landmark-code-sets-new-standard-for-childrens-online-privacy) | Registered 10 December 2026, protections start 10 December 2027. Covers games and educational apps: collect only what is needed, parental consent under 15, no harmful nudges, clear wording for children | Keep saves on the device, collect nothing, and design rewards without pressure. Get advice before adding accounts or cloud saves |

## Rules for every feature

1. **Think, then act.** The skill being practised is part of the move, not a gate before it.
2. **Nothing is lost.** No broken streaks, no countdown pressure, no paid advantage, no random paid boxes. A missed day costs nothing.
3. **Wrong is useful.** A wrong answer gives a hint, a second try, and the reason.
4. **Always something new, never a wall.** At least three things to do from any point, and never a page of locks.
5. **Works for this child.** Touch, mouse, keyboard, read aloud, reduced motion, and a small old tablet.
6. **Three.js draws, Flutter decides.** Saves, rewards and questions stay in Flutter, so they keep their tests. The world sends events and draws the result.
7. **Free to run.** Static files only. No Durable Objects, browser rendering or other usage-billed Cloudflare products.

## The loop we are building

**One minute:** walk, spot something, use a skill to change it, watch it change, collect the reward.

**Ten minutes:** a guardian asks for help, three to five small challenges on the island, a short scene, a new thing in the world.

**A week:** win an island's crystal, face its boss, meet a new companion, open the next island.

**Coming back:** islands grow, daily visitors arrive, old skills return as new problems, and bosses offer a rematch at a harder level.

## Where we are now

| Area | Good | Holding it back |
|---|---|---|
| Start | Age picker, quick to load | Every start shows a splash that is not part of the world |
| Hero | 24 heroes, 22 wearables worn three at a time, colours, nine moves | One body shape for all, and no choice of face yet |
| World | 8 islands, tap to walk, guardians, bosses, blocks | Quests leave the world. About 100 draw calls and 145,000 triangles a frame, not yet measured on a real tablet |
| Questions | Very large bank, Years 3 to 9, per subject | Nearly all are four choices. No pictures, number lines or dragging, apart from Story Springs ordering |
| Zone screen | A training place: every skill open, next step first | Star labels only; no sign yet of which skills a review is due for |
| Quiz screen | Teaches after an answer | Shows the question number twice and four labels before the question. The hint button covers the corner of an answer on a phone |
| Mini games | Six playable | They do not use the bank or the child's level |
| Rewards | One safe transaction, shop works | Shop has 80 items, bought with pretend money or earned, and a home island to fill |
| Parents | Skill, year and session information | No advice about what to do next |
| Sound | Menu music and synthesised effects | No recorded voices, few real effects |

## Release 1: One world

The learning moves into the 3D world. Everything else builds on this, so it comes first.

- [x] **Quests in the world.** (seven islands; Adventure Arena teaches movement, so it has none) Talking to a guardian starts a quest of five questions placed around the island. Uses the same question list and the same reward path as today. *Files:* `tool/world3d/main.js`, new `tool/world3d/quest.js`, `world3d_view.dart`, `session_completion.dart`.
- [x] **Crystals.** Each finished quest lights part of the island's crystal. Islands and bridges open live, without reloading the world. *Three quests light the whole crystal, and it is saved.*
- [x] **Bigger islands with more to find.** The land is 1.7 times wider, with trees, rocks and planets around the edge. Each island has three muddlets to help and a chest with a question lock, new every day. *Files:* `tool/world3d/layout.js`, `tool/world3d/things.js`, `lib/features/world3d/world_finds.dart`.
- [x] **Boss battles in the world.** `BossFight` keeps the rules. The world adds attacks, reactions and a victory scene. The Flutter screen stays for the native apps and the zone page. *Files:* `tool/world3d/battle.js`, `lib/features/world3d/world_boss.dart`.
- [x] **No page of locks.** The zone list becomes a training place where any skill can be practised. Quests choose the next skill for the child.
- [x] **Quiet question card.** One header line, the question, the answers. Hint sits in the header, never over an answer.
- [x] **Hero that moves well.** Real walk, run, jump, land, think, cheer and wave animations, blended. Camera that eases, frames conversations, and never passes through scenery.
- [ ] **Speed budget.** *Characters are now one draw call each: Word Woods went from 415 calls and 490,000 triangles to 114 and 212,000 with the same cast. Each island's plain parts are one draw call too, and the models are simpler: now 86 to 116 calls and 117,000 to 174,000 triangles. Word Woods and Number Nebula are still over. Frame rate is not measured on a real tablet yet.* At most 120 draw calls and 150,000 triangles in view. Aim for a steady 30 frames a second on a school tablet and 60 on a laptop. Merge or instance repeated scenery, drop far detail, reuse objects between frames.
- [ ] **Real device check.** One phone, one school tablet, one touchscreen laptop, including pinch to zoom.

**Done when** a new player can go from start to a beaten first boss without seeing a flat menu, and all saved progress from today still loads.

## Release 2: The question is the action

- [x] **New ways to answer,** each with keyboard and screen reader control:
  - [x] Drag to a number line (whole numbers, fractions, decimals)
  - [x] Build an amount (Australian coins and notes, place value blocks, equal rows, scales)
  - [x] Tap the word (find the error, the verb, the evidence in a passage)
  - [x] Put in order (numbers, sentences and events)
  - [x] Fix the sentence (capitals, marks and apostrophes), match words, build a sentence
  - [x] Set the clock, read the graph, move on a map, turn the arrow or the tile
  - [x] Type the answer (spelling and number)
- [x] **World verbs.** Each island gets one action that is its skill. Number Nebula: fuel the rocket to an exact amount. Word Woods: fix the broken signposts. Story Springs: put the story stones in order. Puzzle Peaks: turn tiles to complete the path. Science Explorers: test and record. Maths Facts: charge the lights quickly. Creative Corner: paint with the right word. *Each quest mends one broken thing and ends with this job. The lights are charged by counting in steps, with no timer.*
- [x] **Pictures in questions.** Drawn from the question's own numbers so they are always right, with a text description. *In the 3D world. The practice screens still show words only.*
- [x] **Second try.** Hint after the first miss, worked reason after the second. Only the first try changes the level. *In the 3D world; a boss still takes one answer.*
- [x] **Returning skills.** Mix two earlier skills into each quest, using the spaced repetition service already in the code. *In the 3D world's quests. Reading quests, and science quests that include reading, stay whole.*
- [x] **Placement adventure.** The first ten minutes quietly find the right level for each subject. Always optional. *"Find my trail": ten questions in the 3D world.*
- [x] **More reading and spelling.** At least 60 passages for each year band. *60 for each year, up from 10, and about twice as many spelling words. No teacher has checked them yet.* *Files:* `lib/core/naplan/reading_primary.dart`, `reading_primary_more.dart`, `reading_senior.dart`, `reading_senior_more.dart`, `language_items.dart`.
- [ ] **Teacher review.** A qualified teacher checks a sample from every topic and level.

**Done when** at least half the questions in a session are answered by doing something other than choosing A to D. *Now: maths 76%, reading 54%, spelling and grammar 61%, or 66% over every skill at every level.*

## Release 3: A hero worth growing

- [x] **Opening scene.** The start screen is the world: the hero wakes on the first island. One button, "Play". Returning players start where they stopped. *The hero naps under the logo until Play is pressed, once each time the game is opened.* *Files:* `tool/world3d/main.js`, `web/world3d/index.html`.
- [x] **Hero maker in 3D.** Turn the hero with a finger, try things on live, pick a face, a voice sound and a cheer. Age is asked here. *Seven faces, four voices and four cheers, free for everyone, and in the shop to change later.* *Files:* `lib/features/world3d/hero_stage.dart`, `lib/ui/screens/avatar_creator_screen.dart`, `tool/world3d/face.js`.
- [x] **More heroes.** Eight more Australian animals (kangaroo, echidna, wombat, kookaburra, cockatoo, Tasmanian devil, frill-necked lizard, emu), all on one shared skeleton so every animation and outfit fits. *Files:* `tool/blender/heroes.py`, `lib/core/models/companion_catalog.dart`.
- [x] **Companions.** Befriended bosses and new creatures can follow the hero. Each grows by practising a subject and helps by giving a hint. *All eight bosses, once won over. They grow with any right first answer given together, not one subject. New creatures are not made.* *Files:* `lib/features/world3d/world_friends.dart`, `tool/world3d/friend.js`.
- [x] **Levels that mean something.** Each level gives a choice: more hearts, a new move, or a tool for finding secrets. No level is needed for school content. *Five powers with two ranks each, so the choices run out at level 11.* *Files:* `lib/features/world3d/world_powers.dart`, `tool/world3d/main.js`.
- [x] **Characters that talk.** Mouths, brows and hands move with the words, ears twitch, and everyone has things to do while waiting. *Files:* `tool/world3d/face.js`, `speech.js`.
- [x] **Story.** The Muddle has mixed up the islands. Each island has a short chapter in three parts, and choices the child makes appear later. *Seven chapters and an ending. Told in the 3D world only.* *Files:* `tool/world3d/story.js`, `keepsakes.js`, `lib/features/world3d/world_finds.dart`.
- [x] **Shop and home island.** Furniture, plants, paths and trophies for the child's own island. Aim for 80 items, every one earned with play. Nothing sold for real money. *80 items, paid for by counting money or working out change. The island has ten spots for 18 things, and a writing desk.* *Files:* `tool/world3d/home.js`, `lib/features/world3d/world_home.dart`, `lib/core/models/shop_item.dart`.
- [x] **Profile.** The hero standing with their trophies, companions and a plain record of skills learned. *The book at the cottage door on the child's own island.* *Files:* `tool/world3d/book.js`, `book.test.mjs`.

**Done when** two players at the same level can look and play differently.

## Release 4: Reasons to come back

- [x] **Daily visitor.** A travelling animal lands with one odd problem and a small gift. If a day is missed, the visitor simply comes another day. *Thirteen animals from real places in Australia, each with a true fact and a postcard, and 14 puzzles for each year band.* *Files:* `lib/features/world3d/world_visitor.dart`, `tool/world3d/main.js`.
- [x] **Living islands.** Finished quests plant things that grow. Weather, day and night, and Australian seasons. *Up to five plants on each island, in flower after four days. A sky from the shop turns the weather off.* *Files:* `lib/features/world3d/world_garden.dart`, `tool/world3d/air.js`, `season.js`, `garden.js`.
- [x] **Mini games that use the bank.** Seven games in three.js at the child's own level, in place of the six on the old map: rocket race (number facts), word dig (spelling), kite sort (categories), bridge builder (measurement), echo cave (memory), star maps (coordinates), shape shadows (space). Each takes two minutes. *Rocket race and word dig read the question bank. The other five make their own rounds for the same year level.* *Files:* `tool/world3d/games.js`, `rounds.js`, `rounds.test.mjs`, `lib/features/world3d/world_games.dart`.
- [x] **Boss rematches** at a higher level with a new move. *Three for each boss: a bubble that soaks up a hit, then dares, then both with two bubbles.* *Files:* `lib/features/boss/boss_fight.dart`, `lib/features/world3d/world_boss.dart`, `tool/world3d/battle.js`.
- [x] **Secrets.** Hidden notes and rare creatures found by exploring and reading clues. *Eight real Australian animals, one on each island. There are no walk-in caves; Echo Cave is a mini game instead.* *Files:* `tool/world3d/secrets.js`, `clues.js`.
- [x] **Sound.** Music for each island, footsteps, creature sounds, and read-aloud. *The music is synthesised by our own script, not recorded, so no outside licence applies. Read-aloud uses the voice on the device.* *Files:* `tool/generate_audio_assets.py`, `web/sounds.js`.
- [x] **Recorded sound.** Every island, battle and quiet place has its own composed music, made by our own script. *148 story lines are spoken by 19 voices made with the Kokoro voice model (Apache 2.0). A real Australian voice actor would still sound warmer.* *Files:* `tool/generate_voices.py`, `tool/world3d/voice.js`, `lines.mjs`, `web/voice/`.
- [x] **World pass.** Toys to play with on every island, a new sea, dressed cliffs, scenery that belongs to each island, and an Australian range in the shop.
- [x] **Smooth changes.** One transition for entering and leaving, and one for winning. Both respect reduced motion. *Files:* `wipe` and `celebrate` in `tool/world3d/main.js`.
- [x] **A good place to stop.** After a set time the hero yawns and sits by a campfire. Parents choose the time. *30 minutes a day unless a parent changes it. The game never locks.* *Files:* `RestPicker` in `lib/ui/screens/parent_dashboard_screen.dart`, `tool/world3d/main.js`.

**Done when** a child can play three days running and meet something new each time, without any message pushing them to return.

## Release 5: Parents, safety and trust

- [x] **Safe start.** No default PIN. The parent sets one, or answers a grown-up question.
- [x] **What to do next.** One sentence for each subject: what is going well, what to try, and an idea away from the screen. Always says how many answers it is based on. *Advice waits for 10 answers.* *Files:* `lib/core/services/parent_advice.dart`, `lib/ui/widgets/parent_tools.dart`.
- [x] **Controls.** Session length, subjects to focus on, level hold, read aloud, sound. *A parent can also set the level for each subject.*
- [x] **More than one child** on a device, each with their own hero and level. *Up to eight.* *Files:* `lib/core/services/player_saves.dart`.
- [x] **Move a save** between devices with a file, so no account is needed. *Web only for now.*
- [x] **Privacy page, delete everything in one step, and a policy that matches the app.** *Outside links now ask for a grown-up. The game engine comes from our own site, so only some fonts still come from Google.*
- [ ] **Privacy Code review** by someone qualified, before December 2027. Nobody has given legal advice on this yet.
- [ ] **Access pass.** Keyboard, screen reader, switch, dyslexia-friendly spacing, colour contrast, and one-handed play. *Done: easier reading spacing, larger text and read aloud. Contrast, button size and button names are now measured by a test on every main screen, in light, dark and high contrast. Still to do: test with a real screen reader and switch.*

## Tidying as we go

- [x] Delete the old question generators and banks in `lib/core/utils`.
- [x] Delete `OnboardingScreen` and other screens that nothing opens.
- [ ] Split `world_map_screen.dart` (4,241 lines) when it is next changed.
- [x] Move finished phase and session reports in `docs/` into one archive folder. *See `docs/archive`.*

## How each piece is made

| Part | Tool |
|---|---|
| Heroes, companions, islands, props | Our own Blender scripts in `tool/blender`, exported as GLB, one shared skeleton |
| World, quests, battles, mini games | three.js in `tool/world3d`, bundled to `web/world3d/world.js` and `chunk.js`; `more.js` waits until a game or a place is opened |
| Questions, levels, rewards, saves, parent mode | Flutter in `lib/` |
| Checks | Flutter tests, `tool/world3d/check.mjs` for paths, a browser run for start, quest, boss, sleep and restart |

The native apps keep the illustrated map and Flutter quiz screens until the world can run there. New question types must work in both.

## How we will know it works

We collect no data from players, so we watch real children, with their parents' agreement.

- [ ] Before Release 1: five children, 20 minutes each. Note where they stop, ask for help, or smile.
- [ ] After each release: the same test with new children.
- [ ] Ask: can they explain why an answer was right? Did they choose to keep playing? What did they tell their parent about?

## Order and size

| Release | Depends on | Size |
|---|---|---|
| 1. One world | Nothing | Large |
| 2. The question is the action | Release 1 | Large |
| 3. A hero worth growing | Release 1. Models can start now | Large |
| 4. Reasons to come back | Releases 1 and 2 | Medium |
| 5. Parents, safety and trust | Nothing. The PIN fix should go first | Medium |

**What comes next** is in [the v4 roadmap](BRIGHTBOUND_V4_ROADMAP.md). The speed budget moved there.
