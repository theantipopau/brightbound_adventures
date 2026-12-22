# 3D world

`main.js` is the walkable overworld shown on the web build. Flutter hosts
`web/world3d/index.html` in an iframe (`lib/features/world3d/`) and the two
talk through same-origin `postMessage`.

Rebuild after editing `main.js`:

    npm install
    npm test
    npm run build

Rebuild models after editing `tool/blender/*.py`:

    blender -b --factory-startup --python ../blender/heroes.py -- OUT glb
    GLB=1 blender -b --factory-startup --python ../blender/islands.py -- OUT
    npm run models -- OUT ../../web/world3d/models
