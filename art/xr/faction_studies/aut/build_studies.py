"""Build the Austrian logistics asset studies in Blender background mode."""

import argparse
import math
from pathlib import Path
import sys
import time

import bpy
import bmesh
from mathutils import Matrix, Vector


START = time.perf_counter()
HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
EXPORT = ROOT / 'public' / 'assets' / 'xr' / 'faction-studies' / 'aut'
sys.path.insert(0, str(ROOT / 'art/xr/quality'))
from vehicle_details import VehicleDetails

parser = argparse.ArgumentParser()
parser.add_argument('--kenney', type=Path, default=Path(r'M:\Entwicklung\XR\AssetBibliothek\Kenney\Einzelkits'))
parser.add_argument('--preview', action='store_true')
parser.add_argument('--vehicle-only', action='store_true', help='Keep the existing standalone hall export')
args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else [])
bpy.ops.wm.read_factory_settings(use_empty=True)


def material(name, rgb, roughness=0.78):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*rgb, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes['Principled BSDF']
    shader.inputs['Base Color'].default_value = mat.diffuse_color
    shader.inputs['Roughness'].default_value = roughness
    return mat


olive = material('Oliv · lackiert', (0.20, 0.26, 0.137))
forest = material('Waldgrün · matt', (0.073, 0.113, 0.072))
canvas = material('Plane · Salbei', (0.252, 0.31, 0.194))
rubber = material('Gummi · Graphit', (0.037, 0.045, 0.043))
steel = material('Stahl · Grau', (0.19, 0.23, 0.25))
glass = material('Fenster · Blauglas', (0.153, 0.31, 0.36), 0.3)
light = material('Scheinwerfer · Creme', (0.92, 0.84, 0.60))
red = material('Rot · Österreich-Akzent', (0.64, 0.069, 0.045))
cream = material('Weiß · Markierung', (0.88, 0.87, 0.78))
wood = material('Holz · Lärche', (0.38, 0.23, 0.115))
dark_wood = material('Holz · Stirnseite', (0.25, 0.137, 0.071))
concrete = material('Beton · Kiesel', (0.30, 0.33, 0.32))
roof_mat = material('Dach · Schieferblau', (0.105, 0.151, 0.171))
snow = material('Schnee · gebrochenes Weiß', (0.77, 0.84, 0.86))
amber = material('Bernstein · Reflektor', (0.86, 0.39, 0.061))


def put(obj, collection):
    for old in tuple(obj.users_collection):
        old.objects.unlink(obj)
    collection.objects.link(obj)
    return obj


def collection(name):
    folder = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(folder)
    return folder


def kenney(folder, kit, path, center, size, colors=None):
    previous = set(bpy.data.objects)
    previous_collections = set(bpy.data.collections)
    bpy.ops.import_scene.gltf(filepath=str(args.kenney / kit / 'Models' / path))
    new = [obj for obj in bpy.data.objects if obj not in previous]
    meshes = [obj for obj in new if obj.type == 'MESH']
    transform = Matrix.Translation(Vector(center)) @ Matrix.Diagonal((*size, 1))
    for obj in meshes:
        world = obj.matrix_world.copy()
        obj.data = obj.data.copy()
        obj.parent = None
        obj.matrix_world = Matrix.Identity(4)
        obj.data.transform(transform @ world)
        if colors:
            for index, mat in enumerate(obj.data.materials):
                obj.data.materials[index] = colors[mat.name.split('.')[0]]
        obj['Kenney source'] = f'{kit} / {path}'
        put(obj, folder)
    for obj in new:
        if obj not in meshes:
            bpy.data.objects.remove(obj, do_unlink=True)
    for imported in set(bpy.data.collections) - previous_collections:
        if not imported.objects and not imported.children:
            bpy.data.collections.remove(imported)
    return meshes


def box(folder, name, center, size, mat, bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=center)
    obj = bpy.context.object
    obj.name = name
    obj.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel:
        mod = obj.modifiers.new('Abgeschrägte Kanten', 'BEVEL')
        mod.width = bevel
        mod.segments = 1
    obj.data.materials.append(mat)
    return put(obj, folder)


