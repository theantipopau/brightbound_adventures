"""Model the 24 playable companions and their wearables on one shared rig.

blender -b --factory-startup --python tool/blender/heroes.py -- OUT_DIR sprites|glb [name ...]

sprites: OUT_DIR/<name>_<layer>_<pose>.png. Layers are base (full render),
skin and outfit (white clay, everything else held out) so the app can tint
fur and clothes. Assemble with tool/blender/sheet.py.
glb: OUT_DIR/<name>.glb with pivots named body, head, armL, armR, legL, legR,
tail, earL, earR and materials named skin and outfit, animated in code by web/world3d.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy  # noqa: E402
from mathutils import Quaternion  # noqa: E402
from kit import *  # noqa: E402,F403

WHITE, CREAM, DARK = (.90, .88, .85), (.92, .80, .62), (.018, .014, .022)
GOLD, LEATHER, PINK = (.95, .55, .08), (.24, .10, .04), (.90, .30, .36)
ORANGE, RED, BLUE = (.95, .34, .03), (.70, .06, .06), (.06, .20, .70)
OUTFIT = (.10, .30, .75)

# fur, ears, muzzle, tail, extras
HEROES = {
    "bear": ((.36, .16, .06), "round", "snout", "stub", ()),
    "fox": ((.85, .24, .04), "pointy", "snout", "brush", ("cheeks",)),
    "rabbit": ((.85, .62, .68), "long", "small", "puff", ("teeth",)),
    "deer": ((.50, .24, .09), "leaf", "snout", "stub", ("antlers", "spots")),
    "cat": ((.90, .46, .30), "pointy", "small", "thin", ("whiskers",)),
    "penguin": ((.07, .16, .38), None, "beak", None, ("mask",)),
    "koala": ((.42, .44, .48), "huge", "button", None, ()),
    "panda": ((.05, .05, .06), "round", "snout", "stub", ("patches",)),
    "owl": ((.36, .20, .11), "tuft", "beak", "fan", ("discs",)),
    "otter": ((.40, .19, .08), "tiny", "snout", "thick", ("whiskers",)),
    "wolf": ((.30, .36, .42), "pointy", "snout", "brush", ("cheeks",)),
    "tiger": ((.92, .38, .04), "round", "snout", "thin", ("stripes",)),
    "quokka": ((.52, .28, .13), "round", "snout", "thin", ("smile",)),
    "platypus": ((.26, .15, .10), None, "bill", "paddle", ()),
    "turtle": ((.16, .46, .14), None, "small", "stub", ("shell",)),
    "dragon": ((.34, .16, .66), "horns", "snout", "spiked", ("wings",)),
    "kangaroo": ((.60, .30, .13), "tall", "snout", "strong", ("joey", "bigfeet")),
    "echidna": ((.27, .16, .10), None, "tube", None, ("spikes",)),
    "wombat": ((.33, .24, .20), "tiny", "wide", None, ("jowls",)),
    "kookaburra": ((.30, .17, .09), None, "kingfisher", "barred", ("cap",)),
    "cockatoo": ((.90, .88, .85), None, "hook", "fan", ("crest",)),
    "devil": ((.055, .045, .055), "round", "snout", "thick", ("sclera", "fangs", "whiskers")),
    "lizard": ((.50, .28, .10), "frill", "snub", "thick", ()),
    "emu": ((.17, .10, .07), None, "broad", "mop", ("cheeks", "shag")),
}

HEAD = 1.55
# Where each kind of ear joins the head: (front, side, above HEAD). It turns there.
EARS = {
    "round": (0, .42, .36), "tiny": (0, .50, .32), "huge": (0, .50, .22), "pointy": (0, .38, .40),
    "long": (0, .20, .52), "leaf": (0, .52, .24), "tuft": (.08, .36, .44), "horns": (0, .50, .14),
    "tall": (0, .28, .46), "frill": (-.10, .25, -.10),
}
PIVOTS = {
    "body": (0, 0, .5), "head": (0, 0, 1.12), "armL": (0, -.36, 1.0), "armR": (0, .36, 1.0),
    "legL": (0, -.18, .42), "legR": (0, .18, .42), "tail": (-.36, 0, .55),
}
_piv = {}


def named(name, rgb, **kw):
    m = mat(rgb, **kw)
    m.name = name
    return m


def part(pivot, o):
    bpy.context.view_layer.update()
    p = _piv[pivot]
    o.parent = p
    o.matrix_parent_inverse = p.matrix_world.inverted()
    return o


def orb(pivot, m, r, f, s, z, scale=(1, 1, 1), rot=(0, 0, YAW)):
    """Ellipsoid; scale is (sideways, front-back, up)."""
    return part(pivot, ball(m, r, at(f, s, z), scale, rot))


def rod(pivot, m, r1, r2, a, b, bevel=.02):
    """Cone between two camera-relative points."""
    a, b = at(*a), at(*b)
    d = b - a
    return part(pivot, cone(m, r1, r2, d.length, (a + b) / 2, d.to_track_quat("Z", "Y").to_euler(), bevel, 32))


def pivots():
    _piv.clear()
    root = bpy.data.objects.new("hero", None)
    bpy.context.scene.collection.objects.link(root)
    for name, p in PIVOTS.items():
        e = bpy.data.objects.new(name, None)
        e.location = at(*p)
        e.parent = root
        bpy.context.scene.collection.objects.link(e)
        _piv[name] = e
    _piv["head"].parent = _piv["armL"].parent = _piv["armR"].parent = _piv["tail"].parent = _piv["body"]
    for n in ("head", "armL", "armR", "tail"):
        _piv[n].location = at(*PIVOTS[n]) - at(*PIVOTS["body"])


def ear_pivots(kind):
    f, s, z = EARS[kind]
    for n, k in (("earL", -1), ("earR", 1)):
        e = bpy.data.objects.new(n, None)
        e.location = at(f, k * s, HEAD + z) - at(*PIVOTS["head"])
        e.parent = _piv["head"]
        bpy.context.scene.collection.objects.link(e)
        _piv[n] = e


def spikes(on_head=False):
    """An echidna's coat: long over the back, short on top so a hat can sit there."""
    m = mat((.86, .64, .34))
    c, n = ((-.02, 0, HEAD), 130) if on_head else ((-.02, 0, .84), 80)
    for i in range(n):
        z = 1 - 2 * (i + .5) / n
        a, r = i * 2.39996, math.sqrt(1 - z * z)
        f, s = r * math.cos(a), r * math.sin(a)
        if f > (.12 + .25 * z if on_head else -.25) or z < -.75:
            continue
        r0, r1 = (.56, .74 if z > .6 else .92) if on_head else (.36, .72)
        rod("head" if on_head else "body", m, .062, .008,
            (c[0] + f * r0, s * r0 * 1.08, c[2] + z * r0), (c[0] + f * r1 - .03, s * r1 * 1.08, c[2] + z * r1), .004)


