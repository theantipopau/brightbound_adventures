"""Model the plants, the animals and Twine for the rainforest in the 3D world.

blender -b --factory-startup --python tool/blender/rainforest.py -- OUT_DIR [sheet]

Writes OUT_DIR/rainforest.glb, one mesh for each thing, painted by the corner. "sheet" renders them all in a row instead.
Then: npm run models -- OUT_DIR ../../web/world3d/models

Everything is written the way the world has it: x to the side, y up and z to the front, in metres. An animal is a handful of
soft lumps melted into one skin. Beaks, eyes and claws are added on top, so that they stay sharp.
"""
import math
import os
import random
import sys

import bpy
import numpy as np
from mathutils import Euler, Matrix, Vector

DARK, WHITE = 0x1d1436, 0xffffff
UP = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))  # the world's axes to Blender's


def rgb(c):
    """Hex as it looks, to linear light."""
    s = [(c >> k & 255) / 255 for k in (16, 8, 0)]
    return np.array([v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in s])


def lump(r, at, colour, size=(1, 1, 1), turn=(0, 0, 0)):
    return dict(m=Matrix.LocRotScale(Vector(at), Euler(turn), Vector(size) * r), c=colour, r=r * min(size))


def limb(points, radii, colour, n=7):
    """Lumps along a line: a neck, a tail or a leg."""
    out, colours = [], colour if isinstance(colour, list) else [colour] * len(points)
    for (a, b), (p, q), c in zip(zip(points, points[1:]), zip(radii, radii[1:]), colours):
        out += [lump(p + (q - p) * k / n, Vector(a).lerp(Vector(b), k / n), c) for k in range(n + 1)]
    return out


def mirror(parts):
    flip = Matrix.Scale(-1, 4, (1, 0, 0))
    return parts + [dict(p, m=flip @ p['m']) for p in parts]


def mesh(name, verts, faces, colours):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], [tuple(f) for f in faces])
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    a.data.foreach_set('color', np.c_[np.asarray(colours).reshape(-1, 3), np.ones(len(verts))].ravel())
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    return o


def ball(p, seg=10, rings=7):
    """One lump by itself, sharp against what is behind it."""
    v = [p['m'] @ Vector((math.sin(math.pi * j / rings) * math.cos(2 * math.pi * i / seg), math.cos(math.pi * j / rings), math.sin(math.pi * j / rings) * math.sin(2 * math.pi * i / seg)))
         for j in range(rings + 1) for i in range(seg)]
    f = [(j * seg + i, j * seg + (i + 1) % seg, (j + 1) * seg + (i + 1) % seg, (j + 1) * seg + i) for j in range(rings) for i in range(seg)]
    return v, f, p['c']


def cone(a, b, r, colour, seg=8, r2=0, caps=True):
    a, b = Vector(a), Vector(b)
    q = (b - a).to_track_quat('Y', 'X')
    ring = lambda at, w: [at + q @ Vector((math.cos(2 * math.pi * i / seg) * w, 0, -math.sin(2 * math.pi * i / seg) * w)) for i in range(seg)]
    v = ring(a, r) + ring(b, r2)
    if not caps:
        return v, [(i, (i + 1) % seg, seg + (i + 1) % seg, seg + i) for i in range(seg)], colour
    v += [a, b]
    f = [(i, (i + 1) % seg, seg + (i + 1) % seg, seg + i) for i in range(seg)] + [((i + 1) % seg, i, 2 * seg) for i in range(seg)] + [(seg + i, seg + (i + 1) % seg, 2 * seg + 1) for i in range(seg)]
    return v, f, colour


def eyes(x, y, z, r, tilt=0):
    return [ball(p) for s in (-1, 1) for p in (lump(r * 1.35, (s * x, y, z), WHITE), lump(r, (s * (x + r * .42), y, z + r * .62), DARK), lump(r * .34, (s * (x + r * .3), y + r * .5, z + r * 1.42), WHITE))]


def join(name, objects):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    if len(objects) > 1:
        bpy.ops.object.join()
    o = bpy.context.object
    o.name = o.data.name = name
    return o


def loose(name, bits):
    v, f, c = [], [], []
    for bv, bf, bc in bits:
        f += [tuple(i + len(v) for i in face) for face in bf]
        v += bv
        c += list(np.tile(rgb(bc), (len(bv), 1))) if isinstance(bc, int) else list(bc)
    return mesh(name, v, f, c)


