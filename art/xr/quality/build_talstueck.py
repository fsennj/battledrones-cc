"""Build the standalone Talstück material and silhouette study in background Blender."""
from math import cos, radians, sin, tau
from pathlib import Path
from random import Random

import bpy
from mathutils import Vector


OUTPUT = Path(__file__).resolve().parent
WASP = OUTPUT.parents[2] / "public/assets/xr/wasp.glb"
if not bpy.app.background:
    raise RuntimeError("In einer eigenen Blender-Instanz mit --background starten.")
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
rng = Random(57)


def linear(hex_color):
    channels = bytes.fromhex(hex_color)
    return tuple((v / 255 / 12.92 if v <= 10 else ((v / 255 + .055) / 1.055) ** 2.4)
                 for v in channels)


def material(name, color, roughness=.85, metal=0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (*linear(color), 1)
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = mat.diffuse_color
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Metallic"].default_value = metal
    return mat


def mesh(name, vertices, faces, materials, indices=None):
    data = bpy.data.meshes.new(name)
    data.from_pydata(vertices, [], faces)
    for mat in materials:
        data.materials.append(mat)
    if indices is not None:
        for face, index in zip(data.polygons, indices, strict=True):
            face.material_index = index
    data.update()
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    return obj


def box(name, center, size, mat):
    bpy.ops.mesh.primitive_cube_add(size=1, location=center)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = size
    obj.data.materials.append(mat)
    return obj


base = material("Graphit · Träger", "343e42")
lip = material("Messing · Schnittkante", "b09864", .45, .4)
silt = material("Schwemmkies", "b4b097")
earth = material("Erdprofil", "7e765e")
water = material("Gletscherwasser", "39747c", .54)
pasture = [material("Wiese " + str(i), color) for i, color in enumerate(
    ["929b70", "8d986e", "a1a680", "83916d"])]
rock = material("Kalkgrau", "ada996")
fir = material("Fichtengrün", "52695b")
fir_dark = material("Fichtenschatten", "435c50")
plaster = material("Kalkputz", "e0d4b9")
wood = material("Lärche", "89674e")
roof = material("Verwitterte Schindeln", "62605b")
olive = material("Stahlgrüner Anstrich", "606858")
frame = material("Tür und Fenster", "424744")

# One scene unit per table cell. Each survey section has the same land-cover strips.
xs = list(range(-5, 6))
def stream(x):
    return -.29 + .54 * sin(.74 * x)

sections = []
for x in xs:
    center = stream(x)
    sections.append([(-3.5, .18), (-2.55, .18), (center - .65, .17),
                     (center - .49, .10), (center - .36, .035),
                     (center + .35, .035), (center + .47, .09),
                     (center + .67, .24), (center + 1.12, .24),
                     (2.06, .28), (2.63, .40 + .12 * cos(x)),
                     (3.12, .70 + .25 * cos(.91*x)), (3.5, .87 + .38 * cos(.94*x))])
verts = [(x, y, z) for x, section in zip(xs, sections) for y, z in section]
faces, indices = [], []
surfaces = [*pasture, silt, water, rock, earth]
stride = len(sections[0])
for i in range(len(xs)-1):
    for j, mat in enumerate([0, 0, 1, 4, 5, 4, 4, 2, 0, 3, 3, 6]):
        a = i * stride + j
        faces.extend([(a, a+stride, a+stride+1), (a, a+stride+1, a+1)])
        indices.extend([mat, mat])
perimeter = [i*stride for i in range(len(xs))]
perimeter += list(range((len(xs)-1)*stride+1, len(verts)))
perimeter += [i*stride+stride-1 for i in reversed(range(len(xs)-1))]
perimeter += list(reversed(range(1, stride-1)))
for a, b in zip(perimeter, perimeter[1:] + perimeter[:1]):
    c = len(verts)
    verts.extend([(verts[a][0], verts[a][1], -.14), (verts[b][0], verts[b][1], -.14)])
    faces.append((a, c, c+1, b))
    indices.append(7)
mesh("Talboden · Wasserlauf und Hang", verts, faces, surfaces, indices)
box("Sockel", (0, 0, -.35), (10.12, 7.12, .38), base)
box("Schmale Einfassung", (0, 0, -.15), (10.08, 7.08, .035), lip)


def house(x, y, z, scale, angle):
    # Two wall bands and a single projecting folded roof, including gable ends.
    verts, faces, slots = [], [], []
    def prism(outline, length, slot, offset_y=0):
        start = len(verts)
        count = len(outline)
        for depth in (-length/2, length/2):
            verts.extend((u, depth + offset_y, v) for u, v in outline)
        faces.extend([tuple(range(start, start+count)), tuple(reversed(range(start+count, start+2*count)))])
        for k in range(count):
            a, b = start+k, start+(k+1)%count
            faces.append((b, a, a+count, b+count))
        slots.extend([slot] * (2 + count))
    prism([(-.37,0),(.37,0),(.37,.24),(-.37,.24)], 1.12, 0)
    prism([(-.37,.24),(.37,.24),(.37,.39),(0,.55),(-.37,.39)], 1.12, 1)
    prism([(-.46,.36),(0,.55),(.46,.36),(.46,.40),(0,.59),(-.46,.40)], 1.30, 2)
    for u in (-.21,.21):
        prism([(u-.05,.10),(u+.05,.10),(u+.05,.19),(u-.05,.19)], .025, 3, -.563)
    # A single balcony rail casts a readable shadow across the gable.
    prism([(-.31,.24),(.31,.24),(.31,.30),(-.31,.30)], .12, 1, -.60)
    prism([(.12,.45),(.20,.45),(.20,.66),(.12,.66)], .09, 3, .29)
    obj = mesh("Einhof · Kalksockel und Holzgiebel", verts, faces, [plaster, wood, roof, frame], slots)
    obj.location = (x,y,z)
    obj.scale = (scale,)*3
    obj.rotation_euler.z = radians(angle)
    return obj


house(-2.55, 1.35, .25, 1.12, -14)
house(-3.75, 1.13, .24, .78, -8)
house(2.83, -2.23, .18, 1.0, 44)
house(3.73, -1.65, .18, .75, 35)

# A low maintenance shed tests the subdued painted-metal family.
box("Werkstatt", (-3.65,-2.25,.38), (1.26,.73,.4), olive)
box("Werkstatt · Falzdach", (-3.65,-2.25,.59), (1.36,.81,.065), roof)
box("Werkstatt · Tor", (-3.65,-2.62,.36), (.62,.025,.30), frame)

def tree(x, y, z, h):
    for level, (radius, depth, mid, mat) in enumerate([
            (.23, .69, .40, fir_dark), (.17, .59, .70, fir)]):
        bpy.ops.mesh.primitive_cone_add(vertices=7, radius1=h*radius, depth=h*depth,
                                        location=(x,y,z+h*mid))
        obj = bpy.context.object
        obj.name = "Fichte · Krone" if level else "Fichte · Unterkrone"
        obj.data.materials.append(mat)

for cx,cy,cz,count in [(-4.4,-1.2,.14,4), (.48,2.31,.34,6), (3.65,1.65,.25,6), (-.8,-2.75,.17,3)]:
    for n in range(count):
        tree(cx + rng.uniform(-.44,.44), cy + rng.uniform(-.24,.24), cz, rng.uniform(.58,1.05))

for x in (-4.24, -4.03, -1.52, -1.26, 2.24, 2.43, 3.94):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1,
        location=(x, stream(x)+.46, .09))
    obj = bpy.context.object
    obj.name = "Uferstein"
    obj.scale = (rng.uniform(.10,.17), .084, rng.uniform(.07,.13))
    obj.data.materials.append(rock)

