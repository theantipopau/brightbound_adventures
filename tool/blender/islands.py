"""Render the eight zone island dioramas.

blender -b --factory-startup --python tool/blender/islands.py -- OUT_DIR [zone ...]
Then: python tool/blender/pack.py OUT_DIR 'assets/images/zones/{name}/island.webp' 512
"""
import math
import os
import sys

import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *  # noqa: E402,F403

EARTH, ROCK = (.30, .14, .06), (.22, .17, .16)
BARK, GOLD, CREAM = (.27, .12, .045), (.95, .55, .08), (.92, .84, .66)
RED, BLUE, PURPLE = (.70, .07, .06), (.06, .22, .70), (.38, .10, .60)
WHITE, STONE, GLOW = (.90, .90, .92), (.55, .50, .44), (1, .62, .18)
TEAL, ORANGE, GREEN, PINK = (.03, .42, .40), (.95, .30, .03), (.18, .50, .10), (.90, .22, .42)


# The 3D world has room to explore, so its land is wider than the picture's
# and the landmark stands towards the back. Keep in step with GROW and BACK in
# tool/world3d/layout.js.
GROW, BACK = (2.1, 1.35) if os.environ.get("GLB") else (1.0, 0.0)


def base(top, soil=EARTH, rock=ROCK):
    blob(mat(soil), 2.35 * GROW, at(BACK, 0, -.95), .40 / GROW ** .5)
    blob(mat(rock), 1.5 * GROW, at(BACK, .1, -1.55), .75 / GROW ** .5, .2)
    cone(mat(top), 2.4 * GROW + .05, 2.4 * GROW, .42, at(BACK, 0, -.1), bevel=.18, v=96)


def steps(n=3):
    for i in range(n):
        cone(mat(STONE), .27, .24, .1, at(1.25 + i * .4, (-1) ** i * .1, .15), bevel=.04)


def lamp(f, s, colour=GLOW):
    p = at(f, s, .1)
    cone(mat(BARK), .05, .04, .9, p + Vector((0, 0, .45)), bevel=.01)
    ball(mat(colour, .4, 4), .15, p + Vector((0, 0, .98)))


def tuft(f, s, k=1.0, colour=GREEN):
    for a in (-.35, 0, .35):
        cone(mat(colour), .07 * k, .01, .34 * k, at(f, s + a * .22, .1 + .16 * k), (0, a, YAW), .01)


def bush(f, s, r=.32, colour=GREEN):
    blob(mat(colour), r, at(f, s, .1 + r * .6), .85, .1)


def word_woods():
    base((.20, .50, .10))
    leaves = [(.10, .38, .08), (.18, .50, .10), (.32, .60, .12)]
    cone(mat(BARK), .92, .62, 2.3, (0, 0, 1.2), bevel=.06)
    for a in range(0, 300, 60):
        r = math.radians(a + 15)
        blob(mat(BARK), .42, (math.cos(r) * .85, math.sin(r) * .85, .2), .75, .06)
    for i, (x, y, z, r) in enumerate([
            (0, 0, 3.3, 1.35), (1.1, .2, 2.75, .95), (-1.1, .1, 2.8, 1.0), (.25, -1.0, 2.8, .85),
            (-.2, 1.0, 3.0, 1.0), (.5, -.3, 4.1, .85), (-.5, -.4, 3.95, .8)]):
        blob(mat(leaves[i % 3]), r, (x, y, z), .88, .13)
    box(mat(GOLD, .3), (.80, .16, 1.08), at(.80, 0, .62), bevel=.14)
    box(mat(RED), (.62, .16, .95), at(.87, 0, .57), bevel=.14)
    ball(mat(GOLD, .3), .055, at(.99, .18, .58))
    for s in (-.52, .52):
        cone(mat(GLOW, .4, 4), .15, .15, .12, at(.62, s, 1.0), (math.pi / 2, 0, YAW), .03)
    for s in (-1, 1):
        tilt = (0, math.radians(-s * 9), YAW + math.radians(s * 16))
        box(mat(RED), (.62, .07, .5), at(1.0, s * .30, 1.5), tilt, .03)
        box(mat(CREAM), (.54, .08, .42), at(1.045, s * .28, 1.51), tilt, .03)
    steps()
    z = .11
    for i, c in enumerate((BLUE, RED, PURPLE)):
        box(mat(c), (.62, .45, .15), at(1.15, 1.2, z + .09), (0, 0, YAW + .3 * i), .03)
        z += .16
    for f, s, k in ((1.2, -1.15, 1), (1.45, -.85, .65), (-.4, 1.9, .9)):
        p = at(f, s, .1)
        cone(mat(CREAM), .09 * k, .07 * k, .32 * k, p + Vector((0, 0, .16 * k)), bevel=.02)
        ball(mat(RED), .24 * k, p + Vector((0, 0, .3 * k)), (1, 1, .65))
    lamp(.75, -1.75)
    lamp(.45, 1.75)


