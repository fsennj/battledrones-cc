import { BufferGeometry, CylinderGeometry, Float32BufferAttribute } from "three";
import { parkedWiper } from "./modelloberflaechen.mjs";

const body = 0x647157, trim = 0x748268, canvas = 0x666d55;
const black = 0x262c2b, steel = 0x505850, glass = 0x536f74;
const amber = 0xeb8923, lens = 0xe3e4ce;
const frontAxle = -2.23, rearAxle = 2.18, wheelRadius = .535;

// The front and rear rings run counter-clockwise as seen from behind (+Z).
function shell(form, rings, color) {
  const triangles = [];
  const triangle = (a, b, c) => triangles.push(...a, ...b, ...c);
  const first = rings[0], last = rings.at(-1);
  for (let i = 1; i < first.length - 1; i++) {
    triangle(first[0], first[i + 1], first[i]);
    triangle(last[0], last[i], last[i + 1]);
  }
  for (let n = 1; n < rings.length; n++) {
    const front = rings[n - 1], back = rings[n];
    for (let i = 0; i < front.length; i++) {
      const j = (i + 1) % front.length;
      triangle(front[i], front[j], back[j]);
      triangle(front[i], back[j], back[i]);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(triangles, 3));
  form.part(geometry, color);
}

function clippedPanel(halfWidth, bottom, top, chamfer) {
  return [[-halfWidth + chamfer, bottom], [halfWidth - chamfer, bottom],
    [halfWidth, bottom + chamfer], [halfWidth, top - chamfer],
    [halfWidth - chamfer, top], [-halfWidth + chamfer, top],
    [-halfWidth, top - chamfer], [-halfWidth, bottom + chamfer]];
}

const cabFace = y => -3.47 + .116 * (y - 1.60);

function frontPanel(f, shape, z, depth, color) {
  shell(f, [0, depth].map(offset => shape.map(([x, y]) => [x, y, z(y) + offset])), color);
}

function wheel(f, side, z) {
  const x = side * .89, y = wheelRadius;
  const cylinder = (r, width, centreX, c) =>
    f.part(new CylinderGeometry(r, r, width, 20), c, centreX, y, z, 0, 0, Math.PI / 2);
  cylinder(wheelRadius, .31, x, black);
  cylinder(.324, .035, x + side * .155, 0x3e473d);
  cylinder(.267, .036, x + side * .174, trim);
  cylinder(.138, .066, x + side * .192, steel);
  for (let i = 0; i < 8; i++) {
    const angle = i * Math.PI / 4;
    const cy = y + .200 * Math.cos(angle), cz = z + .200 * Math.sin(angle);
    f.rod([x + side * .187, cy, cz], [x + side * .205, cy, cz], .026, black);
  }
  // Offset blocks on the shoulder pick up the directional light as the wheel turns.
  for (let i = 0; i < 18; i++) {
    const a = i * Math.PI / 9;
    for (const edge of [-1, 1]) {
      const t = a + edge * .035;
      f.box(x + edge * .116, y + .509 * Math.cos(t), z + .509 * Math.sin(t),
        .078, .034, .112, 0x353a36, t, 0, 0);
    }
  }
}

function cab(f) {
  const section = clippedPanel(1.04, 1.27, 3.15, .05);
  shell(f, [section.map(([x, y]) => [x, y, cabFace(y)]),
    section.map(([x, y]) => [x, y, -1.52])], body);
  frontPanel(f, clippedPanel(.965, 2.055, 2.985, .045), y => cabFace(y) - .022, .026, black);
  frontPanel(f, clippedPanel(.935, 2.088, 2.952, .04), y => cabFace(y) - .027, .012, glass);
  f.box(0, 1.59, -3.493, 1.48, .39, .095, steel);
  for (let i = 0; i < 4; i++) f.box(0, 1.451 + i * .048, -3.543, .83, .030, .019, black);
  f.box(0, 1.655, -3.557, .40, .044, .018, 0x92998e);
  f.box(0, .935, -3.456, 2.09, .50, .25, trim);
  f.box(0, 1.176, -3.456, 2.10, .068, .27, steel);
  f.box(0, .823, -3.585, .73, .104, .026, black);
  f.box(0, .991, -3.589, .43, .105, .021, lens);
  for (const s of [-1, 1]) {
    f.box(s * .822, .976, -3.56, .34, .171, .045, black);
    for (const [x, radius, c] of [[.87, .065, lens], [.741, .046, 0xc5d2cf]]) {
      f.rod([s * x, 1.01, -3.581], [s * x, 1.01, -3.597], radius, c);
    }
    f.box(s * .925, .823, -3.583, .071, .062, .022, amber);
    f.box(s * .87, 3.015, cabFace(3.015) - .013, .095, .039, .045, lens);
    f.rod([s * .73, 3.145, -3.09], [s * .73, 3.184, -3.09], .087, black);
    f.rod([s * .73, 3.181, -3.09], [s * .73, 3.30, -3.09], .075, amber, .067);
    f.rod([s * .73, 3.211, -3.09], [s * .73, 3.232, -3.09], .077, 0xffa146);
    // Two wipers park at the base of the continuous panoramic windscreen.
    parkedWiper(f,s*.46,.85,2.088,y=>cabFace(y)-.027);
    f.box(s * 1.042, 2.552, -2.49, .020, .757, 1.21, black);
    f.box(s * 1.057, 2.560, -2.49, .018, .688, 1.15, glass);
    f.box(s * 1.068, 2.55, -2.13, .022, .70, .040, steel);
    f.box(s * 1.050, 1.77, -1.812, .052, .054, .19, black);
    f.box(s * 1.047, 1.98, -1.738, .017, 1.23, .015, steel);
    f.rod([s * 1.00, 2.87, -3.08], [s * 1.167, 2.84, -3.196], .020, steel);
    f.rod([s * 1.04, 2.03, -3.08], [s * 1.167, 2.09, -3.196], .020, steel);
    f.rod([s * 1.167, 2.09, -3.196], [s * 1.167, 2.84, -3.196], .019, black);
    for (const [height, length] of [[2.59, .38], [2.29, .16]]) {
      f.box(s * 1.166, height, -3.198, .168, length, .107, black);
      f.box(s * 1.166, height, -3.14, .138, length - .036, .022, 0x9aa9a5);
    }
    f.box(s * .93, 1.13, frontAxle, .265, .088, 1.32, trim);
    for (const y of [.68, .91]) {
      f.box(s * .980, y, -1.65, .245, .045, .45, steel);
      for (const z of [-1.81, -1.65, -1.49]) f.box(s * 1.02, y + .027, z, .16, .016, .018, black);
    }
  }
}

function cargoBed(f) {
  f.box(0, 1.30, 1.065, 2.06, .174, 5.06, steel);
  // Canvas between the hoops sags slightly at the eaves and crown.
  const coverRing = (z, sag) => [[-1.018, 1.675], [1.018, 1.675],
    [1.022 - sag, 2.755 - sag], [.974 - sag, 2.938 - sag], [.845, 3.061 - sag],
    [.56, 3.112 - sag], [-.56, 3.112 - sag], [-.845, 3.061 - sag],
    [-.974 + sag, 2.938 - sag], [-1.022 + sag, 2.755 - sag]].map(([x, y]) => [x,y,z]);
  const rings = [];
  for (let i = 0; i <= 6; i++) {
    const z = -1.42 + i * .82;
    if (i > 0) rings.push(coverRing(z - .41, .027));
    rings.push(coverRing(z, 0));
  }
  shell(f, rings, canvas);
  for (const s of [-1, 1]) {
    f.box(s * 1.015, 1.52, 1.06, .08, .31, 5.04, body);
    for (let i = 0; i <= 6; i++) {
      const z = -1.42 + i * .82;
      f.box(s * 1.058, 1.51, z, .031, .27, .054, trim);
      f.rod([s * 1.026, 1.82, z], [s * 1.063, 1.58, z + .076], .015, 0x41483b);
      f.box(s * 1.043, 1.80, z, .024, .062, .056, 0x838875);
    }
    f.box(s * .89, 1.174, rearAxle, .32, .065, 1.35, steel);
    f.box(s * .89, .714, rearAxle + .605, .32, .69, .069, black);
    f.box(s * 1.042, 1.37, 2.865, .026, .044, .079, amber);
    f.box(s * .794, .963, 3.544, .32, .18, .08, black);
    f.box(s * .794, .963, 3.588, .21, .113, .024, 0xb74433);
  }
  f.box(0, 1.51, 3.54, 2.05, .34, .10, body);
  f.box(-.81, .89, -.25, .37, .55, .93, steel);
  f.box(-1.005, .89, -.25, .045, .48, .86, body);
  f.box(-1.034, 1.015, -.25, .02, .04, .16, black);
  f.box(.82, .91, -.37, .40, .47, .92, steel);
  for (const z of [-.67, -.04]) f.box(.824, .91, z, .412, .482, .06, black);
  // Short spade on retaining straps under the driver's sideboard.
  f.rod([1.070, 1.52, -.99], [1.070, 1.52, -.32], .026, 0x877555);
  f.box(1.071, 1.516, -.19, .036, .188, .26, steel);
  for (const z of [-.90, -.39]) f.box(1.084, 1.516, z, .035, .085, .048, black);
}

export function man14280(f) {
  f.box(0, .72, .17, .72, .30, 6.75, black);
  for (const z of [frontAxle, rearAxle]) {
    f.rod([-.92, wheelRadius, z], [.92, wheelRadius, z], .117, steel);
    for (const side of [-1,1]) wheel(f, side, z);
  }
  cab(f);
  cargoBed(f);
}