def sculpt(name, lumps, bits=(), tris=900, voxel=.045, smooth=5, soft=.035, paint=None):
    """Melts [lumps] into one skin of about [tris] triangles, coloured by the nearest lump."""
    o = loose(name, [ball(p, 20, 14) for p in lumps])
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    for kind, values in (('REMESH', dict(mode='VOXEL', voxel_size=voxel)), ('SMOOTH', dict(iterations=smooth, factor=.5)), ('DECIMATE', dict(ratio=1))):
        m = o.modifiers.new(kind, kind)
        for k, v in values.items():
            setattr(m, k, v)
        if kind == 'DECIMATE':
            m.ratio = min(1, tris / sum(len(p.vertices) - 2 for p in o.data.polygons))
        bpy.ops.object.modifier_apply(modifier=kind)
    me = o.data
    at = np.empty(len(me.vertices) * 3)
    me.vertices.foreach_get('co', at)
    at = at.reshape(-1, 3)
    far = []
    for p in lumps:
        m = np.array(p['m'].inverted())
        far.append((np.linalg.norm(at @ m[:3, :3].T + m[:3, 3], axis=1) - 1) * p['r'])
    far = np.array(far)
    w = np.exp(-(far - far.min(0)) / soft)
    col = (w[:, :, None] * np.array([rgb(p['c']) for p in lumps])[:, None, :]).sum(0) / w.sum(0)[:, None]
    # A little darker underneath, as though there were less light there.
    normal = np.empty(len(me.vertices) * 3)
    me.vertices.foreach_get('normal', normal)
    col = col * (.86 + .14 * normal.reshape(-1, 3)[:, 1:2])
    if paint:
        col = paint(at, col)
    skin = mesh(name, at, [tuple(p.vertices) for p in me.polygons], col)
    bpy.data.objects.remove(o)
    return join(name, [skin, loose('bits', bits)] if bits else [skin])


# ---- animals, all facing the front -----------------------------------------
# A name with _leg or _wing is a part that moves. Its middle is where it joins.

def cassowary():
    black, blue, red = 0x2b2838, 0x2f8fe0, 0xe8463c
    body = [lump(.62, (0, 1.35, -.1), black, (.8, .82, 1.25)), lump(.45, (0, 1.2, -.75), black, (.7, .75, 1)), lump(.4, (0, 1.6, .45), black, (.75, .9, .9))]
    neck = limb([(0, 1.75, .6), (0, 2.1, .72), (0, 2.45, .74), (0, 2.68, .82)], [.2, .14, .12, .15], [0x5a49c8, blue, 0x49b6ee])
    bits = [cone((0, 2.68, .92), (0, 2.6, 1.28), .085, 0x3a3444), *eyes(.12, 2.74, .9, .042), ball(lump(.21, (0, 2.95, .74), 0xb98a52, (.42, 1.25, .95), (-.35, 0, 0)), 12, 9)]
    bits += [ball(lump(.09, (s * .05, 2.08 - k * .1, .9 - k * .02), red, (.6, 1.5, .6))) for s in (-1, 1) for k in (0, 1)]
    for k in range(26):  # shaggy feathers
        a, z = k * 2.4, -.95 + (k * 7 % 26) / 26 * 1.3
        x = math.sin(a) * .44 * math.sqrt(max(.1, 1 - (z / 1.1) ** 2))
        bits.append(cone((x, 1.35, z), (x * 1.35, .84 - (k % 3) * .06, z - .24), .11, (0x211e2e, 0x35314a, 0x2b2838)[k % 3], 5))
    sculpt('cassowary', body + neck, bits, 1100, .05)
    leg = limb([(0, 0, 0), (0, -.36, .06), (0, -.92, -.04)], [.17, .1, .05], [black, 0x8f9a80])
    sculpt('cassowary_leg', leg, [cone((0, -.92, -.02), (x, -1, .3 - abs(x) * .3), .05, 0x7d876f, 6) for x in (-.15, 0, .15)] + [cone((0, -.94, 0), (0, -1, -.16), .04, 0x7d876f, 5)], 160, .035, 2)