def number_nebula():
    base((.16, .13, .42), (.10, .07, .24), (.07, .06, .16))
    for f, s, r in ((1.5, .1, .3), (-1.2, -1.3, .38), (.2, 1.95, .24), (.1, -1.95, .22)):
        ring(mat((.25, .21, .55)), r, .08, at(f, s, .12))
    # observatory
    cone(mat(WHITE), .95, .9, 1.25, at(-.4, .55, .7), bevel=.06)
    ring(mat(GOLD, .3), .93, .07, at(-.4, .55, 1.32))
    ball(mat((.13, .22, .72), .3), .92, at(-.4, .55, 1.35))
    cone(mat(WHITE), .24, .32, 1.5, at(.3, .75, 2.25), (math.radians(48), 0, YAW + .25), .04)
    cone(mat((.35, .75, 1), .2, 2), .25, .25, .06, at(.86, .92, 2.76), (math.radians(48), 0, YAW + .25), .01)
    box(mat(GOLD, .3), (.52, .12, .74), at(.52, .55, .48), bevel=.1)
    box(mat(BLUE), (.40, .12, .64), at(.57, .55, .45), bevel=.1)
    # rocket
    r = lambda z: at(.35, -1.2, z)
    cone(mat(WHITE), .30, .36, .95, r(1.0), bevel=.05)
    cone(mat(WHITE), .36, .24, .45, r(1.68), bevel=.03)
    cone(mat(RED), .27, .02, .5, r(2.12), bevel=.02)
    ball(mat((.25, .65, 1), .15, 1), .15, r(1.35) + FRONT * .3)
    for k in range(3):
        a = YAW + k * 2 * math.pi / 3 + math.pi / 2
        d = Vector((math.cos(a), math.sin(a), 0))
        box(mat(RED), (.36, .09, .5), r(.52) + d * .38, (0, math.radians(18), a), .04)
    # ringed planet
    p = at(-.6, -.85, 3.55)
    ball(mat((.95, .42, .22)), .5, p)
    ring(mat(GOLD, .3), .78, .07, p, (math.radians(-8), math.radians(14), 0))
    for f, s, z, c, t in ((1.55, .75, .34, RED, "1"), (1.35, 1.35, .34, TEAL, "2"), (1.45, 1.04, .82, GOLD, "3")):
        box(mat(c), (.46, .46, .46), at(f, s, z), bevel=.07)
        text(mat(WHITE), t, .36, at(f + .235, s, z), depth=.02)
    for f, s, z, k in ((0, 1.7, 3.0, .2), (0, -2.1, 2.7, .15), (0, .5, 4.35, .17)):
        star(mat((1, .8, .25), .4, 2.5), k, at(f, s, z))


