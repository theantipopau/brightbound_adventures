# Architecture

BrightBound Adventures is a Flutter web app with a three.js world inside it. There is no server of its own: everything a child does is kept on their device.

## The two halves

| Part | What it does | Where |
|---|---|---|
| Flutter | Rules, saves, questions, rewards, the hero maker, settings and the parent dashboard | `lib/` |
| 3D world | Islands, heroes, quests, bosses, mini games, the shop, and answering questions | `tool/world3d/`, built into `web/world3d/` |

Flutter shows the world in an iframe from the same site. They talk with `postMessage`, and each side only listens to the other. Every message has a `bb` name, such as `init`, `question` or `reward`. **Flutter owns the rules:** the world asks for a question, sends back the answer, and shows the reward it is given. `lib/features/world3d/world3d_view.dart` is the Flutter end, and the `message` listener at the bottom of `tool/world3d/main.js` is the other.

If a browser cannot draw the world, or a screen reader is in use, `WorldScreen` shows the flat map in `lib/ui/screens/world_map_screen.dart` instead. It opens the same skills, bosses and mini games as Flutter screens.

## Flutter

```text
lib/main.dart       start-up, providers, routes. Screens that can wait load with `deferred as`
lib/core/models     hero, skills, achievements, zones, shop items
lib/core/naplan     the question bank, and how questions are drawn from it
lib/core/services   saves, levels, rewards, streaks, sound, parent advice
lib/features        one folder for each kind of activity, plus world3d and the shop
lib/ui              screens, widgets, themes
```

- **State** uses `provider`. `ServiceRegistry` makes the services once and loads them.
- **Saves** use Hive and shared preferences. `LocalStorageService` holds one child's game. `PlayerSaves` swaps whole games, so more than one child can share a device, and writes and reads save files. Change what is saved only with a migration and a test.
- **Rewards** all go through `RewardTransactionService`, so XP, money, stars and achievements are paid once.
- **Levels** come from `AdaptiveDifficultyService`. Each subject has its own, starting from the child's age.
- **Questions** are drawn by `question_draw.dart`, which deals ones the child has not seen first.
- **Colours** come from `context.semanticColors`. To put words on a colour, use `InkTokens.on(background)`. To use a colour as ink on white, use `InkTokens.dark(colour)`.

## 3D world

`main.js` runs the world. Files beside it hold one thing each, such as `quest.js`, `battle.js` or `reef.js`. What a file knows is kept apart from what it draws where that helps, so the tests can run without a browser. The code is split into `world.js`, `chunk.js` and `more.js`, and `more.js` waits until something needs it.

Models are made by the Python scripts in `tool/blender` and shrunk by `tool/world3d/optimise.mjs`. Spoken lines are recorded by `tool/generate_voices.py` and music by `tool/generate_music.py`. Sound effects are made in the browser by `web/sounds.js`.

## Website and hosting

`website/` is the marketing site, in plain HTML. Both sites are on Cloudflare Pages as static files, and a push to `main` sends them there. See [CLOUDFLARE_DEPLOYMENT.md](CLOUDFLARE_DEPLOYMENT.md).
