"""Shared Blender kit: clay materials, rounded primitives, one camera and light rig.

Every sprite in the game is rendered through this file so projection
(2:1 dimetric) and lighting (key light top-left) never drift between assets.
"""
import math
import random

import bpy
from mathutils import Vector

YAW = math.radians(45)  # the camera looks along (-1, 1); "front" faces it
FRONT = Vector((1, -1, 0)).normalized()
SIDE = Vector((1, 1, 0)).normalized()
_mats = {}


def at(front, side, z):
    """Position from camera-relative axes: towards viewer, viewer's right, up."""
    return FRONT * front + SIDE * side + Vector((0, 0, z))


def reset(seed=4):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _mats.clear()
    random.seed(seed)


def mat(rgb, rough=0.55, emit=0.0, alpha=1.0, metal=0.0):
    key = (tuple(rgb), rough, emit, alpha, metal)
    if key in _mats:
        return _mats[key]
    m = bpy.data.materials.new("clay")
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (*rgb, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Alpha"].default_value = alpha
    if emit:
        b.inputs["Emission Color"].default_value = (*rgb, 1)
        b.inputs["Emission Strength"].default_value = emit
    _mats[key] = m
    return m


def _finish(material, bevel=0.0, smooth=True):
    o = bpy.context.object
    o.data.materials.append(material)
    if bevel:
        b = o.modifiers.new("bevel", "BEVEL")
        b.width = bevel
        b.segments = 4
    if smooth:
        bpy.ops.object.shade_smooth()
    return o


def cone(m, r1, r2, depth, loc, rot=(0, 0, 0), bevel=0.05, v=48):
    bpy.ops.mesh.primitive_cone_add(
        vertices=v, radius1=r1, radius2=r2, depth=depth, location=loc, rotation=rot)
    return _finish(m, bevel)


def box(m, dim, loc, rot=(0, 0, YAW), bevel=0.05):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    bpy.context.object.scale = dim
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return _finish(m, bevel)


def ball(m, r, loc, scale=(1, 1, 1), rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=48, ring_count=24, radius=r, location=loc, rotation=rot)
    o = _finish(m)
    o.scale = scale
    return o


def ring(m, major, minor, loc, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(
        major_radius=major, minor_radius=minor, major_segments=64,
        minor_segments=20, location=loc, rotation=rot)
    return _finish(m)


def blob(m, r, loc, squash=1.0, rough=0.12):
    """Lumpy clay mass: foliage, rock, soil."""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=r, location=loc)
    o = _finish(m)
    o.scale.z = squash
    t = bpy.data.textures.new("lumps", "CLOUDS")
    t.noise_scale = r * 0.45
    d = o.modifiers.new("lumps", "DISPLACE")
    d.texture = t
    d.strength = r * rough * 2.5
    return o


def text(m, body, size, loc, rot=(math.pi / 2, 0, YAW), depth=0.07):
    c = bpy.data.curves.new("t", "FONT")
    c.body = body
    c.size = size
    c.extrude = depth
    c.bevel_depth = size * 0.03
    c.align_x = c.align_y = "CENTER"
    c.offset = size * 0.025
    o = bpy.data.objects.new("t", c)
    o.location, o.rotation_euler = loc, rot
    o.data.materials.append(m)
    bpy.context.scene.collection.objects.link(o)
    return o


def star(m, r, loc, rot=(math.pi / 2, 0, YAW), depth=0.12):
    pts = []
    for i in range(10):
        a = math.pi / 2 + i * math.pi / 5
        k = r if i % 2 == 0 else r * 0.52
        pts.append((math.cos(a) * k, math.sin(a) * k))
    verts = [(x, y, s * depth / 2) for s in (-1, 1) for x, y in pts]
    faces = [tuple(range(9, -1, -1)), tuple(range(10, 20))]
    faces += [(i, (i + 1) % 10, 10 + (i + 1) % 10, 10 + i) for i in range(10)]
    me = bpy.data.meshes.new("star")
    me.from_pydata(verts, [], faces)
    o = bpy.data.objects.new("star", me)
    o.location, o.rotation_euler = loc, rot
    bpy.context.scene.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    return _finish(m, r * 0.1, smooth=False)


def studio(ortho=7.7, look_z=1.12, tilt=60, res=1024, samples=48):
    s = bpy.context.scene
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    s.collection.objects.link(cam)
    s.camera = cam
    cam.data.type = "ORTHO"
    cam.data.ortho_scale = ortho
    cam.rotation_euler = (math.radians(tilt), 0, YAW)
    basis = cam.rotation_euler.to_matrix()
    cam.location = Vector((0, 0, look_z)) + basis @ Vector((0, 0, 20))

    def sun(direction, energy, colour, softness):
        light = bpy.data.lights.new("sun", "SUN")
        light.energy, light.color, light.angle = energy, colour, softness
        o = bpy.data.objects.new("sun", light)
        o.rotation_euler = (basis @ Vector(direction)).to_track_quat("Z", "Y").to_euler()
        s.collection.objects.link(o)

    sun((-1, 1.1, 1), 3.6, (1, 0.90, 0.74), 0.15)  # key: top-left
    sun((1, 0.2, 1), 0.7, (0.65, 0.78, 1), 1.0)  # cool fill
    sun((0.5, 1, -1), 1.4, (1, 0.95, 0.85), 0.5)  # rim
    w = bpy.data.worlds.new("w")
    s.world = w
    w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs[0].default_value = (0.60, 0.75, 1, 1)
    bg.inputs[1].default_value = 0.55
    s.render.engine = "CYCLES"
    s.cycles.samples = samples
    s.cycles.use_denoising = True
    s.render.film_transparent = True
    s.render.resolution_x = s.render.resolution_y = res
    s.render.image_settings.file_format = "PNG"
    s.render.image_settings.color_mode = "RGBA"
    s.view_settings.view_transform = "Standard"


def render(path):
    bpy.context.scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
