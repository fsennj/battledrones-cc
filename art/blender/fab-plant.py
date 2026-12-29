"""Fabrication hall, covered in three glazed sawtooth roof bays."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
from building_detail import CONCRETE, RECESS, STEEL, beam, cooling_fan, export_building, marking, rim, threshold

H = [
    octo(1.94, 1.94, 0.115, 0.035, (0, 0.0575, 0), GM_D),
    octo(1.87, 1.88, 0.036, 0, (0, 0.129, 0), CONCRETE),
    box((1.63, 0.58, 1.3), (0, 0.437, -0.19), GM, 0.025),
    box((1.69, 0.06, 1.31), (0, 0.701, -0.18), GM_D, 0.009),
]

# The steep glazed faces meet the low side of the next roof section.
pitch = -math.atan2(0.174, 0.426)
for i in range(3):
    back = -0.84 + i * 0.43
    front = back + 0.426
    vertices = [(x, y, z) for x in (-0.826, 0.826)
                for y, z in ((0.71, back), (0.71, front), (0.912, front), (0.738, back))]
    H.append(marking(vertices, [(0, 1, 2, 3), (7, 6, 5, 4), (1, 5, 6, 2)], RECESS))
    centre = (back + front) / 2
    for j in range(4):
        x = (j - 1.5) * 0.405
        color = 0x9C957E if (i + j) % 3 == 0 else 0x797664
        H.append(box((0.398, 0.033, 0.461), (x, 0.826, centre), color, 0.006, rot=(pitch, 0, 0)))
        for offset in (-0.126, 0, 0.126):
            H.append(box((0.014, 0.021, 0.406), (x + offset, 0.848, centre), CONCRETE,
                         0, rot=(pitch, 0, 0)))
        H.append(box((0.324, 0.108, 0.022), (x, 0.82, front + 0.009), 0x344946, 0.004))
        for offset in (-0.108, 0, 0.108):
            H.append(box((0.089, 0.057, 0.012), (x + offset, 0.835, front + 0.022),
                         AMBER if i == 2 else 0x839D98, 0, grade=0))
        H.append(box((0.042, 0.152, 0.026), (x + 0.2, 0.818, front + 0.02), GM_D, bevel=0))
    H.append(box((1.71, 0.043, 0.057), (0, 0.914, front + 0.006), T_MAIN, 0.008))
    H.append(box((1.62, 0.011, 0.021), (0, 0.937, front + 0.006), T_LIGHT, bevel=0))

# Ribbed exterior, with the pipes and window strips above the service plinth.
for side in (-1, 1):
    x = side * 0.835
    for z in (-0.73, -0.32, 0.08, 0.4):
        H.append(box((0.061, 0.52, 0.052), (x, 0.425, z), STEEL, 0.006))
    for z in (-0.55, -0.01, 0.24):
        H.append(box((0.033, 0.21, 0.24), (x, 0.444, z), T_DARK, 0.008))
        H.append(box((0.041, 0.062, 0.20), (x, 0.543, z), RECESS, 0.003))
        H.append(box((0.045, 0.024, 0.163), (x, 0.548, z), AMBER, bevel=0, grade=0))
    H.append(tube(0.026, 1.13, 8, (side * 0.886, 0.265, -0.195), GM_D))
    for z in (-0.68, -0.23, 0.29):
        H.append(tube(0.04, 0.07, 8, (side * 0.886, 0.265, z), STEEL))

# Blast door panels and a shallow approach with guide rails and a striped edge.
H.extend([
    box((1.22, 0.53, 0.11), (0, 0.405, 0.475), GM_D, 0.02),
    box((1.09, 0.38, 0.023), (0, 0.386, 0.541), RECESS, 0.008),
    box((1.31, 0.083, 0.18), (0, 0.65, 0.476), T_MAIN, 0.018),
    box((0.91, 0.021, 0.023), (0, 0.599, 0.572), AMBER, bevel=0, grade=0),
    box((1.27, 0.025, 0.392), (0, 0.161, 0.721), GM_L, 0.005),
])
for side in (-1, 1):
    for i in range(4):
        H.append(box((0.49, 0.053, 0.022), (side * 0.257, 0.244 + i * 0.078, 0.565),
                     T_DARK if i % 3 == 0 else GM, 0.004))
    H.append(box((0.052, 0.054, 0.345), (side * 0.58, 0.184, 0.716), GM_D, 0.007))
    H.append(box((0.022, 0.011, 0.323), (side * 0.41, 0.18, 0.715), RECESS, bevel=0))
    H.append(light((side * 0.626, 0.595, 0.574), 0.052))
H.extend(threshold(0, 0.184, 0.881, 1.11, 0.07, 7))

# Furnace exhaust rises above the roof; the lip surrounds a dark opening.
for x, z, stack_top in ((0.60, -0.66, 1.84), (0.34, -0.68, 1.57)):
    H.extend([
        cyl(0.124, 0.137, 0.07, 12, (x, 0.9, z), GM_D),
        drum(0.092, 0.076, stack_top - 0.9, 12, (x, (stack_top + 0.9) / 2, z), 0xA8A598, 0.005),
        cyl(0.105, 0.093, 0.084, 12, (x, stack_top - 0.082, z), 0xB54C2B),
        cyl(0.095, 0.096, 0.078, 12, (x, stack_top - 0.281, z), 0xB54C2B),
        cyl(0.101, 0.097, 0.032, 12, (x, stack_top - 0.146, z), STEEL),
        cyl(0.112, 0.112, 0.03, 12, (x, 0.985, z), GM_D),
        cyl(0.106, 0.092, 0.029, 12, (x, stack_top - 0.019, z), RECESS),
        rim(0.066, 0.108, stack_top, STEEL, centre=(x, z), steps=12),
        cyl(0.053, 0.053, 0.006, 12, (x, stack_top - 0.003, z), EXHAUST, grade=0),
    ])
H.append(box((0.68, 0.092, 0.329), (0.36, 0.916, -0.179), GM_D, 0.011))
for x in (0.202, 0.518):
    H.extend(cooling_fan(x, 0.98, -0.179, 0.14))
# Steam pipes run on saddles over each roof ridge and return into the boiler room.
for z in (-0.41, 0.02, 0.45):
    H.append(box((0.231, 0.054, 0.069), (-0.32, 0.944, z), GM_D, 0.006))
for x in (-0.37, -0.27):
    H.append(tube(0.034, 1.226, 8, (x, 0.987, -0.163), 0xAF7341))
    for z in (-0.776, 0.45):
        H.append(cyl(0.039, 0.039, 0.27, 8, (x, 0.882, z), 0xAF7341))
    for z in (-0.41, 0.02, 0.45):
        H.append(tube(0.044, 0.05, 8, (x, 0.987, z), GM_D))

# A service crane with the jib angled across the roof and over the apron.
x = -0.65
def jib(t, y):
    return (x + 0.86 * t, y, -0.04 + 0.51 * t)


H.extend([
    box((0.24, 0.11, 0.24), jib(0, 0.929), GM_D, 0.008),
    cyl(0.099, 0.137, 0.38, 8, jib(0, 1.162), HAZ),
    cyl(0.14, 0.14, 0.072, 8, jib(0, 1.284), GM_D),
    beam(jib(-0.25, 1.50), jib(1.38, 1.50), 0.089, 0.052, HAZ),
    beam(jib(-0.25, 1.32), jib(1.38, 1.32), 0.063, 0.048, 0xAC702B),
    box((0.187, 0.195, 0.202), jib(-0.237, 1.393), GM, 0.012),
    box((0.145, 0.094, 0.12), jib(1.28, 1.291), RECESS, 0.007),
    beam(jib(1.28, 1.29), jib(1.28, 0.886), 0.016, 0.016, RECESS),
    box((0.107, 0.084, 0.065), jib(1.28, 0.874), HAZ, 0.006),
    light(jib(1.38, 1.53), 0.049),
])
for i in range(10):
    t = -0.25 + i * 0.163
    y0, y1 = (1.50, 1.32) if i % 2 else (1.32, 1.50)
    H.append(beam(jib(t, y0), jib(t + 0.163, y1), 0.033, 0.035, HAZ))
for t in (-0.25, 1.38):
    H.append(beam(jib(t, 1.32), jib(t, 1.50), 0.047, 0.045, GM_D))

# Pressure tank bank at the end of the loading apron. Exposed return pipes
# run back into the furnace hall underneath the roof line.
for x in (0.735, 0.907):
    H.extend([
        drum(0.079, 0.077, 0.66, 12, (x, 0.478, 0.634), 0xBA7543, 0.01),
        cyl(0.084, 0.055, 0.076, 12, (x, 0.841, 0.634), 0xD6B279),
        cyl(0.029, 0.028, 0.072, 8, (x, 0.903, 0.634), STEEL),
        tube(0.026, 0.387, 8, (x, 0.932, 0.457), 0x916138),
        cyl(0.024, 0.024, 0.514, 8, (x, 0.679, 0.279), 0x916138),
    ])
    for y in (0.205, 0.661, 0.777):
        H.append(cyl(0.085, 0.085, 0.042, 12, (x, y, 0.634), GM_D if y != 0.661 else T_MAIN))

H.append(box((0.144, 0.067, 0.085), (0.867, 0.456, 0.278), GM_D, 0.007))

# An access platform spans both stacks above the cooling fans.
H.append(box((0.607, 0.037, 0.154), (0.466, 1.241, -0.51), 0xBCA467, 0.004))
for x in (0.205, 0.476, 0.731):
    H.append(beam((x, 0.898, -0.59), (x, 1.225, -0.464), 0.03, 0.036, GM_D))
    H.append(box((0.017, 0.115, 0.017), (x, 1.306, -0.45), STEEL, 0))
H.append(box((0.568, 0.021, 0.021), (0.466, 1.361, -0.45), 0xEAAC3F, 0))

# Overhead travelling crane with a suspended lifting magnet above the loading bay.
YELLOW = 0xF5A329
for side in (-1, 1):
    x = side*0.657
    H.extend([
        box((0.1, 1.021, 0.11), (x, 0.654, 0.559), STEEL, 0.012),
        box((0.137, 0.453, 0.152), (x, 0.379, 0.553), T_MAIN, 0.012),
        beam((x, 0.692, 0.322), (x, 1.09, 0.558), 0.052, 0.065, YELLOW),
        box((0.171, 0.07, 0.185), (x, 1.121, 0.565), RECESS, 0.008),
        light((x, 1.204, 0.553), 0.063)
    ])
for y in (1.047, 1.187):
    H.append(box((1.523, 0.042, 0.116), (0, y, 0.678), YELLOW, 0.005))
for i in range(10):
    x = -0.75 + i*0.15
    a, b = (1.051, 1.179) if i % 2 else (1.179, 1.051)
    H.append(beam((x, a, 0.675), (x+0.15, b, 0.675), 0.029, 0.048, YELLOW))
H.append(box((0.26, 0.217, 0.2), (-0.276, 1.113, 0.681), T_MAIN, 0.019))
for x in (-0.332, -0.22):
    H.append(cyl(0.009, 0.009, 0.233, 6, (x, 0.897, 0.696), RECESS))
H.append(drum(0.133, 0.087, 0.068, 10, (-0.276, 0.788, 0.696), YELLOW, 0.005))
H.append(cyl(0.136, 0.136, 0.036, 10, (-0.276, 0.741, 0.696), GM_D))

join(H, "hull", ao=(0.24, 0.32))
export_building("fab-plant")