def tree_kangaroo():
    """Holding on to a trunk in front of it, and looking back over one shoulder."""
    fur, pale, dark = 0x8a5f42, 0xe2c49a, 0x453038
    body = [lump(.42, (0, .55, 0), fur, (.85, 1.1, .85)), lump(.34, (0, .98, .06), fur, (.85, .95, .85)), lump(.27, (0, .5, -.2), pale, (.8, 1.1, .7)), lump(.27, (.05, 1.42, -.08), fur, (1, .92, .98)),
            lump(.15, (.1, 1.34, -.34), dark, (.85, .75, .9)), lump(.12, (.2, 1.36, -.24), pale)]
    ears = [lump(.095, (x, 1.66, 0), dark, (1, 1.1, .6)) for x in (-.13, .24)]
    arms = mirror(limb([(.2, 1.02, .1), (.42, 1.12, .3), (.36, 1.22, .58)], [.12, .09, .08], [fur, dark]) + limb([(.24, .36, .05), (.46, .3, .26), (.36, .12, .54)], [.17, .13, .09], [fur, dark]))
    tail = limb([(0, .3, -.22), (.03, -.2, -.36), (.1, -.8, -.32), (.06, -1.35, -.38)], [.13, .09, .085, .11], [fur, fur, dark])
    look = [b for b in eyes(.115, 0, 0, .052)]
    turn = Matrix.Translation((.075, 1.47, -.24)) @ Matrix.Rotation(math.pi - .25, 4, 'Y')
    look = [([turn @ v for v in b[0]], b[1], b[2]) for b in look]
    nose = ball(lump(.05, (.12, 1.37, -.47), DARK, (1.2, .8, .8)))
    sculpt('treeroo', body + ears + arms + tail, [*look, nose], 1300, .042)


def rat_kangaroo():
    fur, belly = 0x7a4a2c, 0xb98a5c
    body = [lump(.3, (0, .42, -.05), fur, (.85, .95, 1.25)), lump(.22, (0, .33, .1), belly, (.8, .85, 1)), lump(.21, (0, .62, .36), fur, (.95, .95, 1.1)), lump(.12, (0, .56, .56), belly, (.8, .75, 1.2))]
    ears = [lump(.085, (s * .14, .8, .3), 0x5a3a2c, (.95, 1.15, .45)) for s in (-1, 1)]
    tail = limb([(0, .36, -.4), (0, .22, -.68), (.05, .2, -.98), (.12, .3, -1.2)], [.07, .05, .04, .03], 0x4a3630)
    sculpt('ratroo', body + ears + tail, [*eyes(.12, .68, .5, .038), ball(lump(.035, (0, .58, .71), 0xff93a5))], 800, .032)
    sculpt('ratroo_leg', limb([(0, 0, 0), (0, -.16, .03)], [.08, .045], fur) + [lump(.05, (0, -.2, .08), 0x4a3630, (.8, .55, 1.9))], (), 110, .025, 2)


def flying_fox():
    """In the air, flat out. The wings are parts of their own."""
    fur, gold = 0x3a2a2c, 0xe0a552
    body = [lump(.3, (0, 0, 0), fur, (.85, .8, 1.3)), lump(.24, (0, .06, .3), gold, (1, .95, .8)), lump(.21, (0, .13, .52), 0x4a3532, (.95, .9, 1)), lump(.1, (0, .08, .74), 0x4a3532, (.8, .75, 1.3))]
    ears = [lump(.075, (s * .13, .33, .47), 0x2a1e22, (.7, 1.4, .5)) for s in (-1, 1)]
    ring = [ball(lump(.088, (s * .1, .18, .655), gold, (1, 1, .55))) for s in (-1, 1)]
    sculpt('flyingfox', body + ears, [*ring, *eyes(.1, .18, .67, .036), ball(lump(.04, (0, .09, .87), DARK)), *[cone((s * .1, -.04, -.32), (s * .13, -.02, -.52), .03, fur, 5) for s in (-1, 1)]], 700, .036)
    # Skin held between long fingers.
    tips = [(0, .18), (.62, .5), (1.3, .34), (1.62, -.1), (1.2, -.34), (.78, -.3), (.4, -.42), (0, -.34)]
    v, f, c = [Vector((.35, .03, .06))], [], [rgb(0x5a3c3c)]
    for k, (x, z) in enumerate(tips):
        v.append(Vector((x, .02 - x * .03, z)))
        c.append(rgb(0x3a2830 if k % 2 else 0x4a3438))
        if k:
            f.append((0, k + 1, k))
    bones = [cone((.62, .03, .5), (x, .01, z), .022, 0x2a1e22, 4) for x, z in ((0, .16), (1.62, -.1), (1.2, -.34), (.78, -.3))]
    join('flyingfox_wing', [mesh('w', v, f, c), loose('b', bones)])


