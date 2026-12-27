import * as THREE from "three";
import { BUILDINGS } from "../../sim/balance";
import { isExpandedMap, mapById } from "../../sim/maps";
import { turnPoint } from "../../sim/sides";
import { Terrain, type World } from "../../sim/types";
import { prng } from "./terrain-props";

/**
 * Textures the terrain shaders share, made once on the CPU:
 *
 * - **Terrain noise**: a 256² tileable RGBA texture. R and G are two
 *   independent fractal noises (ripples, flow, heat, ground grain); B is a
 *   cellular pattern — the distance to the nearest cell border — that the
 *   liquids threshold into crisp ice floes and lava crust plates; A is a
 *   random value per cell (which floes exist, how hot a plate glows).
 * - **Material detail**: a 512² tileable RGBA texture for the ground — fine
 *   grain, wind wear, stone joints and a broad tonal blotch — so the painted
 *   map reads as a material (pebbles, scree, worn asphalt, wet sand) instead
 *   of a print, at every zoom it is seen close up.
 * - **Painted colours**: a few texels per tile read back from the painted
 *   terrain chunks, so crags and boulders take their colour from the art
 *   they stand on, and the open ground past the map's edge the colour of
 *   the map's own.
 * - **Texture mean**: a loaded texture's average colour, read back once, so
 *   the rock material can be laid on as detail around its own average.
 */

const S = 256;
/** Cells per side of the cellular pattern (32 px each). */
const CELLS = 8;
/** Edge length of the material-detail texture (a power of two, so it mips cleanly). */
const DS = 512;

/** Tileable fractal value noise into one channel of `out` (0..1). */
function fractal(out: Uint8Array, ch: number, seed: number): void {
  const rnd = prng(seed);
  const acc = new Float32Array(S * S);
  const ix0 = new Int32Array(S);
  const ix1 = new Int32Array(S);
  const wx = new Float32Array(S);
  [4, 8, 16, 32, 64].forEach((n, k) => {
    const g = new Float32Array(n * n);
    for (let i = 0; i < g.length; i++) g[i] = rnd();
    const w = Math.pow(0.55, k);
    // (smoothstep-interpolated lattice; the x weights are the same on every row)
    for (let x = 0; x < S; x++) {
      const f = (x / S) * n;
      const i = Math.floor(f);
      const t = f - i;
      ix0[x] = i % n;
      ix1[x] = (i + 1) % n;
      wx[x] = t * t * (3 - 2 * t);
    }
    for (let y = 0; y < S; y++) {
      const f = (y / S) * n;
      const j = Math.floor(f);
      const t = f - j;
      const ty = t * t * (3 - 2 * t);
      const r0 = (j % n) * n;
      const r1 = ((j + 1) % n) * n;
      for (let x = 0; x < S; x++) {
        const a = ix0[x]!;
        const b = ix1[x]!;
        const tx = wx[x]!;
        const top = g[r0 + a]! + (g[r0 + b]! - g[r0 + a]!) * tx;
        const bot = g[r1 + a]! + (g[r1 + b]! - g[r1 + a]!) * tx;
        const k = y * S + x;
        acc[k] = acc[k]! + w * (top + (bot - top) * ty);
      }
    }
  });
  let lo = Infinity;
  let hi = -Infinity;
  for (let i = 0; i < acc.length; i++) {
    lo = Math.min(lo, acc[i]!);
    hi = Math.max(hi, acc[i]!);
  }
  // stretch to the full 0..1 range so thresholds in the shaders mean the same everywhere
  for (let i = 0; i < acc.length; i++) out[i * 4 + ch] = Math.round(((acc[i]! - lo) / (hi - lo)) * 255);
}