def build(name):
    fur, ears, muzzle, tail, extras = HEROES[name]
    skin = named("skin", fur, rough=.6)
    cloth = named("outfit", OUTFIT, rough=.65)
    white, cream, dark = mat(WHITE), mat(CREAM), mat(DARK, .25)
    face = white if name in ("panda", "penguin") else cream
    if name == "devil":
        face = mat((.50, .26, .26))
    head_mat = white if name in ("panda", "kookaburra") else skin
    pivots()
    if ears:
        ear_pivots(ears)

    # body: tunic, belt, collar, backpack
    orb("body", cloth, .43, 0, 0, .80, (1, .88, 1.08))
    part("body", cone(cloth, .47, .38, .30, at(0, 0, .56), bevel=.05))
    part("body", ring(mat(LEATHER), .425, .05, at(0, 0, .68)))
    part("body", box(mat(GOLD, .3, metal=.3), (.17, .06, .14), at(.44, 0, .68), bevel=.03))
    part("body", ring(white, .27, .075, at(.02, 0, 1.10)))
    if "shell" in extras:
        orb("body", mat((.30, .15, .05)), .66, -.26, 0, .88, (1, .55, 1.02))
        for s, z in ((0, .95), (-.22, .72), (.22, .72), (0, .60)):
            orb("body", mat((.48, .28, .09)), .17, -.58, s, z, (1, .45, 1))
    elif "spikes" in extras:
        spikes()
    elif "wings" not in extras:
        part("body", box(mat(LEATHER), (.46, .24, .46), at(-.46, 0, .86), bevel=.09))
        part("body", box(mat(GOLD, .3), (.11, .05, .10), at(-.59, 0, .86), bevel=.02))
    if "wings" in extras:
        for s in (-1, 1):
            for k, (l, h) in enumerate(((.95, 1.55), (.90, 1.15), (.65, .85))):
                rod("body", skin, .055, .02, (-.32, s * .16, 1.0), (-.5, s * l * 1.2, h))
            orb("body", mat((.95, .50, .20)), .48, -.42, s * .66, 1.12, (1, .08, .66), (0, -s * .55, YAW))

    if "joey" in extras:  # a pocket with somebody in it
        orb("body", skin, .125, .44, 0, .87, (1.1, .9, 1))
        for s in (-1, 1):
            orb("body", skin, .045, .43, s * .085, 1.0, (1, .5, 2))
            orb("body", dark, .020, .555, s * .05, .89, (1, .5, 1.3))
        orb("body", dark, .022, .565, 0, .85)
        orb("body", cream, .26, .30, 0, .66, (1, .95, .72))

    # limbs
    foot = mat(ORANGE) if name in ("penguin", "owl", "platypus") else mat((.12, .13, .16)) if name in ("cockatoo", "emu") else mat(LEATHER)
    for side, s in (("L", -1), ("R", 1)):
        orb("arm" + side, cloth, .165, .02, s * .41, .96, (1, 1, 1))
        rod("arm" + side, skin, .115, .125, (.03, s * .43, .95), (.10, s * .56, .66), .04)
        orb("arm" + side, skin, .145, .11, s * .575, .62)
        rod("leg" + side, skin, .14, .13, (0, s * .18, .46), (0, s * .19, .16), .03)
        orb("leg" + side, foot, .175, .08, s * .20, .13, (1, 1.95 if "bigfeet" in extras else 1.45, .75))

    # head
    orb("head", head_mat, .64, 0, 0, HEAD, (1.10, .96, .96))
    for s in (-1, 1):
        if "patches" in extras:
            orb("head", skin, .19, .50, s * .25, HEAD + .05, (1, .5, 1.2), (0, s * .5, YAW))
        if "discs" in extras:
            orb("head", cream, .28, .44, s * .24, HEAD + .06, (1, .6, 1))
        if "mask" in extras:
            orb("head", white, .33, .39, s * .20, HEAD - .02, (1, .75, 1.15))
        if "cheeks" in extras:
            orb("head", mat((.24, .40, .52)) if name == "emu" else white, .29, .33, s * .36, HEAD - .20, (1, .75, .78))
        if "jowls" in extras:
            orb("head", skin, .30, .30, s * .40, HEAD - .22, (1, .8, .85))
        if "cap" in extras:  # the dark stripe through a kookaburra's eye
            orb("head", skin, .30, .35, s * .38, HEAD + .06, (1, .75, .40), (0, 0, YAW + s * .5))
        f = .555 if not {"discs", "mask"} & set(extras) else .625
        if "cap" in extras:
            f = .575
        if {"patches", "sclera"} & set(extras):
            f = .59
            orb("head", white, .115 if "patches" in extras else .14, f - .015, s * .235, HEAD + .06, (1, .5 if "patches" in extras else .30, 1.2))
        eye = orb("head", dark, .092, f, s * .235, HEAD + .05, (1, .5, 1.35))
        eye.name = "eye"
        glint = orb("head", mat((1, 1, 1), .3, 1.2), .030, f + .045, s * .235 - .028, HEAD + .105, (1, .5, 1))
        glint.name = "eye"
        orb("head", mat(PINK), .085, .49, s * .42, HEAD - .13, (1, .35, .7), (0, 0, YAW + s * .65))
        if "whiskers" in extras:
            for dz in (-.04, .04):
                rod("head", white, .010, .006, (.52, s * .26, HEAD - .17 + dz * .3), (.50, s * .66, HEAD - .17 + dz), 0)

    if "cap" in extras:
        orb("head", skin, .61, -.07, 0, HEAD + .24, (1.05, .94, .72))
    if "crest" in extras:
        for i, lean in enumerate((0, -.24, .24, -.46, .46)):
            rod("head", mat((1, .70, .05)), .10, .035, (.14 - i * .05, lean * .35, HEAD + .50),
                (-.02 - i * .07, lean, HEAD + 1.12 - abs(lean) * .5), .03)
    if "shag" in extras:
        for i in range(11):
            a = i * 2.4
            f, s = math.cos(a) * .05 * i ** .6 * 1.6, math.sin(a) * .05 * i ** .6 * 1.6
            rod("head", dark, .06, .012, (f, s, HEAD + .54), (f * 2.4 - .08, s * 2.6, HEAD + .92 - i * .012), .01)
    if "spikes" in extras:
        spikes(True)

    if muzzle in ("snout", "small", "button"):
        k = 1 if muzzle == "snout" else .72
        if muzzle != "button":
            orb("head", face, .25 * k, .52, 0, HEAD - .17, (1.15, .75, .82))
        nose = (.12, .62) if muzzle == "button" else (.075, .52 + .19 * k)
        nose_mat = mat(PINK) if name in ("rabbit", "cat") else dark
        orb("head", nose_mat, nose[0], nose[1], 0, HEAD - (.08 if muzzle != "button" else .08),
            (1.2, .8, .85) if muzzle != "button" else (1, .7, 1.45))
        for s in (-1, 1):  # smile
            wide = .075 if "smile" in extras else .05
            rod("head", dark, .013, .013, (.53 + .175 * k, 0, HEAD - .235), (.50 + .175 * k, s * wide * 1.4, HEAD - .215), 0)
        if "fangs" in extras:
            for s in (-1, 1):
                rod("head", white, .030, .004, (.665, s * .115, HEAD - .25), (.675, s * .115, HEAD - .35), .004)
        if "teeth" in extras:
            part("head", box(white, (.085, .03, .09), at(.645, 0, HEAD - .285), bevel=.012))
    elif muzzle == "beak":
        rod("head", mat(ORANGE), .13, .02, (.56, 0, HEAD - .09), (.86, 0, HEAD - .15), .02)
    elif muzzle == "tube":
        rod("head", mat((.20, .12, .09)), .19, .065, (.46, 0, HEAD - .12), (1.0, 0, HEAD - .19), .05)
        orb("head", dark, .072, 1.0, 0, HEAD - .185, (1, .8, .9))
    elif muzzle == "wide":
        orb("head", face, .27, .50, 0, HEAD - .19, (1.25, .75, .85))
        orb("head", dark, .135, .67, 0, HEAD - .10, (1.35, .7, .85))
    elif muzzle == "snub":
        orb("head", skin, .29, .48, 0, HEAD - .15, (1.25, .85, .75))
        orb("head", cream, .26, .47, 0, HEAD - .24, (1.2, .8, .6))
        for s in (-1, 1):
            orb("head", dark, .026, .71, s * .08, HEAD - .08)
    elif muzzle == "kingfisher":
        rod("head", mat((.06, .05, .06), .35), .17, .035, (.50, 0, HEAD - .09), (1.06, 0, HEAD - .13), .03)
        rod("head", cream, .13, .02, (.52, 0, HEAD - .15), (1.0, 0, HEAD - .155), .02)
    elif muzzle == "hook":
        horn = mat((.07, .07, .09), .35)
        orb("head", horn, .17, .60, 0, HEAD - .10, (.85, .9, 1))
        rod("head", horn, .125, .015, (.67, 0, HEAD - .11), (.73, 0, HEAD - .33), .01)
    elif muzzle == "broad":
        orb("head", mat((.07, .07, .09), .35), .23, .66, 0, HEAD - .12, (.95, 1.15, .36))
        for s in (-1, 1):
            orb("head", cream, .020, .82, s * .06, HEAD - .055)
    elif muzzle == "bill":
        orb("head", mat((.13, .22, .32), .4), .34, .68, 0, HEAD - .15, (1.15, .95, .34))
        for s in (-1, 1):
            orb("head", dark, .028, .84, s * .08, HEAD - .055)

    for s in (-1, 1):
        ear = "earL" if s < 0 else "earR"
        if ears in ("round", "tiny", "huge"):
            r = {"round": .235, "tiny": .13, "huge": .36}[ears]
            sp, up = {"round": (.47, .47), "tiny": (.55, .38), "huge": (.70, .28)}[ears]
            orb(ear, skin, r, 0, s * sp, HEAD + up, (1, .5, 1))
            inner = mat(PINK) if ears != "tiny" and name not in ("panda",) else skin
            orb(ear, inner, r * .62, r * .30, s * sp, HEAD + up - .01, (1, .5, 1))
        elif ears == "pointy":
            rod(ear, skin, .24, .03, (0, s * .36, HEAD + .38), (0, s * .52, HEAD + .92), .03)
            rod(ear, mat(PINK) if name == "cat" else dark, .13, .015, (.13, s * .375, HEAD + .44), (.07, s * .50, HEAD + .82), .02)
        elif ears == "long":
            orb(ear, skin, .17, 0, s * .25, HEAD + .92, (1, .55, 2.7), (0, s * .20, YAW))
            orb(ear, mat(PINK), .10, .075, s * .25, HEAD + .92, (1, .45, 3.3), (0, s * .20, YAW))
        elif ears == "tall":
            orb(ear, skin, .165, 0, s * .37, HEAD + .80, (1, .5, 2.2), (0, s * .24, YAW))
            orb(ear, mat(PINK), .10, .065, s * .37, HEAD + .80, (1, .4, 2.7), (0, s * .24, YAW))
        elif ears == "frill":  # half a frill each side, so it flares when the ears move
            orb(ear, mat((.90, .32, .06)), .58, -.16, s * .48, HEAD - .14, (1.05, .07, 1.32))
            orb(ear, mat((.98, .62, .16)), .50, -.125, s * .46, HEAD - .14, (1.02, .07, 1.30))
            for k in range(5):
                a = math.radians(-62 + k * 31)
                rod(ear, mat((.74, .16, .04)), .035, .012, (-.08, s * .40 * math.cos(a), HEAD - .14 + .40 * math.sin(a)),
                    (-.10, s * (.40 + .55 * math.cos(a)), HEAD - .14 + .74 * math.sin(a)), .004)
        elif ears == "leaf":
            orb(ear, skin, .15, 0, s * .72, HEAD + .30, (1.8, .55, .85), (0, -s * .45, YAW))
            orb(ear, mat(PINK), .09, .06, s * .74, HEAD + .30, (1.8, .4, .8), (0, -s * .45, YAW))
        elif ears == "tuft":
            rod(ear, skin, .17, .02, (.08, s * .34, HEAD + .42), (.10, s * .56, HEAD + .86), .02)
        elif ears == "horns":
            rod("head", cream, .12, .02, (-.02, s * .30, HEAD + .50), (-.16, s * .44, HEAD + 1.0), .02)
            orb(ear, skin, .14, -.02, s * .66, HEAD + .16, (1.7, .4, .8), (0, -s * .4, YAW))
        if "antlers" in extras:
            horn = mat((.62, .42, .22))
            rod("head", horn, .055, .035, (0, s * .22, HEAD + .52), (-.05, s * .42, HEAD + 1.0), .01)
            rod("head", horn, .035, .02, (-.02, s * .33, HEAD + .78), (.10, s * .56, HEAD + .92), .01)
        if "stripes" in extras:
            for dz in (0, .13):
                rod("head", dark, .035, .008, (.12, s * .66, HEAD + dz), (.40, s * .50, HEAD + dz + .02), .005)
    if "stripes" in extras:
        for ds in (-.15, 0, .15):
            rod("head", dark, .035, .008, (.12, ds, HEAD + .60), (.42, ds * .8, HEAD + .44), .005)
    if "shell" in extras:  # lighter crown patches
        for f, s, z, k in ((.30, .20, .52, .11), (.22, -.24, .53, .09), (.02, .02, .61, .12)):
            orb("head", mat((.30, .62, .22)), k, f, s, HEAD + z, (1, 1, .4))
    if "spots" in extras:
        for f, s, z in ((.36, 0, .48), (.28, .17, .50), (.28, -.17, .50)):
            orb("head", white, .05, f, s, HEAD + z, (1, 1, .5))

    if tail == "stub":
        orb("tail", skin, .13, -.42, 0, .52)
    elif tail == "puff":
        orb("tail", white, .19, -.46, 0, .52)
    elif tail == "brush":
        orb("tail", skin, .21, -.62, .30, .66, (1, 1, 1.9), (0, .55, YAW))
        orb("tail", white, .155, -.62, .52, 1.0, (1, 1, 1.35), (0, .55, YAW))
    elif tail == "thin":
        rod("tail", skin, .06, .055, (-.38, 0, .50), (-.62, .42, .62))
        rod("tail", dark if name == "tiger" else skin, .055, .05, (-.62, .42, .62), (-.60, .62, .98))
        orb("tail", dark if name == "tiger" else skin, .065, -.60, .62, .98)
    elif tail == "thick":
        rod("tail", skin, .15, .05, (-.36, 0, .46), (-.72, .58, .30))
    elif tail == "strong":
        rod("tail", skin, .19, .12, (-.32, 0, .48), (-.78, .30, .20))
        rod("tail", skin, .12, .05, (-.76, .29, .205), (-.92, .86, .12))
    elif tail == "barred":
        for k, m in enumerate((skin, cream, skin, white)):
            orb("tail", m, .20 + k * .012, -.40 - k * .07, .03 * k, .46 - k * .07, (1, .5, .75), (-.7, 0, YAW))
        for s in (-1, 1):  # the blue flash on each wing
            orb("arm" + ("L" if s < 0 else "R"), mat((.10, .50, .85)), .10, .02, s * .585, .82, (.45, .9, 1.3))
    elif tail == "mop":
        for k in range(9):
            a = k * 2 * math.pi / 9
            rod("tail", skin, .11, .02, (-.36, math.sin(a) * .16, .56 + math.cos(a) * .10), (-.62, math.sin(a) * .44, .34 + math.cos(a) * .22), .02)
    elif tail == "fan":
        orb("tail", skin, .24, -.46, 0, .44, (1, .3, 1))
    elif tail == "paddle":
        orb("tail", mat(LEATHER), .30, -.60, .24, .36, (.8, 1.3, .22))
    elif tail == "spiked":
        rod("tail", skin, .16, .08, (-.34, 0, .46), (-.60, .55, .40))
        rod("tail", mat((.95, .50, .20)), .14, .01, (-.58, .50, .40), (-.66, .78, .56))
        for f, z in ((.18, .60), (-.08, .63), (-.32, .55)):
            rod("head", mat((.95, .50, .20)), .09, .01, (f, 0, HEAD + z - .05), (f - .05, 0, HEAD + z + .20))