def butterfly():
    """A Ulysses butterfly: electric blue, with a black edge and a tail on each wing."""
    loose('butterfly', [ball(lump(.09, (0, 0, 0), 0x1c1a2a, (.8, .8, 3))), ball(lump(.1, (0, .02, .3), 0x26233a)), *[cone((s * .03, .06, .36), (s * .16, .2, .62), .012, 0x1c1a2a, 4) for s in (-1, 1)], *eyes(.06, .05, .36, .03)])
    blue, black = rgb(0x18a8ff), rgb(0x14131f)
    v, f, c = [], [], []
    for middle, edge in (((.42, .3), [(0, .12), (.3, .56), (.78, .82), (1.06, .74), (1, .4), (.72, .1), (.3, .02), (0, .02)]),
                         ((.36, -.26), [(0, .04), (.36, .02), (.76, 0), (.86, -.24), (.72, -.46), (.7, -.8), (.58, -.84), (.52, -.5), (.24, -.42), (0, -.14)])):
        n, k = len(v), len(edge)
        for scale, colour in ((0, blue * 1.25), (.68, blue), (.8, black), (1, black)):
            for x, z in edge:
                v.append(Vector((middle[0] + (x - middle[0]) * scale, .004 * (scale < 1), middle[1] + (z - middle[1]) * scale)))
                c.append(colour)
        for r in range(3):
            f += [(n + r * k + i, n + r * k + (i + 1) % k, n + (r + 1) * k + (i + 1) % k, n + (r + 1) * k + i) for i in range(k)]
    mesh('butterfly_wing', v, f, c)


def frog():
    green, pale = 0x5fcf3e, 0xf4f7df
    body = [lump(.3, (0, .3, -.06), green, (1, .78, 1.2)), lump(.27, (0, .4, .2), green, (1.12, .72, .9)), lump(.26, (0, .24, .06), pale, (.95, .68, 1.15))]
    lips = mirror([lump(.05, (.1, .335, .43), WHITE, (1.6, .7, 1)), lump(.05, (.22, .34, .32), WHITE, (1, .7, 1.7))])
    legs = mirror(limb([(.24, .26, -.2), (.44, .3, .02), (.38, .08, -.2), (.5, .04, .06)], [.13, .09, .06, .045], green) + limb([(.24, .28, .18), (.36, .16, .28), (.36, .03, .42)], [.075, .055, .045], green))
    pads = [ball(lump(.045, (s * x, .035, z), 0xffb347, (1, .6, 1)), 7, 5) for s in (-1, 1) for x, z in ((.3, .5), (.38, .54), (.46, .5), (.5, .16), (.58, .1), (.6, .02))]
    eye = [ball(p) for s in (-1, 1) for p in (lump(.095, (s * .19, .58, .24), 0xffc23d), lump(.06, (s * .235, .59, .285), DARK, (.7, 1, 1)), lump(.022, (s * .25, .62, .34), WHITE))]
    sculpt('frog', body + lips + legs, [*pads, *eye], 1000, .032, 4)


def dragon():
    """A Boyd's forest dragon, holding on to a trunk with its head up."""
    green, brown, gold = 0x7f9a4e, 0x8a6a42, 0xf2c53d
    body = limb([(0, -.5, -.06), (0, -.1, -.1), (0, .35, -.1), (0, .62, -.16)], [.13, .2, .19, .13], [brown, green, green]) + [lump(.18, (0, .82, -.24), green, (.9, 1.05, 1)), lump(.12, (0, .93, -.4), 0xb8b98a, (.8, .8, 1)), lump(.14, (0, .64, -.3), gold, (.5, 1.1, .9))]
    tail = limb([(0, -.5, -.06), (.05, -1, -.05), (.18, -1.5, -.07), (.1, -2, -.07)], [.12, .08, .055, .03], [brown, 0x6f7a48, brown])
    legs = mirror(limb([(.12, .45, -.08), (.36, .55, -.04), (.42, .8, .06)], [.07, .055, .04], [green, brown]) + limb([(.12, -.35, -.06), (.4, -.25, -.06), (.44, -.55, .06)], [.09, .065, .045], [green, brown]))
    crest = [cone((0, y, z), (0, y + .06, z - h), .05, (0xf4e3b0, 0xe8b84a)[k % 2], 4) for k, (y, z, h) in enumerate([(.98, -.16, .02), (.9, -.06, -.1), (.78, -.02, -.12)])]
    crest += [cone((0, .5 - k * .17, -.27), (0, .56 - k * .17, -.46 + k * .02), .05, (0xf4e3b0, 0xe8b84a)[k % 2], 4) for k in range(6)]
    turn = Matrix.Translation((0, .92, -.32)) @ Matrix.Rotation(math.pi, 4, 'Y')
    look = [([turn @ v for v in b[0]], b[1], b[2]) for b in eyes(.12, 0, 0, .042)]
    sculpt('dragon', body + tail + legs, [*crest, *look], 1100, .036, 4)


