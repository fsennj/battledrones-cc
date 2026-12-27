/**
 * The painted terrain: where its chunks are fetched from (and cached), and how
 * the 3D ground lays them on (src/game/map-art.ts, src/game/three/terrain.ts).
 */
import * as THREE from "three";
import { describe, expect, it, vi } from "vitest";
import { loadTerrainLayers, TERRAIN_CHUNK, TERRAIN_MAX_EDGE, TERRAIN_PX, TERRAIN_PX_COARSE, TERRAIN_PX_MID, terrainChunks, terrainPxPerTile } from "../src/game/assets";
import { MAP_ART, terrainChunkUrl } from "../src/game/map-art";
import { PAINT_CHUNK, PAINT_PX } from "../src/game/terrain-paint";
import { Terrain3D } from "../src/game/three/terrain";
import { groundSurfaceMask } from "../src/game/three/terrain-tex";
import { Terrain } from "../src/sim/types";
import { createMapWorld, isExpandedMap, PLAYABLE_MAPS } from "../src/sim/maps";

// The terrain builds headless: a real scene graph, no WebGL. Its cloud shadows and the read-back of the
// paint want a 2D canvas: a do-nothing canvas stands in for the DOM.
const noop: unknown = new Proxy(function () {}, { get: (_t, k) => (k === Symbol.toPrimitive ? () => 0 : noop), apply: () => noop });
(globalThis as { document?: unknown }).document ??= { createElement: () => ({ width: 0, height: 0, getContext: () => noop, style: {} }) };

describe("terrain chunk URLs", () => {
  const site = "https://simonw.github.io/battledrones/";

  it("carry the map's revision, so a repainted map isn't served from the cache-first map cache", () => {
    const url = terrainChunkUrl("archipelago", 4, 0, { archipelago: "b023922a2cb0" });
    expect(url).toBe("assets/maps/archipelago/t_4_0.webp?v=b023922a2cb0");
    expect(terrainChunkUrl("archipelago", 4, 0, { archipelago: "0123456789ab" })).not.toBe(url);
    // (a map with no revision, as in these tests, asks for the plain file)
    expect(terrainChunkUrl("riverlands", 0, 0, {})).toBe("assets/maps/riverlands/t_0_0.webp");
  });

  it("are all cached by the service worker's map rule, revision or not", () => {
    for (const revs of [{ archipelago: "b023922a2cb0" }, {}] as Record<string, string>[])
      expect(MAP_ART.test(new URL(terrainChunkUrl("archipelago", 5, 5, revs), site).href)).toBe(true);
    expect(MAP_ART.test(new URL("assets/maps/archipelago/thumb.webp", site).href)).toBe(true);
    expect(MAP_ART.test(new URL("assets/textures/rock-tropical.webp", site).href)).toBe(false);
  });
});

/**
 * The game asks for a px-per-tile and a chunk grid it computes from the map's size,
 * never from what art/terrain.py actually wrote. Merging the code without the baked
 * art (or the other way round) would show up as ground without paint and still pass
 * every other test, so pin the two together. (the globs are read by vite at build
 * time; a JSON import needs no node types and a chunk glob only lists paths)
 */
const bakedMeta = import.meta.glob("../public/assets/maps/*/meta.json", { eager: true, import: "default" }) as
  Record<string, { pxPerTile: number; chunk: number; cols: number; rows: number; width: number; height: number }>;
const bakedChunks = Object.keys(import.meta.glob("../public/assets/maps/*/t_*_*.webp"));
const exportedMaps = import.meta.glob("../art/maps/*.json", { eager: true, import: "default" }) as
  Record<string, { width: number; height: number }>;

// (no Node types in this project: fs is read untyped, as in tests/portraits.test.ts)
const fs: { readFileSync(path: string): Uint8Array } = await import(/* @vite-ignore */ ["node", "fs"].join(":"));

/** A WebP's canvas size, from its header (the chunks are lossy VP8; VP8X and VP8L read too). */
function webpSize(file: string): [number, number] {
  const b = fs.readFileSync(file);
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const tag = (at: number) => String.fromCharCode(...b.subarray(at, at + 4));
  if (tag(0) + tag(8) !== "RIFFWEBP") throw new Error(`${file}: not a WebP`);
  const u24 = (at: number) => b[at]! | (b[at + 1]! << 8) | (b[at + 2]! << 16);
  if (tag(12) === "VP8X") return [1 + u24(24), 1 + u24(27)];
  if (tag(12) === "VP8 ") return [v.getUint16(26, true) & 0x3fff, v.getUint16(28, true) & 0x3fff];
  const bits = v.getUint32(21, true);
  return [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)];
}

