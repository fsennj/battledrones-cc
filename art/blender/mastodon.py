"""Mastodon twin-gun heavy tank with layered glacis and a full-width turret bustle."""
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import T_MAIN, T_DARK, T_LIGHT, BARREL, box, drum, light, join, export_and_preview
from armour import OLIVE, SAGE, SHADE, IRON, RIM, DUST, running_gear, cannon, cupola, engine_deck

H = running_gear(0.36, 0.209, 0.204, 1.078, 7)
H += [
    box((0.59, 0.22, 1.02), (0, 0.219, 0), IRON, 0.042),
    box((0.691, 0.151, 0.99), (0, 0.298, 0), OLIVE, 0.034, taper=0.13),
    box((0.63, 0.09, 0.245), (0, 0.277, -0.449), SHADE, 0.015, rot=(-0.52, 0, 0)),
    drum(0.25, 0.245, 0.035, 16, (0, 0.379, 0.06), IRON),
]
H += engine_deck(0.38, 0.397, 0.413, 0.147)
for s in (-1, 1):
    for i, paint in enumerate([SAGE, T_MAIN, OLIVE]):
        H.append(box((0.092, 0.035, 0.21), (s * (0.054 + 0.1 * i), 0.326, -0.47), paint,
                     0.006, rot=(-0.52, 0, 0)))
    H += [
        box((0.067, 0.06, 0.081), (s * 0.287, 0.29, -0.505), IRON, 0.01),
        light((s * 0.287, 0.29, -0.542), 0.038),
        box((0.086, 0.066, 0.167), (s * 0.306, 0.36, 0.369), BARREL, 0.007),
    ]
    for i in range(4):
        z = -0.312 + i * 0.206
        H.append(box((0.115, 0.086, 0.198), (s * 0.368, 0.296, z),
                     T_DARK if i == 1 else OLIVE, 0.008, taper=0.12))
        H.append(box((0.054, 0.014, 0.043), (s * 0.373, 0.34, z), RIM, 0.003))
hull = join(H, "hull")

T = [
    box((0.49, 0.171, 0.49), (0, 0.48, 0.104), SHADE, 0.026, taper=0.21),
    box((0.371, 0.03, 0.326), (0, 0.559, 0.104), SAGE, 0.012),
    box((0.43, 0.128, 0.12), (0, 0.476, 0.33), IRON, 0.014),
    box((0.293, 0.126, 0.115), (0, 0.49, -0.126), BARREL, 0.015),
]
for s in (-1, 1):
    T += cannon(s * 0.075, 0.49, -0.148, -0.76, 0.034)
    T += [
        box((0.135, 0.144, 0.241), (s * 0.193, 0.484, -0.025), OLIVE, 0.015,
            taper=0.18, rot=(0, s * 0.43, 0)),
        box((0.076, 0.12, 0.19), (s * 0.236, 0.482, 0.158), T_MAIN, 0.009),
        box((0.072, 0.007, 0.036), (s * 0.236, 0.543, 0.148), T_LIGHT, 0.001),
        box((0.165, 0.067, 0.108), (s * 0.095, 0.536, 0.329), DUST, 0.012),
    ]
    for x in (0.048, 0.134):
        T.append(box((0.012, 0.01, 0.105), (s * x, 0.569, 0.329), IRON, 0))
    for z in (-0.065, 0, 0.065):
        T.append(box((0.05, 0.023, 0.041), (s * 0.188, 0.547, z), SAGE, 0.004))
T += cupola(0.091, 0.576, 0.147, 0.079)
# Armoured shoulder racks sit above the track line and traverse with the guns.
for s in (-1, 1):
    T.append(box((0.087, 0.091, 0.261), (s*0.27, 0.498, 0.107), IRON, 0.009))
    for j in range(3):
        z = 0.018 + j*0.091
        T.append(box((0.095, 0.072, 0.081), (s*0.269, 0.558, z), T_MAIN, 0.012, taper=0.1))
        T.append(box((0.041, 0.007, 0.06), (s*0.269, 0.595, z), 0xE2DFCE if j == 1 else T_DARK, 0))
    T.append(box((0.038, 0.012, 0.161), (s*0.074, 0.582, 0.023), T_MAIN, 0.003))
T.append(drum(0.074, 0.068, 0.073, 8, (-0.102, 0.596, 0.186), IRON))
T.append(box((0.124, 0.069, 0.06), (-0.102, 0.641, 0.177), OLIVE, 0.006))
T.append(box((0.097, 0.042, 0.011), (-0.102, 0.641, 0.146), 0x43D8D6, 0))
turret = join(T, "turret", shift=(0, 0.39, 0.06))
export_and_preview(hull, turret, "mastodon", ortho=2.15)
