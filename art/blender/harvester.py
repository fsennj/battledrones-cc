"""Harvester (hull only; the scrap cargo stays procedural in models.ts). See lib.py."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
from armour import OLIVE, SAGE, SHADE, IRON, DUST, RIM, GLASS

R = math.pi / 2
H = [box((0.4, 0.1, 0.86), (0, 0.16, 0), GM_D, 0.02)]
# Underbody skid and exposed frame rails, so the truck reads as a work vehicle.
H.append(box((0.34, 0.04, 0.72), (0, 0.09, 0), GM_D, 0.008))
H += pair_box((0.03, 0.06, 0.82), (0.205, 0.13, 0), GM_D, bevel=0)
for z in (-0.3, 0, 0.3):
    for s in (1, -1):
        H.append(cyl(0.11, 0.11, 0.1, 10, (s * 0.24, 0.11, z), TRACK, rot=(0, 0, R), grade=0))   # tyres
        H.append(cyl(0.05, 0.05, 0.11, 6, (s * 0.24, 0.11, z), GM_L, rot=(0, 0, R), grade=0))    # hubs
        H.append(cyl(0.015, 0.015, 0.125, 6, (s * 0.24, 0.11, z), GM_D, rot=(0, 0, R), grade=0))
        # Outer rim disc proud of the hub, plus front/rear tread blocks on the tyre.
        H.append(cyl(0.078, 0.078, 0.018, 8, (s * 0.24 + s * 0.052, 0.11, z), GM_L, rot=(0, 0, R), grade=0))
        H.append(box((0.106, 0.04, 0.028), (s * 0.24, 0.11, z - 0.108), TRACK, 0, grade=0))
        H.append(box((0.106, 0.04, 0.028), (s * 0.24, 0.11, z + 0.108), TRACK, 0, grade=0))
# Long fenders just above the tyres.
H += pair_box((0.13, 0.022, 0.86), (0.24, 0.234, 0), GM_D, bevel=0.006)

H += [
    box((0.4, 0.2, 0.24), (0, 0.31, -0.29), GM, 0.035),                                     # cab
    box((0.36, 0.03, 0.2), (0, 0.425, -0.29), T_MAIN, 0.012),
    box((0.28, 0.012, 0.12), (0, 0.44, -0.29), T_LIGHT, 0.004),
    cyl(0.032, 0.036, 0.02, 8, (0, 0.452, -0.24), GM_D, grade=0),                            # beacon base
    cyl(0.022, 0.022, 0.04, 6, (0, 0.46, -0.24), AMBER, grade=0),                            # beacon
    drum(0.04, 0.04, 0.05, 10, (-0.13, 0.465, -0.18), IRON, 0),                              # roof air filter
    cyl(0.018, 0.02, 0.09, 8, (0.14, 0.48, -0.18), GM_D, grade=0),                           # exhaust stack
    cyl(0.023, 0.023, 0.018, 8, (0.14, 0.532, -0.18), IRON, grade=0),
    box((0.38, 0.07, 0.025), (0, 0.25, -0.408), IRON, 0.006, rot=(0.12, 0, 0)),              # front plate
    box((0.46, 0.08, 0.12), (0, 0.13, -0.5), HAZ_D, 0.01, rot=(-0.35, 0, 0)),               # scoop
    box((0.4, 0.03, 0.56), (0, 0.22, 0.14), GM_D, 0.005),                                    # bin floor (cargo bay left empty)
    box((0.42, 0.18, 0.03), (0, 0.3, -0.14), GM, 0.01),
    box((0.42, 0.18, 0.03), (0, 0.3, 0.42), GM, 0.01),
    box((0.44, 0.02, 0.045), (0, 0.398, 0.42), T_MAIN, 0.008),
    box((0.42, 0.018, 0.04), (0, 0.398, -0.14), T_MAIN, 0.006),                              # paired overhead band, front
]
# Split dark industrial windscreen: two panes, centre mullion, rails and pillars.
for s in (1, -1):
    H.append(box((0.155, 0.075, 0.012), (s * 0.085, 0.34, -0.416), GLASS, 0, rot=(0.12, 0, 0), grade=0))
H += [
    box((0.022, 0.085, 0.016), (0, 0.34, -0.416), IRON, 0, rot=(0.12, 0, 0)),                # mullion
    box((0.36, 0.018, 0.018), (0, 0.385, -0.405), IRON, 0, rot=(0.12, 0, 0)),
    box((0.36, 0.02, 0.02), (0, 0.295, -0.414), IRON, 0),
]
H += pair_box((0.02, 0.09, 0.016), (0.175, 0.34, -0.416), IRON, bevel=0, rot=(0.12, 0, 0))     # pillars
H += pair_box((0.012, 0.055, 0.13), (0.202, 0.355, -0.29), GLASS, bevel=0, grade=0)            # side windows
H += pair_box((0.014, 0.12, 0.20), (0.207, 0.285, -0.29), SHADE, bevel=0)                      # cab side armour
H += pair_box((0.085, 0.038, 0.012), (0.13, 0.255, -0.412), GM_D, bevel=0, grade=0)            # headlight housings
H += pair_box((0.07, 0.028, 0.012), (0.13, 0.255, -0.42), AMBER, bevel=0, grade=0)             # headlights
# Protection cage over the windscreen, braced back to the cab.
H += pair_box((0.018, 0.22, 0.018), (0.19, 0.33, -0.445), IRON, bevel=0)
H += [
    box((0.40, 0.02, 0.02), (0, 0.445, -0.445), IRON, 0),
    box((0.40, 0.016, 0.016), (0, 0.34, -0.445), IRON, 0),
    box((0.40, 0.02, 0.02), (0, 0.225, -0.445), IRON, 0),
]
H += pair_box((0.014, 0.014, 0.07), (0.19, 0.44, -0.425), IRON, bevel=0)
H += pair_box((0.014, 0.014, 0.07), (0.19, 0.23, -0.425), IRON, bevel=0)
for s in (1, -1):
    H.append(box((0.014, 0.22, 0.014), (s * 0.19, 0.335, -0.445), IRON, 0, rot=(s * 0.45, 0, 0)))  # cage diagonals
# Two service steps per side, with grip slats and diagonal struts.
H += pair_box((0.13, 0.025, 0.18), (0.26, 0.09, -0.29), GM_D, bevel=0.004)
H += pair_box((0.12, 0.025, 0.17), (0.25, 0.175, -0.29), GM_D, bevel=0.004)
for dz in (-0.045, 0.045):
    H += pair_box((0.13, 0.008, 0.035), (0.26, 0.105, -0.29 + dz), IRON, bevel=0)
    H += pair_box((0.12, 0.008, 0.035), (0.25, 0.19, -0.29 + dz), IRON, bevel=0)
H += pair_box((0.022, 0.15, 0.03), (0.235, 0.125, -0.29), GM_D, bevel=0, rot=(0, 0, 0.35))
# Scoop: side cheeks, centre rib, wear strip, and a twin hydraulic actuator per side.
H += pair_box((0.028, 0.10, 0.14), (0.215, 0.13, -0.5), HAZ_D, bevel=0, rot=(-0.35, 0, 0))
H.append(box((0.045, 0.09, 0.13), (0, 0.135, -0.5), GM_D, 0, rot=(-0.35, 0, 0)))
H.append(box((0.44, 0.018, 0.02), (0, 0.175, -0.545), IRON, 0, rot=(-0.35, 0, 0)))
for s in (1, -1):
    H.append(tube(0.022, 0.08, 8, (s * 0.14, 0.204, -0.375), IRON, rot=(-0.47, 0, 0)))        # actuator barrel
    H.append(tube(0.012, 0.09, 8, (s * 0.14, 0.17, -0.435), RIM, rot=(-0.47, 0, 0)))          # actuator rod
    H.append(box((0.05, 0.05, 0.03), (s * 0.14, 0.22, -0.34), GM_D, 0))                       # chassis lug
    H.append(box((0.05, 0.045, 0.03), (s * 0.14, 0.15, -0.48), GM_D, 0, rot=(-0.35, 0, 0)))   # scoop lug
    H.append(cyl(0.012, 0.012, 0.05, 6, (s * 0.14, 0.22, -0.34), GM_D, rot=(0, 0, R), grade=0))
    H.append(cyl(0.012, 0.012, 0.05, 6, (s * 0.14, 0.15, -0.48), GM_D, rot=(0, 0, R), grade=0))
for x in (-0.18, -0.06, 0.06, 0.18):
    H.append(box((0.055, 0.084, 0.124), (x, 0.13, -0.5), HAZ, 0.008, rot=(-0.35, 0, 0)))
for x in (-0.16, -0.08, 0, 0.08, 0.16):
    H.append(cone(0.022, 0.06, 4, (x, 0.08, -0.57), GM_D, rot=(-R - 0.3, 0, 0)))             # teeth
H += pair_box((0.03, 0.18, 0.56), (0.2, 0.3, 0.14), GM, bevel=0.01)
H += pair_box((0.045, 0.02, 0.6), (0.2, 0.398, 0.14), T_MAIN, bevel=0.008)                     # paired overhead blue bands
H += pair_box((0.012, 0.05, 0.5), (0.218, 0.32, 0.14), T_MAIN, bevel=0)
for z in (0.0, 0.14, 0.28):
    H += pair_box((0.034, 0.12, 0.02), (0.21, 0.3, z), GM_D, bevel=0.004)                    # bin ribs
# Reinforced bin: outer panels, diagonal side braces and corner posts.
H += pair_box((0.012, 0.14, 0.52), (0.213, 0.30, 0.14), SAGE, bevel=0)
H.append(box((0.40, 0.14, 0.012), (0, 0.30, 0.436), SAGE, 0))
H.append(box((0.40, 0.14, 0.012), (0, 0.30, -0.156), SHADE, 0))
for s in (1, -1):
    H.append(box((0.012, 0.16, 0.02), (s * 0.22, 0.30, 0.14), GM_D, 0, rot=(-0.6, 0, 0)))
for sx in (-1, 1):
    for z in (-0.14, 0.42):
        H.append(box((0.045, 0.22, 0.045), (sx * 0.20, 0.30, z), GM_D, 0.006))
# Rear rim hinge hardware on the tailgate edge.
H += pair_box((0.05, 0.08, 0.014), (0.185, 0.37, 0.44), GM_D, bevel=0)
for sx in (-1, 1):
    H.append(cyl(0.014, 0.014, 0.06, 6, (sx * 0.185, 0.405, 0.44), GM_D, rot=(0, 0, R), grade=0))
# Rear tail lamps and mudflaps.
H += pair_box((0.09, 0.045, 0.014), (0.16, 0.22, 0.44), GM_D, bevel=0, grade=0)
H += pair_box((0.07, 0.028, 0.012), (0.16, 0.22, 0.45), AMBER, bevel=0, grade=0)
H.append(box((0.08, 0.025, 0.012), (0, 0.22, 0.447), AMBER, 0, grade=0))
H += pair_box((0.11, 0.20, 0.012), (0.24, 0.14, 0.44), TRACK, bevel=0, grade=0)
# High-visibility tipping body. Keep the centre clear for the live scrap load.
OCHRE = 0xFFA638
for s in (-1, 1):
    H += [
        box((0.058, 0.062, 0.604), (s*0.223, 0.403, 0.14), OCHRE, 0.009),
        box((0.082, 0.024, 0.573), (s*0.229, 0.442, 0.14), T_MAIN, 0.005),
        box((0.107, 0.053, 0.642), (s*0.253, 0.244, 0.123), T_DARK, 0.012),
        box((0.127, 0.04, 0.19), (s*0.247, 0.24, -0.307), OCHRE, 0.008),
        cyl(0.026, 0.03, 0.295, 8, (s*0.226, 0.398, -0.112), IRON),
        cyl(0.033, 0.033, 0.044, 8, (s*0.226, 0.544, -0.112), RIM),
        cyl(0.019, 0.019, 0.012, 8, (s*0.226, 0.566, -0.112), TRACK),
        box((0.044, 0.075, 0.022), (s*0.244, 0.393, -0.368), GM_D, 0.003),
        box((0.065, 0.01, 0.012), (s*0.22, 0.424, -0.366), RIM, 0)
    ]
    for z in (-0.044, 0.09, 0.224, 0.358):
        H.append(box((0.044, 0.149, 0.098), (s*0.239, 0.325, z), OCHRE, 0.005,
                     rot=(-0.16, 0, 0)))
    for z in (-0.30, 0, 0.30):
        H.append(cyl(0.052, 0.052, 0.016, 10, (s*0.303, 0.11, z), TRACK, rot=(0, 0, R)))
        H.append(cyl(0.034, 0.034, 0.019, 6, (s*0.308, 0.11, z), OCHRE, rot=(0, 0, R)))
H.append(box((0.459, 0.041, 0.089), (0, 0.443, -0.418), T_MAIN, 0.007))
for x in (-0.15, -0.05, 0.05, 0.15):
    H.append(box((0.07, 0.022, 0.012), (x, 0.443, -0.465), AMBER, 0, grade=0))
for i in range(-2, 3):
    H.append(box((0.036, 0.114, 0.014), (i*0.068, 0.316, 0.449), OCHRE, 0, rot=(0, 0, 0.38)))
hull = join(H, "hull")
export_and_preview(hull, None, "harvester", ortho=1.7)
