# Changelog of this fork

Fork of [Battle Drones](https://github.com/simonw/battledrones) by Simon Willison (Apache-2.0),
fork base `ca4f13b`. Covers `ca4f13b..a9a34a1`, 25 to 29 November 2026. Entries come from commit
messages, changed-file lists and development notes.

## What changed

### 25.11. First look pass

- Flatter RTS camera (`ea60140`).
- One hard warm key light, no tone mapping, flat materials (`1e7954f`).
- No self-lit building surfaces (`0dd5e1a`).
- Olive-steel terrain with a hard edge (`de17db4`).
- C&C-style sidebar, radar frame, tab labels, Rajdhani font (`563fa09`).
- Green multi-selection frames with corner brackets (`608b659`).
- Docs: before/after renders, test results, credit to Simon Willison, NOTICE, Pages workflow
  removed (`5d3ac0e`, `8e0fa27`, `c90a986`).

### 25.11. Gameplay and first Blender models

- New unit **Juggernaut**, siege artillery (`5cff3b7`); added to the vehicle tab (`d53e8cc`);
  AI builds it; tests (`14f23f2`).
- New **Repair** command for buildings (`3b3f642`).
- Content notes and balance harness (`3fc2852`).
- Blender models: Juggernaut, Stinger, Mastodon, Lancer, Harvester hull, HQ, Fab Plant, Depot,
  new HUD portraits (`be26d9f`, `771f195`, `98341d9`, `76e0701`, `9d587ef`, `80c1ac9`, `1e2862a`).
- Optional post-processing with `?post=1`, off by default (`6096209`).

### 26.11. Art, sound, camera, menu

- Aircraft, terrain and HUD upgrade (`e6c5950`).
- Blender models for scout, flak crawler, mortar, mender, hornet, turret, SAM site, tech lab
  (`96d2a1a`).
- Recorded English radio voice replaces browser speech; higher, wider camera (`29373be`).
- Repainted maps and buildings, new bridges, ground cover and props (`db2451c`); canopy and wave
  fix (`a9589e8`).
- Start screen redesigned (`78a4782`), new menu cover art (`48c5492`), then simplified (`cff076b`).
- Play and recovery fixes in lobby, replay picker, HUD, dialogs and relay (`6adb535`).
- Detail and contact shadows kept on the battlefield (`489f754`).

### 27.11. Bigger game

- **Expanded battlefields** and a **field Engineer** unit (`260d746`).
- Performance: distant scenery and terrain culled on large maps (`c5e25e4`).
- **Field defences**: walls, gates, Flak Tower, single-use mines. New maps Crosswind Basin and
  Iron Junction. AI uses several crossings and attacks blocking walls (`caed029`).
- Fixes: bounded blockade search, correct mine kill credit (`10fc525`).
- Sharper materials at close zoom (`0388cff`).
- Bridge paint no longer spills onto approach roads (`1ce621e`).

### 28. and 29.11. Ground sharpness

- Expanded maps re-baked from 24 to 48 px per tile to remove the pixelated ground (`307cd7d`).
- Map baker detail scale fixed, Archipelago Expanded repainted, stronger art tests (`de48977`).
- Archipelago Expanded raised to 32 px per tile (`0b56e90`).
- Documentation, comment and test corrections, no runtime change according to the commit (`00ab5d0`).

### 29.11. Ground, water and roads

- Water, road and mud outlines follow a curve held close to the tile edge; the 3D water surface
  follows the same line (`05935dd`, `01eec0a`, `7cfbddb`).
- Crisper ground materials, grass tussocks, new temperate dirt road with wheel ruts (ambientCG
  Ground067, CC0).
- New water ripples and wave crests. All 16 painted maps re-baked.
- Known limits: stepped coastlines remain, ice and lava maps look nearly unchanged, bridges are
  unchanged. The map download grows from about 58 MB to 99 MB.

### 29.11. Roads, water and dry ground

- Temperate maps: roads grow softly into the grass, lighter dirt track, calmer water (`9675deb`).
- Desert, snow and ash ground get lit relief; non-temperate roads keep their edge (`ee69d49`).
- Stepped coastlines remain; ice and lava surfaces look nearly unchanged.

### 29.11. Natural coastlines, ice, lava, bridges

- The enlarged maps are no longer built from 2x2 tile blocks: coasts, woods and cliffs curve
  naturally. Both sides stay identical; roads, route corridors, bridges, resources, relays and drop
  spots stay where they were. Saved replays of enlarged maps from earlier builds no longer match.
- Round resource patches, new lava and ice surfaces, straight decks for long angled bridges, and a
  fix for broken geometry on very short bridge pieces.
- Still open: some short crossings keep an L-shaped deck; ice floes and square resource-free scree
  patches on desert maps still look simple.

