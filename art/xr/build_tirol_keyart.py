"""Render Battle Drones' fictional Achensee title artwork in Blender background mode."""

from math import cos, exp, radians, sin, tau
import os
from pathlib import Path
from random import Random
from tempfile import gettempdir
import time

import bpy
from mathutils import Vector, noise


ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "public/assets/ui"
PREVIEW = os.environ.get("TIROL_ART_PREVIEW") == "1"
os.environ.setdefault("OPTIX_CACHE_PATH", gettempdir())
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
rng = Random(3517)


def material(name, hex_color, roughness=0.8, metal=0):
    color = [c / 255 for c in bytes.fromhex(hex_color)]
    linear = tuple((c / 12.92 if c < 0.04045 else ((c + 0.055) / 1.055) ** 2.4) for c in color)
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*linear, 1)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = mat.diffuse_color
    bsdf.inputs["Metallic"].default_value = metal
    bsdf.inputs["Roughness"].default_value = roughness
    return mat


def mesh(name, verts, faces, mats, indices=None, smooth=False):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    for mat in mats:
        data.materials.append(mat)
    for i, polygon in enumerate(data.polygons):
        polygon.use_smooth = smooth
        if indices is not None:
            polygon.material_index = indices[i]
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    return obj


def box(name, loc, extent, mat):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = extent
    obj.data.materials.append(mat)
    return obj


earth = [material("Almwiese", "687453"), material("Tannenhang", "46584a"),
         material("Kalkfels · kühl", "798388"), material("Kalkfels · warm", "938c7d"),
         material("Kalkschotter", "cabea0"), material("Altschnee", "e9eae4"),
         material("Tiefer Kalkschatten", "5b6772")]
pine = [material("Fichte · Licht", "415d49"), material("Fichte · Schatten", "263f38"),
        material("Lärchenspitzen", "627458"), material("Rinde", "493b2b")]


def ridge(x, y, peaks):
    fields = [z * exp(-1.2 * (((x - px) / wx) ** 2 + ((y - py) / wy) ** 2))
              for px, py, z, wx, wy in peaks]
    value = max(fields)
    strata = noise.noise_vector(Vector((x * 0.183, y * 0.085, 1.7)))
    detail = noise.fractal(Vector((x * 0.23, y * 0.17, 4.1)), 1.0, 2.13, 4)
    cut = abs(sin(x * 0.51 + y * 0.102 + strata.x * 2.2))
    return value * (0.86 + detail * 0.24 + cut * 0.15) + 0.9 * strata.y


peaks = [(-45, 23, 21, 17, 24), (-36, 48, 34, 15, 26), (-30, 74, 38, 17, 31),
         (-17, 94, 40, 17, 34), (-12, 123, 37, 17, 23), (-28, 148, 52, 20, 25),
         (-2, 160, 42, 19, 30), (17, 141, 44, 18, 32), (39, 113, 51, 20, 32),
         (29, 70, 35, 17, 29), (39, 47, 33, 19, 26), (28, 27, 19, 13, 17),
         (42, 4, 23, 17, 17), (-35, 4, 17, 19, 19)]


def terrain_height(x, y):
    center = 3 * sin(y * 0.039) - 0.075 * max(0, y - 63)
    shore = 11.2 + 3.4 * sin(y * 0.044 + 0.5) + 2.15 * sin(y * 0.099)
    edge = abs(x - center) - shore
    if y > 126:
        edge = max(edge, (y - 126) * 0.74)
    return -0.65 + max(0, edge) * 0.22 + max(0, min(edge / 12, 1)) * ridge(x, y, peaks)


nx, ny = 174, 226
vertices = []
for j in range(ny):
    y = -19 + j * 0.90
    for i in range(nx):
        x = -86 + i
        dx = rng.uniform(-0.28, 0.28)
        dy = rng.uniform(-0.26, 0.26)
        vertices.append((x + dx, y + dy, terrain_height(x + dx, y + dy)))
faces, indices = [], []
for j in range(ny - 1):
    for i in range(nx - 1):
        a = j * nx + i
        for face in ((a, a + 1, a + nx), (a + 1, a + nx + 1, a + nx)):
            p1, p2, p3 = [Vector(vertices[k]) for k in face]
            slope = (p2 - p1).cross(p3 - p1).normalized().z
            height = (p1.z + p2.z + p3.z) / 3
            rand = rng.random()
            color = (4 if height < 0.23 else 0 if height < 3 and slope > 0.68 else 1
                     if height < 13 + rand * 4 and slope > 0.49 else 5
                     if height > 35 + rand * 8 and slope > 0.68 else (2 if rand < 0.5 else 3)
                     if slope > 0.68 else 6)
            faces.append(face)
            indices.append(color)
