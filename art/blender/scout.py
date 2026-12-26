"""Scout (fast light recon drone on four ducted rotors). See lib.py for how to run."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib as a
from lib import *

# models.ts rearRing(t): halfway from T_DARK to T_MAIN (per channel, halves added)
REAR_RING = 0x2255C3
CYAN = 0x2BD9F2


def ellipsoid(r, scale, at, hex_, w=8, h=6):
    """models.ts sphere() with a non-uniform scale (game axes)."""
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=w, ring_count=h)
    o = bpy.context.object
    o.scale = (scale[0], scale[2], scale[1])
    bpy.ops.object.transform_apply(scale=True)
    return a._finish(o, hex_, at, (0, 0, 0), 0)


H = [
    ellipsoid(0.1, (1, 0.6, 1.3), (0, 0, 0), GM, w=8, h=6),                                     # hull pod
    sphere(0.038, (0, -0.01, -0.125), AMBER, w=6, h=4),                                         # amber eye
    box((0.03, 0.02, 0.4), (0, 0, 0), GM_D, 0, rot=(0, math.pi / 4, 0)),                        # crossed booms
    box((0.03, 0.02, 0.4), (0, 0, 0), GM_D, 0, rot=(0, -math.pi / 4, 0)),
    box((0.11, 0.025, 0.22), (0, -0.045, 0.01), GM_D, 0.008),                                  # lower keel / gimbal mount
    box((0.07, 0.03, 0.20), (0, 0.045, 0), GM_L, 0.008),                                        # upper spine
    box((0.072, 0.012, 0.16), (0, 0.06, 0), T_MAIN, 0.003),                                      # team spine stripe
    box((0.09, 0.035, 0.08), (0, -0.005, -0.135), GM_D, 0.008, taper=0.25),                     # nose taper
    box((0.07, 0.014, 0.006), (0, 0.01, -0.173), T_MAIN, 0.002),                                # nose team panel on front face
    box((0.09, 0.04, 0.06), (0, 0.01, 0.14), GM_D, 0.008),                                      # rear housing
    box((0.07, 0.014, 0.006), (0, 0.01, 0.172), T_DARK, 0.002),                                 # rear team panel on rear face
    sphere(0.022, (0, 0.065, 0.02), GM_D, w=8, h=6),                                            # sensor dome on hump
]
H += pair_box((0.035, 0.04, 0.12), (0.095, 0, 0.01), T_DARK, bevel=0.008)                      # side blisters
H += pair_box((0.012, 0.05, 0.09), (0.055, 0.055, 0.08), T_MAIN, bevel=0.004, rot=(0, 0.35, 0))  # dorsal team fins
H += pair_box((0.008, 0.045, 0.08), (0.085, -0.05, -0.02), T_DARK, bevel=0.003, rot=(0, -0.3, 0))  # belly fins
for s in (-1, 1):  # narrow side cooling intakes: dark recess with three slats
    H.append(box((0.012, 0.035, 0.09), (s * 0.115, -0.01, 0.02), TRACK, 0.002))
    for i in range(3):
        H.append(box((0.008, 0.006, 0.07), (s * 0.121, -0.02 + i * 0.01, 0.02), GM_L, 0))
for x, z in ((0.14, -0.14), (-0.14, -0.14), (0.14, 0.14), (-0.14, 0.14)):
    H.append(cyl(0.03, 0.03, 0.05, 8, (x, 0.005, z), GM))                                       # rotor pylons
    H.append(torus(0.085, 0.015, (x, 0.02, z), T_MAIN if z < 0 else REAR_RING,
                   seg=14, rot=(math.pi / 2, 0, 0)))                                            # duct rings
    H.append(torus(0.092, 0.007, (x, 0.035, z), GM_D, seg=10, rot=(math.pi / 2, 0, 0)))         # upper duct lip, clear of rotor
    H.append(box((0.018, 0.01, 0.13), (x * 0.55, -0.015, z * 0.55), GM_D, 0,
                 rot=(0, math.atan2(x, z), 0)))                                                 # pylon brace
H.append(box((0.08, 0.03, 0.09), (0, 0.055, 0.02), T_MAIN, 0.012))                              # sensor hump
# Suspended camera gimbal below the keel, clear of every duct and rotor.
H += pair_box((0.012, 0.06, 0.012), (0.038, -0.065, 0), GM_D, bevel=0.002)                      # hangers
H.append(box((0.09, 0.012, 0.02), (0, -0.093, 0), GM_L, 0.003))                                  # gimbal crossbar
H.append(tube(0.033, 0.07, 10, (0, -0.105, 0.005), GM_D))                                            # camera pod
H.append(torus(0.032, 0.008, (0, -0.105, 0.02), GM_L, seg=10))                                   # pod ring
H.append(torus(0.036, 0.005, (0, -0.105, 0.038), T_DARK, seg=10))                                # front pod ring
H.append(tube(0.02, 0.015, 8, (0, -0.105, -0.035), GM_L))                                         # rear motor cap
H.append(tube(0.02, 0.02, 10, (0, -0.105, 0.045), 0x0E1518, grade=0))                             # lens barrel
H.append(tube(0.012, 0.012, 10, (0, -0.105, 0.052), CYAN, grade=0))                               # cyan lens
H.append(sphere(0.0045, (-0.006, -0.099, 0.06), 0xE8F6FF, w=6, h=4))                                # lens glint
H += pair_box((0.012, 0.012, 0.02), (0.032, -0.105, 0), GM_L, bevel=0.002)                         # pod side bumps
# Lightweight antenna whip on the hull top, clear of the rear ducts.
H.append(cyl(0.002, 0.0025, 0.06, 6, (0.04, 0.075, 0.06), GM_D))
H.append(light((0.04, 0.107, 0.06), 0.012))
hull = join(H, "hull", ao=(-1.0, 0.0))  # partB has no ground occlusion: threshold below any vertex

# models.ts rotorGeo(0.075) as its own builder: no grade — the game spins it at the 4 pylons
R = [
    box((0.15, 0.008, 0.0135), (0, 0, 0), 0x1A1C1F, 0, grade=0),
    box((0.0135, 0.008, 0.15), (0, 0, 0), 0x1A1C1F, 0, grade=0),
    cyl(0.0165, 0.0165, 0.03, 6, (0, 0, 0), GM_L, grade=0),
]
R += pair_box((0.014, 0.009, 0.014), (0.068, 0, 0), T_MAIN, bevel=0, grade=0)                     # blade tip caps
R.append(box((0.014, 0.009, 0.014), (0, 0, 0.068), T_MAIN, 0, grade=0))
R.append(box((0.014, 0.009, 0.014), (0, 0, -0.068), T_MAIN, 0, grade=0))
join(R, "rotor")
export_and_preview(hull, None, "scout", ortho=1.2)