bpy.ops.import_scene.gltf(filepath=str(WASP))
craft, = [obj for obj in bpy.context.selected_objects if obj.type == "MESH"]
craft.name = "Wasp · Maßstabsreferenz"
craft.location = (.45,-1.78,.18+1.48)
craft.rotation_mode = "XYZ"
craft.rotation_euler.z = radians(-108)
paint = bpy.data.materials["TeamPaint"].node_tree.nodes.get("Principled BSDF")
paint.inputs["Base Color"].default_value = (*linear("7aacff"), 1)
ring = material("Auswahl · Eisblau", "9eeffd", .8)
n = 48
mesh("Auswahlring", [(.45+r*cos(i*tau/n), -1.78+r*sin(i*tau/n), .213)
                    for r in (.91,1.12) for i in range(n)],
     [(i, i+n, (i+1)%n+n, (i+1)%n) for i in range(n)], [ring])

def aim(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z","Y").to_euler()

box("Ateliergrund", (0,0,-.62), (200,200,.14), material("Grund", "455158"))
bpy.ops.object.camera_add(location=(7,-13,10))
camera = bpy.context.object
camera.data.type = "ORTHO"
camera.data.ortho_scale = 13.4
aim(camera, (0,0,.15))
scene.camera = camera
bpy.ops.object.light_add(type="AREA", location=(-4,-5,9))
key = bpy.context.object
key.name = "Atelierfenster"
key.data.energy = 1900
key.data.shape = "DISK"
key.data.size = 5
key.data.color = (1,.91,.79)
aim(key, (0,0,0))
scene.world = bpy.data.worlds.new("Kühles Streulicht")
scene.world.use_nodes = True
scene.world.node_tree.nodes["Background"].inputs[0].default_value = (.72,.84,1,1)
scene.world.node_tree.nodes["Background"].inputs[1].default_value = .48
scene.render.engine = "CYCLES"
scene.cycles.samples = 16
scene.cycles.use_denoising = True
scene.render.resolution_x, scene.render.resolution_y = 1200, 850
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.filepath = "//talstueck.png"
scene.view_settings.view_transform = "AgX"
for area in bpy.context.screen.areas:
    if area.type == "VIEW_3D":
        area.spaces.active.region_3d.view_perspective = "CAMERA"
        area.spaces.active.shading.color_type = "MATERIAL"
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(OUTPUT / "talstueck.blend"), compress=True)
bpy.ops.render.render(write_still=True)
