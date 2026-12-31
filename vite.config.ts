import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import { MAP_ART } from "./src/game/map-art";
import { duelHash, ffaHash, simHash } from "./tools/arena/files";

const preview = process.env.VITE_BATTLEDRONES_PREVIEW === "1";
const cachePrefix = preview ? "battledrones-v2.5" : "battledrones";

/** Unchanged portraits stay out of the side-by-side catalogue. */
function upgradedModels(): string[] {
  const dir = fileURLToPath(new URL("public/assets", import.meta.url));
  return readdirSync(join(dir, "v1"))
    .filter((name) => name.endsWith(".webp") &&
      !readFileSync(join(dir, "v1", name)).equals(readFileSync(join(dir, "icons", name))))
    .map((name) => name.slice(0, -5));
}

/**
 * Each map's terrain revision: a hash of its painted chunks (art/terrain.py
 * writes a folder of them per map). The game asks for `t_C_R.webp?v=<revision>`
 * (src/game/map-art.ts), so the cache-first map cache below never serves a
 * repainted map's old chunks, while maps that weren't repainted stay cached.
 */
function terrainRevisions(): Record<string, string> {
  const dir = fileURLToPath(new URL("public/assets/maps", import.meta.url));
  const revs: Record<string, string> = {};
  for (const map of readdirSync(dir, { withFileTypes: true })) {
    if (!map.isDirectory()) continue;
    const hash = createHash("sha256");
    for (const f of readdirSync(join(dir, map.name)).filter((f) => /^t_\d+_\d+\.webp$/.test(f)).sort())
      hash.update(f).update(readFileSync(join(dir, map.name, f)));
    revs[map.name] = hash.digest("hex").slice(0, 12);
  }
  return revs;
}

/** Fingerprint public GLBs individually so the game can refresh art independently of the shell. */
function modelRevisions(): Record<string, string> {
  const dir = fileURLToPath(new URL("public/assets/models", import.meta.url));
  return Object.fromEntries(readdirSync(dir).filter((f) => f.endsWith(".glb")).sort().map((f) => [
    `assets/models/${f}`, createHash("sha256").update(readFileSync(join(dir, f))).digest("hex").slice(0, 12)
  ]));
}

/**
 * The showcase battle records (battles/showcase/) go out with the build, at
 * the same path, so the game's `?replay=` links and the record viewer
 * (record-viewer.html) can link to them. The dev server serves them from the
 * project root already. (Not precached: they're fetched only when watched.)
 */
function showcaseBattles(): Plugin {
  const dir = fileURLToPath(new URL("battles/showcase", import.meta.url));
  return {
    name: "showcase-battles",
    apply: "build",
    generateBundle() {
      for (const f of readdirSync(dir).filter((f) => f.endsWith(".json")))
        this.emitFile({ type: "asset", fileName: `battles/showcase/${f}`, source: readFileSync(join(dir, f)) });
    }
  };
}