# ---- wearables; every head is the same size, so one set fits everyone ----

def crown():
    g = mat((1, .55, .06), .2, 0, 1, .4)
    top = HEAD + .60
    part("head", cone(g, .36, .40, .20, at(0, 0, top), bevel=.02))
    for i in range(7):
        a = i * 2 * math.pi / 7
        f, s = math.cos(a) * .37, math.sin(a) * .37
        rod("head", g, .10, .015, (f, s, top + .06), (f * 1.1, s * 1.1, top + .34), .01)
        orb("head", mat((RED, BLUE)[i % 2], .15), .05, f * 1.08, s * 1.08, top)


def glasses():
    m = mat((.75, .05, .20), .3)
    for s in (-1, 1):
        part("head", ring(m, .165, .032, at(.655, s * .235, HEAD + .05), (math.pi / 2, 0, YAW + s * .12)))
        rod("head", m, .024, .024, (.62, s * .40, HEAD + .07), (.10, s * .72, HEAD + .12), 0)
    rod("head", m, .024, .024, (.68, -.08, HEAD + .07), (.68, .08, HEAD + .07), 0)


def wizard_hat():
    m = mat((.18, .08, .52))
    part("head", cone(m, .82, .78, .07, at(0, 0, HEAD + .46), bevel=.03))
    part("head", cone(mat(GOLD, .35), .50, .47, .13, at(0, 0, HEAD + .55), bevel=.02))
    rod("head", m, .49, .20, (0, 0, HEAD + .60), (-.05, .04, HEAD + 1.10))
    rod("head", m, .205, .02, (-.05, .04, HEAD + 1.07), (-.02, .28, HEAD + 1.48))
    part("head", star(mat((1, .8, .25), .4, 1.2), .12, at(.40, 0, HEAD + .82), (math.radians(66), 0, YAW), .05))


def pirate_hat():
    m = mat((.03, .03, .05))
    orb("head", m, .56, 0, 0, HEAD + .46, (1.02, .95, .62))
    orb("head", m, .62, .20, 0, HEAD + .72, (1.3, .16, .78), (-.15, 0, YAW))
    part("head", ring(mat(GOLD, .35), .60, .035, at(.02, 0, HEAD + .42)))
    orb("head", mat(WHITE), .15, .32, 0, HEAD + .84, (1, .5, .95))
    for s in (-1, 1):
        orb("head", mat(DARK), .038, .40, s * .055, HEAD + .86, (1, .6, 1))
        rod("head", mat(WHITE), .028, .028, (.34, -s * .21, HEAD + .62), (.34, s * .21, HEAD + .76), 0)


def headphones():
    m = mat((.05, .42, .75), .3)
    arc = [(math.cos(a) * .77, HEAD + math.sin(a) * .74) for a in (i * math.pi / 14 for i in range(15))]
    for (s0, z0), (s1, z1) in zip(arc, arc[1:]):
        rod("head", m, .055, .055, (0, s0, z0), (0, s1, z1), 0)
    for s in (-1, 1):
        orb("head", mat(DARK), .21, 0, s * .70, HEAD, (.55, 1, 1.1))
        orb("head", m, .18, 0, s * .79, HEAD, (.5, 1, 1.1))


def bow():
    m = mat((.90, .12, .32))
    for s in (-1, 1):
        orb("head", m, .17, .20, .32 + s * .17, HEAD + .56, (1.15, .6, .85), (0, -.45 + s * .35, YAW))
    orb("head", mat((.65, .05, .20)), .085, .26, .32, HEAD + .56)