mesh("Karwendel und Rofan · stilisiertes Relief", vertices, faces, earth, indices)

# Add all forest crowns to one mesh. Low elevations carry thicker woodland.
trees, forest_faces, plant_indices = [], [], []
for k in range(3900):
    x = rng.uniform(-47, 47)
    y = rng.uniform(-15, 138)
    z = terrain_height(x, y)
    if not 0.18 < z < 13 + rng.uniform(-2, 3) or abs(x) < 9:
        continue
    size = rng.uniform(0.37, 1.4) * (1.18 - max(0, z - 3) * 0.037)
    n = len(trees)
    rot = rng.random() * tau
    for tier in range(3):
        bottom = z + size * (0.14 + tier * 0.22)
        radius = size * (0.38 - 0.074 * tier)
        for side in range(5):
            angle = rot + side * tau / 5
            trees.append((x + radius * cos(angle), y + radius * sin(angle), bottom))
        trees.append((x, y, bottom + size * 0.53))
        for side in range(5):
            forest_faces.append((n + side, n + (side + 1) % 5, n + 5))
            plant_indices.append(rng.choice([0, 0, 1, 2]))
        n += 6
mesh("Montaner Nadelwald", trees, forest_faces, pine, plant_indices)

water = material("Achensee · Türkis und Windriffel", "438889", 0.25, .22)
nodes = water.node_tree.nodes
links = water.node_tree.links
noise_node = nodes.new("ShaderNodeTexNoise")
noise_node.inputs["Scale"].default_value = 2.6
noise_node.inputs["Detail"].default_value = 3.7
coords = nodes.new("ShaderNodeTexCoord")
stretch = nodes.new("ShaderNodeVectorMath")
stretch.operation = "MULTIPLY"
stretch.inputs[1].default_value = (0.7, 4.2, 0.4)
links.new(coords.outputs["Object"], stretch.inputs[0])
links.new(stretch.outputs["Vector"], noise_node.inputs["Vector"])
bump = nodes.new("ShaderNodeBump")
bump.inputs["Strength"].default_value = 0.28
bump.inputs["Distance"].default_value = 0.085
links.new(noise_node.outputs["Fac"], bump.inputs["Height"])
links.new(bump.outputs["Normal"], nodes["Principled BSDF"].inputs["Normal"])
mesh("Wasserfläche", [(-100, -25, 0), (100, -25, 0), (100, 175, 0), (-100, 175, 0)],
     [(0, 1, 2, 3)], [water])

larch = material("Anleger · Lärche", "876343")
calcium = material("Kalkputz", "eadfbe")
roof = material("Schindeldächer", "514745")
dark = material("Verglasung und Rumpf", "25384a", 0.27, 0.24)
red = material("Lackrot", "a33932", 0.42)

for x, y, scale in [(-15.4, 18.8, 1), (-17.6, 21.1, 0.81), (-16.9, 23.8, 0.67), (17.8, 36.4, 0.76)]:
    z = max(0.15, terrain_height(x, y))
    w, d, h = 2.1 * scale, 1.45 * scale, 0.89 * scale
    box("Seehaus · Fundament", (x, y, z + h * 0.5), (w, d, h), calcium)
    box("Lärchenfront", (x, y - d / 2 - 0.03, z + h * 0.72), (w * 0.93, 0.07, h * 0.44), larch)
    corners = [(x - w * 0.59, y - d * 0.59, z + h), (x + w * 0.59, y - d * 0.59, z + h),
               (x - w * 0.59, y + d * 0.59, z + h), (x + w * 0.59, y + d * 0.59, z + h),
               (x, y - d * 0.59, z + 1.53 * h), (x, y + d * 0.59, z + 1.53 * h)]
    mesh("Seehaus · Satteldach", corners, [(0, 2, 5, 4), (4, 5, 3, 1), (0, 4, 1), (2, 3, 5)], [roof])

ship_x, ship_y = -3.7, 16.4
profile = [(-1.55, -0.35), (0.94, -0.47), (1.62, 0), (0.94, 0.47), (-1.55, 0.34)]
v = [(ship_x + dx, ship_y + dy, z) for z in (0.035, 0.37) for dx, dy in profile]
mesh("Fahrgastschiff · Rumpf", v, [(i, (i + 1) % 5, (i + 1) % 5 + 5, i + 5) for i in range(5)] +
     [(5, 6, 7, 8, 9)], [red])
