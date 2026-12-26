"""Flak Crawler (anti-air crawler) as a detailed low-poly model, built headless in Blender.

    blender -b --factory-startup -P art/blender/flak-crawler.py -- <out_dir> [preview_samples]

Writes <out_dir>/flak-crawler.glb (nodes "hull" and "turret", vertex colours only, no
textures). Like the procedural builder (models.ts "flak-crawler") it is a hex body on a
team carapace with a head of amber eyes and a turret of four guns pitched at the sky;
the six jointed legs stay procedural (ModelDef.parts animate the walk, glb-models.ts
replaces hull/turret only). See lib.py for the coordinate contract.

Running gear is supplied by the engine: six animated spider legs. This file adds
no wheels, tracks, sprockets or bogies. All added hull armour sits on the upper
shoulder / decks, clear of the leg attachment points around the belly drum.
"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
from lib import _finish


def sdrum(r_bot, r_top, h, seg, at, hex_, sz, bevel=0.0, rot=(0, 0, 0), **kw):
    """models.ts drum with scale [1, 1, 1.3]: the hex body stretched along game z (= blender y)."""
    bpy.ops.mesh.primitive_cone_add(vertices=seg, radius1=r_bot, radius2=r_top, depth=h)
    o = bpy.context.object
    o.scale = (1, sz, 1)
    bpy.ops.object.transform_apply(scale=True)
    return _finish(o, hex_, at, rot, bevel, **kw)


SZ = 1.3  # the body drums' z stretch (models.ts scale [1, 1, 1.3])
# Worn late-90s industrial palette, matching the Stinger / armour style references.
OLIVE, SAGE, SHADE, IRON, GLASS = 0x777552, 0x98936B, 0x54583F, 0x47483F, 0x245053
RECESS, RUBBER = 0x22262A, 0x1C1E21

H = [
    sdrum(0.20, 0.17, 0.08, 6, (0, 0.13, 0), GM_D, SZ, bevel=0.015),               # belly drum
    sdrum(0.24, 0.20, 0.12, 6, (0, 0.19, 0), GM, SZ, bevel=0.03),                  # main hex body
    sdrum(0.19, 0.15, 0.03, 6, (0, 0.31, 0), T_MAIN, SZ, bevel=0.012),             # team carapace
    box((0.16, 0.08, 0.10), (0, 0.22, -0.32), GM_D, 0.015),                        # head
    light((0.045, 0.24, -0.37), 0.025),                                             # amber eyes
    light((-0.045, 0.24, -0.37), 0.025),
    # Central casting joins the turret bearing and front/rear decks to the walking chassis.
    box((0.335, 0.089, 0.49), (0, 0.279, 0.005), SHADE, 0.014, taper=0.1),
    # Sloped upper armour only; the belly and side leg roots stay clear.
    box((0.30, 0.04, 0.13), (0, 0.295, -0.28), OLIVE, 0.012, rot=(-0.38, 0, 0)),   # nose glacis
    box((0.16, 0.012, 0.03), (0, 0.314, -0.30), T_LIGHT, 0, rot=(-0.38, 0, 0)),    # glacis team strip
    box((0.32, 0.045, 0.13), (0, 0.29, 0.23), SHADE, 0.012, rot=(0.38, 0, 0)),      # rear sloped plate
    box((0.30, 0.025, 0.14), (0, 0.335, -0.18), T_MAIN, 0.008, taper=0.06),         # front deck (team)
    box((0.30, 0.025, 0.14), (0, 0.335, 0.20), GM_D, 0.008),                       # rear engine deck
    # Head housing, brow and paired periscopes above the original amber eyes.
    box((0.20, 0.05, 0.08), (0, 0.265, -0.32), SHADE, 0.008),
    box((0.18, 0.025, 0.05), (0, 0.278, -0.37), GM_L, 0.005, rot=(-0.35, 0, 0)),
]
# Upper braces connect the two side shields above the moving leg roots.
for z in (-0.128, 0.128):
    H += pair_box((0.126, 0.038, 0.05), (0.193, 0.275, z), IRON, bevel=0.005)
H += pair_box((0.045, 0.07, 0.44), (0.235, 0.27, 0.0), OLIVE, bevel=0.01, rot=(0, 0.16, 0))   # flank plates
H += pair_box((0.01, 0.04, 0.30), (0.26, 0.27, 0.0), T_MAIN, bevel=0, rot=(0, 0.16, 0))      # flank team panels
H += pair_box((0.02, 0.015, 0.14), (0.145, 0.34, 0.20), RUBBER, bevel=0)                     # deck rubber seals
for s in (-1, 1):
    H.append(cyl(0.016, 0.018, 0.03, 6, (s * 0.055, 0.295, -0.31), IRON))                  # periscope tubes
    H.append(cyl(0.012, 0.012, 0.008, 6, (s * 0.055, 0.312, -0.31), GLASS))                 # periscope lenses
    H.append(cyl(0.016, 0.016, 0.035, 6, (s * 0.11, 0.36, 0.20), GM_D))                     # exhaust stacks
# Split bolted hatch on the front deck, with a centre divider.
H += pair_box((0.12, 0.016, 0.09), (0.07, 0.352, -0.18), SAGE, bevel=0.005)
H.append(box((0.012, 0.02, 0.09), (0, 0.355, -0.18), IRON, 0.003))
for s in (-1, 1):
    for dz in (-0.032, 0.032):
        H.append(box((0.014, 0.008, 0.014), (s * 0.07 + (0.048 if s > 0 else -0.048), 0.362, -0.18 + dz), IRON, 0))
        H.append(box((0.014, 0.008, 0.014), (s * 0.07 + (-0.048 if s > 0 else 0.048), 0.362, -0.18 + dz), IRON, 0))
# Slatted engine deck grille.
for i in range(4):
    H.append(box((0.24, 0.01, 0.02), (0, 0.35, 0.145 + i * 0.04), GM_L, 0))
hull = join(H, "hull")

MOUNT = (0, 0.32, 0.04)
def at(p): return (p[0] + MOUNT[0], p[1] + MOUNT[1], p[2] + MOUNT[2])
PITCH = 0.85
T = [
    drum(0.14, 0.13, 0.03, 8, at((0, 0.015, 0.02)), GM_D, 0.01),                   # turret base ring
    drum(0.137, 0.137, 0.018, 8, at((0, 0.032, 0.02)), T_MAIN, 0),                  # team band on base
    drum(0.12, 0.10, 0.08, 8, at((0, 0.04, 0.02)), GM, 0.02),                       # gun mantlet drum
    box((0.20, 0.075, 0.035), at((0, 0.05, -0.095)), IRON, 0.008, rot=(0.35, 0, 0)),  # front mantlet plate
    box((0.17, 0.05, 0.075), at((0, 0.105, 0.09)), SHADE, 0.008),                   # optical range finder
    box((0.12, 0.012, 0.05), at((0, 0.135, 0.09)), GM_L, 0.003),                    # range-finder top plate
    light(at((0, 0.105, 0.132)), 0.02),                                              # rear aiming light
]
T += pair_box((0.05, 0.075, 0.13), at((0.115, 0.045, 0.04)), SAGE, bevel=0.008, rot=(0, 0.22, 0))  # cheek plates
T += pair_box((0.045, 0.055, 0.13), at((0.115, 0.055, -0.09)), OLIVE, bevel=0.008, rot=(PITCH, 0, 0))  # feed boxes
T += pair_box((0.047, 0.012, 0.09), at((0.115, 0.085, -0.10)), T_MAIN, bevel=0, rot=(PITCH, 0, 0))    # feed lids
T += pair_box((0.08, 0.06, 0.08), at((0.08, 0.045, 0.155)), GM_D, bevel=0.008)                       # rear ammo boxes
T += pair_box((0.082, 0.015, 0.03), at((0.08, 0.075, 0.155)), T_MAIN, bevel=0)                        # ammo stripes
for s in (-1, 1):
    for z in (0.01, 0.05, 0.09):  # slotted cooling vents on the cheek plates
        T.append(box((0.008, 0.032, 0.022), at((s * 0.140, 0.045, z)), RECESS, 0, rot=(0, s * 0.22, 0)))
    T.append(cyl(0.019, 0.019, 0.016, 8, at((s * 0.045, 0.105, 0.046)), GLASS, rot=(math.pi / 2, 0, 0)))  # range-finder lenses
    T.append(cyl(0.023, 0.023, 0.01, 8, at((s * 0.045, 0.105, 0.048)), IRON, rot=(math.pi / 2, 0, 0)))   # lens rims
for x in (-0.065, -0.025, 0.025, 0.065):                                            # four flak barrels, unchanged
    base = at((x, 0.07, -0.07))
    T.append(barrel(base, 0.014, 0.3, PITCH, BARREL, seg=5))
    # Segmented gun jackets: short sleeved sections with air gaps read as cooling slots.
    for d, col in ((0.045, SHADE), (0.085, GM_L), (0.125, IRON)):
        T.append(barrel(base, 0.022, 0.028, PITCH, col, seg=6, k=d))
    T.append(barrel(base, 0.018, 0.034, PITCH, IRON, seg=6, k=0.278))               # muzzle band, ends before the tip
turret = join(T, "turret", shift=MOUNT)
export_and_preview(hull, turret, "flak-crawler", ortho=1.6)