def math_facts():
    base((.78, .20, .16), (.38, .11, .08))
    # giant abacus
    for s in (-1.35, 1.35):
        box(mat(BARK), (.2, .24, 2.9), at(-.45, s, 1.55), bevel=.06)
        ball(mat(GOLD, .3), .17, at(-.45, s, 3.08))
    for z in (.32, 2.85):
        box(mat(BARK), (2.9, .24, .2), at(-.45, 0, z), bevel=.06)
    rows = ((2.35, RED, 3), (1.75, GOLD, 5), (1.15, TEAL, 2), (.7, BLUE, 4))
    for z, c, left in rows:
        cone(mat(STONE, .3), .035, .035, 2.6, at(-.45, 0, z), (0, math.pi / 2, YAW), .005)
        for i in range(6):
            s = -1.1 + i * .3 if i < left else 1.1 - (5 - i) * .3
            ball(mat(c, .3), .2, at(-.45, s, z), (.72, .72, 1), (0, 0, YAW))
    # operator blocks
    for f, s, z, c, t, turn in ((1.0, -1.15, .43, GOLD, "+", .12), (1.35, -.35, .43, TEAL, "×", -.1),
                                (1.05, .6, .43, BLUE, "−", .08), (.95, 1.35, .43, PURPLE, "÷", -.12)):
        box(mat(c), (.64, .64, .64), at(f, s, z), (0, 0, YAW + turn), .1)
        face = at(f + .33, s + turn * .3, z)
        if t == "÷":  # the font glyph closes up into a plus at this weight
            box(mat(WHITE), (.34, .05, .09), face, (0, 0, YAW + turn), .02)
            for dz in (-.15, .15):
                ball(mat(WHITE), .06, face + Vector((0, 0, dz)))
        else:
            text(mat(WHITE), t, .62, face, (math.pi / 2, 0, YAW + turn), .02)
    lamp(-.5, -2.05)
    lamp(-.5, 2.05)
    bush(1.9, .35, .2, (.85, .35, .2))
    bush(-1.4, -1.2, .4, (.85, .35, .2))


def story_springs():
    base((.16, .46, .26), (.20, .13, .12))
    water = mat((.05, .42, .85), .08)
    foam = mat((.75, .92, 1), .3)
    # giant open book as the cliff, story pouring out of it
    for s in (-1, 1):
        tilt = (math.radians(-14), 0, YAW + math.radians(s * 20))
        box(mat(BLUE), (1.75, .22, 2.35), at(-.75, s * .86, 1.35), tilt, .06)
        box(mat(CREAM), (1.6, .30, 2.15), at(-.60, s * .82, 1.38), tilt, .06)
        for i in range(4):
            box(mat((.35, .30, .26)), (.95, .05, .07), at(-.27 - i * .06, s * 1.0, 2.05 - i * .27), tilt, .01)
    box(water, (.62, .3, 1.9), at(-.10, 0, 1.05), (math.radians(-12), 0, YAW), .12)
    for s in (-.17, .1):
        box(foam, (.07, .32, 1.7), at(-.075, s, 1.05), (math.radians(-12), 0, YAW), .03)
    cone(mat(STONE), 1.15, 1.1, .2, at(.85, 0, .14), bevel=.08)
    cone(water, 1.0, 1.0, .2, at(.85, 0, .18), bevel=.03)
    for r in (.28, .5):
        ring(foam, r, .03, at(.5, 0, .285))
    for s, k in ((-.35, .16), (0, .2), (.35, .15)):
        ball(foam, k, at(.25, s, .3))
    # quill in an ink pot
    p = at(.75, 1.65, .1)
    cone(mat(PURPLE, .25), .3, .24, .42, p + Vector((0, 0, .21)), bevel=.06)
    cone(mat(GOLD, .3), .17, .17, .1, p + Vector((0, 0, .45)), bevel=.02)
    ball(mat(WHITE), .5, p + SIDE * .22 + Vector((0, 0, 1.15)), (.16, .34, 1.15), (0, math.radians(20), YAW))
    # paper boat
    box(mat(WHITE), (.42, .2, .12), at(1.25, -.3, .33), (0, 0, YAW + .4), .04)
    cone(mat(RED), .17, .01, .36, at(1.25, -.3, .55), v=4, bevel=.01)
    for f, s, r in ((.9, -1.6, .34), (.35, -1.95, .26), (-1.2, 1.7, .34)):
        bush(f, s, r)
    for f, s, c in ((1.55, -1.25, PINK), (1.3, -1.5, GOLD), (1.55, 1.15, PINK)):
        ball(mat(c), .1, at(f, s, .22))


