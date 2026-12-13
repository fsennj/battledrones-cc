"""Build the tabletop power hall and render its art reference with Blender/Cycles."""
from math import radians
from pathlib import Path
import os
import time

import bpy
from mathutils import Vector

here = Path(__file__).resolve().parent
destination = here.parents[1] / "public/assets/xr/jenbach-krafthaus.glb"
cache = here.parents[1] / "node_modules/.cache/optix"
cache.mkdir(parents=True, exist_ok=True)
os.environ.setdefault("OPTIX_CACHE_PATH", str(cache))
bpy.ops.wm.read_factory_settings(use_empty=True)


def paint(name, rgb, metal=0):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*rgb, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*rgb, 1)
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Roughness"].default_value = .65
    return mat


def block(name, xyz, size, mat):
    bpy.ops.mesh.primitive_cube_add(size=1, location=xyz)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(mat)
    return obj


plaster = paint("Kalkputz", (.77, .62, .389))
stone = paint("Sockelstein", (.21, .25, .24))
roof = paint("Patiniertes Blech", (.075, .205, .185), .28)
glass = paint("Stahlblaues Glas", (.085, .226, .287), .32)
cream = paint("Fensterrahmen", (.83, .76, .59))
brick = paint("Ziegelfries", (.46, .205, .095))
clock = paint("Zifferblatt", (.96, .87, .64))
block("Sockel", (0, 0, .13), (3.78, 1.97, .26), stone)
block("Maschinenhalle", (0, 0, .67), (3.58, 1.76, 1.06), plaster)
for side in (-1, 1):
    block("Dachfläche", (0, side * .48, 1.32), (3.89, 1.04, .11), roof).rotation_euler.x = radians(-side * 17)
    block("Gesims", (0, side * .9, 1.115), (3.72, .07, .10), brick)
    for i in range(6):
        x = -1.44 + i * .57
        block("Fensterband", (x, side * .895, .71), (.36, .048, .62), glass)
        block("Sohlbank", (x, side * .92, .396), (.43, .11, .068), cream)
        block("Sprosse", (x, side * .922, .71), (.028, .021, .62), cream)
        block("Kämpfer", (x, side * .923, .78), (.36, .021, .033), cream)
block("Dachreiter", (.98, 0, 1.54), (.60, .61, .66), plaster)
block("Turmdach", (.98, 0, 1.90), (.79, .80, .105), roof)
for side in (-1, 1):
    bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=.185, depth=.036,
        location=(.98, side * .319, 1.57), rotation=(radians(90), 0, 0))
    bpy.context.object.data.materials.append(clock)
    block("Minutenzeiger", (.98, side * .347, 1.62), (.025, .023, .12), stone)
    block("Stundenzeiger", (1.02, side * .349, 1.57), (.09, .023, .025), stone)

# Join the repeated trim by material so each palette color costs one draw call.
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.join()
model = bpy.context.object
model.name = "Krafthaus am Inn"
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
bpy.ops.export_scene.gltf(filepath=str(destination), export_format="GLB",
                          use_selection=True, export_yup=True)

scene = bpy.context.scene
scene.world = bpy.data.worlds.new("Himmel")
scene.world.color = (.36, .42, .44)
block("Atelierboden", (0, 0, -.105), (200, 200, .20), paint("Hintergrund", (.146, .195, .173)))
bpy.ops.object.light_add(type="AREA", location=(-2.6, -4, 6))
light = bpy.context.object
light.data.energy = 560
light.data.shape = "DISK"
light.data.size = 5
light.rotation_euler = (Vector((0, 0, .55)) - light.location).to_track_quat("-Z", "Y").to_euler()
bpy.ops.object.camera_add(location=(4.8, -6.4, 3.65))
scene.camera = bpy.context.object
scene.camera.rotation_euler = (Vector((0, 0, .85)) - scene.camera.location).to_track_quat("-Z", "Y").to_euler()
scene.camera.data.type = "ORTHO"
scene.camera.data.ortho_scale = 5.1
scene.render.engine = "CYCLES"
scene.cycles.samples = 32
scene.cycles.use_denoising = True
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "OPTIX"
prefs.refresh_devices()
for device in prefs.devices:
    device.use = device.type == "OPTIX" and "5090" in device.name
selected = [d.name for d in prefs.devices if d.use]
if not selected:
    raise RuntimeError("RTX 5090 fehlt unter den OptiX-Geräten")
scene.cycles.device = "GPU"
scene.render.resolution_x, scene.render.resolution_y = 768, 512
scene.render.resolution_percentage = 100
scene.render.filepath = str(here / "jenbach-krafthaus.png")
start = time.monotonic()
bpy.ops.render.render(write_still=True)
print(f"RENDER_DEVICE={selected} ENGINE=Cycles/OptiX SECONDS={time.monotonic()-start:.3f}")
