"""Defence Turret (building, 1x1 tile). See lib.py for how to run.

Mirrors the procedural `turret` building in src/game/three/models.ts: a low octagonal
gunmount base plate — dark tapered drum, team ring, grey race drum — and a rotating head
(tapered gun housing with a team cap, twin barrels with muzzle brakes, team side pods and an
amber sight light). Authored at map scale (1 unit = 1 tile), ground at y = 0, centred: drawn
unscaled, exactly like the procedural model it replaces.

Armoured sentry detail: sloped concrete revetment plates with steel cap rails around the
base, a hex-bolted bearing flange on the race, angled turret cheek plates with team
inserts, a hinged ammunition box on the rear of the head, an angled optical targeting
prism above the amber sight, and a stepped steel jacket on each barrel. The twin barrels,
their fixed elevation (PITCH) and muzzle points are unchanged.

The head is emitted as node "turret", joined with a shift of def.mount [0, 0.255, 0], so its
mesh sits in head-local coordinates around the y pivot at the mount plane (models.ts builds the
head with partB() from y = 0, and the game rotates it yaw about that pivot and offsets it by
def.mount). The barrels carry a slight fixed elevation (PITCH) so the model reads as an aiming
gun; the game only yaws the head, so this is cosmetic.
"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
from building_detail import CONCRETE, RECESS, STEEL, export_building, rim

MOUNT = 0.255           # def.mount [0, 0.255, 0]: the head pivot plane
PITCH = 0.13            # slight cosmetic barrel elevation (the game yaws only)
LENS = 0x466B6B         # dark glass face of the targeting prism
OLIVE = 0x5C6247        # muted weathered olive paint for the shield and skirt blocks
WARM = 0x8F887A         # light warm grey paint for skirt lips and the sensor head

# --- hull: the octagonal base plate, ground at y = 0 (siteB in models.ts) ---
H = [
    octo(0.945, 0.945, 0.077, 0.035, (0, 0.0385, 0), GM_D),
    octo(0.903, 0.903, 0.03, 0.02, (0, 0.083, 0), CONCRETE),
    drum(0.411, 0.365, 0.118, 12, (0, 0.144, 0), GM_D, 0.016),
    cyl(0.375, 0.393, 0.064, 12, (0, 0.189, 0), T_MAIN),
    drum(0.344, 0.253, 0.05, 12, (0, 0.23, 0), STEEL, 0.01),
    rim(0.284, 0.315, 0.222, T_DARK, steps=24),
]
for a in (math.pi / 4, math.pi * 3 / 4, math.pi * 5 / 4, math.pi * 7 / 4):
    x, z = math.cos(a) * 0.418, math.sin(a) * 0.418
    H.append(cyl(0.041, 0.05, 0.035, 6, (x, 0.112, z), GM_L))
    H.append(light((x, 0.135, z), 0.027))
# Sloped revetment: cardinal plates lean outward at the bottom, tops tucked in, each
# capped by a steel rail. The plates sit on the octo slab edge, so they are attached.
H += [
    box((0.40, 0.10, 0.035), (0, 0.055, -0.455), CONCRETE, 0.008, rot=(0.42, 0, 0)),
    box((0.40, 0.10, 0.035), (0, 0.055, 0.455), CONCRETE, 0.008, rot=(-0.42, 0, 0)),
    box((0.035, 0.10, 0.40), (0.455, 0.055, 0), CONCRETE, 0.008, rot=(0, 0, 0.42)),
    box((0.035, 0.10, 0.40), (-0.455, 0.055, 0), CONCRETE, 0.008, rot=(0, 0, -0.42)),
    box((0.42, 0.018, 0.04), (0, 0.108, -0.427), STEEL, 0.005, rot=(0.42, 0, 0)),
    box((0.42, 0.018, 0.04), (0, 0.108, 0.427), STEEL, 0.005, rot=(-0.42, 0, 0)),
    box((0.04, 0.018, 0.42), (0.427, 0.108, 0), STEEL, 0.005, rot=(0, 0, 0.42)),
    box((0.04, 0.018, 0.42), (-0.427, 0.108, 0), STEEL, 0.005, rot=(0, 0, -0.42)),
]
# Segmented skirt between the revetment plates.
for a in (math.pi / 4, math.pi * 3 / 4, math.pi * 5 / 4, math.pi * 7 / 4):
    ca, sa = math.cos(a), math.sin(a)
    rot = (0, math.pi / 2 - a, 0)  # box x along the face, box z pointing outward
    H.append(box((0.34, 0.135, 0.15), (ca * 0.42, 0.0675, sa * 0.42), OLIVE, 0.01, rot=rot))
    H.append(box((0.28, 0.02, 0.07), (ca * 0.47, 0.145, sa * 0.47), WARM, 0.008, rot=rot))
    H.append(box((0.16, 0.055, 0.012), (ca * 0.497 + sa * 0.085, 0.07, sa * 0.497 - ca * 0.085),
                 T_MAIN, 0.004, rot=rot))
    H.append(box((0.12, 0.04, 0.012), (ca * 0.497 - sa * 0.085, 0.07, sa * 0.497 + ca * 0.085),
                 RECESS, bevel=0, rot=rot))
join(H, "hull", ao=(0.3, 0.38))

# --- head: built at world height, joined shifted down to the pivot (partB in models.ts) ---
T = [
    cyl(0.225, 0.224, 0.035, 12, (0, MOUNT + 0.018, 0), RECESS),
    box((0.413, 0.17, 0.356), (0, MOUNT + 0.094, 0.026), GM, 0.025, taper=0.12),
    box((0.332, 0.039, 0.267), (0, MOUNT + 0.176, 0.03), T_MAIN, 0.012, taper=0.13),
    box((0.122, 0.026, 0.168), (0, MOUNT + 0.205, 0.05), T_DARK, 0.006),
    box((0.113, 0.062, 0.06), (0, MOUNT + 0.17, -0.127), RECESS, 0.007),
    box((0.069, 0.031, 0.012), (0, MOUNT + 0.18, -0.16), AMBER, bevel=0, grade=0),
]
# Hex bolts around the bearing flange, protruding from the sides of the
# rotating base race (outside the housing face, so they stay visible).
for s in (-1, 1):
    for z in (-0.09, -0.03, 0.03, 0.09):
        T.append(cyl(0.013, 0.013, 0.02, 6,
                     (s * 0.23, MOUNT + 0.018, z), STEEL, grade=0, rot=(0, 0, math.pi / 2)))
# Optical targeting prism on two struts above the amber sight; the angled face
# carries a dark lens, pitched forward like the original sight.
T += [
    box((0.11, 0.03, 0.08), (0, MOUNT + 0.205, -0.135), GM_D, 0.008),
    box((0.016, 0.05, 0.04), (-0.036, MOUNT + 0.22, -0.14), GM_D, 0.004, rot=(-0.30, 0, 0)),
    box((0.016, 0.05, 0.04), (0.036, MOUNT + 0.22, -0.14), GM_D, 0.004, rot=(-0.30, 0, 0)),
    box((0.08, 0.055, 0.055), (0, MOUNT + 0.245, -0.15), STEEL, 0.008, rot=(-0.45, 0, 0), taper=0.15),
    box((0.055, 0.028, 0.012), (0, MOUNT + 0.24, -0.172), LENS, bevel=0, grade=0, rot=(-0.45, 0, 0)),
]
# Ammunition box on the rear of the head: steel lid, team band and two latches.
T += [
    box((0.26, 0.13, 0.05), (0, MOUNT + 0.095, 0.215), GM_D, 0.012),
    box((0.28, 0.02, 0.06), (0, MOUNT + 0.165, 0.215), STEEL, 0.008),
    box((0.27, 0.025, 0.012), (0, MOUNT + 0.095, 0.242), T_MAIN, 0.004),
    box((0.04, 0.045, 0.012), (-0.08, MOUNT + 0.06, 0.244), RECESS, 0.003),
    box((0.04, 0.045, 0.012), (0.08, MOUNT + 0.06, 0.244), RECESS, 0.003),
]
for x in (-0.065, 0.065):
    trunnion = (x, MOUNT + 0.095, -0.1)  # where the barrel meets the housing
    T.append(barrel(trunnion, 0.027, 0.404, PITCH, BARREL, seg=8))
    T.append(tube(0.051, 0.115, 8, tip(trunnion, 0.061, PITCH), STEEL, rot=(PITCH, 0, 0)))
    T.append(tube(0.043, 0.049, 8, tip(trunnion, 0.165, PITCH), GM_D, rot=(PITCH, 0, 0)))
    # Stepped steel jacket: two sleeves stepping down from the root sleeve,
    # overlapping the existing collars so the jacket is one continuous sleeve.
    T.append(tube(0.046, 0.09, 8, tip(trunnion, 0.115, PITCH), STEEL, rot=(PITCH, 0, 0)))
    T.append(tube(0.039, 0.16, 8, tip(trunnion, 0.27, PITCH), GM_D, rot=(PITCH, 0, 0)))
    T.append(tube(0.041, 0.075, 8, tip(trunnion, 0.394, PITCH), GM_L, rot=(PITCH, 0, 0)))
    T.append(tube(0.023, 0.007, 8, tip(trunnion, 0.434, PITCH), RECESS, rot=(PITCH, 0, 0)))
# Turret cheek plates sweeping forward over the gun roots, with team inserts
# on their outer faces; the plates overlap the housing sides and side pods.
for s in (-1, 1):
    T.append(box((0.035, 0.14, 0.27), (s * 0.215, MOUNT + 0.10, -0.085), GM_D, 0.012, rot=(0, -s * 0.35, 0)))
    T.append(box((0.012, 0.07, 0.15), (s * 0.235, MOUNT + 0.105, -0.09), T_MAIN, 0.004, rot=(0, -s * 0.35, 0)))
T.extend(pair_box((0.058, 0.109, 0.258), (0.201, MOUNT + 0.093, 0.044), T_DARK, bevel=0.01))
T.extend(pair_box((0.036, 0.049, 0.142), (0.23, MOUNT + 0.104, 0.039), T_MAIN, bevel=0.005))
# Large olive gun shield on the front of the head, on two side supports outside the
# barrel sleeves. Its back overlaps the housing front, its face carries a blue team
# insert and an amber hazard strip, and it stops far short of the muzzle.
for s in (-1, 1):
    T.append(box((0.03, 0.16, 0.05), (s * 0.14, MOUNT + 0.11, -0.165), GM_D, 0.008, rot=(-0.30, 0, 0)))
T += [
    box((0.30, 0.18, 0.04), (0, MOUNT + 0.115, -0.17), OLIVE, 0.012, rot=(-0.30, 0, 0)),
    box((0.18, 0.07, 0.012), (0, MOUNT + 0.117, -0.198), T_MAIN, 0.004, rot=(-0.30, 0, 0)),
    box((0.22, 0.025, 0.012), (0, MOUNT + 0.036, -0.173), AMBER, bevel=0, grade=0, rot=(-0.30, 0, 0)),
]
# Asymmetric target sensor on the left only: a stalk rising from the housing side,
# an angled warm-grey head with a dark lens facing forward and an amber side eye,
# clear of both barrels and of the muzzle.
T += [
    box((0.045, 0.14, 0.045), (-0.19, MOUNT + 0.20, -0.13), GM_D, 0.008),
    box((0.11, 0.07, 0.09), (-0.19, MOUNT + 0.285, -0.15), WARM, 0.008, rot=(-0.45, 0, 0), taper=0.15),
    box((0.06, 0.03, 0.012), (-0.19, MOUNT + 0.258, -0.194), LENS, bevel=0, grade=0, rot=(-0.45, 0, 0)),
    box((0.012, 0.03, 0.05), (-0.251, MOUNT + 0.285, -0.15), AMBER, bevel=0, grade=0, rot=(-0.45, 0, 0)),
]
join(T, "turret", shift=(0, MOUNT, 0))

export_building("turret")