def science_explorers():
    base((.10, .50, .42), (.16, .15, .15))
    # greenhouse
    g = at(-.45, .75, .1)
    cone(mat(WHITE), 1.12, 1.12, .3, g + Vector((0, 0, .15)), bevel=.05)
    cone(mat(BARK), .1, .08, .8, g + Vector((0, 0, .6)), bevel=.02)
    blob(mat(GREEN), .52, g + Vector((0, 0, 1.15)), .9, .13)
    for a in (0, 2.1, 4.2):
        ball(mat(PINK), .13, g + Vector((math.cos(a) * .42, math.sin(a) * .42, 1.2)))
    ball(mat((.65, .95, 1), .03, 0, .20), 1.05, g + Vector((0, 0, .32)), (1, 1, 1.5))
    for k in range(3):
        ring(mat(WHITE), 1.05, .035, g + Vector((0, 0, .32)), (math.pi / 2, 0, k * math.pi / 3)).scale.y = 1.5
    ball(mat(GOLD, .3), .1, g + Vector((0, 0, 1.95)))
    # giant flask
    f = at(.35, -1.05, .12)
    cone(mat((.10, .85, .45), .2, .5), .72, .36, .8, f + Vector((0, 0, .42)), bevel=.1)
    cone(mat((.75, .95, 1), .03, 0, .25), .8, .2, 1.45, f + Vector((0, 0, .75)), bevel=.08)
    cone(mat((.75, .95, 1), .03, 0, .3), .2, .2, .55, f + Vector((0, 0, 1.7)), bevel=.02)
    ring(mat(WHITE), .22, .06, f + Vector((0, 0, 1.98)))
    for s, z, r in ((0, 2.35, .16), (.2, 2.7, .11), (-.13, 2.95, .08)):
        ball(mat((.25, 1, .55), .2, 1), r, f + SIDE * s + Vector((0, 0, z)))
    # atom
    a = at(-.3, -.25, 3.55)
    ball(mat(RED), .22, a)
    for k in range(3):
        o = ring(mat(GOLD, .3), .66, .035, a, (math.pi / 2, k * math.pi / 3, YAW))
        o.scale.y = .38
    steps(2)
    tuft(1.2, 1.5)
    tuft(-.9, -1.75)