def explorer_hat():
    m = mat((.50, .33, .15))
    part("head", cone(m, .84, .80, .07, at(0, 0, HEAD + .42), bevel=.03))
    orb("head", m, .53, 0, 0, HEAD + .50, (1, 1, .85))
    part("head", ring(mat(RED), .515, .045, at(0, 0, HEAD + .50)))


def star_clip():
    part("head", star(mat((1, .62, .05), .3, .6), .25, at(.30, .34, HEAD + .56), (math.radians(65), .25, YAW + .3), .09))


def cap():
    m, w = mat((.36, .14, .70)), mat(WHITE)
    orb("head", m, .60, 0, 0, HEAD + .36, (1.02, 1, .82))
    orb("head", m, .46, .56, 0, HEAD + .42, (1.05, .95, .09), (-.16, 0, YAW))
    part("head", star(mat(GOLD, .35), .20, at(.50, 0, HEAD + .66), (math.radians(52), 0, YAW), .06))
    orb("head", w, .06, 0, 0, HEAD + .86)


def beanie():
    m = mat((.06, .45, .50), .9)
    orb("head", m, .62, 0, 0, HEAD + .36, (1.04, 1, .92))
    part("head", ring(mat((.95, .72, .20), .9), .60, .10, at(0, 0, HEAD + .38)))
    part("head", blob(mat((.95, .72, .20), .9), .17, at(0, 0, HEAD + .98)))


def bush_hat():
    m = mat((.36, .20, .08), .7)
    part("head", cone(m, .88, .84, .06, at(0, 0, HEAD + .40), bevel=.03))
    for s in (-1, 1):  # the brim turns up at the sides
        orb("head", m, .40, 0, s * .80, HEAD + .50, (.22, 1.5, .40), (0, s * .45, YAW))
    rod("head", m, .54, .42, (0, 0, HEAD + .42), (0, 0, HEAD + .84), .10)
    part("head", ring(mat((.10, .05, .02)), .525, .045, at(0, 0, HEAD + .48)))


def sun_hat():
    m = mat((.95, .74, .36), .8)
    part("head", cone(m, .98, .92, .05, at(0, 0, HEAD + .40), bevel=.02))
    orb("head", m, .54, 0, 0, HEAD + .46, (1, 1, .74))
    part("head", ring(mat((.90, .22, .42)), .535, .055, at(0, 0, HEAD + .47)))
    orb("head", mat(WHITE), .10, .52, .16, HEAD + .52, (1, .5, 1))


def chef_hat():
    w = mat(WHITE, .7)
    part("head", cone(w, .46, .48, .36, at(0, 0, HEAD + .60), bevel=.03))
    for i in range(7):
        a = i * 2 * math.pi / 7
        orb("head", w, .24, math.cos(a) * .34, math.sin(a) * .34, HEAD + .92)
    orb("head", w, .38, 0, 0, HEAD + 1.0)


def party_hat():
    m = mat((.42, .16, .74))
    rod("head", m, .40, .02, (0, 0, HEAD + .50), (0, .04, HEAD + 1.34), .01)
    for i in range(9):
        a, h = i * 2.4, i / 9
        r = .39 * (1 - h) + .02
        orb("head", mat(((1, .75, .1), (.95, .25, .45), (.15, .70, .85))[i % 3]), .06,
            math.cos(a) * r, math.sin(a) * r + h * .04, HEAD + .56 + h * .74)
    part("head", blob(mat((1, .75, .1)), .11, at(0, .04, HEAD + 1.36)))


def flower_crown():
    part("head", ring(mat((.12, .40, .12)), .58, .055, at(0, 0, HEAD + .42)))
    for i in range(9):
        a = i * 2 * math.pi / 9
        f, s = math.cos(a), math.sin(a)
        m = mat(((.95, .35, .50), (.98, .80, .25), (.60, .42, .90))[i % 3])
        for k in range(5):
            b = k * 2 * math.pi / 5
            orb("head", m, .075, f * .62 - f * math.sin(b) * .03 , s * .62 + f * math.cos(b) * .09, HEAD + .46 + math.sin(b) * .09)
        orb("head", mat((1, .85, .35)), .05, f * .69, s * .69, HEAD + .46)


def helmet():
    m, d = mat((.10, .62, .30), .3), mat(DARK)
    orb("head", m, .64, -.06, 0, HEAD + .42, (1.02, 1.08, .78))
    for s in (-.26, 0, .26):
        orb("head", d, .28, .12, s, HEAD + .78, (.20, 1.15, .50), (-.35, 0, YAW))
    part("head", ring(mat(WHITE), .655, .045, at(-.06, 0, HEAD + .42)))


def grad_cap():
    m = mat((.05, .06, .14))
    part("head", cone(m, .52, .48, .28, at(0, 0, HEAD + .52), bevel=.03))
    part("head", box(m, (1.12, 1.12, .06), at(0, 0, HEAD + .70), (0, 0, 0), .02))
    g = mat(GOLD, .4)
    orb("head", g, .06, 0, 0, HEAD + .75)
    rod("head", g, .022, .022, (0, 0, HEAD + .75), (.36, .48, HEAD + .75), 0)
    rod("head", g, .022, .022, (.36, .48, HEAD + .75), (.38, .52, HEAD + .44), 0)
    rod("head", g, .03, .07, (.38, .52, HEAD + .46), (.38, .52, HEAD + .26), 0)


def lenses(m, shape):
    for s in (-1, 1):
        shape(s)
        rod("head", m, .024, .024, (.60, s * .40, HEAD + .08), (.10, s * .72, HEAD + .12), 0)
    rod("head", m, .03, .03, (.68, -.10, HEAD + .09), (.68, .10, HEAD + .09), 0)


def sunnies():
    m, d = mat((.95, .45, .06), .3), mat((.02, .03, .07), .08)

    def one(s):
        orb("head", m, .20, .63, s * .235, HEAD + .05, (1.05, .30, .84), (0, 0, YAW + s * .25))
        orb("head", d, .17, .665, s * .24, HEAD + .05, (1.02, .30, .80), (0, 0, YAW + s * .25))
    lenses(m, one)


def star_glasses():
    m = mat((.95, .20, .55), .3)
    lenses(m, lambda s: part("head", star(mat((1, .76, .10), .3), .24, at(.67, s * .25, HEAD + .06), (math.pi / 2, 0, YAW + s * .2), .06)))


def scarf():
    m, w = mat((.75, .10, .12), .9), mat(WHITE, .9)
    part("body", ring(m, .33, .115, at(.02, 0, 1.10)))
    rod("body", m, .10, .12, (.40, .16, 1.06), (.50, .22, .70), .03)
    rod("body", w, .115, .122, (.465, .20, .82), (.485, .21, .75), 0)
    orb("body", m, .11, .41, .15, 1.07)


def bow_tie():
    m = mat((.88, .12, .30))
    for s in (-1, 1):
        rod("body", m, .03, .16, (.46, s * .03, 1.03), (.46, s * .28, 1.03), .02)
    orb("body", mat((.95, .75, .15)), .065, .47, 0, 1.03)


def medal():
    r, g = mat((.12, .28, .78)), mat(GOLD, .2, 0, 1, .5)
    for s in (-1, 1):
        rod("body", r, .045, .045, (.30, s * .20, 1.12), (.45, s * .02, .92), 0)
    part("body", star(g, .19, at(.48, 0, .84), (math.pi / 2, 0, YAW), .07))


def unicorn():
    g, w = mat((1, .70, .22), .25, 0, 1, .4), mat((.95, .45, .70), .4)
    part("head", ring(w, .54, .05, at(0, 0, HEAD + .42)))
    rod("head", g, .15, .015, (.44, 0, HEAD + .50), (.66, 0, HEAD + 1.22), .01)
    for k in range(5):  # the twist
        h = k / 5
        part("head", ring(w, .145 * (1 - h), .022, at(.47 + h * .20, 0, HEAD + .58 + h * .64), (0, .30, YAW)))
    for s in (-1, 1):
        orb("head", w, .10, .50, s * .20, HEAD + .50, (1, .7, 1))


def frog_hat():
    m, w = mat((.22, .62, .16), .8), mat(WHITE)
    orb("head", m, .64, 0, 0, HEAD + .36, (1.03, 1, .84))
    for s in (-1, 1):
        orb("head", m, .20, .26, s * .32, HEAD + .84)
        orb("head", w, .15, .36, s * .33, HEAD + .87)
        orb("head", mat(DARK), .08, .48, s * .33, HEAD + .88)
        orb("head", mat((.95, .45, .50)), .07, .57, s * .32, HEAD + .56, (1.2, .4, .8))
    pts = [(.60, s / 10, HEAD + .55 + abs(s / 10) ** 2 * 1.2) for s in range(-2, 3)]
    for a, b in zip(pts, pts[1:]):
        rod("head", mat(DARK), .02, .02, a, b, 0)


