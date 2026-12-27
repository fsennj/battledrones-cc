"""Octagonal research station around an amber-glass containment dome."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
from building_detail import CONCRETE, HAZ, HAZ_D, RECESS, STEEL, beam, cooling_fan, export_building, grille, marking, threshold

H = [
    box((1.94, 0.12, 1.94), (0, 0.06, 0), GM_D, bevel=0.034, taper=0.025),
    box((1.86, 0.034, 1.86), (0, 0.128, 0), CONCRETE, bevel=0.01),
    drum(0.862, 0.81, 0.5, 8, (0, 0.395, 0), GM, 0.025, rot=(0, math.pi / 8, 0)),
    drum(0.84, 0.85, 0.072, 8, (0, 0.497, 0), T_DARK, 0.006, rot=(0, math.pi / 8, 0)),
    drum(0.861, 0.749, 0.09, 8, (0, 0.649, 0), T_MAIN, 0.016, rot=(0, math.pi / 8, 0)),
    cyl(0.594, 0.663, 0.056, 20, (0, 0.71, 0), STEEL, bevel=0.009),
    cyl(0.531, 0.555, 0.075, 20, (0, 0.744, 0), RECESS, bevel=0.006),
]

# Individual tinted glazing bays give the dome depth under its metal cage.
base, radius = 0.741, 0.449
angles = (0, 0.24, 0.49, 0.77, 1.06, 1.34)
tints = (0xAE6229, 0xD7742B, 0xEB8732, 0xF39D43, 0xC88749)
for i in range(16):
    a0, a1 = math.tau * i / 16, math.tau * (i + 1) / 16
    for j, (lo, hi) in enumerate(zip(angles, angles[1:])):
        verts = [(radius * math.cos(t) * math.cos(a), base + radius * math.sin(t),
                  radius * math.cos(t) * math.sin(a)) for t, a in ((lo, a0), (hi, a0), (hi, a1), (lo, a1))]
        tint = tints[min(len(tints) - 1, j + (i % 5 == 1))]
        H.append(marking(verts, [(0, 1, 2, 3)], tint))
for y, r in ((0.785, 0.454), (0.958, 0.395), (1.128, 0.229)):
    H.append(torus(r, 0.018, (0, y, 0), GM_D, seg=24, rot=(math.pi / 2, 0, 0)))
for i in range(8):
    a = math.tau * i / 8
    rail = [(r * math.cos(a), y, r * math.sin(a)) for r, y in
            ((0.467, 0.78), (0.402, 0.956), (0.301, 1.067), (0.214, 1.134), (0.107, 1.182))]
    for start, end in zip(rail, rail[1:]):
        H.append(beam(start, end, 0.026, 0.027, GM_D))
H.extend([
    drum(0.126, 0.106, 0.031, 12, (0, 1.18, 0), T_MAIN, 0.006),
    cyl(0.041, 0.057, 0.03, 8, (0, 1.204, 0), GM_D),
    light((0, 1.225, 0), 0.046),
])

# Corner instruments are visibly independent of the containment shell.
for x, z in ((0.693, 0.693), (-0.693, 0.693), (0.693, -0.693), (-0.693, -0.693)):
    H.extend([
        box((0.216, 0.125, 0.216), (x, 0.207, z), GM_D, 0.016),
        box((0.132, 0.312, 0.142), (x, 0.398, z), STEEL, 0.012, taper=0.18),
        cyl(0.031, 0.049, 0.46, 8, (x, 0.711, z), GM_D),
        box((0.114, 0.088, 0.114), (x, 0.883, z), T_DARK, 0.009),
        drum(0.06, 0.092, 0.074, 8, (x, 0.984, z), T_MAIN, 0.007),
        cyl(0.057, 0.057, 0.018, 8, (x, 1.029, z), GM_L),
        light((x, 1.047, z), 0.054),
    ])
    H.append(beam((x * 0.76, 0.69, z * 0.76), (x, 0.905, z), 0.024, 0.023, GM_D))
for x in (-0.753, 0.753):
    for z in (-0.32, 0, 0.32):
        H.append(box((0.037, 0.162, 0.186), (x, 0.36, z), GM_D, 0.006))
        H.append(box((0.04, 0.032, 0.15), (x * 1.028, 0.397, z), AMBER, bevel=0, grade=0))
for x in (-0.48, 0.48):
    H.extend(grille(x, 0.701, -0.405, 0.178, 0.168, 4))

# An angled entrance canopy and lit frame project just above the apron.
H.extend([
    box((0.51, 0.272, 0.279), (0, 0.285, 0.799), GM_D, 0.016, taper=0.08),
    box((0.36, 0.196, 0.022), (0, 0.251, 0.938), RECESS, 0.005),
    box((0.422, 0.06, 0.218), (0, 0.443, 0.824), T_MAIN, 0.01),
    box((0.268, 0.04, 0.026), (0, 0.392, 0.937), AMBER, bevel=0, grade=0),
    box((0.55, 0.034, 0.141), (0, 0.153, 0.889), GM_L, 0.005),
])
H.extend(threshold(0, 0.169, 0.921, 0.54, 0.096, 4))


# Segmented bulkhead ribs: face fins and a collar of alternating rib blocks.
for i in range(8):
    a = i * math.pi / 4
    if i == 2:
        continue  # front face stays clear for the entrance canopy
    H.append(box((0.07, 0.26, 0.16), (0.83 * math.cos(a), 0.26, 0.83 * math.sin(a)), GM_D,
                 bevel=0.008, rot=(0, math.pi / 2 - a, 0)))
for i in range(8):
    a = math.pi / 8 + i * math.pi / 4
    H.append(box((0.055, 0.22, 0.055), (0.84 * math.cos(a), 0.58, 0.84 * math.sin(a)),
                 GM_L if i % 2 else GM_D, bevel=0.005, rot=(0, math.pi / 2 - a, 0)))

# Insulated perimeter line on standoffs, with risers banded in steel up to the dome.
_ring = [(0.95 * math.cos(i * math.pi / 4), 0.19, 0.95 * math.sin(i * math.pi / 4)) for i in range(8)]
for start, end in zip(_ring, _ring[1:] + _ring[:1]):
    H.append(beam(start, end, 0.05, 0.05, CONCRETE))
    H.append(box((0.06, 0.05, 0.06), (start[0], 0.155, start[2]), GM_D, bevel=0.004))
for i in range(8):
    if i == 2:
        continue
    a = i * math.pi / 4
    px, pz = 0.95 * math.cos(a), 0.95 * math.sin(a)
    H.extend([
        cyl(0.032, 0.032, 0.62, 10, (px, 0.41, pz), CONCRETE),
        cyl(0.038, 0.038, 0.035, 10, (px, 0.30, pz), STEEL),
        cyl(0.038, 0.038, 0.035, 10, (px, 0.52, pz), STEEL),
    ])
    H.append(beam((px, 0.60, pz), (0.47 * math.cos(a), 0.80, 0.47 * math.sin(a)), 0.028, 0.028, CONCRETE))

# Reinforced containment glass: intermediate mullions, diagonal braces and a seal ring.
_profile = ((0.467, 0.78), (0.402, 0.956), (0.301, 1.067), (0.214, 1.134), (0.107, 1.182))
for i in range(8):
    a = math.pi / 8 + i * math.pi / 4
    rail = [(r * math.cos(a), y, r * math.sin(a)) for r, y in _profile]
    for start, end in zip(rail, rail[1:]):
        H.append(beam(start, end, 0.013, 0.013, GM_D))
for i in range(8):
    a0, a1 = i * math.pi / 4, (i + 1) * math.pi / 4
    H.append(beam((_profile[0][0] * math.cos(a0), _profile[0][1], _profile[0][0] * math.sin(a0)),
                  (_profile[1][0] * math.cos(a1), _profile[1][1], _profile[1][0] * math.sin(a1)),
                  0.012, 0.012, GM_D))
H.append(torus(0.46, 0.012, (0, 0.79, 0), AMBER, seg=24, rot=(math.pi / 2, 0, 0), grade=0))
H.append(torus(0.472, 0.014, (0, 0.79, 0), GM_D, seg=24, rot=(math.pi / 2, 0, 0)))

# Warning marker panels flanking the entrance, plus one on the rear bulkhead.
# Panels sit on the diagonal octagon faces (face distance ~0.80), team strip above each.
H.extend(pair_box((0.22, 0.035, 0.02), (0.555, 0.59, 0.555), T_MAIN, bevel=0.005, rot=(0, math.pi / 4, 0)))
for s in (-1, 1):
    cx, cz = s * 0.555, 0.555
    H.append(box((0.22, 0.30, 0.02), (cx, 0.42, cz), HAZ_D, bevel=0.005, rot=(0, s * math.pi / 4, 0)))
    for j in range(3):
        off = -0.055 + j * 0.055
        H.append(box((0.07, 0.18, 0.008),
                     (cx + s * 0.01 + off * math.cos(s * math.pi / 4), 0.42, cz + 0.01 - off * math.sin(s * math.pi / 4)),
                     HAZ, bevel=0, rot=(0, s * math.pi / 4, 0.55)))
    H.append(light((cx, 0.30, cz), 0.03))
H.append(box((0.30, 0.30, 0.02), (0, 0.45, -0.785), HAZ_D, bevel=0.005))
for j in range(4):
    H.append(box((0.07, 0.18, 0.008), (-0.105 + j * 0.07, 0.45, -0.80), HAZ, bevel=0, rot=(0, 0, -0.55)))

# Rooftop cooling plant on the deck annulus, ducted to the containment base.
for x, z in ((0, -0.58), (-0.55, 0.15), (0.55, 0.15)):
    H.append(box((0.34, 0.07, 0.34), (x, 0.71, z), GM_D, bevel=0.008))
    H.extend(cooling_fan(x, 0.75, z, 0.19))
    H.append(beam((x, 0.77, z), (x * 0.5, 0.74, z * 0.5), 0.09, 0.09, CONCRETE))

# Louvred generators flanking the entrance, with exhaust stacks and fuel lines.
for s in (-1, 1):
    x, z = s * 0.88, 0.52
    H.extend([
        box((0.20, 0.46, 0.32), (x, 0.37, z), GM_D, bevel=0.012),
        box((0.22, 0.05, 0.34), (x, 0.615, z), T_DARK, bevel=0.008),
        box((0.16, 0.03, 0.26), (x, 0.645, z), GM_L, bevel=0.005),
        cyl(0.032, 0.038, 0.16, 8, (x - s * 0.05, 0.73, z - 0.08), GM_D),
        cyl(0.045, 0.045, 0.02, 8, (x - s * 0.05, 0.815, z - 0.08), GM_L),
        light((x + s * 0.06, 0.66, z + 0.10), 0.03),
        cyl(0.022, 0.022, 0.38, 8, (x - s * 0.11, 0.19, z + 0.10), CONCRETE),
        cyl(0.028, 0.028, 0.03, 8, (x - s * 0.11, 0.28, z + 0.10), STEEL),
        box((0.14, 0.05, 0.08), (x, 0.115, z - 0.11), GM_D, bevel=0.004),
        box((0.14, 0.05, 0.08), (x, 0.115, z + 0.11), GM_D, bevel=0.004),
    ])
    for j in range(5):
        H.append(box((0.012, 0.035, 0.24), (x + s * 0.104, 0.26 + j * 0.075, z), STEEL, bevel=0, rot=(0, 0, 0.55)))

# Team-colour apron strips, readable from directly above.
H.extend(pair_box((0.10, 0.024, 0.36), (0.88, 0.145, 0), T_MAIN, bevel=0.005))
H.append(box((0.36, 0.024, 0.10), (0, 0.145, -0.88), T_MAIN, bevel=0.005))


# Raised off-centre sea-green cell array in a warm pale frame, piped into the hull.
_ax, _az = -0.485, -0.442
H.extend([
    drum(0.24, 0.22, 0.08, 12, (_ax, 0.735, _az), 0xD9CDB2, bevel=0.008),
    drum(0.245, 0.245, 0.025, 12, (_ax, 0.755, _az), T_MAIN, 0.004),
    drum(0.21, 0.205, 0.12, 12, (_ax, 0.835, _az), 0xB9A98A, bevel=0.008),
])
for _i in range(4):
    _a = math.pi / 4 + _i * math.pi / 2
    H.append(box((0.055, 0.44, 0.055), (_ax + 0.175 * math.cos(_a), 1.03, _az + 0.175 * math.sin(_a)),
                 0xD9CDB2, bevel=0))
H.append(torus(0.19, 0.02, (_ax, 0.90, _az), 0xB9A98A, seg=12, rot=(math.pi / 2, 0, 0)))
H.append(torus(0.19, 0.028, (_ax, 1.25, _az), 0xD9CDB2, seg=12, rot=(math.pi / 2, 0, 0)))
H.append(torus(0.195, 0.012, (_ax, 1.21, _az), AMBER, seg=12, rot=(math.pi / 2, 0, 0), grade=0))
H.append(cyl(0.088, 0.092, 0.34, 12, (_ax, 1.04, _az), 0x3FBFA8))
H.append(cyl(0.09, 0.09, 0.03, 8, (_ax, 1.225, _az), GM_D))
for _i, _tint in enumerate((0x2FA88F, 0x63D2B8, 0x2FA88F, 0x63D2B8)):
    _a = _i * math.pi / 2
    H.append(cyl(0.052, 0.056, 0.28, 8, (_ax + 0.105 * math.cos(_a), 1.01, _az + 0.105 * math.sin(_a)), _tint))
H.extend([
    cyl(0.016, 0.016, 0.04, 8, (_ax, 1.27, _az), GM_D),
    light((_ax, 1.295, _az), 0.04),
])
# External feed pipes on deck standoffs, entering the hull wall on both sides.
H.extend([
    beam((_ax - 0.18, 0.80, _az), (-0.79, 0.80, _az), 0.055, 0.055, CONCRETE),
    box((0.05, 0.11, 0.05), (-0.55, 0.745, _az), GM_D, bevel=0),
    box((0.05, 0.11, 0.05), (-0.68, 0.745, _az), GM_D, bevel=0),
    cyl(0.042, 0.042, 0.06, 8, (_ax - 0.20, 0.80, _az), STEEL, rot=(0, 0, math.pi / 2)),
    box((0.07, 0.07, 0.07), (-0.79, 0.80, _az), GM_D, bevel=0),
    beam((-0.79, 0.80, _az), (-0.74, 0.48, _az - 0.02), 0.045, 0.045, CONCRETE),
    beam((_ax, 0.86, _az - 0.18), (_ax, 0.86, -0.79), 0.04, 0.04, STEEL),
    box((0.04, 0.17, 0.04), (_ax, 0.775, -0.58), GM_D, bevel=0),
    cyl(0.038, 0.038, 0.06, 8, (_ax, 0.86, _az - 0.20), STEEL, rot=(math.pi / 2, 0, 0)),
    box((0.06, 0.06, 0.06), (_ax, 0.86, -0.79), GM_D, bevel=0),
    beam((_ax, 0.86, -0.79), (-0.36, 0.52, -0.72), 0.034, 0.034, STEEL),
])

join(H, "hull", ao=(0.24, 0.32))
export_building("tech-lab")