/** Tileable cellular pattern: B = distance to the cell border (F2 − F1), A = per-cell value. */
function cellular(out: Uint8Array, seed: number): void {
  const rnd = prng(seed);
  const cs = S / CELLS;
  const px = new Float32Array(CELLS * CELLS);
  const py = new Float32Array(CELLS * CELLS);
  const pv = new Float32Array(CELLS * CELLS);
  for (let j = 0; j < CELLS; j++)
    for (let i = 0; i < CELLS; i++) {
      px[j * CELLS + i] = (i + 0.15 + rnd() * 0.7) * cs;
      py[j * CELLS + i] = (j + 0.15 + rnd() * 0.7) * cs;
      pv[j * CELLS + i] = rnd();
    }
  // the points of a ring of cells round the tile too, wrapped, so every cell sees its 3×3 neighbours
  const P = CELLS + 2;
  const qx = new Float32Array(P * P);
  const qy = new Float32Array(P * P);
  const qv = new Float32Array(P * P);
  for (let j = 0; j < P; j++)
    for (let i = 0; i < P; i++) {
      const si = (i - 1 + CELLS) % CELLS;
      const sj = (j - 1 + CELLS) % CELLS;
      qx[j * P + i] = px[sj * CELLS + si]! + (i - 1 - si) * cs;
      qy[j * P + i] = py[sj * CELLS + si]! + (j - 1 - sj) * cs;
      qv[j * P + i] = pv[sj * CELLS + si]!;
    }
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const ci = Math.floor(x / cs) + 1;
      const cj = Math.floor(y / cs) + 1;
      let f1 = Infinity;
      let f2 = Infinity;
      let v = 0;
      for (let j = cj - 1; j <= cj + 1; j++)
        for (let i = ci - 1; i <= ci + 1; i++) {
          const k = j * P + i;
          const dx = qx[k]! - x - 0.5;
          const dy = qy[k]! - y - 0.5;
          const d = dx * dx + dy * dy;
          if (d < f1) {
            f2 = f1;
            f1 = d;
            v = qv[k]!;
          } else if (d < f2) f2 = d;
        }
      const i = (y * S + x) * 4;
      out[i + 2] = Math.round(Math.min(1, (Math.sqrt(f2) - Math.sqrt(f1)) / cs) * 255);
      out[i + 3] = Math.round(v * 255);
    }
}

let noise: THREE.DataTexture | null = null;