def propeller():
    colours = [mat(c, .6) for c in ((.88, .10, .12), (1, .68, .05), (.06, .34, .80), (.10, .58, .24))]
    orb("head", colours[2], .60, 0, 0, HEAD + .37, (1.02, 1, .84))
    for k in range(4):
        a = k * math.pi / 2 + math.pi / 4
        orb("head", colours[(k * 3) % 4], .42, math.cos(a) * .24, math.sin(a) * .24, HEAD + .50, (.98, .98, .95))
    orb("head", colours[0], .44, .54, 0, HEAD + .42, (1.05, .95, .09), (-.16, 0, YAW))
    rod("head", mat(WHITE), .04, .04, (0, 0, HEAD + .84), (0, 0, HEAD + 1.08), 0)
    for s in (-1, 1):
        orb("head", colours[1 if s < 0 else 0], .22, 0, s * .22, HEAD + 1.08, (1, .42, .12), (.25 * s, 0, YAW))
    orb("head", mat(WHITE), .07, 0, 0, HEAD + 1.10)


def snorkel():
    m, g = mat((.05, .55, .75), .35), mat((.45, .80, .95), .08)
    orb("head", m, .30, .56, 0, HEAD + .07, (1.72, .42, .92))
    for s in (-1, 1):
        orb("head", g, .19, .665, s * .235, HEAD + .08, (1.08, .30, .96), (0, 0, YAW + s * .22))
        rod("head", m, .035, .035, (.50, s * .46, HEAD + .08), (0, s * .70, HEAD + .10), 0)
    o = mat((1, .45, .05), .4)
    rod("head", o, .055, .055, (.30, .72, HEAD - .22), (.02, .78, HEAD + .74), 0)
    orb("head", mat(WHITE), .075, .02, .78, HEAD + .78)


def wattle():
    """A garland of golden wattle, Australia's floral emblem."""
    leaf, puff = mat((.14, .40, .16)), mat((1, .74, .06), .9)
    for i in range(15):
        a = i * 2 * math.pi / 15
        f, s = math.cos(a) * .37 + .04, math.sin(a) * .39
        orb("body", puff, .085 + .02 * (i % 2), f, s, 1.05 - .06 * math.cos(a))
        if i % 2:
            orb("body", leaf, .10, f * 1.18, s * 1.18, .97 - .06 * math.cos(a), (.45, .3, 1.1), (0, 0, YAW + a))


def cloth(m, point, across=14, down=12):
    """A thin curved sheet. point(u, v) takes -1..1 across and 0..1 down, and gives (front, side, up)."""
    verts = [at(*point(2 * i / across - 1, j / down)) for j in range(down + 1) for i in range(across + 1)]
    w = across + 1
    faces = [(j * w + i, j * w + i + 1, (j + 1) * w + i + 1, (j + 1) * w + i) for j in range(down) for i in range(across)]
    mesh = bpy.data.meshes.new("cloth")
    mesh.from_pydata(verts, [], faces)
    mesh.materials.append(m)
    for p in mesh.polygons:
        p.use_smooth = True
    o = bpy.data.objects.new("cloth", mesh)
    bpy.context.scene.collection.objects.link(o)
    o.modifiers.new("thick", "SOLIDIFY").thickness = .035
    return part("body", o)


def cape():
    # Hangs over the satchel every hero carries.
    m = mat((.78, .05, .10), .7)
    cloth(m, lambda u, v: (-.36 - .33 * min(1, v * 13) - .13 * v + .20 * u * u * (1 - .4 * v) + .035 * math.cos(u * 9) * v,
                           u * (.46 + .24 * v ** .7), 1.13 - .92 * v))
    g = mat(GOLD, .3, 0, 1, .4)
    part("body", ring(m, .30, .06, at(.02, 0, 1.12)))
    part("body", star(g, .10, at(.38, 0, 1.06), (math.pi / 2, 0, YAW), .05))


def straps(m):
    for s in (-1, 1):
        rod("body", m, .045, .045, (-.24, s * .25, 1.12), (.30, s * .27, 1.04), .01)
        rod("body", m, .045, .045, (.30, s * .27, 1.04), (.40, s * .27, .66), .01)


def backpack():
    m, d, g = mat((.10, .48, .40), .8), mat((.95, .62, .12), .8), mat(GOLD, .3)
    part("body", box(m, (.62, .34, .68), at(-.56, 0, .82), (0, 0, YAW), .12))
    part("body", box(d, (.44, .14, .30), at(-.76, 0, .68), (0, 0, YAW), .06))
    part("body", box(d, (.64, .37, .16), at(-.56, 0, 1.12), (0, 0, YAW), .07))
    orb("body", g, .05, -.84, 0, .74)
    rod("body", mat((.80, .25, .22), .9), .13, .13, (-.56, -.36, 1.28), (-.56, .36, 1.28), .04)  # a rolled mat
    straps(d)


def wings():
    a, b, w = mat((.20, .52, .95), .4), mat((.95, .42, .75), .4), mat(WHITE, .4)
    for s in (-1, 1):
        orb("body", a, .44, -.66, s * .56, 1.22, (1.15, .10, .92), (0, -s * .55, YAW + s * .30))
        orb("body", b, .30, -.64, s * .44, .66, (1.10, .13, 1), (0, s * .45, YAW + s * .30))
        orb("body", w, .13, -.685, s * .72, 1.34, (1, .36, 1), (0, 0, YAW + s * .30))
        orb("body", w, .08, -.675, s * .52, .60, (1, .5, 1), (0, 0, YAW + s * .30))
    rod("body", mat(DARK), .06, .04, (-.62, 0, 1.14), (-.62, 0, .52), .02)


def jetpack():
    m, r, d = mat((.72, .76, .84), .25, 0, 1, .6), mat((.88, .14, .12), .35), mat((.12, .12, .18), .5)
    for s in (-1, 1):
        rod("body", m, .19, .19, (-.60, s * .22, .56), (-.60, s * .22, 1.10), .03)
        orb("body", r, .19, -.60, s * .22, 1.10, (1, 1, 1.15))
        rod("body", d, .17, .10, (-.60, s * .22, .42), (-.60, s * .22, .56), .01)
        rod("body", mat((1, .50, .05), .5, 1.6), .015, .13, (-.60, s * .22, .06), (-.60, s * .22, .42), .01)
        orb("body", mat((1, .85, .25), .5, 1.6), .09, -.60, s * .22, .34, (1, 1, 1.5))
    part("body", box(d, (.34, .16, .30), at(-.52, 0, .84), (0, 0, YAW), .04))
    straps(d)


# ---- the Australian range: beach, backyard and bush ----

def cork_hat():
    m, c = mat((.44, .27, .11), .8), mat((.78, .55, .32), .9)
    part("head", cone(m, .90, .86, .06, at(0, 0, HEAD + .42), bevel=.03))
    rod("head", m, .53, .42, (0, 0, HEAD + .44), (0, 0, HEAD + .86), .10)
    part("head", ring(mat(DARK), .525, .04, at(0, 0, HEAD + .50)))
    for i in range(10):
        a = (i + .5) * math.pi / 5
        f, s = math.cos(a) * .86, math.sin(a) * .86
        low = .20 if f < .3 else .08  # short at the front, clear of the eyes
        rod("head", mat(WHITE), .010, .010, (f, s, HEAD + .42), (f, s, HEAD + .36 - low), 0)
        rod("head", c, .045, .055, (f, s, HEAD + .26 - low), (f, s, HEAD + .37 - low), .01)


def surf_cap():
    """The red and yellow quarters of a surf lifesaver."""
    r, y = mat((.86, .05, .07), .6), mat((1, .74, .04), .6)
    for k in range(4):
        a = k * math.pi / 2 + math.pi / 4
        orb("head", (r, y)[k % 2], .47, math.cos(a) * .19, math.sin(a) * .19, HEAD + .40, (1, 1, .92))
    orb("head", y, .06, 0, 0, HEAD + .84)
    for s in (-1, 1):
        rod("head", y, .03, .03, (.10, s * .63, HEAD + .36), (.16, s * .60, HEAD - .28), 0)


def cricket_hat():
    w, g = mat(WHITE, .8), mat((.03, .30, .16), .8)
    part("head", cone(w, .92, .86, .06, at(0, 0, HEAD + .43), bevel=.02))
    part("head", cone(g, .89, .89, .02, at(0, 0, HEAD + .39), bevel=0))
    rod("head", w, .53, .47, (0, 0, HEAD + .44), (0, 0, HEAD + .82), .09)
    part("head", ring(g, .53, .05, at(0, 0, HEAD + .50)))