describe("biome textures", () => {
  it.each([...new Set(PLAYABLE_MAPS.map(map => map.biome))])("loads only the %s layers at full resolution", async biome => {
    const loader = new THREE.TextureLoader();
    const load = vi.spyOn(loader, "loadAsync").mockImplementation(async () => new THREE.Texture());
    const layers = await loadTerrainLayers(loader, biome);
    expect(load).toHaveBeenCalledTimes(5);
    for (const [name, texture] of Object.entries(layers)) {
      const file = `tex-${biome}-${name}.webp`;
      expect(load.mock.calls.some(([url]) => url.includes(file))).toBe(true);
      expect(webpSize("art/raw/" + file)).toEqual([1024, 1024]);
      expect(texture?.colorSpace).toBe(THREE.SRGBColorSpace);
      expect(texture?.wrapS).toBe(THREE.MirroredRepeatWrapping);
      expect(texture?.wrapT).toBe(THREE.MirroredRepeatWrapping);
    }
  });

  it("keeps the other layers when one is missing offline", async () => {
    const loader = new THREE.TextureLoader();
    vi.spyOn(loader, "loadAsync").mockImplementation(async url => {
      if (url.includes("-road.")) throw new Error("offline");
      return new THREE.Texture();
    });
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      const layers = await loadTerrainLayers(loader, "arctic");
      expect(layers.road).toBeNull();
      expect(Object.values(layers).filter(Boolean)).toHaveLength(4);
      expect(warn).toHaveBeenCalledWith("terrain layer failed:", "arctic", "road");
    } finally {
      warn.mockRestore();
    }
  });

  it("uses gravel under both resources and continues the road to bridge decks", () => {
    const world = createMapWorld("frostbite");
    world.terrain.set([Terrain.Ground, Terrain.Forest, Terrain.Scrap, Terrain.Crystal, Terrain.Rough,
      Terrain.Road, Terrain.Bridge, Terrain.Rock, Terrain.Water]);
    const mask = groundSurfaceMask(world);
    const channel = (i: number) => Array.from(mask.image.data!.slice(i * 4, i * 4 + 3));
    for (const i of [0, 1]) expect(channel(i)).toEqual([255, 0, 0]);
    for (const i of [2, 3, 4]) expect(channel(i)).toEqual([0, 255, 0]);
    for (const i of [5, 6]) expect(channel(i)).toEqual([0, 0, 255]);
    for (const i of [7, 8]) expect(channel(i)).toEqual([0, 0, 0]);
    mask.dispose();
  });
});

describe("the baked art in the tree", () => {
  for (const def of PLAYABLE_MAPS)
    it(`${def.id} (${def.size}²): baked the way the loader asks for`, () => {
      const meta = bakedMeta[`../public/assets/maps/${def.id}/meta.json`];
      const px = terrainPxPerTile(def.size);
      const n = terrainChunks(def.size);
      expect(meta?.pxPerTile, "px per tile baked vs asked").toBe(px);
      expect(meta?.chunk, "chunk size").toBe(TERRAIN_CHUNK);
      expect([meta?.cols, meta?.rows], "chunk grid").toEqual([n, n]);
      // meta.json is the baker's own words, so check the pixels too: the corner chunk is a
      // full 1024 px and the last one carries the remainder of size × px, which together say
      // what scale the paint really is at. Art baked at the wrong scale with a tidy meta.json
      // could not pass this.
      expect([meta!.width, meta!.height], "painted image size").toEqual([def.size * px, def.size * px]);
      // meta.json is the baker's own words, so the pixels are measured too: each patch's header
      // must be what the loader's geometry expects (1024 px, or the remainder of size × px in the
      // last row and column). Art baked at another scale, or an old patch left inside a grown
      // grid, cannot pass this: the ground's UVs divide by the image that was really loaded.
      for (let c = 0; c < n; c++)
        for (let r = 0; r < n; r++) {
          const f = `public/assets/maps/${def.id}/t_${c}_${r}.webp`;
          expect(webpSize(f), `${f} bytes`).toEqual([
            Math.min(TERRAIN_CHUNK, def.size * px - c * TERRAIN_CHUNK),
            Math.min(TERRAIN_CHUNK, def.size * px - r * TERRAIN_CHUNK),
          ]);
        }
      expect(bakedChunks.filter((k) => k.includes(`/${def.id}/`)).length, "patch files on disk").toBe(n * n);
    });

  it("steps 48 → 32 → 24 px on the image's edge, not the tile count", () => {
    // One budget, spent the same way on every map: 144 tiles at 48 px and 216 tiles at
    // 32 px both paint a 6912 px image, so the widest map gets finer ground for the same
    // texture memory as the biggest battlefield. The 24 px step only starts being chosen
    // past 256 tiles, which no built-in map is.
    expect(terrainPxPerTile(144)).toBe(TERRAIN_PX);
    expect(terrainPxPerTile(216)).toBe(TERRAIN_PX_MID);
    expect(terrainPxPerTile(300)).toBe(TERRAIN_PX_COARSE);
    expect([terrainChunks(144), terrainChunks(216)], "same patch grid, same memory").toEqual([7, 7]);
    // Past 341 tiles the floor is still returned even though the image then exceeds
    // TERRAIN_MAX_EDGE — the limit bounds the tier choice, it is not a hard clamp, and no
    // built-in map (largest 216) gets anywhere near it.
    expect(terrainPxPerTile(400)).toBe(TERRAIN_PX_COARSE);
    expect(341 * TERRAIN_PX_COARSE <= TERRAIN_MAX_EDGE, "8 patches still fit at 341 tiles").toBe(true);
    expect(342 * TERRAIN_PX_COARSE, "342 tiles is where the floor would exceed the limit").toBeGreaterThan(TERRAIN_MAX_EDGE);
  });

  it("every exported map is square (the loader is handed one size, not a width and a height)", () => {
    for (const [file, m] of Object.entries(exportedMaps)) expect([m.width, m.height], file).toEqual([m.width, m.width]);
  });
});