/** The shared tileable terrain noise (see above). */
export function terrainNoise(): THREE.DataTexture {
  if (noise) return noise;
  const data = new Uint8Array(S * S * 4);
  fractal(data, 0, 11);
  fractal(data, 1, 29);
  cellular(data, 5);
  const tex = new THREE.DataTexture(data, S, S, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  noise = tex;
  return tex;
}

// ------------------------------------------------------------ detail map --

/**
 * Tileable fractal value noise written into one channel of a `size`² RGBA
 * texture (0..1, stretched to the full range). `ax`/`ay` stretch the lattice,
 * so a small `ay` gives streaks that run east–west — the shape wind and
 * traffic wear leaves.
 */
function fbm(out: Uint8Array, size: number, ch: number, seed: number, octaves: number[], ax = 1, ay = 1): void {
  const rnd = prng(seed);
  const acc = new Float32Array(size * size);
  for (let k = 0; k < octaves.length; k++) {
    const nx = Math.max(1, Math.round(octaves[k]! * ax));
    const ny = Math.max(1, Math.round(octaves[k]! * ay));
    const g = new Float32Array(nx * ny);
    for (let i = 0; i < g.length; i++) g[i] = rnd();
    const w = Math.pow(0.55, k);
    // (the x weights are the same on every row)
    const ix0 = new Int32Array(size);
    const sx = new Float32Array(size);
    for (let x = 0; x < size; x++) {
      const f = (x / size) * nx;
      const i = Math.floor(f);
      const t = f - i;
      ix0[x] = i % nx;
      sx[x] = t * t * (3 - 2 * t);
    }
    for (let y = 0; y < size; y++) {
      const fy = (y / size) * ny;
      const j = Math.floor(fy);
      const ty = fy - j;
      const sy = ty * ty * (3 - 2 * ty);
      const r0 = (j % ny) * nx;
      const r1 = ((j + 1) % ny) * nx;
      for (let x = 0; x < size; x++) {
        const a = ix0[x]!;
        const b = (a + 1) % nx;
        const tx = sx[x]!;
        const top = g[r0 + a]! + (g[r0 + b]! - g[r0 + a]!) * tx;
        const bot = g[r1 + a]! + (g[r1 + b]! - g[r1 + a]!) * tx;
        acc[y * size + x]! += w * (top + (bot - top) * sy);
      }
    }
  }
  let lo = Infinity;
  let hi = -Infinity;
  for (const v of acc) {
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }
  const span = hi - lo || 1;
  for (let i = 0; i < acc.length; i++) out[i * 4 + ch] = Math.round(((acc[i]! - lo) / span) * 255);
}

/**
 * Tileable cellular joints into one channel: the distance to the nearest cell
 * border, raised to `sharp` so the seams stay thin and the plate faces flat.
 */
function joints(out: Uint8Array, size: number, ch: number, seed: number, cells: number, sharp: number): void {
  const rnd = prng(seed);
  const cs = size / cells;
  const P = cells + 2;
  const qx = new Float32Array(P * P);
  const qy = new Float32Array(P * P);
  const bx = new Float32Array(cells * cells);
  const by = new Float32Array(cells * cells);
  for (let j = 0; j < cells; j++)
    for (let i = 0; i < cells; i++) {
      bx[j * cells + i] = (i + 0.15 + rnd() * 0.7) * cs;
      by[j * cells + i] = (j + 0.15 + rnd() * 0.7) * cs;
    }
  // the points of a wrapped ring of cells, so every cell sees its 3×3 neighbours
  for (let j = 0; j < P; j++)
    for (let i = 0; i < P; i++) {
      const si = (i - 1 + cells) % cells;
      const sj = (j - 1 + cells) % cells;
      qx[j * P + i] = bx[sj * cells + si]! + (i - 1 - si) * cs;
      qy[j * P + i] = by[sj * cells + si]! + (j - 1 - sj) * cs;
    }
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const ci = Math.floor(x / cs) + 1;
      const cj = Math.floor(y / cs) + 1;
      let f1 = Infinity;
      let f2 = Infinity;
      for (let j = cj - 1; j <= cj + 1; j++)
        for (let i = ci - 1; i <= ci + 1; i++) {
          const k = j * P + i;
          const dx = qx[k]! - x - 0.5;
          const dy = qy[k]! - y - 0.5;
          const d = dx * dx + dy * dy;
          if (d < f1) {
            f2 = f1;
            f1 = d;
          } else if (d < f2) f2 = d;
        }
      const v = Math.min(1, (Math.sqrt(f2) - Math.sqrt(f1)) / cs);
      out[(y * size + x) * 4 + ch] = Math.round(Math.pow(v, sharp) * 255);
    }
}

let detail: THREE.DataTexture | null = null;

/**
 * The ground's material detail: R fine grain (pebbles and grit), G wear
 * streaks (what traffic and wind scrape flat), B stone joints (the seams
 * between slabs of rock), A a broad tonal blotch. One repeat spans two
 * tiles; the ground shader turns these into grit, gravel, scree, worn
 * asphalt and wet sand.
 */
