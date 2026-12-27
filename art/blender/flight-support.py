"""Export the airfield and its independent, yawing radar installation."""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
import bpy

import lib as a
from building_detail import CONCRETE, RECESS, STEEL, beam, export_building, grille, marking, rim, threshold


OFF_WHITE = 0xD1D4CB


def airpad():
    # The markings are flush so the aircraft can hover and land over an unobstructed pad.
    hull = [
        a.box((1.95, 0.125, 1.95), (0, 0.0625, 0), a.GM_D, bevel=0.033, taper=0.026),
        a.box((1.895, 0.044, 1.895), (0, 0.139, 0), CONCRETE, bevel=0.012),
        a.cyl(0.795, 0.845, 0.048, 40, (0, 0.175, 0), a.GM_D, bevel=0.008),
        a.cyl(0.771, 0.785, 0.014, 40, (0, 0.195, 0), 0x51585B),
        rim(0.765, 0.79, 0.204, STEEL, steps=40),
        rim(0.605, 0.623, 0.204, a.T_DARK, steps=40),
        a.box((0.328, 0.01, 0.064), (0, 0.207, 0), OFF_WHITE, bevel=0),
    ]
    for x in (-0.148, 0.148):
        hull.append(a.box((0.061, 0.01, 0.468), (x, 0.207, 0), OFF_WHITE, bevel=0))
        for side in (-1, 1):
            hull.append(a.box((0.194, 0.006, 0.027), (x * 1.85, 0.207, side * 0.335),
                              a.GM_L, bevel=0))
    for i in range(8):
        angle = math.tau * (i + 0.5) / 8
        hull.append(rim(0.627, 0.696, 0.206, a.T_MAIN, start=angle - 0.32, end=angle + 0.32, steps=5))
        hull.append(rim(0.626, 0.642, 0.207, a.T_LIGHT, start=angle - 0.29, end=angle + 0.29, steps=5))
        x, z = math.cos(angle), math.sin(angle)
        hull.append(a.box((0.074, 0.022, 0.058), (x * 0.739, 0.21, z * 0.739), RECESS, bevel=0.006,
                          rot=(0, -angle - math.pi / 2, 0)))
        hull.append(a.light((x * 0.742, 0.228, z * 0.742), 0.031))
    for z in (-0.804, 0.834):
        hull.extend(threshold(0, 0.168, z, 0.54, 0.095, 4))
    for side in (-1, 1):
        for z in (-0.67, 0.67):
            hull.append(a.box((0.125, 0.047, 0.117), (side * 0.854, 0.161, z), a.GM_D, bevel=0.009))
            hull.append(a.light((side * 0.854, 0.197, z), 0.048))
        hull.append(a.box((0.115, 0.007, 0.51), (side * 0.872, 0.164, 0.302), a.T_DARK,
                          bevel=0))
        for z in (0.103, 0.298, 0.493):
            hull.append(a.box((0.055, 0.007, 0.052), (side * 0.873, 0.17, z), OFF_WHITE,
                              bevel=0))
    for z in (-0.53, 0.53):
        side = math.copysign(1, z)
        hull.append(marking([(-0.081, 0.204, z - side * 0.044), (0.081, 0.204, z - side * 0.044),
                             (0, 0.204, z + side * 0.064)], [(2, 1, 0) if side > 0 else (0, 1, 2)],
                            OFF_WHITE))

    # Dim perimeter lamps: low posts on the apron slab, heads turned toward the pad.
    for lx, lz in ((0.92, 0.0), (-0.92, 0.0), (0.0, 0.92), (0.0, -0.92), (-0.90, 0.90), (0.90, 0.90)):
        hull.append(a.box((0.09, 0.025, 0.09), (lx, 0.173, lz), a.GM_D, bevel=0.006))
        hull.append(a.cyl(0.015, 0.019, 0.20, 8, (lx, 0.261, lz), STEEL))
        hull.append(a.box((0.055, 0.028, 0.075), (lx, 0.372, lz), a.GM_D, bevel=0.005,
                          rot=(0, math.atan2(-lx, -lz), 0)))
        hull.append(a.light((lx, 0.39, lz), 0.022))

    # Steel slab seams: dark joint lines in the apron, kept clear of the landing circle.
    for sx in (-0.78, 0.78):
        for z0, z1 in ((-0.95, -0.34), (0.34, 0.95)):
            hull.append(marking([(sx - 0.007, 0.1635, z0), (sx + 0.007, 0.1635, z0),
                                 (sx + 0.007, 0.1635, z1), (sx - 0.007, 0.1635, z1)],
                                [(0, 1, 2, 3)], RECESS))
    for sz in (-0.78, 0.78):
        for x0, x1 in ((-0.95, -0.34), (0.34, 0.95)):
            hull.append(marking([(x0, 0.1635, sz - 0.007), (x1, 0.1635, sz - 0.007),
                                 (x1, 0.1635, sz + 0.007), (x0, 0.1635, sz + 0.007)],
                                [(0, 1, 2, 3)], RECESS))

    # Retractable chocks: low wedges in recessed housings just outside the circle.
    for dx, dz in ((1, 1), (1, -1), (-1, 1), (-1, -1)):
        cx, cz = dx * 0.625, dz * 0.625
        ang = math.atan2(dx, dz)
        ux, uz = dx * 0.7071, dz * 0.7071
        hull.append(a.box((0.17, 0.009, 0.10), (cx, 0.166, cz), a.GM_D, bevel=0.003, rot=(0, ang, 0)))
        for off in (-0.05, 0.05):
            px, pz = cx - uz * off, cz + ux * off
            hull.append(a.box((0.055, 0.022, 0.075), (px, 0.183, pz), a.T_DARK, bevel=0.004,
                              taper=0.15, rot=(0, ang, 0)))
            hull.append(a.box((0.03, 0.012, 0.012), (px - ux * 0.04, 0.182, pz - uz * 0.04),
                              a.T_LIGHT, bevel=0, rot=(0, ang, 0)))

    # The cabin projects over the tower footing; its angled glass wraps around the landing zone.
    tx, tz = 0.666, -0.667
    hull.extend([
        a.box((0.36, 0.07, 0.36), (tx, 0.19, tz), RECESS, bevel=0.013),
        a.box((0.28, 0.55, 0.28), (tx, 0.486, tz), a.GM, taper=0.1, bevel=0.014),
        a.box((0.42, 0.069, 0.42), (tx, 0.722, tz), STEEL, taper=0.16, bevel=0.013),
        a.box((0.356, 0.172, 0.356), (tx, 0.812, tz), RECESS, bevel=0.012),
        a.box((0.423, 0.091, 0.423), (tx, 0.831, tz), a.AMBER, bevel=0.01, grade=0),
        a.box((0.469, 0.055, 0.469), (tx, 0.904, tz), a.T_MAIN, taper=0.19, bevel=0.013),
        a.box((0.36, 0.017, 0.36), (tx, 0.936, tz), a.GM_L, taper=0.12, bevel=0.007),
        a.cyl(0.035, 0.044, 0.04, 8, (tx + 0.102, 0.948, tz - 0.113), a.GM_D),
        a.cyl(0.011, 0.017, 0.27, 8, (tx + 0.102, 1.093, tz - 0.113), STEEL),
        a.light((tx + 0.102, 1.239, tz - 0.113), 0.037),
    ])
    for x in (tx - 0.195, tx, tx + 0.195):
        hull.append(a.box((0.027, 0.121, 0.03), (x, 0.824, tz + 0.215), a.GM_D, bevel=0.004))
    for z in (tz - 0.165, tz, tz + 0.165):
        hull.append(a.box((0.029, 0.121, 0.025), (tx - 0.215, 0.824, z), a.GM_D, bevel=0.004))
    for x in (tx - 0.112, tx - 0.015):
        hull.append(a.box((0.017, 0.45, 0.024), (x, 0.43, tz + 0.147), a.GM_D, bevel=0))
    for y in (0.246, 0.322, 0.398, 0.474, 0.55, 0.626):
        hull.append(a.box((0.1, 0.014, 0.02), (tx - 0.064, y, tz + 0.157), STEEL, bevel=0))
    hull.append(beam((tx, 0.571, tz + 0.13), (tx, 0.707, tz + 0.212), 0.047, 0.038, a.GM_D))
    hull.extend(grille(tx - 0.064, 0.955, tz, 0.135, 0.145, 3))

    # Service tanks and the transfer hose sit in the opposite corner.
    hull.append(a.box((0.383, 0.05, 0.421), (-0.716, 0.186, -0.663), a.GM_D, bevel=0.009))
    for z in (-0.788, -0.569):
        hull.append(a.tube(0.082, 0.305, 12, (-0.735, 0.275, z), a.GM_L, rot=(0, math.pi / 2, 0)))
        for x in (-0.808, -0.669):
            hull.append(a.tube(0.086, 0.037, 12, (x, 0.275, z), a.T_MAIN, rot=(0, math.pi / 2, 0)))
        hull.append(a.tube(0.035, 0.061, 8, (-0.566, 0.275, z), a.GM_D, rot=(0, math.pi / 2, 0)))
    hull.append(a.tube(0.021, 0.22, 8, (-0.544, 0.275, -0.678), a.GM_D))
    hull.append(a.cyl(0.04, 0.035, 0.024, 8, (-0.544, 0.291, -0.675), a.HAZ))
    # Fuel service point beside the tanks: pedestal, hose reel and guard bollards.
    hull.append(a.box((0.34, 0.025, 0.26), (-0.48, 0.1735, -0.82), CONCRETE, bevel=0.006))
    hull.append(a.box((0.15, 0.24, 0.11), (-0.42, 0.306, -0.82), a.GM_D, bevel=0.01))
    hull.append(a.box((0.17, 0.025, 0.13), (-0.42, 0.438, -0.82), STEEL, bevel=0.006))
    hull.append(a.box((0.008, 0.17, 0.07), (-0.343, 0.30, -0.82), RECESS, bevel=0))
    hull.append(a.box((0.16, 0.02, 0.03), (-0.42, 0.40, -0.77), a.HAZ, bevel=0))
    hull.append(a.light((-0.42, 0.455, -0.82), 0.02))
    hull.append(a.drum(0.075, 0.075, 0.045, 12, (-0.57, 0.208, -0.82), a.GM_D, bevel=0.006))
    hull.append(a.cyl(0.022, 0.022, 0.06, 8, (-0.57, 0.21, -0.82), STEEL))
    hull.append(a.cyl(0.012, 0.012, 0.16, 8, (-0.50, 0.27, -0.82), a.GM_D))
    hull.append(a.tube(0.012, 0.12, 8, (-0.47, 0.19, -0.82), a.GM_D, rot=(0, math.pi / 2, 0)))
    hull.append(a.box((0.03, 0.05, 0.02), (-0.41, 0.20, -0.82), a.GM_D, bevel=0.003))
    for bx in (-0.28, -0.66):
        hull.append(a.cyl(0.03, 0.034, 0.02, 10, (bx, 0.196, -0.82), a.GM_D))
        hull.append(a.cyl(0.022, 0.026, 0.14, 10, (bx, 0.275, -0.82), a.GM_D))
        hull.append(a.box((0.05, 0.012, 0.05), (bx, 0.35, -0.82), a.T_DARK, bevel=0.003))
    hull.extend(grille(-0.48, 0.172, -0.68, 0.20, 0.12, 3))

    # Steel service plate and cable drum in the empty north-west corner.
    hull.append(a.box((0.36, 0.009, 0.36), (-0.74, 0.166, 0.74), STEEL, bevel=0.003))
    for px in (-0.86, -0.62):
        for pz in (0.62, 0.86):
            hull.append(a.cyl(0.012, 0.012, 0.012, 8, (px, 0.175, pz), a.GM_D))
    hull.append(a.box((0.22, 0.10, 0.16), (-0.74, 0.216, 0.74), a.GM_L, bevel=0.008))
    hull.append(a.box((0.24, 0.018, 0.18), (-0.74, 0.275, 0.74), a.T_DARK, bevel=0.005))
    hull.append(a.drum(0.09, 0.09, 0.06, 12, (-0.55, 0.191, 0.86), a.GM_D, bevel=0.006))
    hull.append(a.cyl(0.025, 0.025, 0.075, 8, (-0.55, 0.195, 0.86), STEEL))

    # Protected equipment bay in the south-east corner, off the landing zone.
    hull.append(a.box((0.36, 0.03, 0.36), (0.70, 0.176, 0.70), CONCRETE, bevel=0.006))
    hull.append(a.box((0.20, 0.30, 0.26), (0.62, 0.341, 0.70), a.GM_D, bevel=0.01))
    hull.append(a.box((0.01, 0.22, 0.16), (0.724, 0.34, 0.70), RECESS, bevel=0))
    for vy in (0.38, 0.42, 0.46):
        hull.append(a.box((0.008, 0.018, 0.14), (0.724, vy, 0.70), STEEL, bevel=0))
    hull.append(a.box((0.24, 0.03, 0.30), (0.62, 0.501, 0.70), STEEL, bevel=0.006))
    hull.append(a.light((0.54, 0.53, 0.58), 0.022))
    hull.append(a.box((0.18, 0.16, 0.18), (0.82, 0.271, 0.62), a.T_DARK, bevel=0.008))
    hull.append(a.box((0.14, 0.12, 0.14), (0.81, 0.371, 0.63), a.GM_L, bevel=0.008))
    hull.append(a.box((0.145, 0.02, 0.145), (0.81, 0.40, 0.63), a.T_LIGHT, bevel=0))
    hull.append(a.cyl(0.055, 0.055, 0.20, 12, (0.82, 0.29, 0.82), a.GM_D, bevel=0.006))
    hull.append(a.cyl(0.058, 0.058, 0.03, 12, (0.82, 0.32, 0.82), a.T_MAIN))
    hull.append(a.cyl(0.03, 0.03, 0.03, 8, (0.82, 0.40, 0.82), STEEL))
    for gz in (0.60, 0.80):
        hull.append(a.box((0.03, 0.18, 0.03), (0.48, 0.28, gz), a.GM_D, bevel=0.005))
    hull.append(a.box((0.03, 0.03, 0.24), (0.48, 0.375, 0.70), STEEL, bevel=0.004))

    # Windsock outside the landing circle, alongside the control room.
    mx, mz = 0.92, -0.92
    hull.append(a.box((0.11, 0.025, 0.11), (mx, 0.174, mz), a.GM_D, bevel=0.006))
    hull.append(a.drum(0.030, 0.018, 1.18, 8, (mx, 0.76, mz), STEEL))
    hull.append(a.cyl(0.040, 0.045, 0.035, 8, (mx, 0.205, mz), a.GM_D))
    hull.append(a.cyl(0.026, 0.030, 0.04, 8, (mx, 1.32, mz), a.GM_D))
    hull.append(beam((mx, 0.92, mz), (0.96, 0.175, -0.90), 0.014, 0.014, a.GM_D))
    hull.append(beam((mx, 0.92, mz), (0.90, 0.175, -0.96), 0.014, 0.014, a.GM_D))
    hull.append(a.tube(0.035, 0.09, 8, (mx, 1.36, mz + 0.045), STEEL))
    hull.append(a.cone(0.075, 0.42, 10, (mx, 1.36, mz + 0.21), a.HAZ, rot=(math.pi / 2, 0, 0)))
    hull.append(a.tube(0.052, 0.05, 8, (mx, 1.36, mz + 0.13), a.T_MAIN))
    hull.append(beam((mx, 1.18, mz), (mx, 1.18, mz + 0.16), 0.012, 0.012, STEEL))
    hull.append(a.box((0.10, 0.018, 0.17), (mx, 1.18, mz + 0.085), a.T_MAIN, bevel=0))
    hull.append(beam((mx, 1.02, mz), (mx, 1.02, mz + 0.16), 0.012, 0.012, STEEL))
    hull.append(a.box((0.10, 0.018, 0.17), (mx, 1.02, mz + 0.085), a.HAZ, bevel=0))
    hull.append(a.cyl(0.008, 0.008, 0.07, 6, (mx, 1.375, mz), STEEL))
    hull.append(a.light((mx, 1.42, mz), 0.04))

    a.join(hull, "hull", ao=(0.2, 0.28))


