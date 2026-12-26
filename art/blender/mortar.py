"""Mortar (siege mortar: squat carriage on four big wheels, blue cradle cheeks, one huge barrel).
See lib.py for how to run. Mirrors models.ts mortar:() shape-for-shape; the game keeps the
procedural def's mount [0,0.22,0.02], muzzle (barrelTip of the 0.9-pitch barrel) and height 0.6,
so the turret geometry is built around that same pivot (join shift=MOUNT, as stinger.py)."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *

IRON = 0x47483F
RIM = 0xB4AB89

H = []
H.append(box((0.4, 0.1, 0.72), (0, 0.16, 0.02), GM_D, 0.02))                                   # carriage deck
for z in (-0.22, 0.24):                                                                          # four big wheels
    for s in (1, -1):
        H.append(cyl(0.13, 0.13, 0.1, 10, (s * 0.25, 0.13, z), TRACK, rot=(0, 0, math.pi / 2)))
        H.append(cyl(0.0585, 0.0585, 0.11, 6, (s * 0.25, 0.13, z), GM_L, rot=(0, 0, math.pi / 2)))
        H.append(cyl(0.032, 0.032, 0.115, 6, (s * 0.25, 0.13, z), RIM, rot=(0, 0, math.pi / 2)))  # hub cap plate
    H.append(cyl(0.024, 0.024, 0.44, 6, (0, 0.13, z), GM_D, rot=(0, 0, math.pi / 2)))             # axle
H += pair_box((0.03, 0.04, 0.5), (0.185, 0.09, 0.01), GM_D, bevel=0.008)                         # lower running rails
H.append(box((0.34, 0.03, 0.5), (0, 0.055, 0.01), GM_D, 0.01))                                   # chassis skid
H += pair_box((0.13, 0.02, 0.72), (0.25, 0.27, 0.01), GM_D, bevel=0.008)                         # wheel fenders
H += pair_box((0.05, 0.008, 0.5), (0.25, 0.283, 0.01), T_MAIN, bevel=0)                          # team fender strips
H += pair_box((0.018, 0.07, 0.2), (0.205, 0.15, 0.01), GM_D, bevel=0.006)                        # side vent panels
for s in (1, -1):                                                                                # vent slats
    for dy in (-0.018, 0.018):
        H.append(box((0.008, 0.012, 0.14), (s * 0.215, 0.15 + dy, 0.01), GM_L, bevel=0))
H.append(box((0.3, 0.04, 0.05), (0, 0.13, -0.365), GM_D, 0.01))                                  # front bumper
H.append(box((0.36, 0.13, 0.18), (0, 0.27, -0.26), GM, 0.03, taper=0.12))                       # front armour box
H.append(box((0.24, 0.03, 0.012), (0, 0.29, -0.352), AMBER, bevel=0, grade=0))                  # amber sight slit
H.append(box((0.3, 0.08, 0.12), (0, 0.24, 0.32), GM, 0.015))                                    # shell locker
H.append(box((0.26, 0.03, 0.012), (0, 0.24, 0.386), T_MAIN, bevel=0))                            # locker team stripe
for x in (-0.09, -0.03, 0.03, 0.09):                                                            # ready shells
    H.append(cyl(0.014, 0.014, 0.056, 6, (x, 0.28, 0.32), GM_L))
    H.append(cone(0.014, 0.028, 6, (x, 0.322, 0.32), AMBER, grade=0))
for dz in (-0.026, 0.026):                                                                       # ammo bracket rails
    H.append(box((0.24, 0.012, 0.014), (0, 0.315, 0.32 + dz), GM_D, bevel=0))
H.append(cyl(0.018, 0.018, 0.09, 8, (0.15, 0.27, 0.36), GM_D))                                   # exhaust rising from locker
for s in (1, -1):
    H.append(light((s * 0.12, 0.25, -0.36), 0.025))                                             # carriage lights
hull = join(H, "hull")

MOUNT = (0, 0.22, 0.02)
def at(p): return (p[0] + MOUNT[0], p[1] + MOUNT[1], p[2] + MOUNT[2])
PITCH = 0.9
BARREL_AT = (0, 0.13, 0.06)                                                                     # barrel base, turret space
T = [
    box((0.36, 0.03, 0.38), at((0, 0.008, 0.02)), GM_D, 0.01),                                  # baseplate
    box((0.28, 0.05, 0.24), at((0, 0.025, 0.02)), GM_D, 0.012),                                 # cradle base
    *pair_box((0.05, 0.17, 0.2), at((0.16, 0.09, 0.02)), T_MAIN, bevel=0.015),                  # team cradle cheeks
    box((0.18, 0.07, 0.18), at((0, 0.085, 0.04)), GM_D, 0.012),                                 # recoil housing
    barrel(at(BARREL_AT), 0.11, 0.34, PITCH, BARREL, 10),                                       # the huge fat barrel
    barrel(at(tip(BARREL_AT, 0.1, PITCH)), 0.12, 0.05, PITCH, T_MAIN, 10),                      # blue band
    barrel(at(tip(BARREL_AT, 0.16, PITCH)), 0.117, 0.02, PITCH, GM_L, 10),                      # mid ring
    barrel(at(tip(BARREL_AT, 0.22, PITCH)), 0.12, 0.05, PITCH, T_MAIN, 10),                     # blue band
    barrel(at(tip(BARREL_AT, 0.3, PITCH)), 0.128, 0.05, PITCH, GM_D, 10),                       # muzzle collar
    cyl(0.085, 0.085, 0.006, 10, at(tip(BARREL_AT, 0.345, PITCH)), TRACK, rot=(PITCH - math.pi / 2, 0, 0)),
]
T += pair_box((0.012, 0.024, 0.3), at((0.182, 0.008, 0.02)), T_MAIN, bevel=0)                    # baseplate team panels
T += pair_box((0.024, 0.014, 0.024), at((0.165, 0.026, 0.17)), GM_L, bevel=0.003)                 # baseplate bolts
T += pair_box((0.024, 0.014, 0.024), at((0.165, 0.026, -0.13)), GM_L, bevel=0.003)                # baseplate bolts
T += pair_box((0.042, 0.02, 0.16), at((0.16, 0.185, 0.02)), T_DARK, bevel=0.008)                 # cheek top rails
T += pair_box((0.054, 0.045, 0.05), at((0.16, 0.09, 0.095)), T_MAIN, bevel=0.01)                 # cheek rear pads
for s in (1, -1):                                                                                # recoil cylinders under barrel
    T.append(barrel(at((s * 0.075, 0.074, -0.01)), 0.032, 0.09, PITCH, GM_D, 6))                # outer sleeve
    T.append(barrel(at((s * 0.075, 0.074, -0.01)), 0.022, 0.24, PITCH, IRON, 8))                # rod
    T.append(cyl(0.05, 0.05, 0.02, 8, at((s * 0.19, 0.153, 0.041)), GM_L, rot=(0, 0, math.pi / 2)))  # trunnion
T.append(cyl(0.135, 0.135, 0.02, 10, at(tip(BARREL_AT, -0.03, PITCH)), GM_D, rot=(PITCH - math.pi / 2, 0, 0)))  # breech ring
T.append(cyl(0.115, 0.115, 0.03, 10, at(tip(BARREL_AT, -0.015, PITCH)), T_MAIN, rot=(PITCH - math.pi / 2, 0, 0)))  # breech disc
T.append(box((0.024, 0.05, 0.04), at((0, 0.095, 0.10)), IRON, 0.006))                           # breech lever stem
T.append(cyl(0.012, 0.012, 0.1, 6, at((0, 0.07, 0.15)), GM_L, rot=(0, 0, math.pi / 2)))          # breech lever handle
turret = join(T, "turret", shift=MOUNT)                                                          # muzzle def: that same tip
export_and_preview(hull, turret, "mortar", ortho=1.3)
