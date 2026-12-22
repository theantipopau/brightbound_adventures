"""Model the 16 playable companions and their wearables on one shared rig.

blender -b --factory-startup --python tool/blender/heroes.py -- OUT_DIR sprites|glb [name ...]

sprites: OUT_DIR/<name>_<layer>_<pose>.png. Layers are base (full render),
skin and outfit (white clay, everything else held out) so the app can tint
fur and clothes. Assemble with tool/blender/sheet.py.
glb: OUT_DIR/<name>.glb with pivots named body, head, armL, armR, legL, legR,
tail and materials named skin and outfit, animated in code by web/world3d.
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
}

HEAD = 1.55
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


def build(name):
    fur, ears, muzzle, tail, extras = HEROES[name]
    skin = named("skin", fur, rough=.6)
    cloth = named("outfit", OUTFIT, rough=.65)
    white, cream, dark = mat(WHITE), mat(CREAM), mat(DARK, .25)
    face = white if name in ("panda", "penguin") else cream
    head_mat = white if name == "panda" else skin
    pivots()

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
    elif "wings" not in extras:
        part("body", box(mat(LEATHER), (.46, .24, .46), at(-.46, 0, .86), bevel=.09))
        part("body", box(mat(GOLD, .3), (.11, .05, .10), at(-.59, 0, .86), bevel=.02))
    if "wings" in extras:
        for s in (-1, 1):
            for k, (l, h) in enumerate(((.95, 1.55), (.90, 1.15), (.65, .85))):
                rod("body", skin, .055, .02, (-.32, s * .16, 1.0), (-.5, s * l * 1.2, h))
            orb("body", mat((.95, .50, .20)), .48, -.42, s * .66, 1.12, (1, .08, .66), (0, -s * .55, YAW))

    # limbs
    foot = mat(ORANGE) if name in ("penguin", "owl", "platypus") else mat(LEATHER)
    for side, s in (("L", -1), ("R", 1)):
        orb("arm" + side, cloth, .165, .02, s * .41, .96, (1, 1, 1))
        rod("arm" + side, skin, .115, .125, (.03, s * .43, .95), (.10, s * .56, .66), .04)
        orb("arm" + side, skin, .145, .11, s * .575, .62)
        rod("leg" + side, skin, .14, .13, (0, s * .18, .46), (0, s * .19, .16), .03)
        orb("leg" + side, foot, .175, .08, s * .20, .13, (1, 1.45, .75))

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
            orb("head", white, .29, .33, s * .36, HEAD - .20, (1, .75, .78))
        f = .555 if not {"discs", "mask"} & set(extras) else .625
        if "patches" in extras:
            f = .59
            orb("head", white, .115, f - .015, s * .235, HEAD + .06, (1, .5, 1.2))
        eye = orb("head", dark, .092, f, s * .235, HEAD + .05, (1, .5, 1.35))
        eye.name = "eye"
        glint = orb("head", mat((1, 1, 1), .3, 1.2), .030, f + .045, s * .235 - .028, HEAD + .105, (1, .5, 1))
        glint.name = "eye"
        orb("head", mat(PINK), .085, .49, s * .42, HEAD - .13, (1, .35, .7), (0, 0, YAW + s * .65))
        if "whiskers" in extras:
            for dz in (-.04, .04):
                rod("head", white, .010, .006, (.52, s * .26, HEAD - .17 + dz * .3), (.50, s * .66, HEAD - .17 + dz), 0)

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
        if "teeth" in extras:
            part("head", box(white, (.085, .03, .09), at(.645, 0, HEAD - .285), bevel=.012))
    elif muzzle == "beak":
        rod("head", mat(ORANGE), .13, .02, (.56, 0, HEAD - .09), (.86, 0, HEAD - .15), .02)
    elif muzzle == "bill":
        orb("head", mat((.13, .22, .32), .4), .34, .68, 0, HEAD - .15, (1.15, .95, .34))
        for s in (-1, 1):
            orb("head", dark, .028, .84, s * .08, HEAD - .055)

    for s in (-1, 1):
        if ears in ("round", "tiny", "huge"):
            r = {"round": .235, "tiny": .13, "huge": .36}[ears]
            sp, up = {"round": (.47, .47), "tiny": (.55, .38), "huge": (.70, .28)}[ears]
            orb("head", skin, r, 0, s * sp, HEAD + up, (1, .5, 1))
            inner = mat(PINK) if ears != "tiny" and name not in ("panda",) else skin
            orb("head", inner, r * .62, r * .30, s * sp, HEAD + up - .01, (1, .5, 1))
        elif ears == "pointy":
            rod("head", skin, .24, .03, (0, s * .36, HEAD + .38), (0, s * .52, HEAD + .92), .03)
            rod("head", mat(PINK) if name == "cat" else dark, .13, .015, (.13, s * .375, HEAD + .44), (.07, s * .50, HEAD + .82), .02)
        elif ears == "long":
            orb("head", skin, .17, 0, s * .25, HEAD + .92, (1, .55, 2.7), (0, s * .20, YAW))
            orb("head", mat(PINK), .10, .075, s * .25, HEAD + .92, (1, .45, 3.3), (0, s * .20, YAW))
        elif ears == "leaf":
            orb("head", skin, .15, 0, s * .72, HEAD + .30, (1.8, .55, .85), (0, -s * .45, YAW))
            orb("head", mat(PINK), .09, .06, s * .74, HEAD + .30, (1.8, .4, .8), (0, -s * .45, YAW))
        elif ears == "tuft":
            rod("head", skin, .17, .02, (.08, s * .34, HEAD + .42), (.10, s * .56, HEAD + .86), .02)
        elif ears == "horns":
            rod("head", cream, .12, .02, (-.02, s * .30, HEAD + .50), (-.16, s * .44, HEAD + 1.0), .02)
            orb("head", skin, .14, -.02, s * .66, HEAD + .16, (1.7, .4, .8), (0, -s * .4, YAW))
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


WEAR = {"crown": crown, "glasses": glasses, "wizard_hat": wizard_hat, "pirate_hat": pirate_hat,
        "headphones": headphones, "bow": bow, "explorer_hat": explorer_hat, "star": star_clip}

# pivot: (axis, degrees); "side" swings limbs forwards and back
POSES = {
    "idle": {},
    "blink": {},
    "walk1": {"legL": ("side", -34), "legR": ("side", 34), "armL": ("side", 34), "armR": ("side", -34), "head": ("front", 3)},
    "walk2": {"legL": ("side", 34), "legR": ("side", -34), "armL": ("side", -34), "armR": ("side", 34), "head": ("front", -3)},
    "cheer": {"armL": ("front", 145), "armR": ("front", -145), "head": ("side", 8), "legL": ("front", 10), "legR": ("front", -10)},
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
