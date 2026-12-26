"""Lancer (hover tank with a laser lance). See lib.py for how to run."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
from armour import OLIVE, SAGE, SHADE, IRON, GLASS, RIM

H = [
    octo(0.66, 0.97, 0.022, 0, (0, 0.03, 0), AMBER, grade=0),                              # lift-field glow
    octo(0.58, 0.88, 0.09, 0.04, (0, 0.08, 0), TRACK),                                     # skirt
    box((0.56, 0.13, 0.82), (0, 0.19, 0.02), GM, 0.035, taper=0.14),
    box((0.46, 0.05, 0.16), (0, 0.19, -0.38), GM_D, 0.015, rot=(0.5, 0, 0)),
    box((0.46, 0.09, 0.16), (0, 0.115, -0.40), GM_D, 0.015, rot=(0.45, 0, 0)),             # lower nose slope
    box((0.46, 0.09, 0.16), (0, 0.115, 0.40), GM_D, 0.015, rot=(-0.45, 0, 0)),            # rear slope
    box((0.3, 0.02, 0.1), (0, 0.265, 0.34), T_MAIN, 0.008),
    light((0.15, 0.2, -0.47)), light((-0.15, 0.2, -0.47)),
    # nose deck: team stripe ahead of a louvred intake grille (clear of turret sweep)
    box((0.30, 0.012, 0.03), (0, 0.262, -0.25), T_MAIN, 0.005),
    box((0.30, 0.015, 0.09), (0, 0.262, -0.31), GM_D, 0.006),
]
for _z in (-0.34, -0.31, -0.28):
    H.append(box((0.26, 0.01, 0.015), (0, 0.271, _z), GM_L, bevel=0))
# rear radiator deck with cooling louvers, flanked by team panels (turret-safe, z >= 0.22)
H.append(box((0.38, 0.025, 0.16), (0, 0.267, 0.35), IRON, 0.008))
for _i in range(5):
    H.append(box((0.32, 0.012, 0.018), (0, 0.283, 0.35 + (_i - 2) * 0.028), GM_L, bevel=0))
H.append(box((0.02, 0.018, 0.13), (0, 0.285, 0.35), GM_D, bevel=0))
H += pair_box((0.06, 0.015, 0.16), (0.215, 0.262, 0.35), T_DARK, bevel=0.005)
H += pair_box((0.1, 0.02, 0.5), (0.15, 0.265, 0.02), T_MAIN, bevel=0.008)
H += pair_box((0.02, 0.05, 0.6), (0.285, 0.19, 0), T_DARK, bevel=0.005)                    # flank plate
for s in (1, -1):
    H.append(box((0.06, 0.04, 0.03), (s * 0.15, 0.20, -0.455), GM_D, 0.006, rot=(0.4, 0, 0)))  # lamp housings
    H.append(box((0.11, 0.04, 0.012), (s * 0.12, 0.19, 0.434), EXHAUST, bevel=0, grade=0))
    for z in (-0.2, 0, 0.2):
        H.append(box((0.012, 0.025, 0.08), (s * 0.282, 0.19, z), 0x15171A, 0.003))
    # hover thruster pod: intake front, bell nozzle below, exhaust rear, vents on outer/top faces
    H.append(box((0.07, 0.04, 0.34), (s * 0.25, 0.15, 0.02), GM_D, 0.01))                 # hull support strut
    H.append(box((0.13, 0.12, 0.56), (s * 0.315, 0.11, 0.03), GM, 0.02, taper=0.08))
    H.append(box((0.10, 0.03, 0.42), (s * 0.315, 0.185, 0.03), OLIVE, 0.008))
    H.append(drum(0.058, 0.042, 0.055, 10, (s * 0.315, 0.052, 0.02), GM_D, 0.008))         # lift bell
    H.append(drum(0.03, 0.038, 0.018, 8, (s * 0.315, 0.036, 0.02), EXHAUST, grade=0))
    H.append(box((0.09, 0.06, 0.09), (s * 0.315, 0.12, -0.255), GM_D, 0.01, rot=(0.35, 0, 0)))
    H.append(box((0.07, 0.035, 0.02), (s * 0.315, 0.125, -0.30), 0x15171A, bevel=0, rot=(0.35, 0, 0)))
    H.append(tube(0.032, 0.06, 10, (s * 0.315, 0.11, 0.33), GM_D))
    H.append(tube(0.02, 0.06, 10, (s * 0.315, 0.11, 0.33), EXHAUST, grade=0))
    H.append(box((0.012, 0.04, 0.16), (s * 0.383, 0.15, 0.05), T_MAIN, bevel=0.003))      # pod team panel
    for _z in (-0.16, -0.02, 0.12):
        H.append(box((0.012, 0.028, 0.07), (s * 0.383, 0.11, _z), 0x15171A, bevel=0.002))   # outer cooling vents
    for _z in (-0.08, 0.02, 0.12):
        H.append(box((0.07, 0.012, 0.025), (s * 0.315, 0.205, _z), 0x15171A, bevel=0))      # top cooling vents
hull = join(H, "hull")

MOUNT = (0, 0.255, 0.04)
def at(p): return (p[0] + MOUNT[0], p[1] + MOUNT[1], p[2] + MOUNT[2])
T = [
    drum(0.185, 0.175, 0.025, 12, at((0, 0.015, 0.02)), GM_D, 0.01),                     # turret base ring
    drum(0.17, 0.13, 0.09, 6, at((0, 0.045, 0.02)), GM, 0.02),
    drum(0.11, 0.09, 0.025, 6, at((0, 0.1, 0.04)), T_MAIN, 0.01),
    drum(0.085, 0.08, 0.015, 10, at((0, 0.12, 0.04)), T_LIGHT, 0.005),                   # top cap, visible from above
    box((0.1, 0.07, 0.1), at((0, 0.05, -0.13)), GM_D, 0.015),
    box((0.16, 0.11, 0.10), at((0, 0.05, -0.155)), GM_D, 0.02),                          # distinct laser mantlet
    box((0.13, 0.09, 0.03), at((0, 0.05, -0.21)), SHADE, 0.008),                         # mantlet face plate
    tube(0.045, 0.07, 10, at((0, 0.05, -0.235)), GM_L),                                   # recoil collar
    tube(0.026, 0.46, 6, at((0, 0.05, -0.33)), BARREL),
    tube(0.038, 0.04, 8, at((0, 0.05, -0.57)), GM_D),
    tube(0.034, 0.05, 10, at((0, 0.05, -0.52)), GM_L),                                    # emitter collar
    torus(0.035, 0.006, at((0, 0.05, -0.545)), AMBER, grade=0),                          # emitter ring
    sphere(0.03, at((0, 0.05, -0.595)), AMBER),
    light(at((-0.08, 0.1, -0.05)), 0.022),
    drum(0.055, 0.052, 0.018, 10, at((0, 0.12, 0.09)), IRON, 0.006),                      # roof hatch
    box((0.06, 0.008, 0.015), at((0, 0.138, 0.09)), GM_D, bevel=0),
    drum(0.012, 0.015, 0.02, 8, at((-0.09, 0.115, 0.14)), GM_D),
    drum(0.002, 0.004, 0.15, 6, at((-0.09, 0.20, 0.14)), IRON),                            # whip antenna
]
for z in (-0.238, -0.33, -0.422):
    T.append(torus(0.042, 0.013, at((0, 0.05, z)), GM_L))
T += pair_box((0.03, 0.06, 0.1), at((0.09, 0.06, 0.13)), GM_D, bevel=0.008)
T += pair_box((0.04, 0.07, 0.18), at((0.16, 0.05, 0.02)), OLIVE, bevel=0.008, rot=(0, 0.22, 0))  # sloped turret cheeks
T += pair_box((0.025, 0.08, 0.09), at((0.095, 0.05, -0.17)), GM_D, bevel=0.008)           # mantlet cheeks
T += pair_box((0.06, 0.02, 0.05), at((0.12, 0.03, -0.10)), GM_D, bevel=0.005)            # capacitor support brackets
for s in (1, -1):
    # capacitor drums flanking the laser, supported by brackets off the turret body
    T.append(drum(0.028, 0.028, 0.08, 10, at((s * 0.15, 0.055, -0.10)), GM_L, 0.005))
    T.append(drum(0.03, 0.03, 0.015, 10, at((s * 0.15, 0.10, -0.10)), T_DARK, 0.004))
    # paired optics on the mantlet cheeks, lenses facing forward (-z)
    T.append(box((0.032, 0.045, 0.07), at((s * 0.098, 0.10, -0.14)), GM_D, 0.006))
    T.append(box((0.026, 0.026, 0.012), at((s * 0.098, 0.10, -0.178)), GLASS, bevel=0))
turret = join(T, "turret", shift=MOUNT)
export_and_preview(hull, turret, "lancer", ortho=1.9)
