"""Build the XR Wasp in a fresh Blender scene from Kenney's craft_speederA.glb.

Run with WASP_SOURCE and WASP_OUTPUT_ROOT set. The latter is the checkout
containing art/ and public/. This script replaces the open scene's objects.
"""

import math
import os
from pathlib import Path

import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree


def material(name, color, metallic, roughness, emission=0):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1)
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Emission Color"].default_value = (*color, 1)
    shader.inputs["Emission Strength"].default_value = emission
    return mat


def prism(name, outline, bottom, top, mat):
    count = len(outline)
    area = sum(x * outline[(i + 1) % count][1] - outline[(i + 1) % count][0] * y
               for i, (x, y) in enumerate(outline))
    if area < 0:
        outline.reverse()
    vertices = [(x, y, z) for z in (bottom, top) for x, y in outline]
    faces = [tuple(reversed(range(count))), tuple(range(count, 2 * count))]
    for i in range(count):
        j = (i + 1) % count
        faces.append((i, j, j + count, i + count))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    part = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(part)
    mesh.materials.append(mat)
    return part


def thruster(x, z, mat):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=8, radius=0.091, depth=0.075, location=(x, -0.988, z),
        rotation=(math.pi / 2, 0, 0),
    )
    core = bpy.context.object
    core.name = "Ion exhaust"
    core.data.materials.append(mat)
    return core


def tube(name, start, end, radius, mat, tip=None):
    start, end = Vector(start), Vector(end)
    axis = end - start
    bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=radius, radius2=radius if tip is None else tip,
                                    depth=axis.length, location=(start + end) * 0.5)
    obj = bpy.context.object
    obj.name = name
    obj.rotation_euler = axis.to_track_quat("Z", "Y").to_euler()
    obj.data.materials.append(mat)
    return obj


def add_surface_details(base, armor, carbon, ion):
    bpy.context.view_layer.update()
    verts, faces = [], []
    for obj in base:
        offset = len(verts)
        verts.extend(obj.matrix_world @ v.co for v in obj.data.vertices)
        faces.extend(tuple(offset + index for index in poly.vertices) for poly in obj.data.polygons)
    skin = BVHTree.FromPolygons(verts, faces)
    parts = []

    def surface(x, y):
        point, _, _, _ = skin.ray_cast(Vector((x, y, 2)), Vector((0, 0, -1)))
        if point is None:
            raise ValueError(f"No hull below detail at {x}, {y}")
        return point.z

    def bolt(name, x, y, radius=0.015, extra=0):
        z = surface(x, y) + extra
        parts.append(tube(name, (x, y, z), (x, y, z + .012), radius, armor))

    # The rim traces the existing canopy face. The split glazing keeps its original glow.
    corners = [(-.195,.045),(.195,.045),(.138,.626),(-.138,.626)]
    for a, b in zip(corners, corners[1:] + corners[:1]):
        parts.append(tube("Canopy gasket", (*a,.659), (*b,.659), .016, carbon))
    parts.append(tube("Canopy bow", (-.170,.315,.662), (.170,.315,.662), .012, carbon))
    for side in (-1, 1):
        parts.append(tube("Canopy latch", (side*.179,.185,.665), (side*.173,.241,.665), .010, armor))

        # Two separate access covers on each wing, with clear panel gaps.
        for x, y in [(.641,-.090),(.753,-.263)]:
            x *= side
            z = surface(x, y)
            plate = [(x+dx,y+dy) for dx,dy in [(-.056,-.041),(.042,-.041),(.057,-.022),
                                                 (.057,.034),(-.041,.041),(-.056,.025)]]
            parts.append(prism("Wing hatch gasket", plate.copy(), z, z+.010, carbon))
            cover = [(x+(px-x)*.83,y+(py-y)*.78) for px,py in plate]
            parts.append(prism("Wing hatch", cover, z+.010, z+.018, armor))
            bolt("Wing hatch latch", x, y-.024, .008, .017)

        # These panels sit on the flat top of the new engine nacelles.
        dx=side*.85
        coaming=[(dx-.10,-.885),(dx+.10,-.885),(dx+.10,-.536),(dx+.069,-.489),
                 (dx-.077,-.489),(dx-.10,-.520)]
        parts.append(prism("Nacelle vent surround", coaming, .385,.406,armor))
        parts.append(prism("Nacelle vent well", [(dx-.078,-.862),(dx+.078,-.862),
                                                (dx+.078,-.532),(dx-.078,-.532)],.405,.412,carbon))
        for i in range(6):
            y = -.829 + i*.054
            parts.append(prism("Cooling louvre", [(dx-.072,y-.010),(dx+.072,y-.010),
                                                  (dx+.068,y+.012),(dx-.068,y+.012)], .411,.428,armor))
        # Shrouds and concentric rear faces keep the emitter glow within each outlet.
        for rad, front, back, mat in [(.118,-.952,-.984,armor),(.109,-.984,-1.006,carbon),
                                      (.086,-1.006,-1.015,armor),(.073,-1.015,-1.021,ion),
                                      (.025,-1.021,-1.024,carbon)]:
            parts.append(tube("Exhaust shroud", (dx,front,.265),(dx,back,.265),rad,mat))
        for i in range(8):
            angle=i*math.tau/8
            x=dx+.091*math.cos(angle)
            z=.265+.091*math.sin(angle)
            parts.append(tube("Shroud fixing",(x,-1.006,z),(x,-1.015,z),.009,armor))

        # The maintenance handle follows the wing skin ahead of each nacelle.
        x = side*.69
        y0, y1 = -.26, -.14
        a, b = (x,y0,surface(x,y0)), (x,y1,surface(x,y1))
        top = min(.772,max(a[2],b[2])+.044)
        if top > max(a[2],b[2]):
            for pt in [a,b]:
                parts.append(tube("Handle foot",pt,(pt[0],pt[1],top),.012,carbon))
            parts.append(tube("Recessed service handle",(x,y0,top),(x,y1,top),.014,armor))
        for y in [.015, .115]:
            bolt("Shoulder fitting",side*.65,y,.015)

        x,y=side*1.07,-.50
        z=surface(x,y)
        parts.append(tube("Wing marker bezel",(x,y,z),(x,y,z+.018),.032,carbon))
        parts.append(tube("Wing marker lens",(x,y,z+.018),(x,y,z+.026),.023,ion))
    # A low swept aerial stays within the original 0.8-unit hull envelope.
    x,y=-.592,-.32
    foot=surface(x,y)
    parts.append(tube("Aerial socket",(x,y,foot),(x,y,foot+.035),.037,armor))
    parts.append(tube("Swept aerial",(x,y,foot+.033),(x,-.64,min(.775,foot+.26)),.019,carbon,.007))
    return parts