describe("the painted ground", () => {
  /** A stand-in for each chunk the painter writes: its size is all the ground reads. */
  const chunksFor = (size: number, px = TERRAIN_PX, chunk = TERRAIN_CHUNK) => {
    const n = Math.ceil((size * px) / chunk);
    const span = (i: number) => Math.min(chunk, size * px - i * chunk);
    return Array.from({ length: n }, (_, r) =>
      Array.from({ length: n }, (_, c) => new THREE.Texture({ width: span(c), height: span(r) } as unknown as HTMLImageElement))
    );
  };

  // A 108-tile map's last chunk is only 1⅓ tiles wide, a 48-tile map's 5⅓: both narrower than the
  // mirrored skirt past the map's edge, which once took its paint from the last chunk and streaked.
  // (PLAYABLE_MAPS covers every baked map, classic and big; a generated map is painted at
  // runtime, at its own px per tile: terrain-paint.ts)
  const cases = [
    ...PLAYABLE_MAPS.map((def) => ({ def, px: terrainPxPerTile(def.size), chunk: TERRAIN_CHUNK })),
    { def: { id: "random-tropical-k3x9a", name: "a generated map", size: 108 }, px: PAINT_PX, chunk: PAINT_CHUNK }
  ];
  for (const { def, px, chunk } of cases)
    it(`${def.name} (${def.size}²): every vertex samples inside its chunk's paint, past the far edges too`, () => {
      const chunks = chunksFor(def.size, px, chunk);
      const painted = new Set<THREE.Texture | null>(chunks.flat());
      const t = new Terrain3D(createMapWorld(def.id), "blue", { chunks, rock: null, pxPerTile: px, chunk });
      let meshes = 0;
      let worst = 0;
      let nearWest = Infinity;
      let farWestEnd = -Infinity;
      for (const m of t.group.children) {
        if (!(m instanceof THREE.Mesh) || !painted.has((m.material as THREE.MeshLambertMaterial).map)) continue;
        meshes++;
        const uv = m.geometry.getAttribute("uv");
        const pos = m.geometry.getAttribute("position");
        for (let i = 0; i < pos.count; i++) {
          if (pos.count > 4) nearWest = Math.min(nearWest, pos.getX(i));
          else if (pos.getX(i) < 0 && pos.getZ(i) === -4) farWestEnd = Math.max(farWestEnd, pos.getX(i));
        }
        for (let i = 0; i < uv.count; i++)
          worst = Math.max(worst, -uv.getX(i), uv.getX(i) - 1, -uv.getY(i), uv.getY(i) - 1);
      }
      // One mesh per chunk, or four where a chunk covers more than 32 tiles (art at the 24 px
      // floor — none of the built-in maps, largest 216 tiles at 32 px); plus four for the far skirt.
      const divisions = isExpandedMap(def.id) && chunk / px > 32 ? 2 : 1;
      const meshesExpected = Math.ceil((def.size * px * divisions) / chunk) ** 2 + 4;
      expect(meshes).toBe(meshesExpected);
      expect(meshes).toBeLessThanOrEqual(200); // (one draw call per mesh: a grid that coarsens would be a regression)
      expect(worst).toBeLessThan(1e-4);
      expect(nearWest).toBe(farWestEnd);
    });
});
