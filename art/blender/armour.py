"""Running gear and fittings for the two tracked tanks. Coordinates follow lib.py."""
import math
from lib import BARREL, GM_L, TRACK, T_MAIN, box, cyl, drum, tube

OLIVE = 0x777552
SAGE = 0x98936B
SHADE = 0x54583F
IRON = 0x47483F
DUST = 0x8A795D
RIM = 0xB4AB89
GLASS = 0x245053


def running_gear(x, width, h, length, wheels):
    """Continuous belts with exposed return ends, recessed bogies and split skirts."""
    parts = []
    end = length / 2 - h * 0.41
    for side in (-1, 1):
        cx = side * x
        outer = cx + side * width * 0.50
        parts.append(box((width, h, length), (cx, h * 0.52, 0), TRACK, h * 0.31))
        for i in range(wheels):
            z = end * (2 * i / (wheels - 1) - 1)
            drive = i in (0, wheels - 1)
            y = h * (0.53 if drive else 0.42)
            for radius, offset, color in [(0.38, 0, IRON if drive else BARREL),
                                          (0.29, 0.008, DUST if drive else SHADE),
                                          (0.13, 0.015, RIM)]:
                parts.append(cyl(h * radius, h * radius, 0.012, 10,
                                 (outer + side * offset, y, z), color, rot=(0, 0, math.pi / 2)))
        # Grousers wrap around each sprocket, from the ground to the fender.
        for sign in (-1, 1):
            for i in range(7):
                a = math.pi * (i / 6 - 0.5)
                z = sign * (length / 2 - h * 0.31 + h * 0.34 * math.cos(a))
                y = h * (0.52 + 0.48 * math.sin(a))
                parts.append(box((width * 1.025, h * 0.118, h * 0.126), (cx, y, z),
                                 IRON if i % 2 else 0x5C594B, 0, rot=(-sign * a, 0, 0)))
        parts.append(box((width + 0.024, h * 0.22, length * 0.88),
                         (cx, h * 1.09, 0), SHADE, 0.009))
        for i in range(5):
            z = length * 0.166 * (i - 2)
            paint = T_MAIN if i == 1 else (SAGE if i == 3 else OLIVE)
            parts.append(box((width + 0.02, 0.016, length * 0.158), (cx, h * 1.22, z), paint, 0.004))
            parts.append(box((0.022, h * 0.46, length * 0.155),
                             (outer + side * 0.019, h * 0.97, z), paint, 0.006))
            parts.append(box((0.017, 0.012, 0.038), (outer, h * 1.29, z), RIM, 0))
    return parts


def engine_deck(y, z, width, depth):
    parts = [box((width, 0.035, depth), (0, y, z), IRON, 0.007)]
    for i in range(7):
        parts.append(box((width * 0.92, 0.012, depth * 0.061),
                         (0, y + 0.02, z + (i - 3) * depth / 8), GM_L, 0))
    parts.append(box((0.012, 0.012, depth), (0, y + 0.025, z), SHADE, 0))
    return parts


def cupola(x, y, z, r):
    """Split hatch, protected periscopes, elevated sight and radio whip."""
    parts = [
        drum(r, r * 0.96, 0.021, 16, (x, y, z), IRON),
        drum(r * 0.91, r * 0.87, 0.018, 16, (x, y + 0.016, z), SAGE),
        box((0.008, 0.006, r * 1.66), (x, y + 0.025, z), IRON, 0),
        box((r, 0.018, 0.016), (x, y + 0.027, z + r * 0.62), RIM, 0.003),
        box((r * 1.3, 0.045, r * 0.76), (-x, y + 0.012, z - r), SHADE, 0.006),
        box((r, 0.024, 0.008), (-x, y + 0.013, z - r * 1.4), GLASS, 0),
        box((r * 0.85, 0.006, 0.009), (-x, y + 0.02, z - r * 1.41), 0x89C6C3, 0),
        cyl(0.012, 0.017, 0.032, 8, (-x, y + 0.009, z + r), BARREL),
        cyl(0.002, 0.005, r * 2.4, 6, (-x, y + r * 1.2, z + r), IRON),
    ]
    for side in (-1, 1):
        parts.append(box((0.018, 0.014, 0.026), (x + side * r * 0.53, y + 0.027, z), IRON, 0.003))
    return parts


def cannon(x, y, root, muzzle, radius):
    """Barrel sleeve, thermal jacket, faction band and a recessed bore at the firing point."""
    parts = []
    for a, b, size, paint in [(0, 0.98, 0.73, BARREL), (0, 0.27, 1.23, SHADE),
                              (0.27, 0.33, 1.15, IRON), (0.33, 0.69, 0.96, OLIVE),
                              (0.60, 0.67, 1.0, T_MAIN), (0.69, 0.74, 0.98, RIM),
                              (0.85, 0.99, 1.12, IRON), (0.98, 1, 1.16, GM_L),
                              (1, 1.004, 0.73, 0x101212)]:
        parts.append(tube(radius * size, (b - a) * (root - muzzle), 12,
                          (x, y, root + (muzzle - root) * (a + b) / 2), paint))
    return parts