def build(source, root):
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    bpy.ops.import_scene.gltf(filepath=str(source))
    hull, = [obj for obj in bpy.context.selected_objects if obj.type == "MESH"]
    hull.name = "Kenney speeder hull"
    hull.location = (0, 0, 0)

    armor = material("Slate armor", (0.23, 0.29, 0.34), 0.5, 0.46)
    carbon = material("Carbon framing", (0.034, 0.046, 0.062), 0.23, 0.59)
    team = material("TeamPaint", (0.055, 0.52, 0.88), 0.2, 0.48)
    ion = material("Ion glass", (0.075, 0.74, 0.62), 0.13, 0.3, 0.42)
    palette = {"metal": armor, "metalRed": team, "dark": carbon, "metalDark": carbon}
    for slot in hull.material_slots:
        slot.material = palette[slot.material.name]

    parts = [hull, prism("Canopy", [(-0.20, 0.04), (0.20, 0.04), (0.14, 0.63),
                                   (-0.14, 0.63)], 0.54, 0.66, ion)]
    for side in (-1, 1):
        parts.append(prism("Swept wing", [(side * x, y) for x, y in
                                         [(0.49, 0.42), (0.98, 0.14), (1.24, -0.58),
                                          (1.05, -0.71), (0.54, -0.43)]], 0.19, 0.29, armor))
        parts.append(prism("Wing team marking", [(side * x, y) for x, y in
                                                 [(0.73, 0.21), (0.95, 0.09), (1.16, -0.53),
                                                  (1.03, -0.56)]], 0.29, 0.318, team))
        parts.append(prism("Engine nacelle", [(side * x, y) for x, y in
                                              [(0.71, -0.29), (0.99, -0.33), (1.02, -0.97),
                                               (0.68, -0.97)]], 0.14, 0.39, carbon))
        parts.append(thruster(side * 0.85, 0.265, ion))

    bounds = [obj.matrix_world @ Vector(corner) for obj in parts for corner in obj.bound_box]
    low = Vector(tuple(min(v[i] for v in bounds) for i in range(3)))
    high = Vector(tuple(max(v[i] for v in bounds) for i in range(3)))
    center = (low + high) * 0.5
    scale = 1.55 / max(high.x - low.x, high.y - low.y)
    # The XR table and scale viewer reuse the original Kenney pivot and outer envelope.
    parts.extend(add_surface_details(parts, armor, carbon, ion))
    for obj in parts:
        obj.location = (obj.location - center) * scale
        obj.scale *= scale
    bpy.context.view_layer.update()

    # Keep the individual editable pieces in Blender. Apply transforms and
    # join a temporary copy for one named glTF mesh with four materials.
    bpy.ops.object.select_all(action="DESELECT")
    for obj in parts:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = hull
    bpy.context.preferences.filepaths.save_version = 0
    blend = root / "art" / "xr" / "wasp.blend"
    glb = root / "public" / "assets" / "xr" / "wasp.glb"
    blend.parent.mkdir(parents=True, exist_ok=True)
    glb.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(blend), compress=True)
    bpy.ops.object.duplicate(linked=False)
    bpy.ops.object.join()
    wasp = bpy.context.object
    wasp.name = "Wasp"
    bpy.context.scene.cursor.location = (0, 0, 0)
    bpy.ops.object.origin_set(type="ORIGIN_CURSOR")
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    bpy.ops.export_scene.gltf(filepath=str(glb), export_format="GLB", use_selection=True)
    wasp.data.calc_loop_triangles()
    print(f"Wasp: {len(wasp.data.loop_triangles)} triangles, {len(wasp.data.materials)} materials, {glb.stat().st_size} bytes")


build(Path(os.environ["WASP_SOURCE"]), Path(os.environ["WASP_OUTPUT_ROOT"]))