def platypus():
    fur, belly, bill = 0x6a4630, 0xb08a68, 0x4a4a5c
    body = [lump(.34, (0, .22, 0), fur, (.95, .62, 1.45)), lump(.27, (0, .14, .05), belly, (.9, .5, 1.4)), lump(.22, (0, .28, .5), fur, (1, .8, 1))]
    tail = [lump(.24, (0, .2, -.68), 0x523626, (.95, .34, 1.35))]
    beak = [lump(.17, (0, .22, .78), bill, (1.05, .3, 1.35)), lump(.1, (0, .24, .64), bill, (1.6, .5, .6))]
    feet = mirror([lump(.14, (.32, .1, .3), bill, (1.2, .25, 1), (0, .5, 0)), lump(.12, (.3, .1, -.36), bill, (1.1, .25, 1), (0, -.5, 0))])
    sculpt('platypus', body + tail + beak + feet, [*eyes(.13, .4, .6, .036), *[ball(lump(.018, (s * .05, .28, .92), DARK), 6, 4) for s in (-1, 1)]], 900, .036, 4, .02)


# ---- plants ----------------------------------------------------------------

def lumpy(at, r, seed, low, high, squash=.72, seg=12, rings=8, much=.2):
    """A cloud of leaves, dark below and bright on top."""
    v, f, _ = ball(lump(1, (0, 0, 0), 0), seg, rings)
    out, col = [], []
    for p in v:
        k = 1 + much * (math.sin(p.x * 4.1 + seed) * math.sin(p.y * 4.6 + seed * 2) + .7 * math.sin(p.z * 5.3 + seed * 3))
        out.append(Vector(at) + Vector((p.x, p.y * squash, p.z)) * r * k)
        g = max(0, min(1, .5 + p.y * .62 + (k - 1) * 1.1))
        col.append(rgb(low) * (1 - g) + rgb(high) * g)
    return out, f, col


def fig():
    """A strangler fig, wide at the foot and held up by roots like walls."""
    bark, moss, pale = 0x7a6552, 0x5f8a3c, 0xa08a70
    parts = limb([(0, 0, 0), (.1, 3, 0), (-.1, 6.5, .1), (0, 9, 0)], [1, .78, .66, .6], bark, 6)
    for k in range(7):
        a = k * math.tau / 7 + .2
        for j in range(9):  # each root is a wall, tall by the trunk and low at its end
            d, t = .6 + j * .27, j / 8
            bend = a + math.sin(j * .5 + k) * .1
            h = 2.7 * (1 - t) ** 2.1 + .16
            parts.append(lump(1, (math.cos(bend) * d, h * .42, math.sin(bend) * d), moss if j > 5 and k % 2 else bark, (.2, h * .62, .2)))
    for k in range(5):
        a = k * math.tau / 5 + .5
        parts += limb([(0, 8.2, 0), (math.cos(a) * 1.7, 9.8, math.sin(a) * 1.7), (math.cos(a) * 3.2, 10.8, math.sin(a) * 3.2)], [.42, .3, .2], bark, 5)
    for k in range(5):  # roots that came down from above
        a = k * 1.27 + .9
        parts += limb([(math.cos(a) * .74, 7.6, math.sin(a) * .74), (math.cos(a + .5) * .9, 4.6, math.sin(a + .5) * .9), (math.cos(a + .1) * 1.05, 1.8, math.sin(a + .1) * 1.05), (math.cos(a + .4) * 1.3, 0, math.sin(a + .4) * 1.3)], [.09, .13, .15, .2], pale, 8)
    green = rgb(moss)

    def paint(at, col):
        side = np.clip((np.sin(at[:, 0] * 2 + at[:, 1] * 1.3) + np.cos(at[:, 2] * 2.3) - .5), 0, 1)[:, None] * np.clip(1 - at[:, 1:2] / 7, 0, 1) * .75
        return col * (1 - side) + green * side
    sculpt('fig', parts, (), 1500, .12, 3, .08, paint)
    crowns = [((0, 12.3, 0), 2.7)] + [((math.cos(k * math.tau / 5 + .5) * 3.4, 11.3 + (k % 2) * .5, math.sin(k * math.tau / 5 + .5) * 3.4), 2.35) for k in range(5)]
    loose('fig_leaves', [lumpy(at, r, k * 1.7, 0x1f5a34, (0x5fb04a, 0x4a9c46, 0x78bd50)[k % 3], .62) for k, (at, r) in enumerate(crowns)])