def prism(folder, name, outline, near, far, mat):
    n = len(outline)
    vertices = [(x, y, z) for y in (near, far) for x, z in outline]
    faces = [tuple(range(n)), tuple(reversed(range(n, 2*n)))]
    faces.extend((i, n+i, n+(i+1) % n, (i+1) % n) for i in range(n))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    editable = bmesh.new()
    editable.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(editable, faces=list(editable.faces))
    editable.to_mesh(mesh)
    editable.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    folder.objects.link(obj)
    return obj


def tire(folder, name, center, radius, depth, mat):
    bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=radius, depth=depth,
                                       location=center, rotation=(0, math.pi/2, 0))
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(mat)
    return put(obj, folder)


def sign_text(folder, name, value, location, size, mat):
    bpy.ops.object.text_add(location=location, rotation=(math.pi/2, 0, 0))
    obj = bpy.context.object
    obj.name = name
    obj.data.body = value
    obj.data.align_x = 'CENTER'
    obj.data.align_y = 'CENTER'
    obj.data.size = size
    obj.data.resolution_u = 2
    obj.data.materials.append(mat)
    bpy.ops.object.convert(target='MESH')
    return put(bpy.context.object, folder)


def stripe(folder, center, size):
    x, y, z = center
    width, depth, height = size
    for i, color in enumerate((red, cream, red)):
        offset = (i - 1) * height
        box(folder, 'Rot-Weiß-Rot', (x, y, z + offset), (width, depth, height), color)


vehicle = collection('01 · Alpen-Transporter')
vehicle_colors = dict(dark=rubber, metal=olive, metalRed=forest, metalDark=steel)
rover, = kenney(vehicle, 'Space Kit', 'GLTF format/rover.glb',
                (-9.2, 15, 0.2), (4.6, 10, 4), vehicle_colors)
rover.name = 'Kenney Rover · gekürzter Unterbau'
edit = bmesh.new()
edit.from_mesh(rover.data)
bmesh.ops.delete(edit, geom=[v for v in edit.verts if v.co.z > 0.82], context='VERTS')
edit.to_mesh(rover.data)
edit.free()

box(vehicle, 'Längsträger und Schweller', (0, 0, 0.69), (1.76, 4.06, 0.36), forest, 0.055)
box(vehicle, 'Frachtboden', (0, 0.73, 0.91), (1.78, 2.51, 0.19), olive, 0.038)
box(vehicle, 'Stirnkabine', (0, -1.26, 1.25), (1.72, 1.62, 1.16), olive, 0.11)
box(vehicle, 'Dachkante', (0, -1.34, 1.89), (1.78, 1.49, 0.13), forest, 0.047)
for x in (-0.407, 0.407):
    box(vehicle, 'Scheibendichtung', (x, -2.068, 1.572), (0.797, 0.042, 0.477), rubber, 0.031)
    box(vehicle, 'Geteilte Frontscheibe', (x, -2.092, 1.572), (0.741, 0.023, 0.430), glass, 0.029)
for x in (-0.865, 0.865):
    box(vehicle, 'Seitenfenster', (x, -1.30, 1.57), (0.045, 0.90, 0.36), glass, 0.044)
    box(vehicle, 'Türgriff', (x, -1.06, 1.28), (0.05, 0.17, 0.045), steel)
    box(vehicle, 'Trittbrett', (x*1.08, -0.77, 0.62), (0.23, 0.52, 0.085), rubber)
    for y in (-1.37, 1.28):
        tire(vehicle, 'Geländereifen', (x*1.04, y, 0.44), 0.44, 0.35, rubber)
        tire(vehicle, 'Stahlfelge', (x*1.24, y, 0.44), 0.22, 0.052, steel)
        box(vehicle, 'Kotflügel', (x, y, 0.91), (0.37, 0.91, 0.14), forest, 0.045)
    stripe(vehicle, (x*1.015, 0.89, 1.2), (0.026, 0.30, 0.042))