def creative_corner():
    base((.90, .52, .16), (.42, .20, .08))
    # palette pond
    ball(mat(CREAM), 1.05, at(.95, .05, .14), (1, 1.15, .1), (0, 0, YAW))
    for f, s, c in ((1.45, -.45, RED), (1.6, .1, GOLD), (1.4, .65, GREEN), (.85, .85, BLUE), (.75, -.75, PURPLE)):
        ball(mat(c, .2), .2, at(f, s, .27), (1, 1, .42))
    # giant pencils and brush as towers
    for s, h, c, lean in ((-.95, 2.6, BLUE, -.10), (-.3, 3.3, RED, -.03), (.4, 2.9, GREEN, .05)):
        rot = (0, lean, YAW)
        p = at(-.65, s, .1)
        up = Vector((math.sin(lean) * math.cos(YAW), math.sin(lean) * math.sin(YAW), math.cos(lean)))
        cone(mat(PINK), .29, .29, .3, p + up * .15, rot, .05, 8)
        cone(mat(GOLD, .3), .31, .31, .16, p + up * .36, rot, .02, 32)
        cone(mat(c), .29, .29, h - 1.1, p + up * (.44 + (h - 1.1) / 2), rot, .02, 8)
        cone(mat((.85, .60, .35)), .29, .09, .46, p + up * (h - .43), rot, .01, 32)
        cone(mat(c), .09, .01, .16, p + up * (h - .12), rot, .005, 32)
    # easel
    e = at(-.1, 1.4, .1)
    for s in (-.42, .42):
        box(mat(BARK), (.09, .09, 2.0), e + SIDE * s + Vector((0, 0, 1.0)), (0, -s * .3, YAW), .02)
    box(mat(WHITE), (1.15, .1, .95), e + FRONT * .1 + Vector((0, 0, 1.3)), (math.radians(-8), 0, YAW), .03)
    for s, z, r, c in ((-.25, 1.5, .15, GOLD), (.2, 1.22, .22, TEAL), (-.25, 1.1, .17, PINK)):
        ball(mat(c), r, e + FRONT * .15 + SIDE * s + Vector((0, 0, z)), (1, .25, 1), (0, 0, YAW))
    # paint pots
    for f, s, c in ((.55, -1.75, PURPLE), (1.0, -1.45, TEAL)):
        cone(mat(WHITE, .3), .27, .27, .42, at(f, s, .32), bevel=.03)
        cone(mat(c, .15), .24, .24, .06, at(f, s, .54), bevel=.02)
    # music note
    n = at(-.4, -1.75, 2.6)
    for s in (-.2, .28):
        ball(mat(PURPLE), .17, n + SIDE * s, (1.2, .8, .8), (0, -.3, YAW))
        box(mat(PURPLE), (.07, .07, .75), n + SIDE * (s + .15) + Vector((0, 0, .36)), bevel=.02)
    box(mat(PURPLE), (.55, .08, .16), n + SIDE * .19 + Vector((0, 0, .72)), bevel=.03)


def puzzle_peaks():
    base((.30, .20, .52), (.17, .10, .26), (.12, .09, .18))
    rock, snow = mat((.32, .20, .55), .7), mat((.93, .95, 1), .5)
    for f, s, r, h in ((-.7, 0, 1.35, 3.6), (-.35, -1.2, .9, 2.2), (-.35, 1.25, .95, 2.5)):
        cone(rock, r, .08, h, at(f, s, .1 + h / 2), (0, 0, .4), .03, 7)
        k = .36
        cone(snow, (.08 + (r - .08) * k) * 1.14, .13, h * k, at(f, s, .13 + h * (1 - k / 2)), (0, 0, .4), .05, 7)
    # puzzle-piece gate

    def piece(c, p, size, turn=0.0):
        rot = (0, turn, YAW)
        box(mat(c), (size, .26, size), p, rot, .06)
        rx = SIDE * math.cos(turn) - Vector((0, 0, math.sin(turn)))
        rz = SIDE * math.sin(turn) + Vector((0, 0, math.cos(turn)))
        for d in (rx, rz):
            cone(mat(c), size * .2, size * .2, .26, p + d * size * .62, (math.pi / 2, 0, YAW), .05)

    piece(GOLD, at(.85, -.62, .58), .78)
    piece(TEAL, at(.85, .62, .58), .78)
    piece(PINK, at(.85, 0, 1.45), .78, .12)
    for f, s, k, c in ((1.55, -1.2, .55, (.55, .25, 1)), (1.3, -1.5, .38, (.3, .6, 1)),
                       (1.4, 1.3, .5, (.3, .85, 1)), (1.65, 1.0, .34, (.8, .35, 1))):
        cone(mat(c, .08, .5), .2 * k * 1.6, .28 * k * 1.4, k, at(f, s, .1 + k / 2), (.1, .12, 0), .01, 6)
        cone(mat(c, .08, .5), .28 * k * 1.4, .01, k * .6, at(f, s, .1 + k * 1.28), (.1, .12, 0), .01, 6)
    steps(2)
    star(mat((1, .8, .25), .4, 2), .2, at(-.7, 0, 4.0))


