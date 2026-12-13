"""Build two Blender 5.3 studies from local Kenney CC0 source kits."""

import math
import os
import sys
import time
from pathlib import Path

import bpy
from mathutils import Matrix, Vector


HERE = Path(__file__).resolve().parent
REPO = HERE.parents[3]
OUTPUT = REPO / "public" / "assets" / "xr" / "faction-studies" / "deu"
KITS = Path(os.environ.get(
    "KENNEY_KITS", r"M:\Entwicklung\XR\AssetBibliothek\Kenney\Einzelkits"
))
sys.path.insert(0, str(REPO / "art/xr/quality"))
from vehicle_details import VehicleDetails


def material(name, rgb, roughness=0.75, metal=0):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*rgb, 1)
    node = mat.node_tree.nodes.get("Principled BSDF")
    node.inputs["Base Color"].default_value = (*rgb, 1)
    node.inputs["Roughness"].default_value = roughness
    node.inputs["Metallic"].default_value = metal
    return mat


def mesh(name, verts, faces, mat):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    data.materials.append(mat)
    return obj


def box(name, at, dims, mat):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at)
    obj = bpy.context.object
    obj.name = name
    obj.scale = dims
    obj.data.materials.append(mat)
    return obj


def cylinder(name, at, radius, depth, mat):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=10, radius=radius, depth=depth, location=at, rotation=(0, math.pi / 2, 0)
    )
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(mat)
    return obj


def kit_import(pack, file):
    sources = list((KITS / pack / "Models").rglob(file + ".glb"))
    if len(sources) != 1:
        raise FileNotFoundError(f"Expected one {pack}/{file}.glb under {KITS}")
    bpy.ops.import_scene.gltf(filepath=str(sources[0]))
    imported = list(bpy.context.selected_objects)
    objects = [obj for obj in imported if obj.type == "MESH"]
    if len(objects) != 1:
        raise ValueError(f"Expected one mesh in {pack}/{file}.glb")
    result = objects[0]
    result.parent = None
    result.matrix_world = Matrix.Identity(4)
    for obj in imported:
        if obj != result:
            bpy.data.objects.remove(obj, do_unlink=True)
    return result


def fit(obj, at, dims, mat, yaw=0):
    low = [min(v.co[i] for v in obj.data.vertices) for i in range(3)]
    high = [max(v.co[i] for v in obj.data.vertices) for i in range(3)]
    center = Vector([(a + b) / 2 for a, b in zip(low, high)])
    scale = Matrix.Diagonal([d / (b - a) for d, a, b in zip(dims, low, high)] + [1])
    obj.data.transform(scale @ Matrix.Translation(-center))
    obj.location = at
    obj.rotation_mode = "XYZ"
    obj.rotation_euler = (0, 0, yaw)
    obj.data.materials.clear()
    obj.data.materials.append(mat)
    for face in obj.data.polygons:
        face.material_index = 0
    return obj


def kit(pack, file, name, at, dims, mat, yaw=0):
    obj = kit_import(pack, file)
    obj.name = name
    return fit(obj, at, dims, mat, yaw)


def faces_from(source, name, condition, mat):
    selected = [face for face in source.data.polygons if condition(
        source.data.materials[face.material_index].name,
        [source.data.vertices[i].co for i in face.vertices]
    )]
    indices = sorted({i for face in selected for i in face.vertices})
    remap = {original: i for i, original in enumerate(indices)}
    return mesh(name, [source.data.vertices[i].co for i in indices], [
        [remap[i] for i in face.vertices] for face in selected
    ], mat)


def body_sections(name, sections, mat):
    verts = []
    for y, base_z, base_w, crown_z, crown_w in sections:
        verts.extend([(-base_w, y, base_z), (base_w, y, base_z),
                      (crown_w, y, crown_z), (-crown_w, y, crown_z)])
    faces = [(3, 2, 1, 0)]
    for i in range(0, len(verts) - 4, 4):
        for corner in range(4):
            j = (corner + 1) % 4
            faces.append((i + corner, i + j, i + j + 4, i + corner + 4))
    faces.append(tuple(range(len(verts) - 4, len(verts))))
    return mesh(name, verts, [tuple(reversed(face)) for face in faces], mat)


