# Battle Drones — Art

Every image in the game — units, buildings, terrain materials, decorations,
scrap and crystals, explosions, the menu key art and the app icon — was
generated with OpenAI's **`gpt-image-2.5-sunburst`** (released 2026-09-08,
described by OpenAI as its most capable image generation and editing
model), then processed deterministically in Python into the assets the
engine loads. The exception is the HUD portraits: every one is a shot of
its in-game 3D model (end of section 1, and ICONS.md).

> **The battlefield is now 3D (three.js).** Units, buildings, objectives,
> trees, rocks, scrap and crystals are procedural low-poly models built in
> code (`src/game/three/models.ts`, `three/terrain.ts`) in the same style
> contract — gunmetal, royal-blue/crimson team panels, amber lights — and
> particle textures are drawn at runtime (`src/game/three/textures.ts`).
> The painted **terrain** (section 3) is draped over the 3D heightfield as
> its albedo, and the five painted **rock materials** become small tileable
> textures (`art/textures.py` → `public/assets/textures/rock-<biome>.webp`,
> 512², seamless) that texture the outcrops' cliff walls and crags, so they
> are the same stone as the painted tops. The generated **unit and building art** no longer
> appears in the game: the HUD portraits (`public/assets/icons/`) are shots of the 3D models
> too (end of section 1). The key art and icons are unchanged. The sprite atlas (`public/assets/sprites/`) is still produced
> by `process.py` but is no longer loaded by the game.

The pipeline lives in `art/` (Python 3.10+, Pillow ≥ 10.1, numpy, scipy,
and the `openai` package for generation):

```bash
python3 art/generate.py            # generate any missing raws (needs OPENAI_API_KEY)
python3 art/generate.py 'tex-*' --force   # regenerate matching assets
python3 art/generate.py --list     # what exists
python3 art/process.py             # raws -> sprite atlas, key art, PWA icons
node tools/model-portraits.mjs --all  # HUD portraits from the 3D models (with npm run dev running)
npx vite-node tools/export-maps.ts # map grids -> art/maps/*.json
python3 art/terrain.py [map ids]   # paint each map's terrain (and refresh the rock textures)
python3 art/textures.py            # the biome rock textures alone (Pillow + numpy only)
```

## 1. Generation — `art/catalog.py`, `art/generate.py`, `art/imagegen.py`

`catalog.py` is the single source of truth for every prompt. Prompts are
built from shared *style contracts* so the whole set reads as one game:

- **STYLE** — strictly top-down orthographic, semi-realistic hand-painted
  sci-fi military, crisp edges, readable silhouettes at phone size, soft
  light from the upper left, weathered gunmetal with **royal-blue team
  panels** — and blue *only* on team panels (lights and glass are amber),
  so the red faction can be derived by hue-shifting. No text or logos.
- **ISOLATED** — native transparent background (`background="transparent"`,
  PNG), generous margins, no ground, shadows, glows or frames. The model
  supports true alpha, so no chroma keying is needed.
- **FACING** — every vehicle points north; the engine rotates sprites.
- **PAIR** — for turreted vehicles and turret buildings, one image shows the
  hull (with an empty turret ring) and the turret side by side at the same
  scale. Generating both parts in one image keeps them perfectly matched.
- **TEXTURE** — opaque, flat-lit, tileable top-down ground materials.
- **DOODADS** — 3×3 sheets of decorations per biome.

`generate.py` runs jobs concurrently (8 workers) with retry/backoff and
stores each raw as `art/raw/<name>.webp` (lossy colour, lossless alpha —
small enough to commit, faithful enough to reprocess). Sprites use
`quality="high"` at 1024² or 1536×1024; textures `quality="medium"`.

Inventory (74 raws): 15 units, 9 buildings, rubble, decals, scrap piles,
crystal clusters, an 8-frame explosion, 7 materials × 5 biomes (ground,
ground2, rough, rock, liquid, road, forest canopy; for temperate, desert,
arctic, volcanic and tropical), a doodad sheet per biome, portrait and
landscape key art, the icon, and the two map
objectives: the `uplink` relay (a round platform + its rotating dish, as a
PAIR) and the `supply-crate`. Those use a **NEUTRAL** contract instead of
STYLE — gunmetal with hazard-yellow stripes and amber lights, no blue or red
at all — because they belong to no side: the engine draws the holder's
colour as a ring, so they get no red variant.