def adventure_arena():
    base((.80, .55, .20), (.40, .22, .09))
    wall, trim = mat((.82, .66, .42)), mat((.60, .42, .24))
    cone(mat((.93, .80, .55)), 1.55, 1.55, .12, (0, 0, .14), bevel=.03, v=64)
    # ring of arches, open at the front
    n = 14
    for i in range(n):
        a = 2 * math.pi * i / n + YAW + math.pi / n
        d = Vector((math.cos(a), math.sin(a), 0))
        if d.dot(FRONT) > .72:
            continue
        back = d.dot(FRONT) < .25
        h = 1.75 if back else .95
        box(wall, (.28, .52, h), d * 1.75 + Vector((0, 0, .1 + h / 2)), (0, 0, a), .05)
        box(trim, (.36, .86, .16), d * 1.75 + Vector((0, 0, .14 + h)), (0, 0, a), .04)
        box(wall, (.3, .3, .24), d * 1.75 + Vector((0, 0, .32 + h)), (0, 0, a), .04)
        if back and i % 2 == 0:
            p = d * 1.75 + Vector((0, 0, h + .4))
            cone(mat(BARK), .035, .035, .85, p + Vector((0, 0, .4)), bevel=.005)
            box(mat(RED if i % 4 else BLUE), (.42, .04, .3), p + SIDE * .22 + Vector((0, 0, .68)), bevel=.02)
    # gate towers
    for s in (-1.15, 1.15):
        cone(wall, .36, .33, 1.7, at(1.2, s, .95), bevel=.05)
        cone(trim, .42, .42, .16, at(1.2, s, 1.8), bevel=.03)
        cone(mat(RED), .46, .02, .7, at(1.2, s, 2.22), bevel=.03)
        ball(mat(GOLD, .3), .08, at(1.2, s, 2.6))
        cone(mat(GLOW, .4, 3), .1, .1, .05, at(1.55, s, 1.15), (math.pi / 2, 0, YAW), .01)
    # trophy on a podium
    cone(trim, .72, .66, .26, (0, 0, .3), bevel=.05)
    cone(mat(WHITE), .5, .46, .24, (0, 0, .54), bevel=.05)
    gold = mat((1, .55, .06), .18, 0, 1, .45)
    cone(gold, .34, .2, .16, (0, 0, .74), bevel=.03)
    cone(gold, .1, .1, .4, (0, 0, .98), bevel=.02)
    cone(gold, .2, .52, .8, (0, 0, 1.5), bevel=.06)
    for s in (-1, 1):
        ring(gold, .25, .06, SIDE * s * .52 + Vector((0, 0, 1.58)), (math.pi / 2, 0, YAW))
    star(mat(WHITE), .24, at(.45, 0, 1.55), (math.radians(80), 0, YAW), .08)
    star(mat((1, .8, .25), .4, 2.2), .3, at(0, 0, 2.5))


ZONES = {f.__name__.replace("_", "-"): f for f in (
    word_woods, number_nebula, math_facts, story_springs,
    science_explorers, creative_corner, puzzle_peaks, adventure_arena)}

if __name__ == "__main__":
    out, *names = sys.argv[sys.argv.index("--") + 1:]
    for name in names or ZONES:
        reset()
        ZONES[name]()
        if os.environ.get("GLB"):  # models for web/world3d instead of sprites
            bpy.ops.export_scene.gltf(
                filepath=os.path.join(out, f"{name}.glb"), export_format="GLB", export_apply=True)
            continue
        studio()
        render(os.path.join(out, f"{name}.png"))