box("Fahrgastschiff · Kabine", (ship_x - 0.32, ship_y, 0.59), (1.7, 0.71, 0.42), calcium)
box("Fahrgastschiff · Dach", (ship_x - 0.3, ship_y, 0.83), (1.83, 0.80, 0.09), calcium)
for i in range(6):
    box("Fahrgastschiff · Fenster", (ship_x - 1 + i * .27, ship_y - .362, .61), (.17, .025, .15), dark)


def drone(location, size, tilt):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(ROOT / "public/assets/xr/wasp.glb"))
    for obj in set(bpy.data.objects) - before:
        if obj.parent is None:
            obj.location = location
            obj.scale = (size,) * 3
            obj.rotation_mode = "XYZ"
            obj.rotation_euler = tuple(radians(deg) for deg in tilt)
        for slot in obj.material_slots:
            if slot.material.name.split(".")[0] == "TeamPaint":
                slot.material = drone_paint


drone_paint = material("Wasp · Gletscherblau", "389cba", .21, .39)
drone((2.08, 3.4, 6.24), 3.8, (24, -14, 132))
drone((-4.25, 8.6, 5.35), 1.46, (17, -10, 122))

world = bpy.data.worlds.new("Achensee · Spätnachmittag")
scene.world = world
world.use_nodes = True
sky = world.node_tree.nodes.new("ShaderNodeTexSky")
sky.sky_type = "MULTIPLE_SCATTERING"
sky.sun_elevation = radians(17)
sky.sun_rotation = radians(227)
sky.sun_disc = False
world.node_tree.links.new(sky.outputs["Color"], world.node_tree.nodes["Background"].inputs["Color"])
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.34

bpy.ops.object.light_add(type="SUN", location=(-25, -22, 22))
sun = bpy.context.object
sun.rotation_euler = Vector((0.73, 0.28, -0.71)).to_track_quat("-Z", "Y").to_euler()
sun.data.energy = 3.1
sun.data.angle = radians(11)
sun.data.color = (1, 0.80, 0.61)

mist = bpy.data.materials.new("Luftperspektive über dem See")
mist.use_nodes = True
fog = mist.node_tree.nodes.new("ShaderNodeVolumePrincipled")
fog.inputs["Density"].default_value = 0.00145
fog.inputs["Color"].default_value = (0.67, 0.79, 0.92, 1)
fog.inputs["Anisotropy"].default_value = 0.22
mist.node_tree.nodes.remove(mist.node_tree.nodes.get("Principled BSDF"))
mist.node_tree.links.new(fog.outputs["Volume"], mist.node_tree.nodes["Material Output"].inputs["Volume"])
box("Talhaze", (0, 102, 34), (211, 270, 90), mist)

bpy.ops.object.camera_add()
cam = bpy.context.object
scene.camera = cam
cam.data.clip_end = 750
cam.data.lens = 38
scene.render.engine = "CYCLES"
cycles = bpy.context.preferences.addons["cycles"].preferences
cycles.compute_device_type = "OPTIX"
cycles.refresh_devices()
devices = [device for device in cycles.devices if device.type == "OPTIX" and "5090" in device.name]
if not devices:
    raise RuntimeError("No OptiX RTX 5090 device detected")
for device in cycles.devices:
    device.use = device in devices
scene.cycles.device = "GPU"
scene.cycles.samples = 12 if PREVIEW else 48
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 6
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.view_settings.exposure = 0.12
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.quality = 84
scene.render.resolution_percentage = 50 if PREVIEW else 100

for name, size, location, target in [
    ("wide", (1400, 1150), (0.8, -13.4, 7.5), (0.1, 25, 6.65)),
    ("compact", (920, 740), (0.5, -12.7, 7.1), (1.1, 27, 7.35)),
]:
    cam.location = location
    cam.rotation_euler = (Vector(target) - cam.location).to_track_quat("-Z", "Y").to_euler()
    scene.render.resolution_x, scene.render.resolution_y = size
    prefix = "preview-" if PREVIEW else ""
    output = Path(gettempdir()) if PREVIEW else OUTPUT
    scene.render.filepath = str(output / f"{prefix}tirol-keyart-{name}.webp")
    started = time.monotonic()
    bpy.ops.render.render(write_still=True)
    print(f"TIROL_ART {name}: {time.monotonic() - started:.2f}s · {devices[0].name} · OptiX", flush=True)