def galah():
    """A pink and grey galah who has decided to come too."""
    p, g, c = mat((.90, .28, .36)), mat((.50, .53, .60)), mat((.96, .72, .72))
    orb("head", p, .25, 0, 0, HEAD + .80, (.9, .95, 1.1))
    orb("head", p, .18, .08, 0, HEAD + 1.10)
    orb("head", c, .15, .02, 0, HEAD + 1.22, (.85, 1.1, .75))
    rod("head", mat((.92, .88, .78)), .07, .01, (.22, 0, HEAD + 1.09), (.31, 0, HEAD + 1.0), .01)
    for s in (-1, 1):
        orb("head", g, .22, -.05, s * .20, HEAD + .80, (.30, 1.05, 1.05), (-.35, 0, YAW))
        orb("head", mat(DARK), .032, .20, s * .115, HEAD + 1.13)
        rod("head", g, .025, .025, (.06, s * .09, HEAD + .52), (.06, s * .09, HEAD + .62), 0)
    orb("head", g, .15, -.30, 0, HEAD + .62, (.8, 1.5, .35), (-.5, 0, YAW))


def zinc():
    """Bright zinc cream on both cheeks."""
    for s in (-1, 1):
        for k, c in enumerate(((.05, .85, .55), (1, .80, .05), (1, .20, .55))):
            orb("head", mat(c, .5), .105, .575 - .012 * k, s * (.335 + .008 * k), HEAD - .075 - .062 * k, (1.15, .28, .24), (0, 0, YAW + s * .55))


def towel():
    w = mat((.10, .62, .78), .95)
    y = mat((1, .80, .18), .95)
    part("body", ring(w, .34, .12, at(.0, 0, 1.09)))
    for s in (-1, 1):
        rod("body", w, .13, .15, (.36, s * .24, 1.06), (.47, s * .27, .60), .03)
        for z in (.92, .74):
            rod("body", y, .152, .155, (.385 + (1.0 - z) * .2, s * .25, z + .03), (.385 + (1.0 - z) * .2, s * .255, z - .03), 0)


def surfboard():
    m, w = mat((.10, .70, .72), .2), mat(WHITE, .25)
    tilt = (0, .22, YAW)
    orb("body", w, .98, -.70, 0, 1.12, (.34, .075, 1), tilt)
    orb("body", m, .97, -.735, 0, 1.12, (.20, .05, .95), tilt)
    for z, c in ((.70, (1, .45, .10)), (.60, (1, .78, .10))):
        orb("body", mat(c, .25), .30, -.755, -.10, z, (.85, .06, .12), tilt)
    straps(mat((.12, .12, .18), .5))


def joey():
    """A young koala, holding on tight."""
    f, w, p = mat((.46, .48, .53), .9), mat((.88, .88, .90), .9), mat((.90, .50, .55))
    orb("body", f, .27, -.70, 0, .86, (1, .85, 1.1))
    orb("body", f, .25, -.70, 0, 1.24, (1.08, .95, .95))
    for s in (-1, 1):
        orb("body", f, .15, -.70, s * .27, 1.36, (1, .55, 1))
        orb("body", p, .09, -.765, s * .27, 1.36, (1, .45, 1))
        orb("body", mat(DARK), .035, -.915, s * .11, 1.27)
        rod("body", f, .075, .07, (-.66, s * .20, 1.0), (-.36, s * .36, 1.06), .02)
        rod("body", f, .08, .075, (-.68, s * .20, .72), (-.40, s * .36, .68), .02)
    orb("body", mat(DARK), .06, -.94, 0, 1.20, (.8, .6, 1.25))
    orb("body", w, .17, -.80, 0, .84, (1, .8, 1.1))


def cricket_bat():
    b, r = mat((.90, .66, .36), .5), mat((.75, .06, .08), .8)
    part("body", box(b, (.26, .09, .82), at(-.70, .02, .78), (0, .55, YAW), .035))
    rod("body", r, .045, .045, (-.70, -.20, 1.13), (-.70, -.41, 1.48), .01)
    part("body", box(mat((.05, .35, .20), .5), (.27, .095, .16), at(-.70, .02, .78), (0, .55, YAW), .02))
    orb("body", r, .11, -.68, .36, 1.0)
    straps(mat((.35, .18, .08), .8))


def cuttlefish():
    """A shy cuttlefish, resting on top with its arms over the brow."""
    m, f, l = mat((.52, .30, .86)), mat((.98, .50, .72)), mat((.80, .66, .98))
    orb("head", m, .36, -.12, 0, HEAD + .76, (.95, 1.25, .72))
    orb("head", f, .44, -.12, 0, HEAD + .70, (1.08, 1.22, .13))
    for k in (-1, 0, 1):
        orb("head", l, .10, -.16 + k * .22, 0, HEAD + 1.0 - abs(k) * .035, (1.9, .5, .35))
    orb("head", m, .25, .30, 0, HEAD + .68)
    for s in (-1, 1):
        orb("head", mat(WHITE), .115, .40, s * .16, HEAD + .80)
        orb("head", mat(DARK), .068, .485, s * .185, HEAD + .81)
    for k, y in enumerate((-.24, -.08, .08, .24)):
        rod("head", (m, f)[k % 2], .062, .045, (.42, y * .8, HEAD + .62), (.64, y * 1.35, HEAD + .42), .03)


def whirlwind():
    """A tiny dust storm that spins on top, with a face."""
    a, b = mat((.92, .55, .30), .9), mat((1, .76, .48), .9)
    for k in range(5):
        part("head", ring((a, b)[k % 2], .09 + k * .075, .075, at(-.02 + (k % 2) * .03, (-1) ** k * .02, HEAD + .62 + k * .125)))
    for s in (-1, 1):
        orb("head", mat(WHITE), .10, .37, s * .13, HEAD + 1.06)
        orb("head", mat(DARK), .06, .455, s * .135, HEAD + 1.07)
    for x, y, z in ((.30, .34, .74), (-.36, .26, .86), (.05, -.44, .80), (-.22, -.40, 1.02)):
        orb("head", b, .05, x, y, HEAD + z)


def bilby_ears():
    """Long bilby ears on a band."""
    g, p, d = mat((.60, .65, .76)), mat((1, .62, .70)), mat((.24, .22, .32), .6)
    part("head", ring(d, .60, .05, at(0, 0, HEAD + .30)))
    for s in (-1, 1):
        orb("head", g, .30, -.02, s * .30, HEAD + .92, (.30, .74, 1.55))
        orb("head", p, .24, .055, s * .30, HEAD + .92, (.22, .64, 1.50))


def earmuffs():
    """Fluffy earmuffs on a band over the top."""
    b, f, i = mat((.95, .36, .42), .5), mat((1, .97, .94), .95), mat((.99, .82, .86), .95)
    arc = [(-.02, math.cos(k * math.pi / 10) * .74, HEAD + .10 + math.sin(k * math.pi / 10) * .72) for k in range(11)]
    for p, q in zip(arc, arc[1:]):
        rod("head", b, .05, .05, p, q, .01)
    for s in (-1, 1):
        orb("head", f, .25, -.02, s * .72, HEAD + .10, (1, .62, 1))
        for k in range(6):
            a = k * math.pi / 3
            orb("head", (f, i)[k % 2], .12, -.02 + math.cos(a) * .17, s * .78, HEAD + .10 + math.sin(a) * .17)


def snowdrift():
    """A little heap of snow that sits on top, with a face and a gum leaf."""
    w, c = mat((.97, .985, 1), .9), mat((.84, .91, .98), .9)
    orb("head", w, .42, -.06, 0, HEAD + .74, (1.05, 1.15, .72))
    orb("head", w, .30, -.06, 0, HEAD + 1.08)
    for s in (-1, 1):
        orb("head", c, .16, .10, s * .40, HEAD + .72)
        orb("head", mat(DARK), .055, .20, s * .11, HEAD + 1.13, (.6, .9, 1.1))
        orb("head", mat((1, .62, .75)), .05, .20, s * .19, HEAD + 1.03, (.5, 1, .7))
    orb("head", mat(DARK), .045, .235, 0, HEAD + 1.03, (.5, 1.3, .6))
    orb("head", mat((.37, .56, .38)), .13, -.06, .06, HEAD + 1.42, (.6, 1.3, .35))
    rod("head", mat((.50, .36, .24)), .02, .02, (-.06, 0, HEAD + 1.32), (-.06, 0, HEAD + 1.44), .005)


def skis():
    """Two skis crossed on the back, with a strap."""
    r, w, d = mat((.94, .28, .32), .4), mat((1, .84, .22), .4), mat((.18, .16, .28), .7)
    for s in (-1, 1):
        x = -.60 - (s > 0) * .13
        low, high = (x, -s * .34, .28), (x, s * .34, 1.86)
        rod("body", r if s < 0 else w, .085, .085, low, high, .02)
        orb("body", r if s < 0 else w, .15, x + .06, s * .37, 1.92, (.8, .8, 1.1))
        rod("body", d, .11, .11, (x, -s * .05, .95), (x, s * .05, 1.18), .02)
    straps(d)