The robot infantry and its kit came after the move to 3D, so their raws were
only ever HUD portraits, painted to match their in-game models (blocky robots
with big blue shoulder pads and amber visors): `trooper` (five rifle robots in
a wedge), `rocket-squad` (three heavy robots with shoulder tubes), `sniper`
(two cloaked robots with rail rifles), all drawn from a shared **SQUAD** clause
(straight overhead, every robot facing north); the `condor` dropship (open
troop bay, two wingtip ducted fans); and the 2×2 `assembly-bay`. Since the
portraits became model shots (below) nothing uses them, but they are kept.

### Browser graphics

The pause menu switches between Auto and HD for the current match. Auto adapts to frame
time. HD uses 1.5× to 2× resolution up to a 3840 × 2160 pixel budget and a 2048² shadow
map. Switching back restores the previous settings. The camera can zoom to 180 pixels
per tile. The quality setting belongs to the local player and stays out of battle records.

Tropical and temperate maps scatter deterministic groves and ground cover on clear terrain.
The surface shader blends grass and bare earth into the painted roads and shoreline.
Visible ground units and buildings thin the canopy and its shadows. Hidden enemies leave it unchanged.

The model catalogue loads each visible GLB from the same revision as the battlefield.
The Stinger and Mastodon share running gear, optics and gun fittings in
`art/blender/armour.py`. The HQ and fabrication plant share the roof fans in
`art/blender/building_detail.py`. The HQ carries a tracking dish and a radio mast.
The plant has a diagonal service crane and two striped stacks.
Run Blender from the repository root for each changed kind, for example
`blender -b --factory-startup --python-exit-code 1 -P art/blender/stinger.py -- /tmp/bd-stinger 4`.
Inspect the tank previews and copy the exported GLB into `public/assets/models/`.
Regenerate the corresponding portraits for blue, red, green and purple.

### HUD portraits: shots of the 3D models

The painted portraits came from the 2D era and drifted from the 3D models
(the Mender, Tech Lab, Airpad, Depot and others were different designs on the
map), and painted top-down they read poorly at the HUD's 22–46 px. The
Goliath and Gantry were the first portraits shot from their models instead,
then the redesigned Raptor, Lancer and Hornet (`progress-shots/unit-alts/`);
since ICONS.md every portrait is (the before and after are in
`progress-shots/icons/`).

