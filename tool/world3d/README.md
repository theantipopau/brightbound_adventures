# 3D world

`main.js` is the walkable overworld shown on the web build. Flutter hosts
`web/world3d/index.html` in an iframe (`lib/features/world3d/`) and the two
talk through same-origin `postMessage`.

The reef is a scene of its own, built when a child dives and thrown away
afterwards: `depths.js` says what is where (no three.js, so tests can use it),
`reef.js` draws it, and `main.js` does the swimming. Later places can copy it.

Rebuild after editing `main.js`:

    npm install
    npm test
    node budget.mjs   # opens the world in Chrome and checks what each island costs to draw
    npm run build

Rebuild models after editing `tool/blender/*.py`:

    blender -b --factory-startup --python ../blender/heroes.py -- OUT glb
    GLB=1 blender -b --factory-startup --python ../blender/islands.py -- OUT
    npm run models -- OUT ../../web/world3d/models

`art.html` and `art.js` render the logo, app icon and website cast. Bundle
`art.js` to `art.bundle.js`, serve both beside a folder called `art_models`
holding the models (the full-detail ones are in git at `0e54c24`), then call
`await art('logo', 1400, 1300)` for a transparent PNG. For clean pictures of
the world, call `world.view(yaw, pitch, zoom, false)` to hide the name tags.
