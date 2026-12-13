"""Export six fictional Kenney model-building sets in metres. Run in Blender background mode."""
from pathlib import Path
import json
import math
import os
import sys

import bpy
import bmesh
from mathutils import Matrix, Vector
sys.path.insert(0, str(Path(__file__).resolve().parent))
from vehicle_details import VehicleDetails

ROOT = Path(__file__).resolve().parents[3]
KITS = Path(os.environ.get("KENNEY_KITS", "M:/Entwicklung/XR/AssetBibliothek/Kenney/Einzelkits"))
OUTPUT = ROOT / "public/assets/xr/country-series"
countries = [
    ("AT", "Alpen", "Holzschalung", "gable", (0.33, .17, .085), (.18, .25, .23)),
    ("DE", "Mittelgebirge", "Zinkblech", "saw", (.22, .32, .30), (.23, .28, .31)),
    ("FR", "Voralpen", "Ockerputz", "hip", (.70, .47, .26), (.42, .16, .09)),
    ("GB", "Pennines", "Ziegelsockel", "gable", (.43, .19, .12), (.17, .20, .25)),
    ("PL", "Beskiden", "Holzlamellen", "steep", (.39, .25, .14), (.31, .16, .13)),
    ("US", "Rockies", "Profilblech", "shed", (.28, .38, .38), (.20, .25, .28)),
]
# name, identifier, kit body, physical width, depth, height (metres)
types = [
    ("Bauhof", "bauhof", "i", 31, 18, 7), ("Unterkunft", "unterkunft", "c", 26, 13, 9),
    ("Fahrzeughalle", "fahrzeughalle", "i", 34, 19, 6), ("Einsatzleitung", "einsatzleitung", "c", 19, 12, 9),
    ("Materiallager", "materiallager", "i", 23, 16, 6), ("Rettungswache", "rettungswache", "c", 19, 13, 6.5),
    ("Pumpwerk", "pumpwerk", "i", 13, 10, 5), ("Bahnwerkstatt", "bahnwerkstatt", "i", 38, 15, 8),
    ("Werkstattwagen", "werkstattwagen", "v", 2.38, 6.3, 2.73), ("Pritschenwagen", "pritschenwagen", "v", 2.25, 5.75, 2.45)
]
industrial, commercial, space = "City Kit - Industrial", "City Kit - Commercial", "Space Kit"

def mat(name, rgb):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*rgb, 1)
    m.use_nodes = True
    shader=m.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value=(*rgb,1)
    shader.inputs['Roughness'].default_value=.78
    return m

def block(name, pos, dims, material):
    bpy.ops.mesh.primitive_cube_add(size=1, location=pos)
    o = bpy.context.object
    o.name = name
    o.dimensions = dims
    o.data.materials.append(material)
    return o

def source(kit, name, dims, center, only_material=None):
    path = next((KITS / kit / "Models").glob("*/" + name + ".glb"))
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(path))
    objects = [o for o in set(bpy.data.objects)-before if o.type == "MESH"]
    if only_material:
        for obj in objects:
            edit = bmesh.new()
            edit.from_mesh(obj.data)
            bmesh.ops.delete(edit, geom=[face for face in edit.faces
                             if obj.data.materials[face.material_index].name.split(".")[0] != only_material],
                             context="FACES")
            edit.to_mesh(obj.data)
            edit.free()
        bpy.context.view_layer.update()
    verts = [o.matrix_world @ Vector(p) for o in objects for p in o.bound_box]
    a, b = [Vector([reduce(p[i] for p in verts) for i in range(3)]) for reduce in (min, max)]
    scale = Matrix.Diagonal(Vector([*(dims[i]/max(.0001,b[i]-a[i]) for i in range(3)),1]))
    transform = Matrix.Translation(Vector(center)) @ scale @ Matrix.Translation(Vector((-(a.x+b.x)/2, -(a.y+b.y)/2, -a.z)))
    poses = [(obj, transform @ obj.matrix_world) for obj in objects]
    for obj, pose in poses:
        obj.parent = None
        obj.matrix_world = pose
    return kit + "/" + name + ".glb"