export default defineConfig({
  // Local builds are portable; Pages supplies an absolute base for each version.
  base: "./",
  server: { host: true },
  define: {
    __TERRAIN_REVS__: JSON.stringify(terrainRevisions()),
    __MODEL_REVS__: JSON.stringify(modelRevisions()),
    __UPGRADED_MODELS__: JSON.stringify(upgradedModels()),
    // the sim this build plays: the battle viewer checks a record played by other code before it vouches for it
    __SIM_HASH__: JSON.stringify(simHash(fileURLToPath(new URL(".", import.meta.url)))),
    // a sound duel pairs only two phones running the same sim and duel code (SOUND-DUEL.md)
    __DUEL_HASH__: JSON.stringify(duelHash(fileURLToPath(new URL(".", import.meta.url)))),
    // a four-player online battle seats only pages running the same sim and battle code (FFA.md)
    __FFA_HASH__: JSON.stringify(ffaHash(fileURLToPath(new URL(".", import.meta.url)))),
    // the version tag this build is (v11), from tools/build-pages.mjs; null for main and local builds.
    // A record pinned to it (BattleRecord.version) is known to replay exactly, with nothing to check
    __VERSION_TAG__: JSON.stringify(process.env.VERSION_TAG || null)
  },
  build: {
    target: "es2022",
    outDir: "dist",
    chunkSizeWarningLimit: 1600,
    // the engine in its own chunk: game updates don't re-download three.js
    rollupOptions: {
      // the game, plus the standalone vehicles reference page, 3D models page, battle record viewer and radio probe
      input: {
        main: "index.html",
        vehicles: "vehicles.html",
        models: "models.html",
        records: "record-viewer.html",
        probe: "radio-probe.html"
      },
      output: { manualChunks: (id) => (id.includes("/node_modules/three/") ? "three" : undefined) }
    }
  },
  plugins: [
    showcaseBattles(),
    VitePWA({
      registerType: "autoUpdate",
      // precache the shell, icons and menu art; painted map terrain
      // (a few MB per map) is cached on first play instead.
      includeAssets: ["assets/icons/*", "assets/icons/red/*", "assets/icons/green/*", "assets/icons/purple/*", "assets/ui/covers/*.webp", "assets/ui/tirol-keyart-wide.webp", "assets/ui/keyart-landscape.webp", "assets/audio/radio-en-*.mp3", "assets/maps/*/thumb.webp", "assets/textures/rock-*.webp", "icons/*"],
      workbox: {
        cleanupOutdatedCaches: !preview,
        // There are no client-side routes. Exact precached URLs still work
        // offline, but /v1/ etc. must reach their own game and service worker.
        navigateFallback: null,
        globPatterns: ["**/*.{js,css,html,woff,woff2}"],
        // the battle viewer's check ahead (game/replay-check.worker.ts) carries a copy of the sim, 50 KB
        // gzipped and new with every sim change: fetched only when a replay needs checking
        globIgnores: ["**/replay-check.worker-*.js", "katalogstand-2026-12-13.html"],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        runtimeCaching: [
          {
            // Fingerprinted terrain layers repeat across built-in and generated maps.
            urlPattern: ({ sameOrigin, url }) => sameOrigin && /\/assets\/tex-[^/]+\.webp$/.test(url.pathname),
            handler: "CacheFirst",
            options: { cacheName: `${cachePrefix}-layers`, expiration: { maxEntries: 40 } }
          },
          {
            urlPattern: MAP_ART,
            handler: "CacheFirst",
            options: {
              cacheName: `${cachePrefix}-maps`,
              // Measured in the tree: 425 terrain chunks + 16 thumbnails = 441 entries for the
              // 16 built-in maps (each grid comes from terrainChunks()), and the biggest maps
              // read 49 of them in one match. Below that population, workbox's LRU drops chunks
              // a player has just fetched and every map switch re-downloads megabytes. The
              // ceiling also has to survive a repaint: chunk URLs carry the map's revision, so
              // right after one ship a device can hold both the old and the new set of that map
              // (worst case +50) while its previous build is still serving pages.
              expiration: { maxEntries: 600 }
            }
          },
          {
            // The versioned model URL is the cache key, so new art updates and offline rematches keep their geometry.
            urlPattern: ({ sameOrigin, url }) => sameOrigin && /\/assets\/models\/[^/]+\.glb$/.test(url.pathname),
            handler: "CacheFirst",
            options: { cacheName: `${cachePrefix}-models`, expiration: { maxEntries: 64 } }
          },
          {
            // (served from the cache, refreshed behind it: a re-tuned texture reaches players next game)
            urlPattern: /\/assets\/textures\/.*\.webp$/,
            handler: "StaleWhileRevalidate",
            options: { cacheName: `${cachePrefix}-textures`, expiration: { maxEntries: 16 } }
          }
        ]
      },
      manifest: {
        name: "Battle Drones",
        short_name: "BattleDrones",
        description:
          "A mobile RTS: two armies of flying and ground drones battle for territory and resources.",
        display: "fullscreen",
        orientation: "any",
        background_color: "#070a10",
        theme_color: "#070a10",
        icons: [
          // recent iOS reads the Home Screen icon from here too: PNG only, opaque
          { src: "icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
          {
            src: "icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ]
      }
    })
  ]
});
