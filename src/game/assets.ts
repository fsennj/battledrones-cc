import * as THREE from "three";
import type { Biome, BuildingKind, UnitKind } from "../sim/types";
import { isRandomMapId } from "../sim/mapgen";
import { mapById } from "../sim/maps";
import { mapAssetBase, terrainChunkUrl } from "./map-art";
import { paintMapPixels, paintTerrainArt } from "./terrain-paint";
import type { TerrainArt, TerrainLayers } from "./three/terrain";
import { loadGlbModels } from "./three/glb-models";
import { invalidateGlb } from "./three/models";

export { mapAssetBase } from "./map-art";

/** Painted terrain images: 48 px per tile where the map fits that, split into 1024 px
 *  chunks. The camera's real working band is 27-75 CSS px per tile (`director.ts`: the
 *  CINE.zoom aim values 30/42/58, wrapped in the clamp at wide*0.9 .. close*1.3), and a
 *  match opens at up to 42 on an expanded map or 32 on a classic one, lower still when the
 *  play area is small (`GameScene.ts:openingZoom`) — a phone opens near 23, where 48 px is
 *  minified rather than magnified. A whole map's textures sit in GPU memory at once, so the
 *  ladder below spends one budget: the largest step whose full-map image stays inside
 *  TERRAIN_MAX_EDGE, at most 8 patches per edge up to 341 tiles (past that the 24 px
 *  floor is still used, so no built-in map is left coarse and none needs the limit). Maps
 *  the player generates are painted on
 *  their own CPU at PAINT_PX (24, terrain-paint.ts), a different budget: there the cost is
 *  their frame time, not our repository. */
export const TERRAIN_PX = 48;
export const TERRAIN_PX_MID = 32;
export const TERRAIN_PX_COARSE = 24;
export const TERRAIN_CHUNK = 1024;

/** Longest painted full-map image we accept, in px: 8x8 chunks, ~341 MiB of GPU texture with mips. */
export const TERRAIN_MAX_EDGE = 8192;

/** px per tile a map's baked art exists at (art/terrain.py:px_per_tile writes it): the
 *  largest step whose full-map image still fits TERRAIN_MAX_EDGE, so every map pays about
 *  the same for its ground instead of stopping at one coarse tier. */
export function terrainPxPerTile(mapSize: number): number {
  for (const px of [TERRAIN_PX, TERRAIN_PX_MID, TERRAIN_PX_COARSE]) if (mapSize * px <= TERRAIN_MAX_EDGE) return px;
  return TERRAIN_PX_COARSE;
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

// Vite fingerprints the source artwork. Only the current biome is fetched.
const artwork = import.meta.glob<string>("../../art/raw/tex-*-{ground,ground2,rough,road,liquid}.webp", {
  eager: true, query: "?url", import: "default"
});

/** Leave the painted map and animated water usable when a layer is unavailable offline. */
export async function loadTerrainLayers(loader: THREE.TextureLoader, biome: Biome): Promise<TerrainLayers> {
  const load = async (name: keyof TerrainLayers) => {
    const url = artwork[`../../art/raw/tex-${biome}-${name}.webp`];
    const t = url ? await loader.loadAsync(url).catch(() => null) : null;
    if (!t) {
      console.warn("terrain layer failed:", biome, name);
      return null;
    }
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
    t.anisotropy = 4;
    return t;
  };
  const [ground, ground2, rough, road, liquid] = await Promise.all([
    load("ground"), load("ground2"), load("rough"), load("road"), load("liquid")
  ]);
  return { ground, ground2, rough, road, liquid };
}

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
    const [art, rock, surface, layers] = await Promise.all([
      paintTerrainArt(mapById(mapId), progress), loadRock(loader, biome), loadSurface(loader, biome),
      loadTerrainLayers(loader, biome), loadGlbModels(invalidateGlb)
    ]);
    return { ...art, rock, surface, layers };
  }
  const n = terrainChunks(mapSize);
  const px = terrainPxPerTile(mapSize);
  const full = mapSize * px; // the painted image's edge, which the grid below tiles
  let done = 0;
  const total = n * n + 3;
  const chunks: (THREE.Texture | null)[][] = [];
  let rock: THREE.Texture | null = null;
  let surface: THREE.Texture | null = null;
  let layers: TerrainLayers | undefined;
  const jobs: Promise<void>[] = [
    loadGlbModels(invalidateGlb),
    loadTerrainLayers(loader, biome).then((loaded) => {
      layers = loaded;
      progress?.(++done / total);
    }),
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
      // what this grid expects from this patch; a patch that disagrees is art from another bake
      const want = [Math.min(TERRAIN_CHUNK, full - c * TERRAIN_CHUNK), Math.min(TERRAIN_CHUNK, full - r * TERRAIN_CHUNK)];
      jobs.push(
        loader
          .loadAsync(terrainChunkUrl(mapId, c, r))
          .then((tex) => {
            // Stretched paint is the harm here, not a crash, so the patch stays — but a device
            // that kept a previous build's cached patch must not be silent about it. A decoder
            // that reports no size at all stays unknown rather than becoming a false alarm.
            const img = tex.image as { width?: number; height?: number } | undefined;
            const off = (got: number | undefined, expect: number | undefined) =>
              got !== undefined && got > 0 && expect !== undefined && got !== expect;
            if (off(img?.width, want[0]) || off(img?.height, want[1]))
              console.warn("terrain patch disagrees with the grid:", mapId, c, r, `got ${img?.width}x${img?.height}`, `want ${want[0]}x${want[1]}`);
            row[c] = tex;
          })
          .catch(() => console.warn("terrain chunk failed:", mapId, c, r))
          .finally(() => progress?.(++done / total))
      );
    }
  }
  await Promise.all(jobs);
  return { chunks, rock, surface, layers, pxPerTile: terrainPxPerTile(mapSize), chunk: TERRAIN_CHUNK };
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