def roof(x, width, depth, eaves, style, material):
    ridge = min(width,depth) * {"gable":.23,"steep":.36,"shed":.14,"hip":.22,"saw":.21}[style]
    w,d=width/2+.32,depth/2+.38
    profile = [(-w,0),(0,ridge),(w,0)] if style!="shed" else [(-w,.12),(w,ridge)]
    if style=="saw":
        profile=[(-w,0),(-.12,ridge),(-.1,.08),(w,ridge)]
    vs=[(x+u,y,eaves+h) for y in (-d,d) for u,h in profile]
    n=len(profile)
    faces=[(i,i+1,n+i+1,n+i) for i in range(n-1)]
    if style!='hip':
        for j,y in enumerate((-d,d)):
            left=len(vs)
            vs.extend([(x+profile[0][0],y,eaves-.06),(x+profile[-1][0],y,eaves-.06)])
            face=[left,left+1,*reversed(range(j*n,(j+1)*n))]
            faces.append(face if j==0 else list(reversed(face)))
    if style=="hip":
        vs=[(x-w,-d,eaves),(x+w,-d,eaves),(x+w,d,eaves),(x-w,d,eaves),
            (x,-d*.52,eaves+ridge),(x,d*.52,eaves+ridge)]
        faces=[(0,1,4),(1,2,5,4),(2,3,5),(3,0,4,5)]
    mesh=bpy.data.meshes.new("Dachhaut")
    mesh.from_pydata(vs,[],faces)
    obj=bpy.data.objects.new("Werkstattdach",mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(material)
    mod=obj.modifiers.new("Traufkante","SOLIDIFY")
    mod.thickness=.14
    return ridge

def civic_building(key, w, d, h, ochre, tile):
    """Two wings and a recessed, weathered-in link, in Blender metres (street at +Y)."""
    rescue = key == "rettungswache"
    lodging = key == "unterkunft"
    cream = mat("Enduit calcaire", (.82, .70, .49))
    stone = mat("Pierre de soubassement", (.38, .33, .26))
    frame = mat("Menuiserie bleu pétrole", (.055, .13, .14))
    glass = mat("Vitrage", (.17, .34, .38))
    zinc = mat("Zinc patiné", (.23, .25, .24))
    slate = mat("Étanchéité", (.13, .15, .15))
    paint = mat("Signalétique ivoire", (.94, .87, .68))
    colour = mat("Couleur de service", (.47, .105, .055) if rescue else (.13, .24, .21))

    # One mesh per architectural element/material, including repeated window frames.
    batches = {}
    def part(label, material, points, polygons):
        vertices, faces = batches.setdefault((label, material), ([], []))
        start = len(vertices)
        vertices.extend(points)
        faces.extend(tuple(start+i for i in face) for face in polygons)

    def box(label, material, x, y, z, width, depth, height):
        part(label, material, ((x+u*width/2, y+v*depth/2, z+t*height/2)
             for t in (-1, 1) for v in (-1, 1) for u in (-1, 1)),
             ((0,2,3,1), (4,5,7,6), (0,1,5,4), (1,3,7,5), (3,2,6,7), (2,0,4,6)))

    def level_span(label, material, left, right, depth, bottom, top):
        box(label, material, (left+right)/2, 0, (bottom+top)/2, right-left, depth, top-bottom)

    def flat_roof(label, left, right, depth, top, finish):
        level_span(label, slate, left, right, depth, top-.18, top-.12)
        for side in (-1, 1):
            box("Attika", finish, (left+right)/2, side*(depth/2-.075), top-.085, right-left, .15, .17)
            box("Attikablech", zinc, (left+right)/2, side*(depth/2-.075), top+.012, right-left+.035, .195, .025)
        for edge in (left+.075, right-.075):
            box("Attika", finish, edge, 0, top-.085, .15, depth-.30, .17)
            box("Attikablech", zinc, edge, 0, top+.012, .195, depth-.15, .025)

    slope = math.tan(math.radians(21))
    def pitched_roof(label, left, right, depth, eaves, plaster):
        mid, half = (left+right)/2, (right-left)/2
        ridge = eaves+half*slope
        def extrusion(name, material, section, length):
            count = len(section)
            points = [(x, y, z) for y in (-length/2, length/2) for x,z in section]
            sides = [(i, (i+1)%count, (i+1)%count+count, i+count) for i in range(count)]
            part(name, material, points, [*sides, tuple(reversed(range(count))), tuple(range(count, 2*count))])
        extrusion("Putzgiebel", plaster, [(left,eaves), (mid,ridge), (right,eaves)], depth)
        edges = [(left-.28,eaves-.28*slope), (mid,ridge), (right+.28,eaves-.28*slope)]
        outer = [(x,z+.14) for x,z in edges]
        extrusion(label, tile, outer+list(reversed(edges)), depth+.64)
        box("Firstziegel", tile, mid, 0, ridge+.14, .20, depth+.68, .09)
        for x in (left-.28, right+.28):
            box("Dachrinnen", zinc, x, 0, eaves-.13, .12, depth+.59, .12)
        return ridge

    # u runs along the facade; all layers grow outwards from the supporting wall.
    def window(axis, plane, u, sill, width, height, shutters=False):
        sign = 1 if plane > 0 else -1
        def layer(label, material, along, z, breadth, thickness, rise, offset):
            normal = plane + sign*offset
            if axis == "Y":
                box(label, material, along, normal, z, breadth, thickness, rise)
            else:
                box(label, material, normal, along, z, thickness, breadth, rise)
        mid = sill + height/2
        layer("Fensterrahmen", frame, u, mid, width, .10, height, .035)
        layer("Fensterglas", glass, u, mid, width-.17, .035, height-.17, .096)
        layer("Fensterteilung", frame, u, mid, .075, .05, height-.10, .119)
        layer("Fensterbänke", stone, u, sill-.025, width+.18, .23, .095, .065)
        if shutters:
            for side in (-1, 1):
                layer("Klappläden", colour, u+side*(width/2+.23), mid, .37, .08, height, .05)

    def plaque(text, x, y, z, width):
        box("Emailschild", colour, x, y, z, width, .08, .49)
        font = bpy.data.curves.new("Beschriftung", "FONT")
        font.body, font.align_x, font.align_y, font.size = text, "CENTER", "CENTER", .34
        obj = bpy.data.objects.new(text, font)
        bpy.context.collection.objects.link(obj)
        obj.location = (x, y+.047, z)
        obj.rotation_euler = (math.pi/2, 0, math.pi)
        font.materials.append(paint)
        bpy.ops.object.select_all(action="DESELECT")
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.convert(target="MESH")

    left, joint = -w/2, w*.035
    wing_left, right = joint+1.95, w/2-.30
    wing_depth = d*(.84 if rescue else .78)
    wing_height = 3.90 if rescue else 3.60
    link_depth, link_top = wing_depth-2.4, 3.05
    wing_x = (wing_left+right)/2
    width = right-wing_left
    main_eaves = h-(joint-left)*slope/2 if lodging else h-.28

    level_span("Hauptbau", cream, left, joint, d, 0, main_eaves)
    level_span("Anbau", ochre, wing_left, right, wing_depth, 0, wing_height)
    level_span("Hauptsockel", stone, left-.06, joint+.06, d+.12, 0, .44)
    level_span("Anbausockel", stone, wing_left-.06, right+.06, wing_depth+.12, 0, .44)
    level_span("Verbindung", frame, joint-.14, wing_left+.14, link_depth, .06, link_top)
    level_span("Verbindungssockel", stone, joint-.14, wing_left+.14, link_depth+.12, 0, .44)
    level_span("Anschlussblech", zinc, joint-.16, wing_left+.16, link_depth+.36, link_top, link_top+.16)
    for side in (-1, 1):
        window("Y", side*link_depth/2, (joint+wing_left)/2, .52, wing_left-joint-.22, 2.27)

    if lodging:
        main_ridge = pitched_roof("Hauptdach", left, joint, d, main_eaves, cream)
        pitched_roof("Anbaudach", wing_left, right, wing_depth, wing_height, ochre)
        chimney_x = (left+joint)/2-1.9
        box("Kaminschaft", ochre, chimney_x, -d*.23, main_ridge-.05, .68, .82, 1.55)
        box("Kaminabdeckung", stone, chimney_x, -d*.23, main_ridge+.74, .83, .97, .12)
        for side in (-1, 1):
            window("Y", side*d/2, (left+joint)/2, main_eaves+.30, .96, .94)
    else:
        level_span("Attikagesims", stone, left-.13, joint+.13, d+.26, h-.37, h-.16)
        flat_roof("Hauptdach", left, joint, d, h, cream)
        flat_roof("Anbaudach", wing_left, right, wing_depth, wing_height+.14, ochre)
        for fraction in (.29, .63):
            x = left+(joint-left)*fraction
            box("Dachoberlichter", zinc, x, -d*.18, h-.04, 1.90, 1.24, .25)
            box("Oberlichtverglasung", glass, x, -d*.18, h+.10, 1.68, 1.02, .055)
            box("Oberlichtsprossen", zinc, x, -d*.18, h+.14, .065, 1.04, .05)
    for x in (wing_left, right):
        edge = x+(-.28 if x==wing_left else .28) if lodging else x
        for side in (-1, 1):
            y = side*(wing_depth/2-.23)
            box("Fallrohre", zinc, x, y, wing_height/2, .14, .13, wing_height)
            if lodging:
                box("Rinnenanschlüsse", zinc, (x+edge)/2, y, wing_height-.16, .36, .13, .13)

    storeys = 3 if key=="einsatzleitung" else 2
    floor_height = (main_eaves-.08)/storeys
    bays = 4 if lodging else 3
    spacing = (joint-left)/bays
    entry = left+spacing*(bays-.5)
    for side in (-1, 1):
        for floor in range(storeys):
            for bay in range(bays):
                if side==1 and floor==0 and bay==bays-1:
                    continue
                px = left+spacing*(bay+.5)
                balcony = lodging and bay==1 and floor==1
                window("Y", side*d/2, px, floor_height*floor+(.10 if balcony else .81),
                       1.30 if lodging else 1.70, 2.10 if balcony else 1.39, shutters=lodging)
                if balcony:
                    z = floor_height*floor+.08
                    front = side*(d/2+1.03)
                    box("Balkonplatte", stone, px, side*(d/2+.49), z-.09, 2.70, 1.10, .18)
                    box("Handlauf", frame, px, front, z+1.0, 2.60, .065, .07)
                    for post in range(9):
                        box("Balkongeländer", frame, px-1.26+.315*post, front, z+.50, .054, .054, 1.0)
                    for edge in (-1, 1):
                        x = px+edge*1.26
                        box("Handlauf", frame, x, side*(d/2+.515), z+1.0, .065, 1.03, .07)
                        for offset in (.18, .48, .78):
                            box("Balkongeländer", frame, x, side*(d/2+offset), z+.50, .054, .054, 1.0)
                if key=="einsatzleitung" and floor==storeys-1:
                    box("Fenstervordächer", zinc, px, side*(d/2+.19), floor_height*floor+2.25, 2.07, .45, .105)
        if side == -1 or not rescue:
            if key=="einsatzleitung":
                for offset in (-.255, 0, .255):
                    window("Y", side*wing_depth/2, wing_x+width*offset, .82, width*.235, 1.68)
            else:
                for offset in (-.245, .245):
                    window("Y", side*wing_depth/2, wing_x+width*offset, .91, min(width*.27,1.70), 1.43, shutters=lodging)
    for floor in range(storeys):
        for offset in (-.32, 0, .32):
            window("X", left, d*offset, .81+floor_height*floor, 1.50, 1.39, shutters=lodging)
    for offset in (-.30, 0, .30):
        window("X", right, wing_depth*offset, 1.06, 1.80 if rescue else 1.45, 1.26, shutters=lodging)
    # The main end overlooking the lower wing only has windows above its roof.
    for offset in (-.28, 0, .28):
        if rescue or lodging:
            window("X", joint, d*offset, main_eaves-1.58, 1.58, .81)
        else:
            window("X", joint, d*offset, .81+2*floor_height, 1.48, 1.39)

    street = d/2
    box("Eingangsportal", frame, entry, street+.07, 1.11, 1.72, .18, 2.22)
    for side in (-1, 1):
        box("Türverglasung", glass, entry+side*.385, street+.17, 1.39, .66, .045, 1.42)
        box("Türgriffe", paint, entry+side*.11, street+.21, 1.02, .045, .045, .37)
    box("Türschwelle", stone, entry, street+.32, .04, 1.93, .68, .08)
    canopy = source(commercial, "detail-overhang-wide", (2.65, 1.18, .18), (entry, street+.51, 2.38))
    plaque("SECOURS" if rescue else "RÉSIDENCE" if lodging else "ACCUEIL",
           entry, street+.07, 2.91, 2.19)
    if rescue:
        y = wing_depth/2
        box("Torlaibung", stone, wing_x, y+.065, 1.69, 3.86, .19, 3.38)
        box("Sektionaltor", colour, wing_x, y+.18, 1.56, 3.48, .075, 3.12)
        for z in (.55, 1.10, 1.65, 2.60):
            box("Torfugen", frame, wing_x, y+.224, z, 3.44, .025, .035)
        for dx in (-1.09, 0, 1.09):
            box("Torfenster", glass, wing_x+dx, y+.24, 2.13, .91, .048, .45)
        box("Torvorplatz", stone, wing_x, y+.58, .025, 3.87, 1.20, .05)
    for (label, material), (vertices, faces) in batches.items():
        mesh = bpy.data.meshes.new(label)
        mesh.from_pydata(vertices, [], faces)
        mesh.update()
        obj = bpy.data.objects.new(label, mesh)
        bpy.context.collection.objects.link(obj)
        mesh.materials.append(material)
    return [canopy]

def alpine_facade(key, w, d, wall, family, doors, frame, stone, glass):
    # The timber annex has its entrance at -Y and its exposed eave at +X.
    detail = VehicleDetails()
    x, width, street = w*.29, w*.42, -d*.44
    zinc = mat("Zinkrinne", (.30,.34,.33))
    edge = w*.50+.32
    detail.rod(zinc,(edge,street-.38,wall-.12),(edge,-street+.38,wall-.12),.095)
    detail.rod(zinc,(edge,-street-.28,wall-.12),(edge-.20,-street-.28,wall-.35),.072)
    detail.rod(zinc,(edge-.20,-street-.28,wall-.35),(edge-.20,-street-.28,.28),.072)
    for i in range(doors):
        px = x+width*((i+.5)/doors-.5)
        dw = min(width/doors*.8,3.7) if family=="i" else 1.2
        dh = min(wall-.25,4.2 if family=="i" else 2.2)
        for side in (-1,1):
            detail.box(stone,(px+side*(dw/2+.065),street-.09,dh/2),(.13,.18,dh))
        detail.box(stone,(px,street-.09,dh+.08),(dw+.26,.18,.16))
        if family=="i":
            for fraction in (.19,.38,.57,.91):
                detail.box(zinc,(px,street-.111,dh*fraction),(dw-.08,.025,.033))
            if key in ("bauhof","fahrzeughalle","bahnwerkstatt"):
                for side in (-1,1):
                    detail.rod(frame,(px+side*(dw/2+.18),street-.48,0),
                               (px+side*(dw/2+.18),street-.48,.88),.085)
        else:
            detail.box(glass,(px,street-.135,1.33),(.90,.045,.83))
            detail.box(zinc,(px+.40,street-.167,1.03),(.15,.06,.038))
            detail.box(stone,(px,street-.26,.055),(dw+.26,.50,.11))
    if key in ("einsatzleitung","unterkunft"):
        for offset in (-.29,0,.29):
            px=x+width*offset
            detail.box(frame,(px,street-.065,wall*.70),(1.62,.15,1.42))
            for side in (-1,1):
                detail.box(glass,(px+side*.37,street-.155,wall*.70),(.65,.032,1.16))
            detail.box(stone,(px,street-.17,wall*.70-.72),(1.73,.28,.09))
    detail.flush()


def zinc_facade(key, w, d, wall, family, doors, frame, stone, glass):
    detail = VehicleDetails()
    x, width, front = w*.29, w*.42, -d*.44
    zinc = mat("Gekantetes Zinkblech", (.48,.51,.50))
    for i in range(doors):
        centre = x + width*((i+.5)/doors-.5)
        dw = min(width/doors*.8,3.7) if family=="i" else 1.2
        dh = min(wall-.25,4.2 if family=="i" else 2.2)
        for side in (-1,1):
            detail.box(zinc,(centre+side*(dw/2+.06),front-.095,dh/2),(.12,.18,dh))
        detail.box(zinc,(centre,front-.15,dh+.10),(dw+.24,.33,.16))
        if family=="i":
            for band in (.16,.32,.48,.64,.90):
                detail.box(zinc,(centre,front-.12,dh*band),(dw-.13,.025,.035))
        else:
            detail.box(glass,(centre,front-.13,1.30),(.83,.049,.91))
    if family=="i":
        # Narrow roof lights face the high edge of both saw teeth.
        for offset in (-.10,.50):
            detail.box(glass,(x+width*offset,0,wall+width*.075),(.085,d*.76,width*.13))
        if key in ("bahnwerkstatt","fahrzeughalle"):
            for i in range(doors):
                centre = x+width*((i+.5)/doors-.5)
                for side in (-1,1):
                    if key=="bahnwerkstatt":
                        detail.box(frame,(centre+side*.717,front-1.22,.051),(.075,2.45,.10))
                    else:
                        detail.rod(zinc,(centre+side*2.01,front-.59,0),(centre+side*2.01,front-.59,1.04),.09)
        if key in ("materiallager","bauhof"):
            dx=x+width*.34
            detail.box(frame,(dx,front-.84,2.78),(width*.24,1.8,.16))
            detail.box(stone,(dx,front-.82,.23),(width*.26,1.79,.46))
        if key=="pumpwerk":
            for side in (-1,1):
                px=x+side*width*.29
                detail.rod(zinc,(px,front-.56,.16),(px,front-.56,1.36),.19)
                detail.rod(zinc,(px,front-.56,1.36),(px,front,1.36),.19)
    else:
        for i in (-1,0,1):
            px=x+width*i*.30
            detail.box(frame,(px,front-.07,wall*.70),(width*.23,.14,1.13))
            for side in (-1,1):
                detail.box(glass,(px+side*width*.054,front-.154,wall*.70),(width*.091,.033,.92))
        if key=="rettungswache":
            red=mat("Signalrot",(.68,.065,.046))
            detail.box(red,(x,front-.17,wall*.90),(width*.87,.16,.20))
        if key=="einsatzleitung":
            detail.rod(zinc,(w*.48,d*.34,0),(w*.48,d*.34,wall+1.62),.064)
    detail.flush()


def fleet_vehicle(key,w,d,h,accent,iron,glass,amber,tilted_cab=False):
    detail = VehicleDetails()
    rubber = mat("Profilgummi", (.035,.039,.042))
    steel = mat("Verzinkter Stahl", (.31,.34,.32))
    lens = mat("Scheinwerfer", (.81,.82,.69))
    red = mat("Rückleuchten", (.54,.07,.04))
    wheel_r = min(w*.224,h*.208)
    front = -d*.436
    screen_face = -d*.432-.035/2
    screen_sill = h*(.61-.24/2)
    if not tilted_cab:
        detail.wipers(w*.37, screen_face-.005, screen_sill-.016, screen_face-.012, screen_sill+.032, rubber)
    detail.box(rubber,(0,front,h*.374),(w*.59,.088,h*.145))
    for i in range(4):
        detail.box(steel,(0,front-.051,h*(.324+i*.032)),(w*.54,.026,.025))
    detail.box(iron,(0,-d*.488,h*.264),(w*.965,d*.024,.16))
    detail.box(iron,(0,d*.488,h*.311),(w*.928,d*.024,.14))
    for side in [-1,1]:
        detail.mirror(side,(side*w*.452,-d*.37,h*.63),(side*w*.506,-d*.39,h*.69),iron,glass)
        detail.box(rubber,(side*w*.36,front,h*.394),(w*.166,.104,.197))
        detail.box(lens,(side*w*.348,front-.058,h*.394),(w*.113,.022,.132))
        detail.box(amber,(side*w*.417,front-.059,h*.401),(.053,.023,.103))
        detail.box(iron,(side*w*.454,-d*.196,h*.495),(.047,.172,.049))
        for end in (-1,1):
            detail.box(iron,(side*w*.286,end*d*.45,h*(.264 if end<0 else .311)),(.12,d*.082,.12))
        for axle in (-.294,.31):
            wheel_y=d*axle
            x=side*w*.409
            detail.wheel(side,x,wheel_y,wheel_r,wheel_r,w*.169,rubber,steel,iron)
            for end in [-1,1]:
                detail.box(iron,(x,wheel_y+end*wheel_r*.63,wheel_r*1.83),
                           (w*.19,wheel_r*.88,.079),-end*.50)
            detail.box(rubber,(x,wheel_y+wheel_r*1.024,wheel_r*.85),(w*.17,.043,wheel_r*.64))
        if key == "werkstattwagen":
            for j in range(3):
                y=d*(j*.17)
                for rib in range(6):
                    detail.box(steel,(side*w*.493,y,h*(.465+rib*.047)),(.027,d*.132,.027))
                detail.box(iron,(side*w*.505,y,h*.505),(.028,.223,.059))
            for y in [-d*.10,d*.415]:
                detail.box(steel,(side*w*.465,y,h*.916),(.081,.087,h*.115))
        else:
            for y in [-d*.10,d*.064,d*.23,d*.415]:
                detail.box(iron,(side*w*.492,y,h*.525),(.055,.067,h*.232))
                detail.box(steel,(side*w*.500,y,h*.428),(.059,.133,.065))
            detail.box(iron,(side*w*.33,d*.045,h*.492),(w*.18,d*.15,h*.15))
            detail.box(steel,(side*w*.33,d*.045,h*.567),(w*.19,d*.16,.037))
        detail.box(red,(side*w*.321,d*.462,h*.39),(.154,.045,.089))
        detail.box(amber,(side*w*.373,d*.462,h*.39),(.057,.046,.088))
    if key == "werkstattwagen":
        detail.box(iron,(0,d*.46,h*.635),(w*.81,.067,h*.64))
        for side in [-1,1]:
            detail.box(accent,(side*w*.20,d*.46+.041,h*.633),(w*.385,.035,h*.6))
            detail.rod(steel,(side*w*.20,d*.46+.077,h*.414),(side*w*.20,d*.46+.077,h*.86),.027)
    else:
        detail.box(accent,(0,d*.455,h*.52),(w*.94,.076,h*.23))
        for x in [-.34,.34]:
            detail.box(steel,(x*w,d*.455+.045,h*.445),(.16,.05,.073))
    detail.flush()


rows=[]
selected = {s.strip() for s in os.environ.get("KENNEY_MODELS", "").split(",") if s.strip()}
catalog = ROOT/"src/catalog/country-series.json"
known = {code.lower()+"-"+key for code, *_ in countries for _, key, *_ in types}
if selected-known:
    raise ValueError(f"Unknown model IDs: {sorted(selected-known)}")
previous = json.loads(catalog.read_text(encoding="utf-8")) if selected else []
if selected and {row["id"] for row in previous} != known:
    raise ValueError("A complete catalog is required for a partial export")
for c,(code,region,finish,style,tint,top) in enumerate(countries):
    for i,(name,key,family,w,d,h) in enumerate(types):
        slug=code.lower()+"-"+key
        if selected and slug not in selected:
            continue
        bpy.ops.wm.read_factory_settings(use_empty=True)
        accent=mat(finish,tint)
        iron=mat("Dach und Beschläge",top)
        glass=mat("Fensterglas",(.12,.24,.28))
        stone=mat("Sockel",(.44,.43,.39))
        amber=mat("Signalgelb",(.82,.47,.06))
        sources=[]
        if family=="v":
            sources.append(source(space,"rover",(w*.66,d*.84,h*.18),(0,0,h*.16),only_material="metalDark"))
            cab_finish=mat("Ivory fleet cab",(.68,.69,.62)) if code=="GB" else accent
            block("Fahrerhaus",(0,-d*.29,h*.51),(w*.9,d*.28,h*.61),cab_finish)
            block("Windschutzscheibe",(0,-d*.432,h*.61),(w*.76,.035,h*.24),glass)
            block("Kabinenhaube",(0,-d*.29,h*.82),(w*.93,d*.30,.10),cab_finish if code=="GB" else iron)
            for side in [-1,1]:
                block("Seitenscheibe",(side*w*.453,-d*.29,h*.61),(.035,d*.20,h*.23),glass)
                block("Trittstufe",(side*w*.46,-d*.25,h*.28),(.17,d*.33,.10),stone)
            if key=="werkstattwagen":
                block("Werkstattkoffer",(0,d*.16,h*.62),(w*.96,d*.60,h*.76),accent)
                for side in [-1,1]:
                    for j in range(3):
                        block("Gerätefach",(side*w*.483,d*(.00+j*.17),h*.59),(.025,d*.15,h*.42),iron)
            else:
                block("Ladeboden",(0,d*.16,h*.41),(w*.98,d*.60,.13),stone)
                for side in [-1,1]:
                    block("Bordwand",(side*w*.47,d*.16,h*.52),(.10,d*.60,h*.23),accent)
                sources.append(source("Factory Kit","box-wide",(w*.68,d*.20,h*.28),(0,d*.29,h*.45)))
            if code in ("AT","PL"):
                for j in [-1,1]:
                    block("Dachreling",(j*w*.34,-d*.29,h*.87),(.06,d*.28,.08),iron)
                for j in [-1,0,1]:
                    block("Querträger",(0,-d*.29+j*d*.10,h*.88),(w*.72,.07,.06),stone)
            elif code in ("DE","FR"):
                block("Werkzeugkiste",(w*.31,d*.33,h*(.99 if key=="werkstattwagen" else .55)),(w*.28,d*.23,.22),iron)
            block("Kennleuchte",(-w*.22,-d*.29,h*.88),(.22,.21,.15),amber)
            fleet_vehicle(key,w,d,h,accent,iron,glass,amber,tilted_cab=code=="GB")
            if code=="GB":
                from grossbritannien.pennines import cab_details
                cab_details(key,w,d,h,mat)
        elif code=="GB":
            from grossbritannien.pennines import building
            sources=building(key,w,d,h,mat,source,accent)
        elif code == "PL":
            from polen.country_series_buildings import build_polish_civic
            sources = build_polish_civic(key, w, d, h, mat, source, accent)
        elif code=="FR" and key in ("rettungswache", "einsatzleitung", "unterkunft"):
            sources = civic_building(key, w, d, h, accent, iron)
        else:
            # The original kit wing keeps its facade articulation and palette texture.
            kit=industrial if family=="i" else commercial
            letter=chr(97+((i*3+c*5)%(17 if family=="i" else 14)))
            sources.append(source(kit,"building-"+letter,(w*.58,d,h),(-w*.21,0,0)))
            hw=w*.42
            x=w*.29
            wall=h*(.73+.03*(c%3))
            block("Seitentrakt",(x,0,wall/2),(hw,d*.88,wall),accent)
            block("Steinsockel",(x,0,.23),(hw+.10,d*.88+.10,.46),stone)
            roof(x,hw,d*.88,wall,style,iron)
            if finish in ("Holzschalung","Holzlamellen"):
                for j in range(max(3,int(d*.88/.72))):
                    block("Deckleiste",(w*.5+.035,-d*.42+j*.72,wall*.5),(.07,.07,wall-.12),accent)
            elif code in ("US","DE"):
                for j in range(5):
                    block("Rahmenprofil",(w*.5+.06,d*(j-2)*.20,wall*.5),(.16,.14,wall),iron)
            elif code=="GB":
                for j in range(3):
                    block("Gesims",(x,0,.38+j*.25),(hw+.15,d*.88+.15,.085),stone)
            doors=2 if key in ("bauhof","fahrzeughalle","bahnwerkstatt") else 1
            for j in range(doors):
                px=x+hw*((j+.5)/doors-.5)
                dw=min(hw/doors*.8,3.7) if family=="i" else 1.2
                dh=min(wall-.25,4.2 if family=="i" else 2.2)
                block("Tor" if family=="i" else "Eingang",(px,-d*.44-.04,dh/2),(dw,.12,dh),iron)
                block("Oberlicht",(px,-d*.44-.12,dh*.77),(dw*.78,.06,.45),glass)
            for j in range(4):
                block("Fensterband",(w*.50+.04,d*(j-1.5)*.17,wall*.62),(.10,d*.125,.98),glass)
            if code=="AT":
                alpine_facade(key,w,d,wall,family,doors,iron,stone,glass)
            elif code=="DE":
                zinc_facade(key,w,d,wall,family,doors,iron,stone,glass)
            if key in ("bauhof","materiallager","bahnwerkstatt"):
                accessory={"bauhof":"shipping-container-a","materiallager":"shipping-container-b","bahnwerkstatt":"shipping-container-c"}[key]
                sources.append(source(industrial,accessory,(5.95,2.42,2.58),(-w*.23,d*.5+1.45,0)))
            if key=="pumpwerk":
                sources.append(source(industrial,"detail-tank",(3.6,3.6,5.3),(-w*.27,d*.5+2.1,0)))
            if key in ("rettungswache","einsatzleitung","unterkunft"):
                sources.append(source(commercial,"detail-overhang-wide",(hw*.75,1.9,.23),(x,-d*.44-.8,2.5)))
            if key=="fahrzeughalle":
                sources.append(source(industrial,"solar-panel-landscape-group",(w*.32,d*.37,.8),(-w*.2,0,h)))
        if code == "FR":
            from frankreich.serienabschluss import refine
            refine(key, w, d, h, mat)
        bpy.context.view_layer.update()
        verts=[o.matrix_world @ Vector(p) for o in bpy.context.scene.objects if o.type=="MESH" for p in o.bound_box]
        extent=[round(max(p[j] for p in verts)-min(p[j] for p in verts),2) for j in range(3)]
        file="country-series/"+code.lower()+"/"+key+".glb"
        out=ROOT/"public/assets/xr"/file
        out.parent.mkdir(parents=True,exist_ok=True)
        bpy.ops.export_scene.gltf(filepath=str(out),export_format="GLB",export_apply=True,export_animations=False,export_cameras=False,export_lights=False)
        rows.append(dict(id=slug,name=region+" · "+name,country=code,category="Fahrzeuge" if family=="v" else "Gebäude",
                         file=file,dimensions=extent,sources=sources,finish=finish))
if selected:
    replacements = {row["id"]: row for row in rows}
    current = json.loads(catalog.read_text(encoding="utf-8"))
    rows = [replacements.get(row["id"], row) for row in current]
catalog.write_text(json.dumps(rows,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
