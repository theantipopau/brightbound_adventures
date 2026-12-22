"""Pack hero renders into one sheet each: columns are poses, rows are layers.

python tool/blender/sheet.py SRC_DIR DEST_DIR
"""
import glob
import os
import sys

from PIL import Image

POSES, LAYERS, CELL = ("idle", "blink", "walk1", "walk2", "cheer"), ("base", "skin", "outfit"), 256
src, dest = sys.argv[1:3]
os.makedirs(dest, exist_ok=True)
for first in sorted(glob.glob(os.path.join(src, "*_base_idle.png"))):
    name = os.path.basename(first)[: -len("_base_idle.png")]
    layers = [l for l in LAYERS if os.path.exists(os.path.join(src, f"{name}_{l}_idle.png"))]
    sheet = Image.new("RGBA", (CELL * len(POSES), CELL * len(layers)))
    for y, layer in enumerate(layers):
        for x, pose in enumerate(POSES):
            sheet.paste(Image.open(os.path.join(src, f"{name}_{layer}_{pose}.png")), (x * CELL, y * CELL))
    out = os.path.join(dest, f"{name}.webp")
    sheet.save(out, quality=84, method=6)
    print(out, os.path.getsize(out))
