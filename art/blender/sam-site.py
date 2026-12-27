"""SAM site (surface-to-air missile site building, 1 tile). See lib.py for how to run.

Mirrors the procedural "sam-site" in src/game/three/models.ts shape for shape: a tapered
gunmetal pad with four team-corner pads and team side strips (hull), and on the yaw pivot an
octagonal turntable with elevation brackets, a pitched launcher body with team side rails and
a team top plate, and six pitched missile tubes with red nose cones (turret). Authored at map
scale (1 unit = 1 tile), ground at y = 0, centred.

Node split matches the loader: "hull" in map space, "turret" authored LOCAL to the game yaw
pivot at mount = [0, 0.18, 0] (models.ts keeps its procedural mount), so the turret numbers
here are exactly the turret numbers in the TS builder.
"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
from building_detail import CONCRETE, HAZ, RECESS, STEEL, beam, export_building, threshold

WHITE = 0xD6DBE1     # models.ts WHITE (missile tubes)
NOSE = 0xC8402E      # models.ts nose-cone red
OLIVE = 0x6E7152     # muted weathered olive armour
WARM = 0xA39E92      # light warm gray electronics housing

PITCH = 0.34         # launcher elevation, same as the TS builder

# ---------------------------------------------------------------- hull ----
H = []
H.append(octo(0.945, 0.945, 0.13, 0.045, (0, 0.065, 0), GM_D))
H.append(octo(0.879, 0.879, 0.039, 0.025, (0, 0.147, 0), CONCRETE))
for x in (-0.277, 0.277):                                                          # corner team pads
    for z in (-0.277, 0.277):
        H.append(octo(0.153, 0.153, 0.047, 0.11, (x, 0.18, z), T_MAIN))
        H.append(light((x, 0.205, z), 0.03))
H.extend(pair_box((0.03, 0.05, 0.41), (0.435, 0.105, 0), T_DARK, bevel=0.006))
# Reinforced pad cheeks on the flat side faces, and hazard faces front/rear.
H.extend(pair_box((0.02, 0.09, 0.16), (0.474, 0.065, -0.13), GM_D, bevel=0.006))
H.extend(pair_box((0.02, 0.09, 0.16), (0.474, 0.065, 0.13), GM_D, bevel=0.006))
H.extend(pair_box((0.12, 0.07, 0.014), (0.12, 0.065, -0.474), HAZ, bevel=0.003))
H.extend(pair_box((0.12, 0.07, 0.014), (0.12, 0.065, 0.474), HAZ, bevel=0.003))
# Service rail on the upper deck, clear of the turntable and the front threshold.
for s in (-1, 1):
    for z in (-0.22, 0.0, 0.22):
        H.append(box((0.018, 0.085, 0.018), (s * 0.36, 0.209, z), GM_D, 0.003))
H.extend(pair_box((0.018, 0.018, 0.5), (0.36, 0.252, 0), GM_D, bevel=0.003))
H.extend(pair_box((0.014, 0.014, 0.5), (0.36, 0.212, 0), GM_L, bevel=0.003))
# Ground power connection on the rear deck: junction box, conduit to the
# turntable (stopped short of the rotating drum) and a cable clip.
H.append(box((0.20, 0.075, 0.07), (0, 0.205, -0.36), GM_D, 0.008))
H.extend(pair_box((0.012, 0.04, 0.05), (0.104, 0.205, -0.36), HAZ, bevel=0.002))
H.append(light((0.07, 0.249, -0.36), 0.025))
H.append(box((0.05, 0.018, 0.1), (0, 0.176, -0.28), GM_D, 0.004))  # deck cable trough
H.append(box((0.07, 0.014, 0.03), (0, 0.173, -0.30), GM_L, 0.003))
H.extend(threshold(0, 0.179, 0.365, 0.45, 0.074, 4))
join(H, "hull", ao=(0.3, 0.38))

# -------------------------------------------------------------- turret ----
# local to the yaw pivot (0, 0.18, 0): identical coordinates to the TS turret block
T = []
T.append(drum(0.252, 0.216, 0.069, 12, (0, 0.035, 0), GM, 0.013))
T.append(cyl(0.21, 0.22, 0.018, 12, (0, 0.065, 0), STEEL))
# Reinforced turntable rims: a foot ring on the drum base and a cap ring above it.
T.append(drum(0.262, 0.262, 0.02, 12, (0, 0.02, 0), GM_D, 0.006))
T.append(drum(0.228, 0.228, 0.014, 12, (0, 0.072, 0), GM_L, 0.004))
T.extend(pair_box((0.057, 0.22, 0.148), (0.213, 0.171, 0.043), GM_D, bevel=0.008))
for x in (-0.245, 0.245):
    T.append(cyl(0.066, 0.066, 0.02, 10, (x, 0.216, 0.046), STEEL, rot=(0, 0, math.pi / 2)))
    T.append(cyl(0.041, 0.041, 0.023, 10, (x * 1.04, 0.216, 0.046), T_DARK, rot=(0, 0, math.pi / 2)))
# Hydraulic lifts, one per side, from the elevation bracket to the launcher
# side: a gunmetal housing, a steel piston rod and a boss at each end.
# All parts are turret-local, so the lifts move with the launcher.
for s in (-1, 1):
    a = (s * 0.25, 0.09, 0.12)
    b = (s * 0.16, 0.24, -0.06)
    mid = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)
    top = tuple(a[i] + 0.85 * (b[i] - a[i]) for i in range(3))
    T.append(beam(a, mid, 0.034, 0.034, GM_D))
    T.append(beam(mid, b, 0.017, 0.017, STEEL))
    T.append(cyl(0.026, 0.026, 0.028, 8, a, GM_L, rot=(0, 0, math.pi / 2)))
    T.append(cyl(0.022, 0.022, 0.03, 8, top, GM_D, rot=(0, 0, math.pi / 2)))
T.append(box((0.352, 0.192, 0.31), (0, 0.258, 0.06), GM_D, 0.02, rot=(PITCH, 0, 0)))
T.extend(pair_box((0.026, 0.113, 0.37), (0.184, 0.275, -0.016), T_MAIN, bevel=0.004, rot=(PITCH, 0, 0)))
T.append(box((0.317, 0.028, 0.234), (0, 0.36, 0.04), T_MAIN, 0.005, rot=(PITCH, 0, 0)))
T.append(box((0.277, 0.026, 0.043), (0, 0.393, -0.046), RECESS, 0.004, rot=(PITCH, 0, 0)))
T.append(box((0.22, 0.01, 0.09), (0, 0.379, 0.046), HAZ, 0.003, rot=(PITCH, 0, 0)))
T.append(light((0, 0.418, -0.043), 0.032))
# Divider bar across the launcher front, in the gap between the two missile rows.
T.append(box((0.32, 0.018, 0.024), (0, 0.33, -0.084), GM_D, 0.004, rot=(PITCH, 0, 0)))
for x in (-0.11, 0, 0.11):                       # six missiles, two staggered rows
    for y in (0.21, 0.3):
        base = (x, y, 0.12)
        T.append(barrel(base, 0.031, 0.42, PITCH, WHITE, 8))
        T.append(tube(0.038, 0.07, 8, tip(base, 0.279, PITCH), GM_L, rot=(PITCH, 0, 0)))
        tp = tip(base, 0.42, PITCH)
        T.append(cone(0.032, 0.07, 6, (tp[0], tp[1] + math.sin(PITCH) * 0.035,
                                       tp[2] - math.cos(PITCH) * 0.035), NOSE,
                      rot=(PITCH - math.pi / 2, 0, 0)))
        # Reinforced launch-cell ring at the muzzle end of the launcher face,
        # a side latch on the ring, and a recessed end cap on the rear face.
        cell = tip(base, 0.23, PITCH)
        T.append(tube(0.05, 0.03, 6, cell, GM_D, rot=(PITCH, 0, 0)))
        side = 1 if x >= 0 else -1
        T.append(box((0.014, 0.03, 0.042), (cell[0] + side * 0.052, cell[1], cell[2]),
                     GM_L, 0.003, rot=(PITCH, 0, 0)))
        T.append(tube(0.045, 0.015, 6, tip(base, -0.095, PITCH), RECESS, rot=(PITCH, 0, 0)))

# A mirrored shield on each launcher rail supports a side-mounted optical sight.
# plate and an amber sensor, topped by a single swept fin.
T.extend(pair_box((0.035, 0.24, 0.36), (0.235, 0.28, -0.02), OLIVE, bevel=0.005, rot=(PITCH, 0, 0.24)))
T.extend(pair_box((0.045, 0.018, 0.36), (0.207, 0.397, 0.019), GM_D, bevel=0.004, rot=(PITCH, 0, 0.24)))
T.extend(pair_box((0.008, 0.05, 0.28), (0.257, 0.28, -0.02), T_MAIN, bevel=0.003, rot=(PITCH, 0, 0.24)))
T.extend(pair_box((0.008, 0.04, 0.11), (0.273, 0.20, 0.02), HAZ, bevel=0.003, rot=(PITCH, 0, 0.24)))
for s in (-1, 1):
    T.append(beam((s * 0.245, 0.175, -0.11), (s * 0.17, 0.07, -0.09), 0.03, 0.03, GM_D))
T.append(cyl(0.035, 0.035, 0.11, 10, (0.285, 0.30, 0.02), GM_D, rot=(0, 0, math.pi / 2)))
T.append(cyl(0.07, 0.082, 0.12, 12, (0.33, 0.32, 0.0), WARM, rot=(math.pi / 2, 0, 0)))
T.append(cyl(0.088, 0.088, 0.02, 12, (0.33, 0.32, -0.04), T_MAIN, rot=(math.pi / 2, 0, 0)))
T.append(cyl(0.055, 0.055, 0.02, 12, (0.33, 0.32, -0.07), STEEL, rot=(math.pi / 2, 0, 0)))
T.append(cyl(0.022, 0.022, 0.025, 8, (0.33, 0.32, -0.085), AMBER, rot=(math.pi / 2, 0, 0)))
T.append(cyl(0.07, 0.07, 0.02, 12, (0.33, 0.32, 0.065), GM_D, rot=(math.pi / 2, 0, 0)))
T.append(box((0.01, 0.09, 0.10), (0.33, 0.43, -0.01), GM_D, 0.003, rot=(-0.22, 0, 0)))
join(T, "turret")

export_building("sam-site")