`node tools/model-portraits.mjs --all` (with `npm run dev` running) shoots
them all: for each kind the model gallery's `?icon=<kind>` view
(`tools/models.html`) draws the model alone on a flat colour, once on black
and once on white (the pair gives a clean alpha). The framing is a table at
the top of the script: most kinds get a ¾ showroom view (50° pitch, nose
turned 35° clockwise, close to the game camera's 47–62°); a squad shows one
of its robots, weapon up, and robots and the Goliath are shot from 30° and
turned to face the viewer; the Gantry shows its armament stage, and the
Radar's and the Uplink's heads are turned so their dishes face the viewer.
The gallery frames each model by its bounds as the camera sees them, so a tall
part stays in the shot (the script warns if one touches the edge). Each shot is
fitted to 224 px in a 256 px square, then finished for the HUD's navy
buttons: colour lifted (gamma 0.82, gain 1.06) and a thin neutral light rim
drawn round the silhouette. Every unit and building is shot red too, into
`public/assets/icons/red/` (the objectives are neutral), for the enemy's
units in the selection panel and the report's "Their ace" card. `npx vite`
restarts when `vite.config.ts` changes, so leave it alone while a run is
going.

The raws and `catalog.py` prompts for units and buildings are left as they
were (they still make atlas frames, which the game doesn't load), but
`process.py` no longer makes portraits at all.

## 2. Sprites — `art/process.py`

Deterministic (same raws → byte-identical output). It:

1. Splits multi-part images into parts via connected components on
   thresholded alpha (tiny satellites such as rotor discs are attached to
   the nearest part); rotates the Mender and Scout 180° (drawn facing south).
2. Scales each unit so its longest side matches a per-unit size in tiles
   (e.g. Scout 0.85, Mastodon 1.45, Hornet 1.5); turrets share their hull's
   scale; buildings fill their footprint.
3. Measures pivots: hull centre of mass; the empty **turret ring** on each
   hull by a gradient circle search + sub-pixel circle fit; the **turret
   pivot** as the centroid of the turret body after removing the barrel by
   morphological opening.
4. Derives the **red faction** by shifting saturated blue hues to crimson,
   leaving amber, green, grey and rust untouched.
5. Packs everything into one power-of-two page (mipmaps need POT) with 8 px
   padding, zeroes RGB under transparent pixels, and writes a Phaser
   multiatlas.

Outputs and the contract the engine relies on:

| File | Contents |
|---|---|
| `public/assets/sprites/game.json` + `game-0.webp` | 2048² multiatlas (~1.3 MB WebP) |
| `public/assets/sprites/meta.json` | `pxPerTile` (128), per-frame `origin` pivots, turret/head `mounts` (tiles, hull facing north), unit `sizes` |
| `public/assets/ui/keyart-{portrait,landscape}.webp` | Menu backgrounds |
| `public/icons/icon-{192,512}.png` | PWA icons |
| `public/icons/apple-touch-icon.png` | 180 px iOS Home Screen icon (opaque, square corners) |
| `art/previews/atlas-preview.png` | QA contact sheet |

Frame names: `u/<faction>/<unit>` (hull or body), `u/<faction>/<unit>-turret`,
`u/<faction>/harvester-full`, `b/<faction>/<building>`,
`b/<faction>/<turret|sam-site|radar>-head`, `rubble/0-3`, `decal/0-5`,
`scrap/0-5`, `crystal/0-5`, `explosion/0-7`, and the neutral
`obj/uplink` (2.25 tiles across), `obj/uplink-head` (pivot on its hub; its
mount offset is `mounts.uplink`) and `obj/crate` (0.85 tiles). Art is authored at 128 texture
px per tile; the world is 64 px per tile, so sprites draw at 0.5×.

## 3. Terrain — `art/terrain.py`

In v2.5 the renderer combines the painted map with five 1024 × 1024 colour textures per biome.
Vite fingerprints the ground, ground2, rough, road and liquid WebPs in `art/raw`.
Each match loads only its biome. Built-in and generated maps use the same material mask.
World coordinates keep the detail continuous across painted chunks. The two ground layers
use different rotations and scales. The rock shader handles cliffs, and the water shader
adds the liquid layer to waves, ice or lava. Missing layers leave the underlying paint visible.
Timber, foliage, stone and salvage use the shared grain texture in object coordinates.
The map layout, collision grid and visibility rules are independent of these materials.

Each map's grid (exported from `src/sim/maps.ts` by
`tools/export-maps.ts`) is painted into a full-map image at **48 px per
tile** where the map fits that, written as 1024 px WebP chunks
(`public/assets/maps/<id>/t_<c>_<r>.webp`) plus the baker's manifest
(`meta.json`, read by `tests/terrain-art.test.ts`, not at runtime) and a
256 px `thumb.webp` (map picker and minimap).

Where the eye reads the ground is where the paint has to hold. An expanded map opens at
up to 42 CSS px per tile and a classic one at up to 32, and both open lower when the play
area is small — `GameScene.ts:openingZoom` also divides the play area, so a phone opens
near 23 (`390/17`), where 48 px is minified rather than magnified. The camera's own work
sits between 27 and 75.4 (`director.ts`: the CINE.zoom aim values 30/42/58, then a
`wide*0.9 .. close*1.3` clamp around push and breathing), so 48 px lands near 1:1 across
almost all of it. At the deepest zoom the player can reach (110, `GameScene.ts MAX_ZOOM`)
48 px is still magnified about 2.3× — better than the 4.6× the old 24 px art gave there,
not pixel-perfect; pulled all the way out to the whole map the ground is 3.8-8.4 px per
tile (measured at 1600×900, Archipelago Expanded to Frostbite Expanded), where
minification does the work either way. Past 48 px the scale steps down so that every map
pays about the same: `px_per_tile()` takes the largest of 48, 32, 24 whose full-map image
stays inside 8192 px per edge — at most 8 patches per edge, which holds up to 341 tiles.
That is what Archipelago Expanded spends — 216 tiles at 32 px, the same 6912 px image
Compass Rose paints at 48 px. The 24 px floor is only reached past 256 tiles and is kept
even past 341, where the painted image would exceed the limit rather than paint coarser
ground; no built-in map gets near either line, so none is left coarse. Maps a player
generates are painted in the browser at 24 px (`PAINT_PX`,
`src/game/terrain-paint.ts`): there the budget is their own CPU, not our repository, so
they are not covered by any of this. A whole
map's chunks sit in GPU memory at once, so the grids are worth knowing (MiB, with the
mip chain): 3×3 ≈ 48 (the 48-64 tile classics), 4×4 ≈ 85 (Compass Rose at 72),
5×5 ≈ 133 (the 96-tile expanded maps), 6×6 ≈ 192 (the 112- and 128-tile expanded maps,
and the 108-tile Archipelago at 48 px), 7×7 ≈ 261 (Compass Rose Expanded at 48 px and
Archipelago Expanded at 32 px — the worst case). `src/game/assets.ts` recomputes the same
px-per-tile and grid from the map's size, and `tests/terrain-art.test.ts` measures
both against the baked `meta.json` and against every chunk's own header, so code
and baked art cannot drift apart unnoticed **in the tree at build time**. At runtime a
chunk that is simply missing degrades to flat-coloured ground with one `console.warn`, so
the release step probes the deployed tree too (index, `sw.js`, one corner patch per
repainted map); a patch that loads but carries another bake's pixel size is now named in
the console by `loadTerrainArt`. Chunk URLs carry a hash of the chunks
(`vite.config.ts`), so a repainted map reaches players past the service worker's
cache with nothing to bump by hand, and a device still running the previous build
keeps asking for its own old `?v=` and gets its own cached chunks. Two edges of
that to know: a `thumb.webp` is asked for at a bare path, so a repainted map's
picker image changes when the precache updates rather than instantly, and a device
that has evicted one of its chunks can fetch new bytes and sample them with its
old grid — and because the map rule is `CacheFirst` with no age limit, that patch
stays wrong on that device until its build updates. It:

