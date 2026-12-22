"""Shrink Blender renders to game-size WebP. python tool/blender/pack.py SRC_DIR DEST_PATTERN SIZE

DEST_PATTERN contains {name}, e.g. assets/images/zones/{name}/island.webp
"""
import glob
import os
import sys

from PIL import Image

src, dest, size = sys.argv[1], sys.argv[2], int(sys.argv[3])
for path in sorted(glob.glob(os.path.join(src, "*.png"))):
    out = dest.format(name=os.path.splitext(os.path.basename(path))[0])
    os.makedirs(os.path.dirname(out), exist_ok=True)
    img = Image.open(path).convert("RGBA")
    img.thumbnail((size, size), Image.LANCZOS)
    img.save(out, quality=86, method=6)
    print(out, img.size, os.path.getsize(out))
