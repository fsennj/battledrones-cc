import * as THREE from "three";
import type { Biome, BuildingKind, UnitKind } from "../sim/types";
import { isRandomMapId } from "../sim/mapgen";
import { mapById } from "../sim/maps";
import { mapAssetBase, terrainChunkUrl } from "./map-art";
import { paintMapPixels, paintTerrainArt } from "./terrain-paint";
import type { TerrainArt } from "./three/terrain";
import { loadGlbModels } from "./three/glb-models";
import { invalidateGlb } from "./three/models";

export { mapAssetBase } from "./map-art";

/** Painted terrain images: 48 px per tile, split into 1024 px chunks. A match plays at
 * 30-58 CSS px per tile and opens at 42 (GameScene.ts, director.ts), so 48 px lands near
 * 1:1 where the ground is actually read. ponytail: a map too big to hold 48 px stays at
 * 24 — Archipelago Expanded (216 tiles) would be 121 chunks and ~640 MB of GPU texture
 * for one match, so it is the one coarse map. The largest map we do bake fine is Compass
 * Rose Expanded: 49 chunks, ~260 MB. A whole map's textures sit in GPU memory at once, so
 * the upgrade path past this is per-chunk LOD streaming, not a higher global px. Maps the
 * player generates are painted on their own CPU at PAINT_PX (24, terrain-paint.ts), which
 * is a different budget: there the cost is the player's frame time, not our repository. */
export const TERRAIN_PX = 48;
export const TERRAIN_PX_COARSE = 24;
export const TERRAIN_CHUNK = 1024;

/** Longest painted full-map image we accept, in px: 8x8 chunks, ~340 MB of GPU texture with mips. */
const TERRAIN_MAX_EDGE = 8192;

/** px per tile a map's baked art exists at (art/terrain.py:px_per_tile writes it). */
export function terrainPxPerTile(mapSize: number): number {
  return mapSize * TERRAIN_PX <= TERRAIN_MAX_EDGE ? TERRAIN_PX : TERRAIN_PX_COARSE;
}

export const UNIT_KINDS: UnitKind[] = [
  "harvester", "scout", "stinger", "flak-crawler", "mortar", "mastodon", "lancer",
  "wasp", "raptor", "hornet", "mender", "trooper", "rocket-squad", "sniper", "condor", "goliath", "juggernaut", "engineer"
];
export const BUILDING_KINDS: BuildingKind[] = [
  "hq", "fab-plant", "airpad", "tech-lab", "depot", "turret", "sam-site", "radar", "assembly-bay", "gantry", "wall", "gate", "flak-tower", "mine"
];

/** Terrain chunk grid for a map (chunks per side). */
export function terrainChunks(mapSize: number): number {
  return Math.ceil((mapSize * terrainPxPerTile(mapSize)) / TERRAIN_CHUNK);
}

/** A biome's rock material (art/textures.py): the 3D cliffs and crags are textured with it. */
export function rockTextureUrl(biome: Biome): string {
  return `assets/textures/rock-${biome}.webp`;
}

/** A biome's rock material, or null (the rocks go untextured) if it fails. */
const loadRock = (loader: THREE.TextureLoader, biome: Biome): Promise<THREE.Texture | null> =>
  loader.loadAsync(rockTextureUrl(biome)).catch(() => {
    console.warn("rock texture failed:", biome);
    return null;
  });

/** Packed, linear-space detail for grass, rough ground and roads. */
const loadSurface = (loader: THREE.TextureLoader, biome: Biome): Promise<THREE.Texture | null> =>
  loader.loadAsync(`assets/textures/surface-${biome}.webp`).then((tex) => {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 8;
    return tex;
  }).catch(() => {
    console.warn("terrain detail texture failed:", biome);
    return null;
  });

/**
 * Load a map's painted terrain chunks (draped over the 3D heightfield) and
 * its biome's rock material. A missing chunk loads as null — the terrain
 * falls back to flat colours there — and a missing rock texture leaves the
 * rocks untextured, so a bad network never stalls the boot. A generated map
 * has no pre-painted chunks: its ground is painted here and now (terrain-paint.ts).
 */
export async function loadTerrainArt(
  mapId: string,
  mapSize: number,
  biome: Biome,
  progress?: (k: number) => void
): Promise<TerrainArt> {
  const loader = new THREE.TextureLoader();
  if (isRandomMapId(mapId)) {
    const [art, rock, surface] = await Promise.all([
      paintTerrainArt(mapById(mapId), progress), loadRock(loader, biome), loadSurface(loader, biome), loadGlbModels(invalidateGlb)
    ]);
    return { ...art, rock, surface };
  }
  const n = terrainChunks(mapSize);
  let done = 0;
  const total = n * n + 2;
  const chunks: (THREE.Texture | null)[][] = [];
  let rock: THREE.Texture | null = null;
  let surface: THREE.Texture | null = null;
  const jobs: Promise<void>[] = [
    loadGlbModels(invalidateGlb),
    loadRock(loader, biome).then((tex) => {
      rock = tex;
      progress?.(++done / total);
    }),
    loadSurface(loader, biome).then((tex) => {
      surface = tex;
      progress?.(++done / total);
    })
  ];
  for (let r = 0; r < n; r++) {
    const row: (THREE.Texture | null)[] = [];
    chunks.push(row);
    for (let c = 0; c < n; c++) {
      row.push(null);
      jobs.push(
        loader
          .loadAsync(terrainChunkUrl(mapId, c, r))
          .then((tex) => {
            row[c] = tex;
          })
          .catch(() => console.warn("terrain chunk failed:", mapId, c, r))
          .finally(() => progress?.(++done / total))
      );
    }
  }
  await Promise.all(jobs);
  return { chunks, rock, surface, pxPerTile: terrainPxPerTile(mapSize), chunk: TERRAIN_CHUNK };
}

/** Overview image size (px), as art/terrain.py writes the built-in maps' thumbs. */
const THUMB = 256;
/** Painted px per tile for a generated map's overview, before it's scaled to THUMB. */
const THUMB_PX = 3;
const thumbs = new Map<string, string>();

/**
 * A map's overview image (map picker, minimap): the painted thumb, or for a
 * generated map one painted now (a PNG data URL, memoised per id). Without a
 * DOM, or for a malformed id, the asset path.
 */
export function mapThumbUrl(mapId: string): string {
  const path = `${mapAssetBase(mapId)}/thumb.webp`;
  if (!isRandomMapId(mapId) || typeof document === "undefined") return path;
  const hit = thumbs.get(mapId);
  if (hit) return hit;
  try {
    const def = mapById(mapId);
    const data = paintMapPixels(def, THUMB_PX);
    if (!data) return path;
    const n = def.size * THUMB_PX;
    const src = document.createElement("canvas");
    src.width = src.height = n;
    src.getContext("2d")!.putImageData(new ImageData(data as Uint8ClampedArray<ArrayBuffer>, n, n), 0, 0);
    const cv = document.createElement("canvas");
    cv.width = cv.height = THUMB;
    const ctx = cv.getContext("2d")!;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(src, 0, 0, THUMB, THUMB);
    const url = cv.toDataURL("image/png");
    thumbs.set(mapId, url);
    return url;
  } catch {
    return path;
  }
}
