import type { BufferGeometry } from "three";
import { ModelBuilder } from "./builder";
import type { DeckSpan } from "./terrain-bridges";

const STEEL = 0x384551;
const ALLOY = 0xc3bca7;
const SIGNAL = 0xff9c1f;
const OXIDE = 0xc1542e;

/** Inlaid rails follow the roadbed. Ballast and sleepers sit below the vehicles' running gear. */
function sidings(b: ModelBuilder, height: (x: number, z: number) => number): void {
  // At a bend the rails on the outside extend past the centreline's endpoint.
  // Cut both segments on the same angle bisector so their heads meet.
  function track(x0: number, z0: number, x1: number, z1: number, turnIn = 0, turnOut = 0): void {
    const length = Math.hypot(x1 - x0, z1 - z0);
    const dx = (x1 - x0) / length, dz = (z1 - z0) / length;
    const yaw = -Math.atan2(dz, dx);
    const count = Math.ceil(length / 0.43);
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) * length / count;
      const x = x0 + dx * t, z = z0 + dz * t;
      b.box(0.13, 0.036, 1.24, [x, height(x, z) - 0.004, z], i % 3 ? 0x604537 : 0x785a3c, { rot: [0, yaw, 0] });
    }
    for (const offset of [-0.39, 0.39]) {
      const start = offset * Math.tan(turnIn / 2);
      const end = length - offset * Math.tan(turnOut / 2);
      const n = Math.ceil(end - start);
      const step = (end - start) / n;
      for (let i = 0; i < n; i++) {
        const x = x0 + dx * (start + i * step) - dz * offset;
        const z = z0 + dz * (start + i * step) + dx * offset;
        const y0 = height(x, z), y1 = height(x + dx * step, z + dz * step);
        const pitch = Math.atan2(y1 - y0, step);
        // Slightly wider dark web beneath the worn steel head.
        for (const [lift, width, colour] of [[0.021, 0.114, STEEL], [0.042, 0.061, ALLOY]] as const) {
          b.box(Math.hypot(step, y1 - y0) + 0.002, 0.022, width,
            [x + dx * step / 2, (y0 + y1) / 2 + lift, z + dz * step / 2], colour, { rot: [0, yaw, pitch] });
        }
      }
    }
  }
  track(12, 44, 76, 44);
  for (const side of [-1, 1]) {
    const z = 44 + 7 * side;
    const angle = side * Math.PI / 4;
    track(24, 44, 31, z, angle, -angle);
    track(31, z, 57, z, -angle, -angle);
    track(57, z, 64, 44, -angle, angle);
    // Paired shunting signals mark the two switches, outside the through lane.
    for (const x of [31.5, 56.5]) {
      const edge = z + side * 0.88;
      const y = height(x, edge);
      b.block(0.32, 0.19, 0.32, [x, y + 0.08, edge], STEEL);
      b.cyl(0.046, 0.063, 0.7, 6, [x, y + 0.48, edge], ALLOY);
      b.box(0.2, 0.34, 0.24, [x, y + 0.83, edge], STEEL);
      b.box(0.216, 0.115, 0.27, [x, y + 0.88, edge], SIGNAL, { glow: 1 });
      b.box(0.24, 0.05, 0.29, [x, y + 1.015, edge], ALLOY);
    }
  }
}

/** Low tied arches frame the crossing. The deck, ramps and traversability come from the bridge generator. */
function arches(b: ModelBuilder, span: DeckSpan): void {
  const { cx, cz, hl, hw, ux, uz } = span;
  const yaw = -Math.atan2(uz, ux);
  for (const side of [-1, 1]) {
    const x = cx - side * uz * hw, z = cz + side * ux * hw;
    const rise = Math.min(0.95, hl * 0.36);
    const step = 2 * hl / 12;
    const top = (u: number) => 0.34 + rise * (1 - (u / hl) ** 2);
    for (let j = 0; j <= 12; j++) {
      const u = -hl + j * step;
      const px = x + u * ux, pz = z + u * uz;
      const h = top(u);
      b.box(0.064, h, 0.07, [px, h / 2, pz], STEEL, { rot: [0, yaw, 0] });
      if (j === 0 || j === 12) {
        b.block(0.42, 0.71, 0.38, [px, 0.3, pz], STEEL, { rot: [0, yaw, 0] });
        b.box(0.37, 0.108, 0.36, [px, 0.69, pz], SIGNAL, { glow: 1, rot: [0, yaw, 0] });
      }
      if (j === 12) continue;
      const dy = top(u + step) - h;
      const rot: [number, number, number] = [0, yaw, Math.atan2(dy, step)];
      const length = Math.hypot(step, dy) + 0.034;
      b.box(length, 0.156, 0.144, [px + ux * step / 2, h + dy / 2, pz + uz * step / 2], OXIDE, { rot });
      b.box(length, 0.03, 0.171, [px + ux * step / 2, h + dy / 2 + 0.09, pz + uz * step / 2], ALLOY, { rot });
    }
  }
}

/** One fogged static mesh per field. No additional colliders or simulation entities. */
export function alpineLandmark(mapId: string, spans: DeckSpan[], height: (x: number, z: number) => number): BufferGeometry | null {
  const b = new ModelBuilder({ grade: 0.18 });
  if (mapId === "woergl-sidings-expanded") sidings(b, height);
  else if (mapId === "inn-bend-expanded" && spans.length) {
    for (const span of spans) arches(b, span);
  } else return null;
  return b.build();
}