def palm():
    """A fan palm: round leaves with folds, like paper fans."""
    bits = [cone((0, 0, 0), (.12, 2.2, .05), .2, 0x8a7458, 8, .14), cone((.12, 2.2, .05), (.05, 4.6, 0), .14, 0x9c8668, 8, .11)]
    for k in range(11):
        a, high = k * 2.4, 1 - k / 11
        lean = .25 + (1 - high) * 1.05
        d = Vector((math.sin(lean) * math.cos(a), math.cos(lean), math.sin(lean) * math.sin(a)))
        foot = Vector((.05, 4.5, 0))
        hub = foot + d * 1.15
        bits.append(cone(foot, hub, .035, 0x6f9a44, 4, .025))
        side = d.cross(Vector((0, 1, 0))).normalized()
        out, up = (d + Vector((0, -.45, 0))).normalized(), None
        up = side.cross(out).normalized()
        v, f, c, n = [hub], [], [rgb(0x3f8a34)], 26
        for i in range(n + 1):
            t = -2.55 + 5.1 * i / n
            r = 1.12 * (1 if i % 2 else .93)
            v.append(hub + (out * math.cos(t) + side * math.sin(t)) * r + up * ((.1 if i % 2 else -.04) - .1 * abs(math.sin(t / 2)) ** 2))
            c.append(rgb(0x7cc84a) if i % 2 else rgb(0x4c9c3a))
            if i:
                f.append((0, i, i + 1))
        bits.append((v, f, c))
    loose('palm', bits)


def frond(foot, a, length, rise, drop, pairs, wide, low, high):
    """An arching feather of leaflets."""
    out, side = Vector((math.cos(a), 0, math.sin(a))), Vector((-math.sin(a), 0, math.cos(a)))
    at = lambda t: Vector(foot) + out * length * t + Vector((0, rise * t - drop * t * t, 0))
    v, f, c = [], [], []
    for i in range(pairs):
        t, u = (i + .4) / pairs, (i + 1.35) / pairs
        w = wide * math.sin(math.pi * min(1, .16 + t * .84)) ** .8
        for s in (-1, 1):
            n = len(v)
            v += [at(t), at(min(1, u)), at(min(1.04, t + .13)) + side * s * w + Vector((0, -.1 * w, 0))]
            c += [rgb(low), rgb(low), rgb(high)]
            f.append((n, n + 1, n + 2))
    return v, f, c


def tree_fern():
    bits = [cone((0, 0, 0), (.08, 2.5, .04), .21, 0x4f3a30, 8, .15)] + [cone((math.cos(k * 2.4) * .19, .25 + k * .17, math.sin(k * 2.4) * .19), (math.cos(k * 2.4) * .3, .12 + k * .17, math.sin(k * 2.4) * .3), .06, 0x6a4c3a, 4) for k in range(13)]
    bits += [frond((.08, 2.45, .04), k * math.tau / 13 + (k % 2) * .1, 2.1 + (k % 3) * .2, 1.25 - (k % 2) * .45, 1.75, 13, .42, 0x2f7a34, 0x86c94e) for k in range(13)]
    bits += [ball(lump(.1, (.08 + math.cos(k * 2) * .12, 2.68, .04 + math.sin(k * 2) * .12), 0xa8743c, (.7, 1.3, .7)), 6, 5) for k in range(3)]
    loose('treefern', bits)


def fern():
    loose('fern', [frond((0, 0, 0), k * math.tau / 9 + (k % 2) * .15, .95 + (k % 3) * .14, .95, 1.05, 8, .2, 0x2f7434, 0x7cc24e) for k in range(9)])


def big_leaf():
    """Cunjevoi: heart-shaped leaves as big as an umbrella."""
    bits = []
    for k in range(6):
        a, h = k * 2.4, .75 + (k % 3) * .32
        out, side = Vector((math.cos(a), 0, math.sin(a))), Vector((-math.sin(a), 0, math.cos(a)))
        hub = out * (.42 + (k % 2) * .16) + Vector((0, h, 0))
        bits.append(cone((0, 0, 0), hub, .045, 0x76a648, 5, .03))
        shape = [(-.3, 0), (-.42, .2), (-.3, .42), (.05, .5), (.45, .33), (.9, 0), (.45, -.33), (.05, -.5), (-.3, -.42), (-.42, -.2)]
        v, c = [hub], [rgb(0x9fd668)]
        for x, y in shape:
            v.append(hub + out * x + side * y + Vector((0, -.42 * x * abs(x) - abs(y) * .2 + .08, 0)))
            c.append(rgb(0x3f9440 if abs(y) > .1 else 0x7fc456))
        bits.append((v, [(0, i % 10 + 1, (i + 1) % 10 + 1) for i in range(10)], c))
    loose('bigleaf', bits)