export function terrainDetail(): THREE.DataTexture {
  if (detail) return detail;
  const data = new Uint8Array(DS * DS * 4);
  fbm(data, DS, 0, 71, [16, 40, 88, 176]);
  fbm(data, DS, 1, 83, [6, 12, 24, 48], 1, 0.22);
  joints(data, DS, 2, 97, 26, 2.4);
  fbm(data, DS, 3, 113, [3, 6, 11]);
  const tex = new THREE.DataTexture(data, DS, DS, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  detail = tex;
  return tex;
}

/** Material weights and the baked HQ aprons, sampled at tile centres. */
export function groundSurfaceMask(world: World): THREE.DataTexture {
  // Use the map's original starts, including empty pads in modes such as Nomads.
  const aprons = isExpandedMap(world.mapId) ? mapById(world.mapId) : null;
  const half = BUILDINGS.hq.size / 2;
  const centres = aprons ? (aprons.players === 4 ? [0, 1, 2, 3] : [0, 2]).map(q =>
    turnPoint(q, world.width, world.height, aprons.hq[0] + half, aprons.hq[1] + half)
  ) : [];
  const data = new Uint8Array(world.terrain.length * 4);
  world.terrain.forEach((tile, i) => {
    if (tile === Terrain.Ground || tile === Terrain.Forest) data[i * 4] = 255;
    else if (tile === Terrain.Rough || tile === Terrain.Scrap || tile === Terrain.Crystal) data[i * 4 + 1] = 255;
    else if (tile === Terrain.Road || tile === Terrain.Bridge) data[i * 4 + 2] = 255;
    if (tile === Terrain.Ground || tile === Terrain.Rough || tile === Terrain.Road) {
      const x = i % world.width + 0.5;
      const y = Math.floor(i / world.width) + 0.5;
      for (const centre of centres) {
        const dx = Math.abs(x - centre.x);
        const dy = Math.abs(y - centre.y);
        const edge = Math.max(dx, dy, (dx + dy + 0.75) / 2);
        // Fade into the painted pad's rim, leaving its hazard markings intact.
        const weight = THREE.MathUtils.smoothstep(3.3 - edge, 0, 0.8);
        data[i * 4 + 3] = Math.max(data[i * 4 + 3]!, Math.round(weight * 255));
      }
    }
  });
  const tex = new THREE.DataTexture(data, world.width, world.height);
  tex.magFilter = tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/**
 * How near the open water each tile is, in tiles, saturating at 3 (0 = water,
 * 1 = at the shore): the ground shader's wet band and its line of flotsam
 * follow the shore itself, not a fixed height, so they stay a thin line at the
 * water's edge instead of painting every contour the heightfield has.
 */
export function shoreMask(world: World): THREE.DataTexture {
  const w = world.width;
  const h = world.height;
  const n = w * h;
  const wet = (t: number): boolean =>
    t === Terrain.Water || t === Terrain.Shallows || t === Terrain.Deep || t === Terrain.Bridge;
  const d = new Int16Array(n).fill(99);
  const q = new Int32Array(n);
  let head = 0;
  let tail = 0;
  for (let i = 0; i < n; i++)
    if (wet(world.terrain[i]!)) {
      d[i] = 0;
      q[tail++] = i;
    }
  // (a breadth-first wave out from every wet tile at once, so the distance is the true shore distance)
  while (head < tail) {
    const i = q[head++]!;
    const di = d[i]!;
    if (di >= 3) continue;
    const x = i % w;
    const y = (i - x) / w;
    if (x > 0) {
      const j = i - 1;
      if (d[j]! > di + 1) { d[j] = di + 1; q[tail++] = j; }
    }
    if (x < w - 1) {
      const j = i + 1;
      if (d[j]! > di + 1) { d[j] = di + 1; q[tail++] = j; }
    }
    if (y > 0) {
      const j = i - w;
      if (d[j]! > di + 1) { d[j] = di + 1; q[tail++] = j; }
    }
    if (y < h - 1) {
      const j = i + w;
      if (d[j]! > di + 1) { d[j] = di + 1; q[tail++] = j; }
    }
  }
  const data = new Uint8Array(n);
  for (let i = 0; i < n; i++) data[i] = Math.round(Math.min(1, d[i]! / 3) * 255);
  const tex = new THREE.DataTexture(data, w, h, THREE.RedFormat);
  tex.magFilter = tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

let white: THREE.DataTexture | null = null;

/**
 * A 1×1 white texel, tileable: the stand-in for an optional mask a shader expects and this
 * map has not been given (a full mask means "all of it", which is what the shader's own
 * default must be — a black one would switch the effect on over the whole map).
 */
export function whiteTexel(): THREE.DataTexture {
  const tex = (white ??= new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1, THREE.RGBAFormat));
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/** A loaded texture's average colour (linear), from its image drawn onto a 2D canvas; null if it can't be read. */export function textureMean(tex: THREE.Texture): THREE.Color | null {
  try {
    const img = tex.image as (CanvasImageSource & { width: number; height: number }) | undefined;
    if (!img || !img.width) return null;
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    const px = ctx.getImageData(0, 0, c.width, c.height).data;
    // (averaged in linear light, like the shader sees it: a table for the sRGB decode)
    const lin = new Float32Array(256);
    const col = new THREE.Color();
    for (let i = 0; i < 256; i++) lin[i] = col.setRGB(i / 255, 0, 0, THREE.SRGBColorSpace).r;
    let r = 0;
    let g = 0;
    let b = 0;
    for (let i = 0; i < px.length; i += 4) {
      r += lin[px[i]!]!;
      g += lin[px[i + 1]!]!;
      b += lin[px[i + 2]!]!;
    }
    const n = px.length / 4;
    return n ? col.setRGB(r / n, g / n, b / n) : null;
  } catch {
    return null;
  }
}

// --------------------------------------------------------- painted colours --

/** Texels per tile in the read-back colour map. */
const PER_TILE = 2;

/**
 * A coarse copy of the painted terrain (PER_TILE² texels a tile), read back
 * once at load by drawing each chunk small onto a 2D canvas. `at` returns a
 * linear-space colour; missing chunks (or a blocked canvas) give null.
 */
export class PaintedColors {
  private data: Float32Array | null = null;
  private w: number;
  private h: number;

  constructor(
    W: number,
    H: number,
    chunks: (THREE.Texture | null)[][],
    pxPerTile: number,
    chunk: number
  ) {
    this.w = W * PER_TILE;
    this.h = H * PER_TILE;
    try {
      const c = document.createElement("canvas");
      c.width = this.w;
      c.height = this.h;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      const k = PER_TILE / pxPerTile;
      let any = false;
      chunks.forEach((row, r) =>
        row.forEach((tex, col) => {
          const img = tex?.image as CanvasImageSource & { width: number; height: number } | undefined;
          if (!img || !img.width) return;
          ctx.drawImage(img, col * chunk * k, r * chunk * k, img.width * k, img.height * k);
          any = true;
        })
      );
      if (!any) return;
      const px = ctx.getImageData(0, 0, this.w, this.h).data;
      const out = new Float32Array(this.w * this.h * 3);
      const col = new THREE.Color();
      for (let i = 0; i < this.w * this.h; i++) {
        col.setRGB(px[i * 4]! / 255, px[i * 4 + 1]! / 255, px[i * 4 + 2]! / 255, THREE.SRGBColorSpace);
        out[i * 3] = col.r;
        out[i * 3 + 1] = col.g;
        out[i * 3 + 2] = col.b;
      }
      this.data = out;
    } catch {
      this.data = null;
    }
  }

  /** The painted colour around tile point (x, y), averaged over about `r` tiles (linear), into `out`. */
  at(x: number, y: number, out: THREE.Color, r = 0.5): THREE.Color | null {
    const d = this.data;
    if (!d) return null;
    const n = Math.max(0, Math.round(r * PER_TILE - 0.5));
    const cx = Math.floor(x * PER_TILE);
    const cy = Math.floor(y * PER_TILE);
    let sr = 0;
    let sg = 0;
    let sb = 0;
    let cnt = 0;
    for (let j = cy - n; j <= cy + n; j++)
      for (let i = cx - n; i <= cx + n; i++) {
        const ii = Math.min(this.w - 1, Math.max(0, i));
        const jj = Math.min(this.h - 1, Math.max(0, j));
        const k = (jj * this.w + ii) * 3;
        sr += d[k]!;
        sg += d[k + 1]!;
        sb += d[k + 2]!;
        cnt++;
      }
    return out.setRGB(sr / cnt, sg / cnt, sb / cnt);
  }
}
