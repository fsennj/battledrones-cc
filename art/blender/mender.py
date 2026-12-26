"""Mender (hovering repair drone). See lib.py for how to run.

Mirrors models.ts `mender:` part for part: a low dodecagonal skirt, a hemisphere dome,
an amber repair cross on the dome (TS paints it GREEN with glow — lights become amber
in the GLB palette), a team-blue rotor ring at r 0.25, an amber torch emitter under the
belly and three rotor pods on the ring. The crossed rotor (TS rotorGeo(0.07)) exports
as a separate mesh named "rotor" that the game spins at the three pod anchors.

Detail pass: the cross sits on a stepped plinth with a team-colour disc so it reads
from above, the pods are layered, the emitter is a housed, recessed lamp, and the
hull carries folded side tools, heat-sink fins, recessed front optics and ring lamps.
"""
import sys, os, math
import bpy, bmesh
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
from lib import _finish  # `import *` skips underscore names

BLADE = 0x1A1C1F  # models.ts rotorGeo blade colour
GLASS = 0x245053  # recessed optic glass, as in armour.py

H = []
H.append(drum(0.19, 0.17, 0.08, 12, (0, 0, 0), GM_L, bevel=0.015))  # skirt puck

# dome: hemisphere (TS sphere w=10 h=5 phi=pi/2) sitting on the skirt
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.11, segments=10, ring_count=10)
d = bpy.context.object
bm = bmesh.new(); bm.from_mesh(d.data)
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -1e-6], context="VERTS")
bm.to_mesh(d.data); bm.free()
_finish(d, GM, (0, 0.03, 0), (0, 0, 0), 0)
H.append(d)

# Stepped plinth + team disc: the cross gets a flat seat instead of floating on the
# curved dome, and the blue disc makes the emblem read at 42px/tile from above.
H.append(drum(0.068, 0.06, 0.03, 12, (0, 0.135, 0), GM_D, bevel=0.005))
H.append(drum(0.06, 0.058, 0.012, 12, (0, 0.152, 0), T_MAIN, grade=0))
H.append(box((0.12, 0.014, 0.042), (0, 0.163, 0), AMBER, bevel=0, grade=0))  # repair cross
# cross arm along z, split beside the x-arm's footprint: same silhouette as TS's one box,
# but no coplanar overlapping top faces (they z-fight as a black diamond in the middle)
H.append(box((0.042, 0.014, 0.036), (0, 0.163, 0.042), AMBER, bevel=0, grade=0))
H.append(box((0.042, 0.014, 0.036), (0, 0.163, -0.042), AMBER, bevel=0, grade=0))

H.append(torus(0.25, 0.024, (0, 0, 0), T_MAIN, seg=20, rot=(math.pi / 2, 0, 0)))  # rotor ring

# Repair emitter: dark housing, lighter collar and a recessed amber lens underneath.
H.append(cyl(0.055, 0.058, 0.02, 12, (0, -0.045, 0), GM_D, bevel=0.004))
H.append(cyl(0.042, 0.048, 0.02, 10, (0, -0.062, 0), GM_L, bevel=0.004))
H.append(cyl(0.028, 0.034, 0.018, 10, (0, -0.078, 0), AMBER, grade=0))

for i in range(3):  # rotor pods on the ring at a = i*2pi/3 + pi/6, radius 0.25
    a = i / 3 * math.pi * 2 + math.pi / 6
    x, z = math.cos(a) * 0.25, math.sin(a) * 0.25
    H.append(cyl(0.038, 0.04, 0.014, 6, (x, 0.007, z), GM_D))               # foot collar
    H.append(cyl(0.028, 0.03, 0.03, 6, (x, 0.028, z), GM_L))                # pod body
    H.append(cyl(0.031, 0.031, 0.01, 6, (x, 0.018, z), T_MAIN, grade=0))    # team band
    H.append(cyl(0.018, 0.021, 0.012, 6, (x, 0.048, z), GM_D))              # top hub cap

for i in range(3):  # lamp holder + amber lamp on the ring, midway between pods
    a = i / 3 * math.pi * 2 + math.pi / 2
    x, z = math.cos(a) * 0.25, math.sin(a) * 0.25
    H.append(box((0.024, 0.014, 0.024), (x, 0.028, z), GM_D, bevel=0.003))
    H.append(light((x, 0.038, z), 0.02))

# Folded tool attachments, tucked against the skirt at 60 and 240 degrees: base plate,
# folded arm and tip all overlap, so the tool stays attached when nothing moves.
for a in (math.pi / 3, 4 * math.pi / 3):
    rot = (0, math.pi / 2 - a, 0)  # box length (z) turned radial
    H.append(box((0.04, 0.045, 0.055), (math.cos(a) * 0.185, 0.045, math.sin(a) * 0.185), GM_D, 0.005, rot=rot))
    H.append(box((0.02, 0.016, 0.075), (math.cos(a) * 0.21, 0.055, math.sin(a) * 0.21), GM_L, 0.004, rot=(0.18,) + rot[1:]))
    H.append(box((0.02, 0.02, 0.035), (math.cos(a) * 0.245, 0.06, math.sin(a) * 0.245), GM_D, 0.003, rot=(0.3,) + rot[1:]))

# Compact heat sinks on both flanks: a base plate with three thin fins, mirrored by pair_box.
H.extend(pair_box((0.02, 0.055, 0.075), (0.175, 0.045, 0), GM_D, bevel=0.005, rot=(0, math.pi / 2, 0)))
for fy in (0.03, 0.045, 0.06):
    H.extend(pair_box((0.035, 0.008, 0.065), (0.195, fy, 0), GM_L, bevel=0.002, rot=(0, math.pi / 2, 0)))

# Recessed front optics: dark frame, main lens set back behind the frame face,
# and two small glass dots inside the frame.
H.append(box((0.09, 0.032, 0.018), (0, 0.03, -0.178), GM_D, 0.003, rot=(-0.15, 0, 0)))
H.append(box((0.038, 0.016, 0.012), (0, 0.03, -0.176), GLASS, 0, grade=0))
for sx in (-1, 1):
    H.append(cyl(0.006, 0.006, 0.01, 6, (sx * 0.031, 0.03, -0.178), GLASS, rot=(math.pi / 2, 0, 0), grade=0))

hull = join(H, "hull")

# the rotor the game spins at the three pod anchors (TS rotorGeo(0.07), axis y)
R = [
    box((0.14, 0.008, 0.0126), (0, 0, 0), BLADE, bevel=0, grade=0),
    box((0.0126, 0.008, 0.14), (0, 0, 0), BLADE, bevel=0, grade=0),
    cyl(0.0154, 0.0154, 0.03, 6, (0, 0, 0), GM_L, grade=0),
]
rotor = join(R, "rotor")

export_and_preview(hull, None, "mender", ortho=0.95)
