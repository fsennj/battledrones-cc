"""Raise the headquarters around a domed command centre and four security towers."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
from lib import _finish
from building_detail import CONCRETE, RECESS, STEEL, beam, cooling_fan, export_building, grille, marking, threshold


def dome(radius, base):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=radius, segments=24, ring_count=12)
    obj = bpy.context.object
    mesh = bmesh.new()
    mesh.from_mesh(obj.data)
    for vertex in [v for v in mesh.verts if v.co.z < -1e-5]:
        mesh.verts.remove(vertex)
    mesh.to_mesh(obj.data)
    mesh.free()
    return _finish(obj, 0x20869A, (0, base, 0), (0, 0, 0), 0, grade=0.53)


H = [
    octo(2.96, 2.96, 0.13, 0.02, (0, 0.065, 0), GM_D),
    octo(2.86, 2.86, 0.045, 0, (0, 0.145, 0), CONCRETE),
    box((2.29, 0.41, 2.29), (0, 0.367, 0), GM, 0.05, taper=0.05),
    box((2.24, 0.08, 2.24), (0, 0.571, 0), RECESS, 0.018),
    octo(2.16, 2.16, 0.046, 0.025, (0, 0.62, 0), 0x807E6F),
]

# Broad team shoulders and raised walkways surround the dome.
for side in (-1, 1):
    H.append(box((0.26, 0.052, 1.34), (side * 0.91, 0.646, 0), GM_D, 0.009))
    for i in range(-2, 3):
        H.append(box((0.269, 0.038, 0.246), (side * 0.907, 0.688, i * 0.26),
                     T_MAIN if abs(i) == 2 else 0x96917B, 0.006))
    H.extend(cooling_fan(side * 0.91, 0.727, 0, 0.149))
    for z in (-0.26, 0.26):
        H.extend(grille(side * 0.91, 0.714, z, 0.2, 0.17, 4))
    # Safety rails run between the observation towers.
    for z in (-0.62, 0, 0.62):
        H.append(box((0.024, 0.154, 0.024), (side * 1.092, 0.695, z), GM_D, 0))
    H.append(box((0.025, 0.021, 1.28), (side * 1.092, 0.775, 0), HAZ, 0))
    H.append(box((0.04, 0.034, 1.18), (side * 1.06, 0.681, 0), T_DARK, 0.004))
    H.append(box((1.34, 0.052, 0.26), (0, 0.646, side * 0.91), GM_D, 0.009))
    for i in range(-1, 2):
        H.append(box((0.271, 0.041, 0.234), (i * 0.284, 0.688, side * 0.91),
                     T_MAIN if i == 0 else 0x96917B, 0.006))
    H.extend(threshold(0, 0.712, side * 1.038, 0.82, 0.045, 8))
    H.append(box((1.18, 0.034, 0.04), (0, 0.681, side * 1.06), T_DARK, 0.004))
    for x in (-0.54, 0.54):
        H.extend(grille(x, 0.682, side * 0.9, 0.21, 0.14, 3))

# Armoured security towers with raised observation rooms and independent service hatches.
for sx in (-1, 1):
    for sz in (-1, 1):
        x, z = sx * 1.05, sz * 1.05
        H.extend([
            octo(0.73, 0.73, 0.10, 0.08, (x, 0.198, z), GM_D),
            drum(0.31, 0.24, 0.60, 8, (x, 0.492, z), GM, 0.016),
            cyl(0.31, 0.31, 0.054, 8, (x, 0.37, z), STEEL),
            drum(0.257, 0.29, 0.11, 8, (x, 0.742, z), RECESS, 0.012),
            cyl(0.28, 0.28, 0.048, 8, (x, 0.803, z), AMBER, grade=0),
            drum(0.32, 0.255, 0.095, 8, (x, 0.869, z), T_MAIN, 0.021),
            cyl(0.201, 0.211, 0.04, 8, (x, 0.925, z), GM_D),
            drum(0.176, 0.145, 0.068, 8, (x, 0.966, z), 0x908C76, 0.006),
            box((0.18, 0.049, 0.126), (x, 1.012, z), RECESS, 0.007),
            box((0.134, 0.029, 0.018), (x, 1.014, z + sz * 0.069), AMBER, 0),
            cyl(0.029, 0.034, 0.17, 8, (x + sx * 0.16, 0.989, z), GM_D),
            light((x + sx * 0.16, 1.091, z), 0.045),
            box((0.14, 0.26, 0.033), (x, 0.24, z + sz * 0.289), T_DARK, 0.008),
            box((0.03, 0.1, 0.21), (x + sx * 0.268, 0.52, z), GM_D, 0.006),
        ])

# Concentric trim follows the command dome, with radial ribs rising from the collar.
base, radius = 0.654, 0.69
H.append(dome(radius, base))
H.append(cyl(0.72, 0.72, 0.063, 24, (0, base + 0.01, 0), T_DARK))
H.append(torus(0.70, 0.025, (0, base + 0.047, 0), T_MAIN, seg=24, rot=(math.pi / 2, 0, 0)))
H.append(torus(0.51, 0.019, (0, base + 0.47, 0), GM_D, seg=24, rot=(math.pi / 2, 0, 0)))
for i in range(8):
    a = math.tau * (i + 0.5) / 8
    rib = [(math.cos(a) * 0.695 * math.cos(t), base + 0.695 * math.sin(t),
            math.sin(a) * 0.695 * math.cos(t)) for t in (0.09, 0.34, 0.6, 0.86, 1.12, 1.3)]
    for start, end in zip(rib, rib[1:]):
        H.append(beam(start, end, 0.034, 0.029, GM_D))

H.extend([
    drum(0.29, 0.29, 0.086, 10, (0, 1.299, 0), GM_D, 0.012),
    drum(0.275, 0.24, 0.057, 10, (0, 1.362, 0), AMBER, grade=0),
    drum(0.29, 0.218, 0.074, 10, (0, 1.42, 0), T_MAIN, 0.009),
    cyl(0.04, 0.073, 0.105, 8, (0, 1.482, 0), GM_D),
    cyl(0.013, 0.028, 0.36, 6, (0, 1.703, 0), STEEL),
    beam((-0.15, 1.695, 0), (0.15, 1.695, 0), 0.02, 0.022, GM_D),
    beam((0, 1.776, -0.09), (0, 1.776, 0.09), 0.018, 0.018, GM_L),
    sphere(0.048, (0, 1.914, 0), AMBER),
])

# Outside service shutters and the inset blast door and approach.
for x in (-1.115, 1.115):
    for z in (-0.67, -0.23, 0.23, 0.67):
        H.append(box((0.06, 0.28, 0.33), (x, 0.35, z), RECESS, 0.01))
        H.append(box((0.07, 0.041, 0.24), (x, 0.422, z), AMBER, bevel=0, grade=0))
for x in (-0.65, 0.65):
    H.append(box((0.17, 0.38, 0.17), (x, 0.36, 1.10), GM_L, 0.018))
    H.append(box((0.078, 0.15, 0.025), (x, 0.405, 1.191), T_MAIN, 0.005))
H.extend([
    box((1.12, 0.37, 0.12), (0, 0.348, 1.125), RECESS, 0.02),
    box((1.19, 0.11, 0.18), (0, 0.554, 1.132), T_MAIN, 0.017),
    box((0.79, 0.026, 0.028), (0, 0.506, 1.229), AMBER, bevel=0, grade=0),
    box((1.12, 0.027, 0.29), (0, 0.172, 1.31), GM_L, 0.008),
])
for i in range(5):
    H.append(box((0.91, 0.034, 0.037), (0, 0.223 + i * 0.06, 1.193), GM, 0.004))
H.extend(threshold(0, 0.187, 1.364, 1.10, 0.14, 6))

# A tracking dish on the rear tower, tilted toward the entrance. The feed
# sits at the focus of the shallow paraboloid, supported by three struts.
def panel_point(radius, angle, lift=0):
    a = radius * math.cos(angle)
    b = radius * math.sin(angle)
    h = radius * radius * 0.67 + lift
    return (-1.015 + 0.8*a - 0.36*b + 0.48*h, 1.49 + 0.8*b + 0.6*h,
            -1.02 - 0.6*a - 0.48*b + 0.64*h)


H.extend([
    cyl(0.076, 0.12, 0.41, 10, (-1.05, 1.212, -1.05), GM_D),
    cyl(0.19, 0.18, 0.05, 10, (-1.05, 1.155, -1.05), STEEL),
    cyl(0.139, 0.152, 0.13, 10, (-1.05, 1.402, -1.05), T_MAIN),
])
feed = panel_point(0, 0, 0.373)
for i in range(18):
    a, b = math.tau*i/18, math.tau*(i+1)/18
    vertices = [panel_point(0, 0)]
    for r in (0.15, 0.29, 0.421):
        vertices.extend((panel_point(r, a), panel_point(r, b)))
    H.append(marking(vertices, [(0, 1, 2), (1, 3, 4, 2), (3, 5, 6, 4)],
                     (0xBDBBA5, 0xD5D0BA, 0xC6C7BB)[i % 3]))
    H.append(beam(vertices[5], vertices[6], 0.018, 0.024, STEEL))
    if i % 6 == 0:
        H.append(beam(vertices[5], feed, 0.019, 0.019, RECESS))
H.append(sphere(0.052, feed, GM_D))
H.append(light(panel_point(0, 0, 0.416), 0.042))

# The opposing tower carries a triangulated radio mast and warning lamps.
for floor in range(3):
    y = 1.006 + floor * 0.248
    r = 0.137 - 0.031 * floor
    for side in (-1, 1):
        H.append(beam((1.05 + side*r, y, -1.05), (1.05 + side*(r-0.031), y+0.248, -1.05),
                      0.034, 0.04, STEEL if floor != 1 else 0xAB4925))
        H.append(beam((1.05 + side*r, y, -1.05), (1.05 - side*(r-0.031), y+0.248, -1.05),
                      0.018, 0.018, GM_L))
H.append(box((0.36, 0.044, 0.085), (1.05, 1.749, -1.05), GM_D, 0.005))
for x in (0.90, 1.20):
    H.append(cyl(0.013, 0.017, 0.21, 6, (x, 1.855, -1.05), STEEL))
    H.append(light((x, 1.971, -1.05), 0.055))

# Copper service conduits frame the illuminated docking portal.
for side in (-1, 1):
    for offset in (0, 0.072):
        x = side * (0.515 + offset)
        H.append(cyl(0.028, 0.028, 0.36, 8, (x, 0.375, 1.237), 0xAB693A))
        H.append(cyl(0.035, 0.035, 0.055, 8, (x, 0.289, 1.237), STEEL))
    H.append(box((0.168, 0.047, 0.102), (0.553 * side, 0.556, 1.242), GM_D, 0.006))
    H.append(light((side * 0.56, 0.56, 1.296), 0.044))

# Cantilevered command gallery over the main door, with angled wraparound glazing.
H.extend([
    box((1.37, 0.067, 0.45), (0, 0.705, 1.059), STEEL, 0.013),
    box((1.26, 0.161, 0.349), (0, 0.811, 1.073), RECESS, 0.018),
    box((1.417, 0.069, 0.449), (0, 0.924, 1.078), 0xC0BBA5, 0.016, taper=0.07),
    box((0.282, 0.018, 0.407), (0, 0.963, 1.076), T_MAIN, 0.004),
])
for i in range(-3, 4):
    H.append(box((0.15, 0.122, 0.032), (i * 0.174, 0.818, 1.253),
                 0x548A98 if i % 2 else 0x7FB1B1, 0.005, rot=(0.19, 0, 0)))
for side in (-1, 1):
    H.append(beam((side * 0.65, 0.41, 1.156), (side * 0.65, 0.68, 1.244), 0.066, 0.062, GM_L))
    H.append(box((0.023, 0.103, 0.26), (side * 0.634, 0.813, 1.077), 0x406671, 0.004))
    H.append(light((side * 0.63, 0.915, 1.306), 0.047))
    # Twin searchlights on swivel mounts above the forward guard towers.
    x = side * 1.05
    H.append(cyl(0.081, 0.1, 0.134, 8, (x, 1.087, 1.05), GM_D))
    H.append(box((0.317, 0.142, 0.157), (x, 1.193, 1.073), T_DARK, 0.016))
    for dx in (-0.075, 0.075):
        H.append(tube(0.066, 0.12, 10, (x+dx, 1.197, 1.153), STEEL))
        H.append(tube(0.05, 0.012, 10, (x+dx, 1.197, 1.216), 0xFFDE91, grade=0))

# A segmented titanium shell wraps the sides of the observatory. A narrow
# break between each panel leaves the glazed dome visible from the air.
def shell_point(angle, elevation, radius):
    return (math.cos(angle)*radius*math.cos(elevation), base+radius*math.sin(elevation),
            math.sin(angle)*radius*math.cos(elevation))


for panel in (0, 1, 3, 4, 5, 7):
    a = panel*math.pi/4
    for lower, upper, metal in ((0.15, 0.39, T_MAIN), (0.41, 0.61, 0xD5D8CC),
                                (0.63, 0.68, T_DARK)):
        arc = [a + step*0.154 for step in range(-2, 3)]
        vertices = [shell_point(az, el, 0.729) for az in arc for el in (lower, upper)]
        H.append(marking(vertices, [(i, i+1, i+3, i+2) for i in range(0, 8, 2)], metal))
    H.append(beam(shell_point(a, 0.17, 0.737), shell_point(a, 0.34, 0.737), 0.049, 0.018, AMBER))

# Deep flank buttresses and two inset light bars on each tower.
for side in (-1, 1):
    for z in (-0.52, 0.52):
        H.append(box((0.23, 0.57, 0.27), (side*1.27, 0.404, z), T_DARK, 0.035,
                     rot=(0, 0, side*0.25)))
        H.append(box((0.265, 0.058, 0.299), (side*1.237, 0.677, z), T_MAIN, 0.012))
        H.append(box((0.193, 0.016, 0.052), (side*1.237, 0.712, z), 0xE2DFCD, 0))
    for end in (-1, 1):
        x, z = side*1.05, end*1.05
        for y, r, color in ((0.444, 0.303, T_DARK), (0.518, 0.294, T_MAIN),
                            (0.578, 0.283, 0xDDD9C3)):
            H.append(cyl(r, r+0.006, 0.07 if y < 0.55 else 0.036, 8, (x, y, z), color))
        H.append(cyl(0.319, 0.319, 0.033, 8, (x, 0.802, z), AMBER, grade=0))
    # Chevron on the roof of the control gallery.
    H.append(beam((side*0.27, 0.984, 1.171), (0, 0.984, 1.006), 0.074, 0.03, T_DARK))
    H.append(beam((side*0.26, 0.99, 1.151), (0, 0.99, 0.986), 0.048, 0.032, 0xFFF4D8))

join(H, "hull", ao=(0.24, 0.33))
export_building("hq")
