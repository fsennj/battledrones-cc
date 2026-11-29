/**
 * The curved outline between wet and dry tiles. Mirrors organic_field() in art/terrain.py, so the
 * 3D ground dips under the water exactly where the painted bank is. Pure, no three.js.
 */
const R = 1.75;
const GAIN = 2.4;
const KEEP = 0.45;
const WARP = 0.22;

/** Signed distance in tiles at (x, y), positive where `wet`; tile centres keep their own side. */
export function shoreDistance(x: number, y: number, wet: (tx: number, ty: number) => boolean): number {
  const here = wet(Math.floor(x), Math.floor(y));
  // distance to the nearest tile of the other kind
  let near = 1.5;
  for (let ty = Math.floor(y) - 2; ty <= Math.floor(y) + 2; ty++)
    for (let tx = Math.floor(x) - 2; tx <= Math.floor(x) + 2; tx++)
      if (wet(tx, ty) !== here)
        near = Math.min(near, Math.hypot(Math.max(0, tx - x, x - tx - 1), Math.max(0, ty - y, y - ty - 1)));
  const sharp = here ? near : -near;
  const wx = x + WARP * (0.6 * Math.sin(1.7 * y + 0.6 * Math.sin(0.9 * x)) + 0.4 * Math.sin(3.9 * y + 2.3 * x + 1.1));
  const wy = y + WARP * (0.6 * Math.sin(1.6 * x + 0.6 * Math.sin(1.1 * y) + 2.0) + 0.4 * Math.sin(3.7 * x - 2.6 * y + 0.4));
  let inside = 0;
  let total = 0;
  for (let ty = Math.floor(wy) - 2; ty <= Math.floor(wy) + 2; ty++)
    for (let tx = Math.floor(wx) - 2; tx <= Math.floor(wx) + 2; tx++) {
      const k = Math.max(0, 1 - Math.hypot(tx + 0.5 - wx, ty + 0.5 - wy) / R) ** 2;
      total += k;
      if (wet(tx, ty)) inside += k;
    }
  const smooth = (inside / Math.max(total, 1e-6) - 0.5) * GAIN;
  return Math.min(sharp + KEEP, Math.max(sharp - KEEP, smooth));
}