def radar():
    hull = [
        a.octo(0.91, 0.91, 0.147, 0.045, (0, 0.074, 0), a.GM_D),
        a.octo(0.833, 0.833, 0.037, 0, (0, 0.159, 0), CONCRETE),
        a.drum(0.252, 0.207, 0.062, 12, (0, 0.187, 0), a.GM_L, bevel=0.009),
        a.cyl(0.187, 0.207, 0.028, 12, (0, 0.218, 0), RECESS),
    ]
    for x in (-0.27, 0.27):
        for z in (-0.27, 0.27):
            hull.append(a.box((0.131, 0.05, 0.131), (x, 0.178, z), a.T_MAIN, bevel=0.008))
            hull.append(a.light((x, 0.209, z), 0.031))
    for bx in (-0.165, 0.165):
        for bz in (-0.165, 0.165):
            hull.append(a.box((0.07, 0.032, 0.07), (bx, 0.19, bz), a.GM_D, bevel=0.005))
            hull.append(a.box((0.05, 0.01, 0.05), (bx, 0.21, bz), STEEL, bevel=0.002))
    for sx in (-1, 1):
        for sz in (-1, 1):
            hull.append(beam((sx * 0.20, 0.20, sz * 0.20), (sx * 0.38, 0.20, sz * 0.38),
                             0.045, 0.035, a.GM_D))
    hull.append(rim(0.40, 0.44, 0.179, STEEL, steps=24))
    for px in (-0.395, 0.395):
        hull.append(a.box((0.10, 0.012, 0.24), (px, 0.184, 0.0), STEEL, bevel=0.003))
        for ox in (-0.03, 0.03):
            for oz in (-0.10, 0.10):
                hull.append(a.cyl(0.01, 0.01, 0.01, 8, (px + ox, 0.193, oz), a.GM_D))

    # Raised switchgear on the front deck, with a ladder to a guarded platform.
    # Stepped low plinth and cabinet, kept inside the original hull bounds
    # (|x| and |z| <= 0.455, top y <= 0.232); the ladder rises only to cabinet top.
    hull.append(a.box((0.40, 0.022, 0.22), (0, 0.188, 0.31), STEEL, bevel=0.004))
    hull.append(a.box((0.34, 0.024, 0.16), (0, 0.211, 0.31), a.GM_D, bevel=0.008))
    hull.append(a.box((0.30, 0.008, 0.14), (0, 0.227, 0.31), STEEL, bevel=0.002))
    hull.append(a.box((0.16, 0.014, 0.008), (0, 0.211, 0.394), RECESS, bevel=0))
    hull.append(a.box((0.02, 0.02, 0.006), (0.06, 0.211, 0.400), STEEL, bevel=0))
    for vy in (0.203, 0.211, 0.219):
        hull.append(a.box((0.20, 0.005, 0.006), (0, vy, 0.399), STEEL, bevel=0))
    hull.append(a.box((0.006, 0.012, 0.12), (0.172, 0.211, 0.31), a.T_MAIN, bevel=0))
    for lx in (-0.11, 0.11):
        hull.append(a.light((lx, 0.211, 0.402), 0.014))
    hull.append(a.cyl(0.014, 0.014, 0.04, 8, (-0.24, 0.20, 0.42), STEEL))
    hull.append(a.tube(0.014, 0.08, 8, (-0.24, 0.20, 0.42), STEEL, rot=(0, math.pi / 2, 0)))
    for lx in (-0.07, 0.07):
        hull.append(a.box((0.016, 0.055, 0.016), (lx, 0.20, 0.435), STEEL, bevel=0.003))
    for ry in (0.185, 0.20, 0.215):
        hull.append(a.box((0.124, 0.01, 0.01), (0, ry, 0.435), STEEL, bevel=0))
    for lx in (-0.07, 0.07):
        hull.append(beam((lx, 0.18, 0.435), (lx, 0.223, 0.38), 0.014, 0.014, a.GM_D))
    hull.append(a.box((0.20, 0.01, 0.10), (0, 0.223, 0.385), STEEL, bevel=0.003))
    for lx in (-0.095, 0.095):
        hull.append(a.box((0.012, 0.05, 0.012), (lx, 0.20, 0.43), STEEL, bevel=0.002))
    hull.append(a.box((0.20, 0.01, 0.01), (0, 0.224, 0.43), STEEL, bevel=0))
    hull.extend(grille(0, 0.182, -0.31, 0.27, 0.12, 3))

    # Compact radio rack on the west deck, low enough to clear the dish
    # sweep. Its aerial stands on the west edge, braced outward in the
    # z plane, so the mast stays clear of the moving head at all yaw angles.
    hull.append(a.box((0.18, 0.03, 0.44), (-0.355, 0.192, 0), STEEL, bevel=0.004))
    hull.append(a.box((0.16, 0.20, 0.36), (-0.355, 0.307, 0), a.GM, bevel=0.01))
    hull.append(a.box((0.18, 0.014, 0.38), (-0.355, 0.414, 0), STEEL, bevel=0.004))
    hull.append(a.box((0.17, 0.012, 0.06), (-0.355, 0.423, 0.12), a.T_MAIN, bevel=0))
    hull.append(a.box((0.01, 0.14, 0.30), (-0.439, 0.307, 0), RECESS, bevel=0))
    for vy in (0.26, 0.30, 0.34):
        hull.append(a.box((0.006, 0.014, 0.24), (-0.446, vy, 0), STEEL, bevel=0))
    hull.append(a.light((-0.442, 0.38, 0.12), 0.02))
    hull.append(a.cyl(0.032, 0.038, 0.04, 8, (-0.42, 0.225, 0), a.GM_D))
    hull.append(a.drum(0.014, 0.009, 0.85, 8, (-0.42, 0.65, 0), STEEL))
    hull.append(a.box((0.016, 0.016, 0.28), (-0.42, 0.95, 0), STEEL, bevel=0))
    hull.append(a.box((0.016, 0.016, 0.20), (-0.42, 1.03, 0), STEEL, bevel=0))
    hull.append(beam((-0.42, 0.85, 0), (-0.42, 0.19, 0.19), 0.014, 0.014, a.GM_D))
    hull.append(beam((-0.42, 0.85, 0), (-0.42, 0.19, -0.19), 0.014, 0.014, a.GM_D))
    hull.append(a.cyl(0.006, 0.006, 0.04, 6, (-0.42, 1.085, 0), STEEL))
    hull.append(a.light((-0.42, 1.095, 0), 0.025))

    a.join(hull, "hull", ao=(0.2, 0.28))

    # The mesh uses the game's existing yaw pivot at y = 0.20.
    tilt = (0.35, 0, 0)
    head = [
        a.drum(0.132, 0.116, 0.062, 10, (0, 0.036, 0), a.GM_D, bevel=0.008),
        a.drum(0.081, 0.052, 0.38, 10, (0, 0.236, 0), a.GM_L, bevel=0.009),
        a.box((0.126, 0.146, 0.139), (0, 0.408, 0.043), RECESS, bevel=0.011),
        a.box((0.467, 0.187, 0.078), (0, 0.528, -0.042), a.GM_D, bevel=0.017, rot=tilt),
        a.box((0.412, 0.134, 0.058), (0, 0.53, -0.089), 0x807D66, bevel=0.009, rot=tilt),
        a.box((0.393, 0.021, 0.031), (0, 0.624, -0.087), a.T_LIGHT, bevel=0.003, rot=tilt),
        a.light((0, 0.657, -0.075), 0.027),
    ]
    for side in (-1, 1):
        wing = (tilt[0], side * 0.45, 0)
        head.append(a.box((0.143, 0.174, 0.071), (side * 0.255, 0.53, -0.093), a.T_MAIN,
                          bevel=0.011, rot=wing))
        head.append(a.box((0.101, 0.121, 0.024), (side * 0.259, 0.527, -0.135), a.T_DARK,
                          bevel=0.006, rot=wing))
        head.append(a.light((side * 0.31, 0.574, -0.157), 0.024))
        head.append(beam((0, 0.337, 0.012), (side * 0.183, 0.473, 0.026), 0.032, 0.034, a.GM_D))
    # Lattice support behind the dish, in the head's local (pivot) frame.
    head.append(beam((0, 0.42, 0.05), (-0.20, 0.46, -0.03), 0.032, 0.032, a.GM_D))
    head.append(beam((0, 0.42, 0.05), (0.20, 0.46, -0.03), 0.032, 0.032, a.GM_D))
    head.append(beam((0, 0.34, 0.02), (-0.20, 0.60, -0.03), 0.024, 0.024, a.GM_D))
    head.append(beam((0, 0.34, 0.02), (0.20, 0.60, -0.03), 0.024, 0.024, a.GM_D))
    head.append(beam((-0.20, 0.46, -0.03), (0.20, 0.46, -0.03), 0.024, 0.024, STEEL))
    head.append(a.box((0.20, 0.10, 0.09), (0, 0.42, 0.14), a.GM_D, bevel=0.01))
    head.append(a.drum(0.09, 0.09, 0.025, 10, (0, 0.15, 0), a.GM_D, bevel=0.005))
    head.append(a.drum(0.088, 0.088, 0.025, 10, (0, 0.32, 0), STEEL, bevel=0.005))
    head.append(a.cyl(0.004, 0.006, 0.18, 6, (0.10, 0.53, 0.06), STEEL))
    head.append(a.sphere(0.012, (0.10, 0.625, 0.06), a.AMBER, 6, 4))
    # Feed horn on the dish axis, held by three struts from the rim.
    head.append(a.tube(0.016, 0.10, 8, (0, 0.559, -0.126), a.GM_D, rot=tilt))
    head.append(a.cone(0.045, 0.11, 10, (0, 0.595, -0.225), a.GM_D, rot=(-1.221, 0, 0)))
    for px, py, pz in ((-0.22, 0.626, -0.048), (0.22, 0.626, -0.048), (0, 0.456, -0.11)):
        head.append(beam((px, py, pz), (0, 0.576, -0.173), 0.014, 0.014, a.GM_D))
    for rx in (-0.12, 0.0, 0.12):
        head.append(a.box((0.014, 0.15, 0.01), (rx, 0.528, -0.095), RECESS, bevel=0, rot=tilt))
    for x in (-0.155, -0.103, -0.051, 0, 0.051, 0.103, 0.155):
        head.append(a.box((0.016, 0.11, 0.013), (x, 0.529, -0.124), RECESS, bevel=0, rot=tilt))

    # Blue backing frame and light hub on the dish face, set behind the
    # olive panel so the dish reads as a framed face at a distance.
    head.append(a.box((0.54, 0.23, 0.02), (0, 0.528, -0.102), a.T_MAIN, bevel=0.008, rot=tilt))
    head.append(a.cyl(0.045, 0.050, 0.025, 10, (0, 0.53, -0.13), a.T_LIGHT, rot=(-1.221, 0, 0)))

    a.join(head, "turret")


for model in (airpad, radar):
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete()
    model()
    export_building(model.__name__)
