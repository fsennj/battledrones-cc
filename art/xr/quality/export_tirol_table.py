"""Export city collections as WebXR GLBs. Optional city IDs follow Blender's --."""
import json
import struct
import sys
from collections import defaultdict
from pathlib import Path

import bpy

ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT.parents[2] / "public/assets/xr"
if not bpy.app.background:
    raise RuntimeError("Blender mit --background starten.")
bpy.ops.wm.open_mainfile(filepath=str(ROOT / "feinmodelle.blend"))


def export(city, filename):
    collection = bpy.data.collections[city]
    # Keep the bevel silhouettes. One segment is sufficient for these small parts.
    for obj in collection.objects:
        for modifier in obj.modifiers:
            if modifier.type == "BEVEL":
                modifier.segments = 1
    deps = bpy.context.evaluated_depsgraph_get()
    batches = defaultdict(dict)
    triangles = defaultdict(list)
    for obj in collection.objects:
        # The game supplies one continuous landscape and its own Inn surface.
        if obj.name.startswith(("Schnittkante", "Gelände", "Sockel ·", "Inn am Fuß", "Innbrücke")):
            continue
        # The atlas builds its station tracks on the continuous train alignments.
        if city == "Wörgl" and obj.name.startswith(("Schotterbett", "Schwelle", "Schiene", "Weiche")):
            continue
        landmark = obj.name.startswith(("Neuhof", "Fenster am Erker", "Prunkerker", "Brüstung", "Loggia"))
        if city == "Innsbruck" and not landmark:
            continue
        evaluated = obj.evaluated_get(deps)
        mesh = evaluated.to_mesh()
        mesh.calc_loop_triangles()
        matrix = obj.matrix_local
        normal_matrix = matrix.to_3x3().inverted().transposed()
        # The city map displays the Neuhof on its own urban lot.
        part = "Neuhof" if city == "Innsbruck" else "Quartier"
        for tri in mesh.loop_triangles:
            mat = mesh.materials[tri.material_index]
            if mat.name == "riverlight":
                continue
            car = None
            if city == "Wörgl" and obj.name.startswith("Regionalzug ·"):
                center = matrix @ tri.center
                # The running stock has a different display scale from the
                # buildings. Its wire and masts follow the runtime track profile.
                if center.z > .605 or (abs(center.x)>1.45 and center.y<.5):
                    continue
                if -.41 < center.y < .015 and center.z < .605 and abs(center.x)<1.27:
                    car = min(range(3),key=lambda i: abs(center.x-(-.59+.72*i)))
            surface = "Metall" if mat.name in ("silver","gold","brass","track","copper") else (
                "Glas und Wasser" if mat.name in ("glass","water","riverlight") else "Matt")
            key = (part if car is None else "Atlaswagen"+str(car), surface)
            rgb = tuple(round(255 * min(1, max(0, c))) for c in mat.diffuse_color[:3])
            for loop in tri.loops:
                vertex = mesh.vertices[mesh.loops[loop].vertex_index]
                x,y,z = matrix @ vertex.co
                if car is not None:
                    x, y, z = x-(-.59+.72*car), y+.20, z-.115
                nx,ny,nz = (normal_matrix @ mesh.corner_normals[loop].vector).normalized()
                entry = tuple(round(v,6) for v in (x,z,-y,nx,nz,-ny)) + rgb
                index = batches[key].setdefault(entry,len(batches[key]))
                triangles[key].append(index)
        evaluated.to_mesh_clear()

    binary = bytearray()
    views, accessors, meshes, nodes = [], [], [], []
    def accessor(rows, fmt, component, kind, target, **extra):
        binary.extend(b'\0' * (-len(binary) % 4))
        offset = len(binary)
        pack = struct.Struct("<"+fmt).pack
        for row in rows:
            binary.extend(pack(*row))
        views.append(dict(buffer=0,byteOffset=offset,byteLength=len(binary)-offset,target=target))
        accessors.append(dict(bufferView=len(views)-1,componentType=component,count=len(rows),type=kind,**extra))
        return len(accessors)-1

    materials = [dict(name=name,doubleSided=True,pbrMetallicRoughness=dict(
        metallicFactor=metal,roughnessFactor=rough)) for name,metal,rough in
        (("Matt",0,.78),("Metall",.35,.38),("Glas und Wasser",.12,.32))]
    for part in sorted({k[0] for k in batches}):
        primitives=[]
        for material_id,mat in enumerate(materials):
            key=(part,mat["name"])
            if key not in batches: continue
            vertices=list(batches[key])
            pos=[v[:3] for v in vertices]
            idx=triangles[key]
            primitives.append(dict(attributes=dict(
                POSITION=accessor(pos,"3f",5126,"VEC3",34962,min=list(map(min,zip(*pos))),max=list(map(max,zip(*pos)))),
                NORMAL=accessor([v[3:6] for v in vertices],"3f",5126,"VEC3",34962),
                COLOR_0=accessor([(*v[6:],255) for v in vertices],"4B",5121,"VEC4",34962,normalized=True)),
                indices=accessor([(i,) for i in idx],"H" if max(idx)<65536 else "I",
                                 5123 if max(idx)<65536 else 5125,"SCALAR",34963),material=material_id))
        nodes.append(dict(name=part,mesh=len(meshes)))
        if part.startswith("Atlaswagen"):
            nodes[-1]["translation"] = [-.59+.72*int(part[-1]),.115,.20]
        meshes.append(dict(name=part,primitives=primitives))
    binary.extend(b'\0' * (-len(binary) % 4))
    gltf=dict(asset=dict(version="2.0",generator="Battle Drones · Tirol"),scene=0,
              scenes=[dict(name=city,nodes=list(range(len(nodes))))],nodes=nodes,meshes=meshes,materials=materials,
              buffers=[dict(byteLength=len(binary))],bufferViews=views,accessors=accessors)
    header=json.dumps(gltf,separators=(",",":")).encode()
    header+=b' ' * (-len(header)%4)
    payload=struct.pack("<I4s",len(header),b"JSON")+header+struct.pack("<I4s",len(binary),b"BIN\0")+binary
    (OUTPUT/filename).write_bytes(struct.pack("<4sII",b"glTF",2,len(payload)+12)+payload)
    print(city,sum(map(len,triangles.values()))//3,"triangles,",len(batches),"primitives")


OUTPUT.mkdir(parents=True,exist_ok=True)
cities = {"innsbruck": "Innsbruck", "hall": "Hall in Tirol", "schwaz": "Schwaz",
          "woergl": "Wörgl", "kufstein": "Kufstein"}
for city_id in (sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else cities):
    export(cities[city_id], city_id+".glb")