def front_text(text, at, text_size, mat):
    bpy.ops.object.text_add(location=at, rotation=(math.pi / 2, 0, 0))
    obj = bpy.context.object
    obj.name = text
    obj.data.body = text
    obj.data.align_x = "CENTER"
    obj.data.align_y = "CENTER"
    obj.data.size = text_size
    obj.data.space_character = 1.12
    obj.data.materials.append(mat)
    bpy.ops.object.convert(target="MESH")
    return bpy.context.object


def transport():
    olive = material("Olivgrün", (0.137, 0.194, 0.090))
    canopy = material("Salbeigrün", (0.218, 0.286, 0.130))
    earth = material("Terrabraun", (0.165, 0.113, 0.069))
    rubber = material("Reifengummi", (0.021, 0.025, 0.026))
    steel = material("Graphitstahl", (0.088, 0.107, 0.109), 0.6, 0.18)
    glass = material("Rauchglas", (0.025, 0.089, 0.113), 0.35, 0.12)
    edge = material("Lampenglas", (0.84, 0.79, 0.55), 0.24)
    gold = material("Sicherheitsgelb", (0.92, 0.47, 0.085))
    tail = material("Rückleuchte", (0.55, 0.055, 0.022), 0.35)

    source = kit_import("Space Kit", "rover")
    for sx in (-1, 1):
        for sy in (-1, 1):
            name = "Kenney Rover · Reifen"
            tire = faces_from(source, name, lambda mat, verts: (
                all(sx * v.x >= 0.099 and sy * v.y >= 0.024 for v in verts) and
                (mat == "dark" or (mat == "metal" and all(sx * v.x > 0.149 for v in verts)))
            ), rubber)
            fit(tire, (sx * 1.12, sy * 1.83, 0.58), (0.49, 1.16, 1.16), rubber)
            cylinder("Radnabe", (sx * 1.36, sy * 1.83, 0.58), 0.274, 0.075, steel)
            cylinder("Nabenkappe", (sx * 1.40, sy * 1.83, 0.58), 0.13, 0.038, canopy)
    frame = faces_from(source, "Kenney Rover · Chassiseinsatz", lambda mat, _: (
        mat.startswith("metalDark")
    ), steel)
    fit(frame, (0, 0, 0.69), (1.84, 4.93, 0.35), steel)
    bpy.data.objects.remove(source, do_unlink=True)
    box("Längsrahmen", (0, 0, 0.71), (1.67, 5.6, 0.24), steel)

    body_sections("Motorhaube", [
        (-2.97, 0.98, 0.87, 1.40, 0.73),
        (-2.72, 0.96, 1.02, 1.63, 0.94),
        (-1.33, 0.93, 1.09, 1.78, 0.97),
    ], olive)
    body_sections("Hohe Transportkabine", [
        (-1.42, 0.93, 0.97, 1.82, 0.96),
        (-0.98, 0.94, 1.12, 2.60, 0.94),
        (1.89, 0.97, 1.12, 2.60, 0.94),
        (2.61, 1.02, 0.94, 2.40, 0.86),
    ], olive)
    body_sections("Abgesetztes Kabinendach", [
        (-1.03, 2.56, 0.94, 2.64, 0.89),
        (-0.89, 2.56, 0.95, 2.71, 0.9),
        (1.85, 2.56, 0.95, 2.71, 0.9),
        (2.5, 2.4, 0.86, 2.51, 0.81),
    ], canopy)
    box("Vorderer Stoßfänger", (0, -2.97, 0.87), (2.22, 0.31, 0.22), steel)
    box("Heckstoßfänger", (0, 2.64, 0.86), (2.08, 0.24, 0.19), steel)
    box("Kühlerblende", (0, -2.981, 1.25), (0.99, 0.038, 0.25), rubber)
    for z in (1.175, 1.22, 1.265, 1.31):
        box("Horizontale Blende", (0, -3.006, z), (0.88, 0.016, 0.018), steel)

    for side in (-1, 1):
        x = side * 0.64
        box("Scheinwerfer", (x, -2.978, 1.16), (0.30, 0.045, 0.17), edge)
        box("Seitenmarkierung", (side * 0.98, -2.75, 1.10), (0.032, 0.17, 0.08), gold)
        box("Rückleuchte", (side * 0.77, 2.619, 1.32), (0.23, 0.03, 0.15), tail)
        front_glass = [(side * u, y, z) for u, y, z in [
            (0.06, -1.384, 1.96), (0.79, -1.384, 1.96),
            (0.73, -1.106, 2.47), (0.06, -1.106, 2.47)
        ]]
        mesh("Geteilte Frontscheibe", front_glass, [(0, 1, 2, 3) if side == 1 else (3, 2, 1, 0)], glass)
        for i, y in enumerate((-0.57, 0.44, 1.43)):
            box("Seitenscheibe", (side * 1.006, y, 2.22), (0.035, 0.77, 0.35), glass)
            if i < 2:
                box("Türgriff", (side * 1.079, y + 0.29, 1.77), (0.046, 0.19, 0.06), steel)
            box("Farbfläche Kabine", (side * 1.097, y, 1.32), (0.038, 0.72, 0.22), earth)
        for y in (-1.83, 1.83):
            box("Kotflügelkante", (side * 1.12, y, 1.16), (0.42, 1.22, 0.16), steel)
        box("Seitentritt", (side * 1.14, 0.0, 0.83), (0.28, 1.69, 0.13), steel)
        box("Spiegelarm", (side * 1.095, -1.16, 2.20), (0.39, 0.045, 0.05), steel)
        box("Spiegel", (side * 1.28, -1.17, 2.24), (0.19, 0.11, 0.26), steel)

    box("Heckfenster", (0, 2.619, 1.98), (0.77, 0.034, 0.43), glass)
    box("Heckstauplatte", (0, 2.642, 1.43), (0.97, 0.11, 0.45), earth)
    box("Transportkennzahl", (0, -3.128, 0.865), (0.62, 0.026, 0.14), canopy)
    front_text("T 02", (0, -3.143, 0.861), 0.114, steel)
    detail = VehicleDetails()
    detail.wipers(.76,-1.402,1.946,-1.379,1.991,rubber)
    for side in (-1,1):
        for y in (-1.83,1.83):
            detail.wheel(side,side*1.12,y,.58,.58,.46,rubber,steel,canopy,casing=False)
            detail.box(rubber,(side*1.12,y+.60,.55),(.35,.046,.38))
        detail.box(glass,(side*1.28,-1.108,2.24),(.146,.017,.202))
        detail.rod(steel,(side*1.05,-1.05,1.99),(side*1.28,-1.17,2.24),.019)
        for y in (-.65,.64):
            detail.box(steel,(side*1.12,y,1.22),(.084,.095,.08))
            detail.rod(steel,(side*1.126,y,1.22),(side*1.126,y,1.53),.022)
        for y in (-.72,.06,.72):
            detail.box(canopy,(side*1.139,y,.900),(.205,.05,.019))
        detail.box(gold,(side*.856,2.626,1.32),(.057,.04,.099))
        for y in (-.82,.60):
            detail.box(steel,(side*.734,y,2.734),(.08,.095,.049))
        detail.rod(steel,(side*.734,-.82,2.757),(side*.734,.60,2.757),.026)
    for i in range(7):
        y=-2.25+i*.078
        detail.box(steel,(0,y,1.635+(y+2.72)*(.15/1.39)),(.77,.027,.023),.105)
    detail.tool(-.53,1.13,2.74,earth,steel,canopy)
    detail.box(steel,(0,2.679,1.46),(.70,.026,.056))
    detail.flush()