def rock():
    moss, stone = rgb(0x6fa544), rgb(0x7a7c88)

    def paint(at, col):
        k = np.clip((at[:, 1:2] - .42 + .16 * np.sin(at[:, 0:1] * 5) * np.cos(at[:, 2:3] * 4)) * 4, 0, 1)
        return (stone * (.8 + .25 * np.clip(at[:, 1:2], 0, 1))) * (1 - k) + moss * k
    sculpt('rock', [lump(.8, (0, .3, 0), 0x7a7c88, (1.1, .85, 1)), lump(.55, (.45, .2, .3), 0x7a7c88), lump(.5, (-.45, .15, -.25), 0x7a7c88, (1.1, .8, 1)), lump(.42, (-.1, .72, .1), 0x7a7c88, (1.3, .8, 1.1))], (), 420, .08, 2, .05, paint)


def log():
    """A fallen trunk with moss on top, and shelves of fungus."""
    moss, bark = rgb(0x7ab048), rgb(0x6a4c38)

    def paint(at, col):
        k = np.clip((at[:, 1:2] - .52 + .1 * np.sin(at[:, 0:1] * 6)) * 6, 0, 1)
        return bark * (.75 + .3 * np.sin(at[:, 1:2] * 22) ** 2) * (1 - k) + moss * k
    parts = limb([(-1.5, .34, 0), (0, .36, .06), (1.5, .32, -.04)], [.36, .38, .33], 0x6a4c38, 8) + limb([(.7, .5, 0), (.95, 1, -.25)], [.15, .09], 0x6a4c38, 4)
    shelves = [ball(lump(.17 - k * .015, (-1 + k * .36, .3 + (k * 3 % 4) * .1, .36), (0xffb35c, 0xff8f4a, 0xffd08a)[k % 3], (1.2, .32, 1)), 9, 5) for k in range(6)]
    ends = [ball(lump(.29, (s * 1.78, .33, 0), 0xc89a6a, (.12, 1, 1)), 12, 7) for s in (-1, 1)]
    sculpt('log', parts, shelves + ends, 480, .07, 2, .05, paint)


def fungi():
    """Mushrooms for a fallen log. They shine at night."""
    bits = []
    for k in range(9):
        a = k * 2.4
        x, z, h = math.cos(a) * (.12 + k * .075), math.sin(a) * (.1 + k * .03), .34 + (k * 5 % 4) * .12
        top = (x * 1.12, h, z * 1.12 + .05)
        r = .13 + (k * 3 % 4) * .035
        bits += [cone((x, 0, z), top, .035, 0xe9f7dc, 5, .026, False), ball(lump(r, top, 0xc9f5b8, (1, .55, 1)), 9, 6), ball(lump(r * .5, (top[0], top[1] + r * .42, top[2]), 0xf2ffe6, (1, .3, 1)), 7, 4)]
    loose('fungi', bits)