box(vehicle, 'Stoßfänger vorne', (0, -2.16, 0.72), (1.86, 0.20, 0.18), rubber, 0.04)
box(vehicle, 'Stoßfänger hinten', (0, 2.04, 0.65), (1.74, 0.18, 0.14), rubber, 0.028)
box(vehicle, 'Frontgrill', (0, -2.08, 1.11), (0.75, 0.075, 0.21), rubber, 0.027)
for x in (-0.64, 0.64):
    box(vehicle, 'Lampengehäuse', (x, -2.087, 1.12), (0.25, 0.070, 0.24), forest, 0.031)
    bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=.089, depth=.028,
                                        location=(x, -2.138, 1.12), rotation=(math.pi/2, 0, 0))
    lamp = put(bpy.context.object, vehicle)
    lamp.name = 'Rundscheinwerfer'
    lamp.data.materials.append(light)
    box(vehicle, 'Rückleuchte', (x, 2.035, 0.89), (0.21, 0.04, 0.085), red)
cover = [(-0.84, 0.99), (0.84, 0.99), (0.84, 1.63), (0.65, 1.81), (-0.65, 1.81), (-0.84, 1.63)]
prism(vehicle, 'Frachtverdeck · Plane', cover, -0.38, 1.98, canvas)
for y in (0.06, 1.46):
    for x in (-0.842, 0.842):
        box(vehicle, 'Planenband', (x, y, 1.32), (0.033, 0.14, 0.65), forest)
    box(vehicle, 'Planenband Dach', (0, y, 1.818), (1.29, 0.14, 0.022), forest)
box(vehicle, 'Frachtklappe', (0, 1.993, 1.33), (1.36, 0.05, 0.53), olive, 0.041)

detail = VehicleDetails(vehicle)
detail.wipers(.79, -2.109, 1.338, -2.121, 1.382, rubber)
for side in (-1, 1):
    detail.mirror(side, (side*.86,-1.74,1.50), (side*1.045,-1.83,1.68), steel, glass)
    for y in (-1.37, 1.28):
        detail.wheel(side,side*.8996,y,.44,.44,.35,rubber,steel,olive,casing=False)
        detail.box(rubber,(side*.90,y+.45,.42),(.30,.037,.31))
    for y in (-.32,.35,.99,1.74):
        detail.rod(forest,(side*.847,y,1.01),(side*.847,y,1.64),.012)
        detail.rod(forest,(side*.847,y,1.64),(side*.65,y,1.82),.013)
        detail.rod(forest,(side*.65,y,1.82),(0,y,1.82),.012)
        detail.box(steel,(side*.86,y,1.07),(.022,.046,.049))
    detail.box(amber,(side*.79,-2.079,1.22),(.093,.045,.058))
    detail.box(amber,(side*.72,2.035,.89),(.058,.049,.078))
    detail.box(steel,(side*.45,2.028,1.10),(.17,.066,.073))
    detail.rod(steel,(side*.863,-1.57,1.05),(side*.863,-1.57,1.28),.023)
    for offset in (-.05,.025):
        detail.box(steel,(side*.929,-.77+offset,.667),(.178,.022,.013))
for i in range(5):
    detail.box(steel,(0,-2.123,1.044+i*.031),(.66,.012,.014))
detail.rod(wood,(-.867,-.154,1.285),(-.867,.70,1.285),.019)
detail.box(steel,(-.871,.745,1.285),(.033,.19,.13))
for y in (.09,.46):
    detail.box(forest,(-.866,y,1.285),(.067,.043,.078))
detail.flush()


hall = collection('02 · Alpen-Logistikhalle')
hall_colors = dict(dark=forest, metal=olive, metalRed=forest, metalDark=steel)
modules = kenney(hall, 'Space Kit', 'GLTF format/hangar_largeB.glb', (-10, 6, 0.16), (5, 4, 4), hall_colors)
for obj in modules:
    obj.name = 'Kenney · ' + obj.name