- makes the generated materials tile seamlessly and hides repetition with
  large-scale noise variation, blending in a secondary ground material;
- blends materials with noise-perturbed soft masks that stay within about
  a third of a tile of the true boundary, so passability stays readable;
- builds a height field for rock, hillshades it from the upper left, casts
  soft shadows and ambient occlusion;
- paints water with depth gradients, wet banks and shore foam — lava with a
  glow bleeding onto nearby ground — shallows as see-through fords, and the
  open sea (Deep) falling away past the coastal shelf (below);
- draws bridges as built decks with railings and shadows, oriented along
  each bridge's principal axis;
- scatters tree-crown doodads through and over forest edges and other
  decorations sparsely (big ones only on unbuildable ground, never near an
  HQ), each with a soft drop shadow;
- chooses the highest WebP quality that keeps each map inside its budget: 1.5 MiB,
  scaled by area past 64×64 tiles (the 108-tile Archipelago gets 4.3 MiB for its 36
  chunks, and they come out at the 4131 KB the bake prints, q82). The big battlefields
  land between 3159 KB (Proving Grounds Expanded) and 7372 KB (Archipelago Expanded,
  49 chunks at q82); Compass Rose Expanded follows at 7332 KB (q74). The bake prints the
  quality and size it settled
  on; that run log is the record, since `meta.json` carries layout, not bytes.

`python3 art/terrain.py --debug` also writes a grid-overlay QA image.

Paint one map at a time: peak RAM is what bites, so these are peak RSS from
`/usr/bin/time -v` wrapping the baker itself (GB here = 10⁹ bytes, and the timer must wrap
`python`, not a shell that bakes several maps — a wrapper reports the largest of them).
The 48 px expanded maps take 64-284 s and 3.1-7.7 GB: Proving Grounds Expanded 64 s /
3.1 GB, Crosswind Basin Expanded 284 s / 5.6 GB, Compass Rose Expanded 184 s / 7.7 GB.
Archipelago Expanded at its 32 px tier takes 278 s / 7.6 GB (at 24 px it was 106 s /
4.3 GB). A classic map at 48 px is the cheap end: the 108-tile Archipelago took 92 s /
4.3 GB. The container an agent bakes in is capped at 10 GB, so the widest map at its
finest tier is the run that would not fit twice. All figures measured here. So name the map you
changed (`python3 art/terrain.py archipelago`), and remember a run refreshes that
biome's rock material too, which every map of the same biome draws (`art/textures.py`).

### The tropical set and the open sea (Archipelago)