def twine():
    """A vine that holds on to everything, wound into a ball with a face."""
    random.seed(3)
    greens = (0x5a9a3c, 0x77b548, 0x47853a, 0x94c456)
    bits = [ball(lump(.98, (0, 1.2, 0), 0x2f5a30, (1, .96, 1)), 18, 12)]

    def loop(tilt, turn, r, c, thick=.13, n=20):
        q = Euler((tilt, turn, tilt * .7)).to_quaternion()
        pts = [Vector((0, 1.2, 0)) + q @ Vector((math.cos(k * math.tau / n) * r, math.sin(k * math.tau * 3 / n) * .09, math.sin(k * math.tau / n) * r)) for k in range(n)]
        for k in range(n):
            bits.append(cone(pts[k], pts[(k + 1) % n], thick, c, 5, thick, False))
    for k in range(9):
        loop(k * .72, k * 1.31, 1 + (k % 3) * .035, greens[k % 4])
    for k in range(30):  # leaves
        z = 1 - 2 * (k + .5) / 30
        a, w = k * 2.4, math.sqrt(1 - z * z)
        n = Vector((w * math.cos(a), z, w * math.sin(a)))
        if n.z > .55 and abs(n.x) < .7:
            continue  # the face stays clear
        bits.append(ball(lump(.24, Vector((0, 1.2, 0)) + n * 1.15, (0x8ed04e, 0x6db544)[k % 2], (.55, 1.25, .16), (n.y * -.8, math.atan2(n.x, n.z), 0)), 7, 5))
    for k in range(7):  # curls on top
        a = k * .9
        p = Vector((math.cos(a) * .3, 2.05, math.sin(a) * .3))
        for j in range(7):
            q = p + Vector((math.cos(a + j * .8) * .14, .13, math.sin(a + j * .8) * .14))
            bits.append(cone(p, q, .055 - j * .005, greens[k % 4], 4, .05 - j * .005, False))
            p = q
    bits += [ball(lump(.11, (x, y, .92), 0xffa0d0, (1, 1, .5)), 8, 5) for x, y in ((-.72, 1.75), (.8, .75))]
    loose('twine', bits)
    arm, p = [], Vector((0, 0, 0))
    for j in range(12):
        q = p + Vector((.13 + .03 * math.sin(j), -.075 + .11 * math.sin(j * .9), .08 * math.cos(j * .8)))
        arm.append(cone(p, q, .13 - j * .005, greens[j % 2], 6, .125 - j * .005, False))
        p = q
    arm += [ball(lump(.17, p, 0x77b548)), *[ball(lump(.14, p + Vector((.14 * math.cos(b), .14 * math.sin(b), .05)), 0x8ed04e, (1.4, .5, .3), (0, 0, b)), 7, 5) for b in (-.7, .1, .9)]]
    loose('twine_arm', arm)


THINGS = (cassowary, tree_kangaroo, rat_kangaroo, flying_fox, butterfly, frog, dragon, platypus, fig, palm, tree_fern, fern, big_leaf, rock, log, fungi, twine)


def sheet(out):
    """All of them in rows, to look at."""
    s = bpy.context.scene
    x = z = 0
    m = bpy.data.materials.new('m')
    m.use_nodes = True
    n = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    a = m.node_tree.nodes.new('ShaderNodeVertexColor')
    a.layer_name = 'Col'
    m.node_tree.links.new(a.outputs[0], n.inputs['Base Color'])
    n.inputs['Roughness'].default_value = .8
    for k, o in enumerate([o for o in s.objects if o.type == 'MESH']):
        o.data.materials.append(m)
        big = max(o.dimensions)
        o.scale = (2.3 / big,) * 3
        bpy.context.view_layer.update()
        lo = o.matrix_world @ Vector((sum(c[0] for c in o.bound_box) / 8, sum(c[1] for c in o.bound_box) / 8, sum(c[2] for c in o.bound_box) / 8))
        o.location += Vector(((k % 6) * 2.7, 0, -(k // 6) * 2.7)) - lo
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c'))
    s.collection.objects.link(cam)
    s.camera = cam
    cam.data.type, cam.data.ortho_scale = 'ORTHO', 16.5
    d = Vector((.35, -1, .3)).normalized()
    cam.location = Vector((6.7, 0, -4)) + d * 30
    cam.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
    light = bpy.data.objects.new('l', bpy.data.lights.new('l', 'SUN'))
    light.data.energy, light.rotation_euler = 3.2, (.7, .2, .3)
    s.collection.objects.link(light)
    s.world = bpy.data.worlds.new('w')
    s.world.color = (.5, .6, .7)
    s.world.use_nodes = True
    next(n for n in s.world.node_tree.nodes if n.type == 'BACKGROUND').inputs[0].default_value = (.55, .68, .8, 1)
    s.render.engine = 'CYCLES'
    s.cycles.samples, s.cycles.use_denoising = 12, True
    s.render.resolution_x, s.render.resolution_y = 1500, 1300
    s.view_settings.view_transform = 'Standard'
    s.render.filepath = os.path.join(out, 'rainforest.png')
    bpy.ops.render.render(write_still=True)


if __name__ == '__main__':
    out, *rest = sys.argv[sys.argv.index('--') + 1:]
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for thing in THINGS:
        thing()
    for o in bpy.context.scene.objects:
        o.data.transform(UP)
        o.data.update()
        print(o.name, sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles')
    if 'sheet' in rest:
        sheet(out)
    else:
        os.makedirs(out, exist_ok=True)
        bpy.ops.export_scene.gltf(filepath=os.path.join(out, 'rainforest.glb'), export_format='GLB', export_vertex_color='ACTIVE', export_all_vertex_colors=True, export_materials='NONE')