box(hall, 'Kiesgrauer Sockel', (0, 0, 0.10), (11.05, 13.25, 0.20), concrete, 0.13)
prism(hall, 'Lärchenholz-Giebel', [(-5, 4.16), (5, 4.16), (0, 6.33)], -6.14, 6.14, wood)
roof = [(-5.66, 4.16), (0, 6.62), (5.66, 4.16), (5.66, 4.40), (0, 6.86), (-5.66, 4.40)]
prism(hall, 'Alpines Satteldach', roof, -6.51, 6.51, roof_mat)


def snow_patch(side, points):
    lower = [(side * x, y, 6.86 - x * 2.46 / 5.66 + 0.008) for x, y in points]
    vertices = lower + [(x, y, z + 0.055) for x, y, z in lower]
    n = len(points)
    faces = [tuple(reversed(range(n))), tuple(range(n, 2*n))]
    faces.extend((i, (i+1) % n, n+(i+1) % n, n+i) for i in range(n))
    if side < 0:
        faces = [tuple(reversed(face)) for face in faces]
    mesh = bpy.data.meshes.new('Schneefläche')
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    obj = bpy.data.objects.new('Schneerest am Dach', mesh)
    mesh.materials.append(snow)
    hall.objects.link(obj)


for x in (-1, 1):
    snow_patch(x, [(5.46, 6.28), (3.43, 6.12), (3.70, 3.88), (4.34, 1.65), (4.08, -0.08),
                   (4.81, -2.35), (5.42, -2.89), (5.47, 1.44)])
    snow_patch(x, [(5.40, -3.48), (4.37, -4.08), (4.68, -5.53), (5.27, -6.22), (5.51, -5.71)])
    snow_patch(x, [(0.15, 5.5), (0.13, -4.63), (0.48, -3.25), (0.55, -1.21), (0.43, 0.39), (0.70, 2.81), (0.50, 4.75)])
    for y in (-5.92, -2.93, 0.03, 2.99, 5.91):
        box(hall, 'Lärchenholz-Stütze', (x*5.07, y, 2.12), (0.22, 0.22, 3.90), dark_wood)
    for y in (-4.23, -1.77, 1.76, 4.27):
        box(hall, 'Seitenfensterrahmen', (x*5.045, y, 2.99), (0.16, 1.68, 0.62), forest, 0.05)
        box(hall, 'Seitenlicht', (x*5.14, y, 2.99), (0.057, 1.48, 0.46), glass, 0.025)
for x in (-4.80, 0, 4.8):
    box(hall, 'Fassadenstrebe', (x, -6.182, 2.20), (0.28, 0.21, 4.07), dark_wood, 0.04)
for x in (-2.37, 2.37):
    box(hall, 'Sektionaltor', (x, -6.06, 1.88), (4.35, 0.20, 3.44), steel, 0.05)
    for z in (0.56, 0.96, 1.36, 1.76, 2.16, 2.56, 2.96, 3.36):
        box(hall, 'Torlamelle', (x, -6.173, z), (4.19, 0.035, 0.044), forest)
    for window_x in (x - 1.18, x, x + 1.18):
        box(hall, 'Torfenster', (window_x, -6.197, 2.72), (0.85, 0.055, 0.25), glass, 0.04)
    box(hall, 'Leuchte über Tor', (x, -6.306, 3.83), (0.65, 0.18, 0.10), light, 0.031)
for x in (-4.79, 0, 4.79):
    box(hall, 'Schutzpoller', (x, -6.39, 0.51), (0.18, 0.18, 0.83), forest, 0.025)
    box(hall, 'Poller-Reflektor', (x, -6.49, 0.69), (0.16, 0.014, 0.12), amber)
for side in (-1, 1):
    for y in (-4.95, -2.02, 1.02, 4.0):
        for i in range(5):
            box(hall, 'Lärchenbrett', (side*5.103, y+i*.33, 1.45), (.061,.299,2.16), wood)
    box(hall, 'Dachrinne', (side*5.61,0,4.24), (.155,13.0,.13), steel)
    box(hall, 'Fallrohr', (side*5.13,5.97,2.10), (.103,.103,3.87), steel)