def rain_hat():
    """A yellow hat with a brim that is longer at the back."""
    y, d = mat((1, .78, .10), .3), mat((.90, .62, .05), .4)
    orb("head", y, .62, -.02, 0, HEAD + .42, (1, 1.02, .80))
    part("head", cone(y, .90, .60, .16, at(-.08, 0, HEAD + .40), bevel=.03))
    part("head", ring(d, .60, .045, at(-.03, 0, HEAD + .50)))
    orb("head", y, .40, -.66, 0, HEAD + .26, (1.35, .75, .22), (.45, 0, YAW))
    orb("head", d, .07, -.02, 0, HEAD + .92)


def vine_crown():
    """Three vines twisted together, with leaves and pink flowers."""
    g, l = mat((.24, .46, .16)), mat((.48, .74, .26))
    for k in range(3):
        pts = [(math.cos(a) * (.60 + .05 * math.sin(a * 4 + k * 2.1)), math.sin(a) * (.62 + .05 * math.sin(a * 4 + k * 2.1)), HEAD + .44 + .06 * math.cos(a * 4 + k * 2.1)) for a in [i * math.tau / 28 for i in range(29)]]
        for p, q in zip(pts, pts[1:]):
            rod("head", (g, l, g)[k], .042, .042, p, q, .005)
    for i in range(12):
        a = i * math.tau / 12
        orb("head", l, .15, math.cos(a) * .66, math.sin(a) * .68, HEAD + .53 + (i % 2) * .05, (.45, .22, 1.1), (0, (i % 2 - .5) * .9, math.pi / 2 + YAW + a))
    for i in range(5):
        a = i * math.tau / 5 + .3
        for k in range(5):
            b = k * math.tau / 5
            orb("head", mat((1, .56, .78)), .06, math.cos(a) * .70 - math.sin(a) * math.cos(b) * .08, math.sin(a) * .72 + math.cos(a) * math.cos(b) * .08, HEAD + .47 + math.sin(b) * .08)
        orb("head", mat((1, .85, .35)), .045, math.cos(a) * .75, math.sin(a) * .77, HEAD + .47)


def ulysses():
    """The wings of a Ulysses butterfly: bright blue with a black edge and tails."""
    k, b, l = mat((.05, .05, .10), .5), mat((.05, .48, 1), .35), mat((.40, .80, 1), .35)
    for s in (-1, 1):
        for m, x, grow in ((k, -.66, 1), (b, -.70, .78), (l, -.735, .40)):
            orb("body", m, .50 * grow, x, s * .58, 1.30, (1.2, .10, .86), (0, -s * .55, YAW + s * .30))
            orb("body", m, .34 * grow, x, s * .46, .70, (1.05, .13, 1.05), (0, s * .45, YAW + s * .30))
        orb("body", k, .09, -.66, s * .66, .34, (.8, .5, 2), (0, -s * .3, YAW))
    rod("body", k, .07, .045, (-.66, 0, 1.24), (-.66, 0, .56), .02)


def shell():
    """A green turtle shell, worn like a backpack."""
    g, d, c = mat((.36, .54, .20), .55), mat((.20, .38, .14), .5), mat((.94, .85, .58), .7)
    orb("body", c, .52, -.50, 0, .92, (.92, .34, 1.10))
    orb("body", g, .50, -.56, 0, .92, (.88, .62, 1.06))
    for y, z, r in ((0, 0, .17), (0, .29, .14), (0, -.29, .14), (.25, .15, .13), (-.25, .15, .13), (.25, -.15, .13), (-.25, -.15, .13)):
        orb("body", d, r, -.845 + (y * y + z * z) * .85, y, .92 + z, (1, .28, 1))
    straps(mat((.35, .22, .10), .8))


def headlamp():
    """A torch on a strap, for caves."""
    b, y, s = mat((.12, .12, .16), .6), mat((1, .62, .05), .5), mat((.75, .78, .82), .3)
    part("head", ring(y, .60, .065, at(0, 0, HEAD + .30)))
    rod("head", b, .17, .17, (.52, 0, HEAD + .34), (.68, 0, HEAD + .34), .03)
    rod("head", s, .15, .19, (.66, 0, HEAD + .34), (.76, 0, HEAD + .34), .01)
    orb("head", mat((1, .96, .70), .2), .15, .75, 0, HEAD + .34, (1, .35, 1))


def swag():
    """A canvas bed roll with two leather belts."""
    g, d, c = mat((.42, .46, .24), .9), mat((.36, .20, .09), .7), mat((.86, .78, .58), .9)
    rod("body", g, .27, .27, (-.62, -.56, .98), (-.62, .56, .98), .06)
    for s in (-1, 1):
        rod("body", c, .19, .19, (-.62, s * .55, .98), (-.62, s * .59, .98), .01)
        rod("body", d, .285, .285, (-.62, s * .28 - .04, .98), (-.62, s * .28 + .04, .98), .01)
    straps(d)


def pavlova():
    """Meringue, cream and fruit. It would never last a whole party."""
    m, c = mat((.94, .84, .68), .7), mat(WHITE, .45)
    part("head", cone(m, .60, .54, .26, at(0, 0, HEAD + .52), bevel=.09))
    for i in range(9):
        a = i * 2 * math.pi / 9
        orb("head", m, .13, math.cos(a) * .52, math.sin(a) * .52, HEAD + .54, (1, 1, 1.25))
        orb("head", c, .14, math.cos(a) * .32, math.sin(a) * .32, HEAD + .70, (1.1, 1.1, .75))
    orb("head", c, .34, 0, 0, HEAD + .70, (1, 1, .5))
    for i, (f, s) in enumerate(((.24, .12), (.02, .27), (-.22, .10), (-.16, -.20), (.10, -.25), (.02, .0))):
        if i % 2:
            orb("head", mat((.36, .62, .10), .4), .14, f, s, HEAD + .85, (1, 1, .4))
            orb("head", mat((.92, .95, .72), .4), .05, f, s, HEAD + .90, (1, 1, .4))
        else:
            orb("head", mat((.86, .05, .10), .3), .13, f, s, HEAD + .89, (.9, .9, 1.15))
            orb("head", mat((.12, .42, .12)), .07, f, s, HEAD + 1.03, (1, 1, .35))


def bee():
    y, d = mat((1, .70, .05), .6), mat((.03, .03, .05), .4)
    part("head", ring(d, .60, .05, at(0, 0, HEAD + .30)))
    for s in (-1, 1):
        rod("head", d, .032, .028, (.10, s * .22, HEAD + .54), (.22, s * .36, HEAD + 1.00), 0)
        orb("head", y, .13, .23, s * .37, HEAD + 1.08)


def space_helmet():
    """Open at the front, so every face still shows."""
    w, r, g = mat(WHITE, .3), mat((.90, .20, .12), .35), mat((.70, .74, .80), .25, 0, 1, .5)
    orb("head", w, .74, -.16, 0, HEAD + .22, (1.03, .92, .96))
    part("head", ring(g, .60, .06, at(.16, 0, HEAD + .10), (math.pi / 2, 0, YAW)))
    for s in (-1, 1):
        rod("head", r, .20, .20, (-.05, s * .70, HEAD + .10), (-.05, s * .86, HEAD + .10), .04)
    rod("head", g, .025, .025, (-.05, .82, HEAD + .16), (-.05, .92, HEAD + .92), 0)
    orb("head", mat((1, .75, .10), .3, 1.2), .08, -.05, .92, HEAD + .96)
    orb("head", r, .20, .10, 0, HEAD + .90, (.55, 1.8, .22), (-.18, 0, YAW))


def laurel():
    """Golden leaves for a champion."""
    g, l = mat((1, .55, .06), .25, 0, 1, .4), mat((1, .72, .18), .3, 0, 1, .4)
    part("head", ring(g, .60, .035, at(0, 0, HEAD + .34)))
    for s in (-1, 1):
        for k in range(8):
            a = s * (.16 + k * .36)
            orb("head", (g, l)[k % 2], .17, math.cos(a) * .62, math.sin(a) * .62, HEAD + .42 + .03 * (k % 2), (.42, .22, 1.05), (-.25, s * .5, YAW + a))
    orb("head", mat((.80, .06, .16), .15), .09, .63, 0, HEAD + .40)


def heart_glasses():
    m = mat((.92, .08, .22), .25)

    def one(s):
        for k in (-1, 1):
            orb("head", m, .115, .655, s * .245 + k * .075, HEAD + .10, (1, .35, 1), (0, 0, YAW + s * .2))
        orb("head", m, .125, .655, s * .245, HEAD + .015, (1.12, .35, 1.12), (0, 0, YAW + s * .2))
        orb("head", mat((1, .72, .80), .2), .035, .70, s * .245 - .07, HEAD + .13, (1, .4, 1))
    lenses(m, one)


