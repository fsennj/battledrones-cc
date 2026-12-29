"""Stinger light tank. The hull and turret use the game's existing pivots."""
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import T_MAIN, T_LIGHT, BARREL, box, drum, light, join, export_and_preview
from armour import OLIVE, SAGE, SHADE, IRON, GLASS, RIM, running_gear, cannon, cupola, engine_deck

H = running_gear(0.224, 0.145, 0.146, 0.8, 6)
H += [
    box((0.366, 0.14, 0.732), (0, 0.145, 0), SHADE, 0.034),
    box((0.43, 0.088, 0.642), (0, 0.222, 0.018), OLIVE, 0.014, taper=0.1),
    box((0.406, 0.052, 0.172), (0, 0.205, -0.337), SAGE, 0.012, rot=(-0.48, 0, 0)),
    box((0.405, 0.03, 0.043), (0, 0.163, -0.401), IRON, 0.007),
    box((0.073, 0.025, 0.057), (0, 0.26, -0.234), SHADE, 0.006),
    box((0.057, 0.011, 0.01), (0, 0.264, -0.263), GLASS, 0),
    drum(0.158, 0.151, 0.017, 16, (0, 0.265, 0.04), IRON),
]
H += engine_deck(0.271, 0.271, 0.27, 0.125)
for s in (-1, 1):
    H += [
        box((0.049, 0.007, 0.151), (s * 0.108, 0.23, -0.348), T_MAIN, 0, rot=(-0.48, 0, 0)),
        box((0.046, 0.035, 0.052), (s * 0.169, 0.214, -0.389), IRON, 0.006),
        light((s * 0.169, 0.213, -0.415), 0.023),
        box((0.061, 0.039, 0.17), (s * 0.235, 0.213, 0.216), OLIVE, 0.005),
        box((0.042, 0.024, 0.049), (s * 0.152, 0.272, 0.316), BARREL, 0.003),
    ]
hull = join(H, "hull")

T = [
    drum(0.155, 0.125, 0.108, 12, (0, 0.325, 0.04), SAGE, 0.012),
    box((0.24, 0.082, 0.192), (0, 0.331, 0.022), OLIVE, 0.016, taper=0.16),
    box((0.196, 0.073, 0.078), (0, 0.331, 0.184), SHADE, 0.009),
    box((0.092, 0.079, 0.069), (0, 0.333, -0.092), IRON, 0.012),
]
for s in (-1, 1):
    T += [
        box((0.072, 0.074, 0.168), (s * 0.128, 0.332, 0.009), OLIVE, 0.009, rot=(0, s * 0.32, 0)),
        box((0.032, 0.084, 0.107), (s * 0.151, 0.338, 0.065), T_MAIN, 0.005),
        box((0.029, 0.004, 0.022), (s * 0.151, 0.381, 0.065), T_LIGHT, 0),
        box((0.015, 0.008, 0.064), (s * 0.056, 0.37, 0.186), RIM, 0.002),
    ]
T += cannon(0, 0.34, -0.104, -0.44, 0.024)
T += cupola(0.057, 0.379, 0.054, 0.054)
# Raised rangefinder, recognition paint and twin aerials on the turret bustle.
T += [
    box((0.062, 0.012, 0.14), (-0.038, 0.386, 0.024), T_MAIN, 0.002),
    box((0.063, 0.006, 0.024), (-0.038, 0.395, 0.068), 0xEEEBD8, 0),
    box((0.062, 0.043, 0.046), (-0.079, 0.4, -0.022), IRON, 0.007),
    box((0.045, 0.017, 0.008), (-0.079, 0.401, -0.046), 0x43D8D6, 0),
]
for s in (-1, 1):
    T.append(drum(0.011, 0.009, 0.051, 6, (s*0.073, 0.379, 0.171), IRON))
    T.append(drum(0.004, 0.002, 0.144, 5, (s*0.073, 0.47, 0.18), BARREL, rot=(0.12, 0, 0)))
turret = join(T, "turret", shift=(0, 0.27, 0.04))
export_and_preview(hull, turret, "stinger", ortho=1.45)