def maintenance_hall():
    wall = material("Warmer Beton", (0.43, 0.44, 0.38))
    pavement = material("Betonboden", (0.36, 0.374, 0.347))
    zinc = material("Zinkgrau", (0.19, 0.22, 0.232), 0.54, 0.16)
    shade = material("Dachschiefer", (0.096, 0.137, 0.16), 0.53, 0.18)
    dark = material("Graphit", (0.047, 0.073, 0.081))
    glass = material("Fensterglas", (0.057, 0.204, 0.217), 0.26, 0.28)
    paint = material("Fenstergrün", (0.223, 0.325, 0.307))
    amber = material("Verkehrsgelb", (0.90, 0.469, 0.08))
    porcelain = material("Beschriftung", (0.76, 0.78, 0.64))

    box("Fertigteilsockel", (0, 0, 0.12), (12.60, 10.35, 0.24), pavement)
    for i, x in enumerate((-2.78, 2.78), start=1):
        kit("Factory Kit", "structure-doorway-wide", f"Kenney Torportal {i}",
            (x, -4.56, 2.36), (5.37, 0.56, 4.42), zinc)
        box(f"Sturzverkleidung {i}", (x, -4.93, 4.25), (4.77, 0.17, 0.51), paint)
        front_text(f"{i:02}", (x, -5.025, 4.24), 0.31, porcelain)
        for offset in (-2.28, 2.28):
            post_x = x + offset
            box("Torschiene", (post_x, -4.83, 1.91), (0.12, 0.27, 3.34), zinc)
            box("Rammschutz", (post_x, -5.02, 0.64), (0.21, 0.20, 0.80), amber)
            for z in (0.49, 0.75):
                box("Warnstreifen", (post_x, -5.13, z), (0.22, 0.017, 0.09), dark)
    # The left bay remains visually open. The right one has visible shutter slats.
    box("Rolltorfläche", (2.78, -4.49, 1.91), (4.50, 0.13, 3.36), dark)
    for z in [0.34 + i * 0.194 for i in range(17)]:
        box("Rolltorlamelle", (2.78, -4.583, z), (4.36, 0.08, 0.165), shade if z < 0.6 else zinc)
    box("Torgriff", (2.78, -4.642, 0.77), (0.37, 0.07, 0.07), amber)

    for side in (-1, 1):
        x = side * 5.77
        box("Seitliche Betonfassade", (side * 5.937, 0, 2.36), (0.075, 9.21, 4.23), wall)
        for i, y in enumerate((-3.05, -0.02, 3.02)):
            kit("Factory Kit", "structure-wall", "Kenney Seitenwand",
                (x, y, 2.35), (3.08, 0.33, 4.26), wall, math.pi / 2)
            if i < 2:
                box("Fensterband", (side * 5.982, y, 3.21), (0.12, 2.39, 0.78), dark)
                for offset in (-0.79, 0, 0.79):
                    box("Oberlicht", (side * 6.054, y + offset, 3.21), (0.032, 0.70, 0.63), glass)
            box("Fassadenstütze", (side * 5.979, y + 1.48, 2.31), (0.16, 0.14, 4.15), zinc)
        box("Sockelverkleidung", (side * 5.978, 0, 0.58), (0.143, 9.25, 0.72), zinc)
        box("Fassadenabschluss", (side * 5.987, 0, 4.36), (0.135, 9.24, 0.17), zinc)
    for x in (-4.35, -1.45, 1.45, 4.35):
        kit("Factory Kit", "structure-wall", "Kenney Rückwand",
            (x, 4.5, 2.35), (2.93, 0.33, 4.26), wall)
    box("Mittlerer Torpfosten", (0, -4.63, 2.36), (0.54, 0.57, 4.20), wall)
    for x in (-5.95, 5.95):
        box("Außenstütze", (x, -4.59, 2.36), (0.75, 0.57, 4.20), wall)
    box("Fassadenband", (0, -4.62, 4.57), (12.43, 0.54, 0.45), shade)
    box("Hallenschild", (0, -4.912, 4.58), (4.24, 0.055, 0.32), dark)
    front_text("FAHRZEUGWARTUNG", (0, -4.943, 4.58), 0.215, porcelain)
    for y in (-3.59, -1.795, 0, 1.795, 3.59):
        kit("Modular Buildings", "roof-gable", "Kenney Giebeldachsegment",
            (0, y, 5.30), (12.63, 1.8, 1.32), shade)
    for y in (-4.495, 4.495):
        mesh("Giebelblende", [(-6.30, y, 4.64), (6.30, y, 4.64), (0, y, 5.96)],
             [(0, 1, 2) if y < 0 else (2, 1, 0)], zinc)
    box("Dachfirst", (0, 0, 5.969), (0.17, 9.32, 0.08), zinc)
    for side in (-1, 1):
        box("Dachrinne", (side * 6.28, 0, 4.67), (0.13, 9.28, 0.13), zinc)
    for x in (-1.95, -3.57):
        box("Fahrspurmarkierung", (x, -2.90, 0.25), (0.07, 4.51, 0.021), amber)
    box("Werkbank", (-4.56, 2.93, 1.01), (2.05, 0.63, 0.12), dark)
    for x in (-5.40, -3.73):
        box("Werkbankfuß", (x, 2.93, 0.56), (0.15, 0.52, 0.73), zinc)
    kit("Factory Kit", "box-wide", "Kenney Werkstattkiste",
        (-4.61, 2.95, 1.185), (0.69, 0.45, 0.24), amber)
    kit("City Kit - Industrial", "shipping-container-a", "Kenney Materialschrank",
        (-1.92, 3.86, 0.98), (1.24, 0.61, 1.47), paint)
    box("Leuchtstreifen in Einfahrt", (-2.78, -4.27, 3.68), (2.57, 0.15, 0.06), porcelain)