def goggles():
    m, g = mat((.05, .70, .62), .4), mat((.30, .62, .95), .08)
    part("head", ring(mat((.06, .16, .34), .7), .625, .05, at(0, 0, HEAD + .10)))
    for s in (-1, 1):
        orb("head", m, .20, .62, s * .235, HEAD + .07, (1.08, .42, .88), (0, 0, YAW + s * .25))
        orb("head", g, .155, .675, s * .245, HEAD + .07, (1.05, .35, .85), (0, 0, YAW + s * .25))
    rod("head", m, .035, .035, (.69, -.09, HEAD + .09), (.69, .09, HEAD + .09), 0)


def shark():
    """A friendly shark, biting your head very gently."""
    b, w, r = mat((.20, .40, .58), .5), mat(WHITE, .5), mat((.72, .12, .18), .6)
    orb("head", b, .66, -.04, 0, HEAD + .44, (1.04, 1.10, .80))
    part("head", ring(r, .60, .06, at(.02, 0, HEAD + .36)))
    for i in range(11):  # teeth over the brow
        a = (i - 5) * .26
        rod("head", w, .075, .012, (.02 + math.cos(a) * .62, math.sin(a) * .62, HEAD + .39), (.02 + math.cos(a) * .64, math.sin(a) * .64, HEAD + .23), 0)
    for k, (f, z, size) in enumerate(((-.10, .98, .24), (-.20, 1.12, .19), (-.29, 1.25, .13))):
        orb("head", b, size, f, 0, HEAD + z, (.34, 1.15, 1.05), (-.5, 0, YAW))
    for s in (-1, 1):
        orb("head", w, .12, .44, s * .36, HEAD + .74)
        orb("head", mat(DARK), .07, .53, s * .40, HEAD + .76)
        orb("head", b, .22, -.12, s * .70, HEAD + .42, (1.25, .75, .24), (0, s * .5, YAW))


def guitar():
    b, d, h = mat((.86, .40, .10), .3), mat((.16, .07, .04), .5), mat((.96, .84, .62), .5)
    tilt = .55
    def along(t):
        return -.66, -math.sin(tilt) * t, .74 + math.cos(tilt) * t
    for t, r in ((0, .34), (.42, .26)):
        rod("body", d, r + .02, r + .02, (-.55, *along(t)[1:]), (-.70, *along(t)[1:]), .02)
        rod("body", b, r, r, (-.70, *along(t)[1:]), (-.74, *along(t)[1:]), .01)
    rod("body", d, .11, .11, (-.74, *along(.26)[1:]), (-.755, *along(.26)[1:]), 0)
    rod("body", d, .055, .05, along(.55), along(1.18), .01)
    rod("body", h, .10, .08, along(1.18), along(1.42), .02)
    for t in (1.24, 1.36):
        for s in (-1, 1):
            f, y, z = along(t)
            orb("body", mat((.85, .87, .90), .2), .035, f, y + s * math.cos(tilt) * .12, z + s * math.sin(tilt) * .12)
    rod("body", h, .07, .07, (-.76, *along(-.10)[1:]), (-.76, *along(-.06)[1:]), 0)
    straps(mat((.12, .35, .60), .8))


WEAR = {"crown": crown, "glasses": glasses, "wizard_hat": wizard_hat, "pirate_hat": pirate_hat,
        "headphones": headphones, "bow": bow, "explorer_hat": explorer_hat, "star": star_clip,
        "cap": cap, "beanie": beanie, "bush_hat": bush_hat, "sun_hat": sun_hat, "chef_hat": chef_hat,
        "party_hat": party_hat, "flower_crown": flower_crown, "helmet": helmet, "grad_cap": grad_cap,
        "sunnies": sunnies, "star_glasses": star_glasses, "scarf": scarf, "bow_tie": bow_tie, "medal": medal,
        "unicorn": unicorn, "frog_hat": frog_hat, "propeller": propeller, "snorkel": snorkel, "wattle": wattle,
        "cape": cape, "backpack": backpack, "wings": wings, "jetpack": jetpack,
        "cork_hat": cork_hat, "surf_cap": surf_cap, "cricket_hat": cricket_hat, "galah": galah, "zinc": zinc,
        "towel": towel, "surfboard": surfboard, "joey": joey, "cricket_bat": cricket_bat,
        "cuttlefish": cuttlefish, "whirlwind": whirlwind, "earmuffs": earmuffs, "snowdrift": snowdrift, "skis": skis, "rain_hat": rain_hat, "vine_crown": vine_crown, "ulysses": ulysses, "bilby_ears": bilby_ears, "shell": shell, "headlamp": headlamp, "swag": swag,
        "pavlova": pavlova, "bee": bee, "space_helmet": space_helmet, "laurel": laurel,
        "heart_glasses": heart_glasses, "goggles": goggles, "shark": shark, "guitar": guitar}
BACK = ("cape", "backpack", "wings", "ulysses", "jetpack", "surfboard", "joey", "cricket_bat", "shell", "swag", "guitar")
NECK = ("scarf", "bow_tie", "medal", "wattle", "towel", *BACK)

# pivot: (axis, degrees); "side" swings limbs forwards and back
POSES = {
    "idle": {},
    "blink": {},
    "walk1": {"legL": ("side", -34), "legR": ("side", 34), "armL": ("side", 34), "armR": ("side", -34), "head": ("front", 3)},
    "walk2": {"legL": ("side", 34), "legR": ("side", -34), "armL": ("side", -34), "armR": ("side", 34), "head": ("front", -3)},
    "cheer": {"armL": ("front", -80), "armR": ("front", 80), "head": ("side", 8), "legL": ("front", 10), "legR": ("front", -10)},
}


def pose(name):
    axes = {"side": SIDE, "front": FRONT}
    for p in _piv.values():
        p.rotation_mode = "QUATERNION"
        p.rotation_quaternion = Quaternion()
    for p, (axis, deg) in POSES[name].items():
        _piv[p].rotation_quaternion = Quaternion(axes[axis], math.radians(-deg if axis == "side" else deg))
    for o in bpy.data.objects:
        if o.name.startswith("eye"):
            # Close the lids onto a thin line, which still reads as a face.
            o.hide_render = name == "blink" and "glint" in o.name
            o.scale.z = o.get("open", o.scale.z)
            o["open"] = o.scale.z
            if name == "blink":
                o.scale.z = .22


def colour_of(material, rgb):
    b = next(n for n in material.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (*rgb, 1)


def sprites(out, name):
    reset()
    wear = name in WEAR
    if wear:
        pivots()
        body = orb("head", mat(WHITE), .64, 0, 0, HEAD, (1.10, .96, .96))
        body.is_holdout = True
        if name in NECK:  # arms and tunic hide what is behind them
            for o in (orb("body", mat(WHITE), .43, 0, 0, .80, (1, .88, 1.08)), orb("body", mat(WHITE), .27, 0, 0, 1.08)):
                o.is_holdout = True
            if name in BACK:  # so do legs and shoulders
                for k in (-1, 1):
                    for o in (rod("body", mat(WHITE), .13, .15, (0, k * .33, 1.02), (.04, k * .56, .66)), orb("body", mat(WHITE), .20, 0, k * .20, .26, (1, 1, 1.5))):
                        o.is_holdout = True
        WEAR[name]()
        layers = {"base": None}
    else:
        build(name)
        layers = {"base": None, "skin": "skin", "outfit": "outfit"}
    studio(ortho=3.6, look_z=1.40, tilt=74, res=256, samples=24)
    meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    for layer, only in layers.items():
        if only:
            colour_of(bpy.data.materials[only], (.86, .86, .86))
            for o in meshes:
                o.is_holdout = o.data.materials[0].name != only
        for p in (os.environ.get("POSES") or ",".join(POSES)).split(","):
            pose(p)
            render(os.path.join(out, f"{name}_{layer}_{p}.png"))


def glb(out, name):
    reset()
    if name in WEAR:
        pivots()
        WEAR[name]()
    else:
        build(name)
    bpy.context.view_layer.update()
    for pivot in _piv.values():  # one mesh per pivot keeps draw calls low
        kids = [o for o in pivot.children if o.type == "MESH" and not o.name.startswith("eye")]
        if not kids:
            continue
        bpy.ops.object.select_all(action="DESELECT")
        for o in kids:
            bpy.context.view_layer.objects.active = o
            for m in list(o.modifiers):
                bpy.ops.object.modifier_apply(modifier=m.name)
            o.select_set(True)
        if len(kids) > 1:
            bpy.ops.object.join()
        bpy.context.object.name = pivot.name + "Mesh"
    bpy.ops.export_scene.gltf(filepath=os.path.join(out, f"{name}.glb"), export_format="GLB", export_apply=True)


if __name__ == "__main__":
    out, mode, *names = sys.argv[sys.argv.index("--") + 1:]
    os.makedirs(out, exist_ok=True)
    for n in names or [*HEROES, *WEAR]:
        {"sprites": sprites, "glb": glb}[mode](out, n)