The fifth biome, **tropical** (the Coral Archipelago, midday), has its own
7 materials — pale sun-bleached sandy turf (ground), warm white coral beach
sand (ground2), a dark mangrove mudflat (rough), pale pitted limestone karst
(rock), a clear turquoise lagoon (liquid), a silver-grey timber boardwalk of
lengthwise planks (road; its grain is turned to run along each road) and an
emerald rainforest canopy with palm crowns (forest) — and a doodad sheet: a
coconut palm, a rainforest crown and a mangrove crown (the trees), then a
limestone boulder, coral rubble and shells, a driftwood log, a sea-grape bush,
a beached landing craft and crates under a tarp. Its `BIOMES["tropical"]`
config turns on a few painter features no other biome uses (each is a config
key, off by default, so the other maps paint exactly as before):

- **beach**: ground2 is forced up into a band ~1.1 tiles wide along every
  wet edge (from the wet SDF), so every coast and island gets a white beach
  ring; its inland edge wobbles and follows the texture detail like the
  other ground2 patches.
- **Deep sea** (Terrain.Deep, `a` in the exported grid): painted as water
  that keeps getting deeper, with a second drop-off at the Water→Deep edge
  (the reef crest) into the `abyss` colour — `abyss_mix` within
  `abyss_reach` tiles (open sea, ~#0a3f66) and `abyss_far` on toward the
  abyss (~#062a48) far from any shore. A bridge's span out over the sea
  counts as sea, so no shelf colour rings the deck. **surf** paints a broken
  white line of breaking surf just past the reef crest, a fainter second
  line behind it and spray thrown back onto the reef; **coral** faint pink,
  ochre and olive coral heads under the film near the drop; **swell** broad
  light and dark patches and long swell streaks (white noise blurred far
  more along one direction than across it) over the open sea.
- **trestle**: the timber plank decks show their bents' cap beams past each
  side every 1.5 tiles; **bridge_reach** lets a deck run up to 24 tiles
  either side of its centre (each Archipelago bridge spans ~20 tiles).
- smaller touches: straighter boardwalk edges (`road_blur`, `road_wobble`),
  a dark wave-cut notch where limestone stands in the sea (`rock_notch`),
  smoother mudflat edges (`rough_soft`), mangroves standing in the mudflats
  (`rough_big_mul` and the `mangrove` big doodad), coral rubble only near
  the water (`small_shore`), and per-channel `forest_mul`, `ground2_tint`
  and `tree_tint` to pull the canopy toward jade and the sand toward white.

Scrap piles and crystals are *not* painted into the terrain — the game draws
them as sprites so they visibly shrink as they're mined.

## Changing art

- Tweak a prompt in `catalog.py`, then `generate.py <name> --force`,
  `process.py`, and rebuild. View `art/previews/*` before shipping.
- New kinds need no painted art: their HUD portraits are shots of the model
  (section 1). Add the kind to the lists at the top of
  `tools/model-portraits.mjs` (and to `FRAMING`, if the ¾ view doesn't suit
  it), then `node tools/model-portraits.mjs <kind>` and again with
  `--faction=red`.
- A kind that needs atlas frames takes a size in `process.py`
  (`UNIT_SIZES` / `BUILDING_SIZES`) instead, and its frame names follow
  automatically.
- Changing a unit's or building's 3D model means shooting its portraits
  again, blue and red: `node tools/model-portraits.mjs <kind>`, then
  `node tools/model-portraits.mjs <kind> --faction=red`.
- Changing a map in `src/sim/maps.ts` requires re-exporting and re-painting
  its terrain (`npm run maps && npm run art:terrain -- <id>`).

## Outlines of water, roads and mud

Water, roads, mud and scrap stains follow a curved outline instead of the tile edge
(`organic_field()` in `art/terrain.py`). The outline stays within 0.45 tiles of the tile edge, so
every tile centre keeps its terrain. `src/game/three/shore.ts` is the same formula for the 3D water
surface: change both together. Rock and woods keep the tile outline because 3D objects stand on it.


Bake of 2026-11-29 (all 16 maps, one at a time): about 40 minutes, `public/assets/maps` 99 MB
(was 58 MB), largest map `archipelago-expanded` 13.7 MB. Several maps land on the lowest WebP
quality (q62) and over their byte budget. These figures replace the older size and timing figures
above.