def point(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()


def preview(name, distance, target, floor_size):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 16
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 840
    scene.render.resolution_y = 630
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = str(HERE / (name + ".png"))
    scene.world.color = (0.37, 0.37, 0.37)
    scene.view_settings.view_transform = "AgX"
    stage = material("Studiohintergrund", (0.153, 0.192, 0.21))
    box("Studiofläche", (0, 0, -0.14), (floor_size, floor_size, 0.26), stage)
    bpy.ops.object.camera_add(location=(distance * 0.83, -distance, distance * 0.56))
    camera = bpy.context.object
    point(camera, target)
    camera.data.type = "ORTHO"
    camera.data.ortho_scale = distance * 0.81
    scene.camera = camera
    for at, power, size, color in [
        ((-distance * 0.43, -distance * 0.56, distance * 0.80), 14, 0.56, (1.0, 0.83, 0.65)),
        ((distance * 0.47, -distance * 0.14, distance * 0.61), 8, 0.66, (0.72, 0.84, 1.0)),
        ((-distance * 0.17, distance * 0.67, distance * 0.58), 17, 0.50, (0.87, 0.95, 1.0)),
    ]:
        bpy.ops.object.light_add(type="AREA", location=at)
        light = bpy.context.object
        light.data.energy = power * distance ** 2
        light.data.size = size * distance
        light.data.color = color
        point(light, target)
    bpy.ops.render.render(write_still=True)


def build(name, design, distance, target, floor_size):
    tick = time.perf_counter()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.world = bpy.data.worlds.new("Studio")
    design()
    objects = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
    triangles = sum(len(face.vertices) - 2 for obj in objects for face in obj.data.polygons)
    for obj in objects:
        obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=str(OUTPUT / (name + ".glb")), export_format="GLB", use_selection=True
    )
    print(f"STUDY {name}: {triangles} triangles, export {time.perf_counter() - tick:.2f}s", flush=True)
    preview(name, distance, target, floor_size)
    print(f"STUDY {name}: complete {time.perf_counter() - tick:.2f}s", flush=True)


OUTPUT.mkdir(parents=True, exist_ok=True)
build("geschuetzter-transport", transport, 8.8, (0, 0, 1.02), 150)
if "--vehicle-only" not in sys.argv:
    build("fahrzeugwartungshalle", maintenance_hall, 23, (0, 0, 2.35), 200)
