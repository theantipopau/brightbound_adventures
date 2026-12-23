# Developer setup

You need [Flutter](https://docs.flutter.dev/get-started/install) 3.41.5 (stable), Git and Chrome. The game is built for the web only.

```powershell
git clone https://github.com/theantipopau/brightbound_adventures.git
cd brightbound_adventures
flutter pub get
flutter run -d chrome
```

Fonts, models, voices and the built 3D world are all in the repository, so there is nothing else to download.

## Before you push

These are the checks CI runs:

```powershell
dart format --output=none --set-exit-if-changed lib test
flutter analyze
flutter test
flutter build web --release --no-web-resources-cdn
```

`test/ui/access_test.dart` opens each screen in light, dark and high contrast, and fails if words are too pale, a button is too small, or a button has no name for a screen reader. Add new screens to its list.

## Changing the 3D world

You also need Node 22.

```powershell
cd tool/world3d
npm install
npm test
npm run build
node budget.mjs
```

`npm run build` writes to `web/world3d`. Commit what it writes. `budget.mjs` opens the world in Chrome and checks what each island costs to draw. More is in [tool/world3d/README.md](../tool/world3d/README.md).

## Making assets

Only needed when you change them:

- Models: `tool/blender`, with Blender.
- Spoken lines: `tool/generate_voices.py`. Its first lines say what it needs.
- Music: `tool/generate_music.py`.

How the parts fit together is in [ARCHITECTURE.md](ARCHITECTURE.md).