for x in (-3.65, -3.10, -2.56, -2.03, -1.50, -0.97, 0.97, 1.50, 2.03, 2.56, 3.10, 3.65):
    height = (5.0 - abs(x)) * 0.43
    box(hall, 'Vertikale Giebellattung', (x, -6.166, 4.12 + height/2), (0.055, 0.035, height), dark_wood)
box(hall, 'Schild · Alpenlogistik', (0, -6.265, 4.76), (4.49, 0.18, 0.75), forest, 0.063)
stripe(hall, (-1.86, -6.371, 4.76), (0.24, 0.025, 0.070))
sign_text(hall, 'Aufschrift', 'ALPENLOGISTIK', (0.17, -6.369, 4.76), 0.43, cream)
for index, (name, x, y, z, scale) in enumerate((('box-large', 5.46, -3.62, 0, 0.91),
                                                ('box-long', 5.49, -3.58, 0.50, 0.72))):
    crate, = kenney(hall, 'Factory Kit', f'GLB format/{name}.glb', (x, y, z), (scale, scale, scale))
    crate.name = f'Kenney · Frachtkiste {index + 1}'


def export(folder, filename):
    bpy.ops.object.select_all(action='DESELECT')
    for obj in folder.objects:
        obj.select_set(True)
    path = EXPORT / filename
    bpy.ops.export_scene.gltf(filepath=str(path), export_format='GLB', use_selection=True,
                             export_cameras=False, export_lights=False, export_apply=True, export_extras=True)
    evaluated = bpy.context.evaluated_depsgraph_get()
    triangles = sum(sum(len(face.vertices) - 2 for face in obj.evaluated_get(evaluated).data.polygons)
                    for obj in folder.objects)
    print(f'STUDY {filename}: {triangles} triangles; {path.stat().st_size} bytes')


export(vehicle, 'aut-alpen-transporter.glb')
if not args.vehicle_only:
    export(hall, 'aut-alpen-logistikhalle.glb')

# Place the separate, centered GLB assemblies together for the editable presentation.
vehicle_angle = math.radians(-11)
vehicle_rotation = Matrix.Rotation(vehicle_angle, 3, 'Z')
for obj in vehicle.objects:
    obj.location = vehicle_rotation @ obj.location + Vector((4.35, -9.05, 0))
    obj.rotation_euler.z += vehicle_angle

preview = collection('03 · Vorschau')
floor = material('Vorschau · Nebelgrau', (0.32, 0.41, 0.43))
box(preview, 'Neutraler Boden', (0, 0, -0.09), (200, 200, 0.15), floor)
bpy.ops.object.camera_add(location=(23.5, -30.5, 18.3))
camera = put(bpy.context.object, preview)
camera.name = 'Vorschau-Kamera'
camera.rotation_euler = (Vector((0.0, -1.3, 2.5)) - camera.location).to_track_quat('-Z', 'Y').to_euler()
camera.data.type = 'ORTHO'
camera.data.ortho_scale = 23.0
scene = bpy.context.scene
scene.camera = camera
scene.render.engine = 'BLENDER_WORKBENCH'
scene.display.shading.light = 'STUDIO'
scene.display.shading.studio_light = 'paint.sl'
scene.display.shading.color_type = 'MATERIAL'
scene.display.shading.show_shadows = True
scene.display.shading.show_cavity = True
scene.display.shading.cavity_type = 'BOTH'
scene.display.shading.show_object_outline = False
scene.display.shading.background_type = 'WORLD'
scene.render.resolution_x = 1240
scene.render.resolution_y = 880
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
bpy.ops.object.select_all(action='DESELECT')
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(HERE / 'aut-studies.blend'))
if args.preview:
    scene.render.filepath = str(HERE / 'aut-preview.png')
    bpy.ops.render.render(write_still=True)
print(f'STUDY total: {time.perf_counter() - START:.2f} s')
