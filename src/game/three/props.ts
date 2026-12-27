import * as THREE from "three";
import { Terrain, type Biome, type World } from "../../sim/types";
import { fogged, fowUniforms } from "./materials";
import { hash } from "./terrain-props";

/**
 * World props: the small scenery that makes the battlefield feel lived-in —
 * grass tufts and alpine wildflowers on cross-plane billboards with a wind
 * sway in the vertex shader, small stones, fallen logs, pine saplings, and
 * fence posts with wire runs along the roads. Everything is procedural
 * geometry (canvas textures for the plants), scattered deterministically
 * from the match seed, seated on the terrain's height lattice, and drawn as
 * one InstancedMesh per prop family (seven draw calls total). Props keep off
 * water, roads, bridges, rock, scrap and crystal, off building footprints
 * (world.occupancy) and clear of every HQ's spawn field.
 */

/** Ground props sit on dry, walkable, unbuilt ground outside the HQ fields. */
interface PropSpot {
  x: number;
  y: number;
  h: number;
  s: number;
  r: number;
}

/** Scatter density per prop, per biome (share of eligible tiles). */
const DENS: Record<Biome, { grass: number; flower: number; stone: number; log: number; sapling: number }> = {
  temperate: { grass: 0.16, flower: 0.018, stone: 0.022, log: 0.006, sapling: 0.010 },
  tropical: { grass: 0.13, flower: 0.007, stone: 0.012, log: 0.008, sapling: 0 },
  desert: { grass: 0.022, flower: 0.002, stone: 0.030, log: 0.0025, sapling: 0 },
  arctic: { grass: 0.030, flower: 0.010, stone: 0.026, log: 0.004, sapling: 0.006 },
  volcanic: { grass: 0.012, flower: 0, stone: 0.030, log: 0.002, sapling: 0 }
};

/** Grass tint per biome (multiplies the bright, desaturated tuft texture). */
const GRASS_TINT: Record<Biome, number> = {
  temperate: 0x7d9152, tropical: 0x5f8a44, desert: 0xa89a68, arctic: 0x8f9a86, volcanic: 0x6f5f4a
};
/** Stone tint per biome. */
const STONE_TINT: Record<Biome, number> = {
  temperate: 0x8b8f94, tropical: 0x9aa08e, desert: 0xb09a72, arctic: 0xaeb6bd, volcanic: 0x4c4a4d
};

const MAX_GRASS = 2600;
const MAX_FLOWERS = 700;

// ---------------------------------------------------------------- geometry --

/** Merge plain geometries into one non-indexed, vertex-coloured geometry. */
function mergeColored(parts: { geo: THREE.BufferGeometry; color: THREE.Color; shadeByY?: [number, number] }[]): THREE.BufferGeometry {
  const pos: number[] = [];
  const col: number[] = [];
  for (const p of parts) {
    const g = p.geo.index ? p.geo.toNonIndexed() : p.geo;
    const a = g.attributes.position!.array as Float32Array;
    let lo = Infinity, hi = -Infinity;
    for (let i = 1; i < a.length; i += 3) {
      if (a[i]! < lo) lo = a[i]!;
      if (a[i]! > hi) hi = a[i]!;
    }
    const [kLo, kHi] = p.shadeByY ?? [0.82, 1.08];
    // iterate per triangle (9 floats), not per vertex: per-vertex steps read past the end
    for (let i = 0; i + 9 <= a.length; i += 9) {
      // facet shading: flat-shaded faces read the triangle's mean height
      const fy = (a[i + 1]! + a[i + 4]! + a[i + 7]!) / 3;
      const k = kLo + (kHi - kLo) * ((fy - lo) / Math.max(1e-4, hi - lo));
      pos.push(a[i]!, a[i + 1]!, a[i + 2]!, a[i + 3]!, a[i + 4]!, a[i + 5]!, a[i + 6]!, a[i + 7]!, a[i + 8]!);
      for (let v = 0; v < 3; v++) col.push(p.color.r * k, p.color.g * k, p.color.b * k);
    }
    if (g !== p.geo) g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  out.computeVertexNormals();
  out.computeBoundingSphere();
  return out;
}

/** Two crossed vertical quads with `segs` bands up the height (billboard). */
function crossPlane(w: number, h: number, segs: number): THREE.BufferGeometry {
  const pos: number[] = [];
  const uv: number[] = [];
  const quad = (dx: number, dz: number) => {
    for (let s = 0; s < segs; s++) {
      const y0 = -0.02 + (h * s) / segs;
      const y1 = -0.02 + (h * (s + 1)) / segs;
      const v0 = s / segs, v1 = (s + 1) / segs;
      const x0 = -dx / 2, x1 = dx / 2, z0 = -dz / 2, z1 = dz / 2;
      pos.push(x0, y0, z0, x1, y0, z1, x1, y1, z1, x0, y0, z0, x1, y1, z1, x0, y1, z1);
      uv.push(0, v0, 1, v0, 1, v1, 0, v0, 1, v1, 0, v1);
    }
  };
  quad(w, 0);
  quad(0, w);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.computeBoundingSphere();
  return g;
}

/** Bright, desaturated grass tuft (instance colours tint it). */
function tuftTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, 128, 128);
  g.lineCap = "round";
  for (let i = 0; i < 15; i++) {
    const a = hash(i, 131);
    const x = 18 + a * 92;
    const lean = (hash(i, 132) - 0.5) * 46;
    const tipY = 8 + hash(i, 133) * 40;
    const l = 58 + hash(i, 134) * 30;
    g.strokeStyle = `hsl(${74 + a * 24}, ${12 + a * 14}%, ${l}%)`;
    g.lineWidth = 5 - 3 * hash(i, 135);
    g.beginPath();
    g.moveTo(x, 126);
    g.quadraticCurveTo(x + lean * 0.3, 74, x + lean, tipY);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Alpine wildflower dots (genzian blue, edelweiss white, alpine rose). */
function flowerTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const heads: [number, number, number, number, string[]][] = [
    [34, 40, 9, 6, ["#dfe6ee", "#f2f5f8"]], // edelweiss star, two tones
    [78, 56, 8, 5, ["#4a6fd6", "#6d8ee8"]], // genzian bell
    [58, 26, 7, 5, ["#d9536a", "#e8798c"]], // alpine rose
    [98, 74, 6, 0, ["#e8c84a", "#f2d878"]]  // buttercup
  ];
  for (const [x, y, r, pet, cols] of heads) {
    ctx.strokeStyle = "#7a8a5a";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x, 126);
    ctx.quadraticCurveTo(x - 6, (126 + y) / 2, x, y + r);
    ctx.stroke();
    for (let i = 0; i < Math.max(1, pet); i++) {
      const a = (i / Math.max(1, pet)) * Math.PI * 2;
      ctx.fillStyle = cols[i % cols.length]!;
      ctx.beginPath();
      ctx.ellipse(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, r * 0.5, r * 0.3, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = cols[1]!;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.55, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** A cluster of three jittered low-poly stones (one instanced geometry). */
function stoneGeo(seed: number): THREE.BufferGeometry {
  const parts: { geo: THREE.BufferGeometry; color: THREE.Color }[] = [];
  const c = new THREE.Color();
  for (let k = 0; k < 3; k++) {
    const g = new THREE.IcosahedronGeometry(1, 0);
    const a = g.attributes.position!.array as Float32Array;
    for (let i = 0; i < a.length; i += 3) {
      const j = 1 + (hash(Math.round(a[i]! * 100) + k * 97 + seed, Math.round(a[i + 1]! * 100) + Math.round(a[i + 2]! * 100)) - 0.5) * 0.55;
      a[i]! *= j; a[i + 1]! *= j; a[i + 2]! *= j;
    }
    g.computeVertexNormals();
    g.scale(0.07 + hash(k + seed, 91) * 0.06, 0.045 + hash(k + seed, 92) * 0.03, 0.06 + hash(k + seed, 93) * 0.05);
    g.translate((hash(k + seed, 94) - 0.5) * 0.22, 0.028, (hash(k + seed, 95) - 0.5) * 0.22);
    const lit = 0.8 + hash(k + seed, 96) * 0.4;
    c.setRGB(lit, lit * 1.01, lit * 1.05);
    parts.push({ geo: g, color: c.clone() });
    g.dispose();
  }
  return mergeColored(parts);
}

/** A fallen log: bark cylinder on its side, a broken branch, pale cut ends. */
function logGeo(): THREE.BufferGeometry {
  const bark = new THREE.Color(0x54402f);
  const pale = new THREE.Color(0x9a7a52);
  const trunk = new THREE.CylinderGeometry(0.05, 0.058, 0.56, 6, 1);
  trunk.rotateZ(Math.PI / 2);
  trunk.translate(0, 0.055, 0);
  const branch = new THREE.CylinderGeometry(0.016, 0.026, 0.17, 5);
  branch.rotateZ(-0.9);
  branch.translate(0.13, 0.1, 0.01);
  const capA = new THREE.CylinderGeometry(0.05, 0.05, 0.012, 6);
  capA.rotateZ(Math.PI / 2);
  capA.translate(-0.281, 0.055, 0);
  const capB = capA.clone();
  capB.translate(0.562, 0, 0);
  return mergeColored([
    { geo: trunk, color: bark, shadeByY: [0.72, 1.1] },
    { geo: branch, color: bark, shadeByY: [0.8, 1.12] },
    { geo: capA, color: pale },
    { geo: capB, color: pale }
  ]);
}

/** A pine sapling: short trunk, two stacked cones, darker below. */
function saplingGeo(): THREE.BufferGeometry {
  const trunk = new THREE.CylinderGeometry(0.02, 0.026, 0.14, 5);
  trunk.translate(0, 0.07, 0);
  const low = new THREE.ConeGeometry(0.16, 0.3, 6);
  low.translate(0, 0.27, 0);
  const high = new THREE.ConeGeometry(0.105, 0.26, 6);
  high.translate(0, 0.47, 0);
  return mergeColored([
    { geo: trunk, color: new THREE.Color(0x54402f) },
    { geo: low, color: new THREE.Color(0x31513b), shadeByY: [0.66, 1.12] },
    { geo: high, color: new THREE.Color(0x3d6140), shadeByY: [0.8, 1.18] }
  ]);
}

/** Fence post: a tapered stake, dark at the foot. */
function postGeo(): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(0.022, 0.03, 0.36, 4);
  g.translate(0, 0.18, 0);
  return mergeColored([{ geo: g, color: new THREE.Color(0x6b573f), shadeByY: [0.6, 1.12] }]);
}

/** Unit wire segment along +x (scaled to each span). */
function wireGeo(): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(1, 0.013, 0.013);
  return mergeColored([{ geo: g, color: new THREE.Color(0x3f4348) }]);
}

// -------------------------------------------------------------- materials --

let mats: {
  grass: THREE.MeshLambertMaterial;
  flower: THREE.MeshLambertMaterial;
  stone: THREE.MeshLambertMaterial;
  log: THREE.MeshLambertMaterial;
  sapling: THREE.MeshLambertMaterial;
  post: THREE.MeshLambertMaterial;
} | null = null;

/**
 * The plants' sway: the same clock and fog as the rest of the landscape
 * (materials.fogged), bending the billboard tops in the vertex shader off
 * the instance's world position — no CPU work per frame.
 */
function plantMat(map: THREE.Texture, key: string): THREE.MeshLambertMaterial {
  return fogged(new THREE.MeshLambertMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide }), {
    key,
    landscape: "scouted",
    also: (s) => {
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nuniform float uTime;")
        .replace("#include <begin_vertex>", /* glsl */ `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec2 root = instanceMatrix[ 3 ].xz;
          float bend = position.y * position.y * 0.7;
          float wave = sin( dot( root, vec2( 0.47, 0.32 ) ) + uTime * 1.6 );
          transformed.xz += vec2( 0.82, 0.55 ) * bend * wave;
        #endif`);
    }
  });
}

function getMats() {
  return (mats ??= {
    grass: plantMat(tuftTexture(), "props-grass"),
    flower: plantMat(flowerTexture(), "props-flower"),
    stone: fogged(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { key: "props-stone", landscape: "scouted" }),
    log: fogged(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { key: "props-log", landscape: "scouted" }),
    sapling: fogged(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { key: "props-sapling", landscape: "scouted" }),
    post: fogged(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { key: "props-post", landscape: "scouted" })
  });
}

// ------------------------------------------------------------- scattering --

const _m = new THREE.Matrix4();
const _p = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);
const _c = new THREE.Color();

function addInstanced(
  scene: THREE.Object3D,
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  spots: PropSpot[],
  tint: ((spot: PropSpot, i: number) => THREE.Color) | null,
  opts: { sink: number; shadows: boolean }
): void {
  if (!spots.length) return;
  const mesh = new THREE.InstancedMesh(geo, mat, spots.length);
  spots.forEach((sp, i) => {
    _q.setFromAxisAngle(UP, sp.r);
    _m.compose(_p.set(sp.x, sp.h - opts.sink, sp.y), _q, _s.set(sp.s, sp.s, sp.s));
    mesh.setMatrixAt(i, _m);
    if (tint) mesh.setColorAt(i, tint(sp, i));
  });
  // The decoration follows spawn clearings. Its shadow must not mark them on the chart.
  mesh.castShadow = opts.shadows && !fowUniforms.uChart.value;
  mesh.receiveShadow = false;
  mesh.computeBoundingSphere();
  scene.add(mesh);
}

/**
 * Scatter the world props. `scene` is the terrain's group (fog and cloud
 * shadows read the same world space); `terrain` supplies the ground height.
 * Deterministic from `world.seed`. Call once when the world is assembled.
 */
export function installWorldProps(scene: THREE.Object3D, world: World, terrain: { heightAt(x: number, y: number): number }): void {
  const W = world.width, H = world.height;
  const seed = world.seed | 0;
  const d = DENS[world.biome];
  const rnd = (i: number, k: number) => hash(i + (seed % 10007) * 7 + k * 131071, i);

  // HQ spawn fields: props stay clear of the start area
  const hq: number[] = [];
  for (const b of world.buildings.values()) if (b.kind === "hq") hq.push(b.tx + 1.5, b.ty + 1.5);

  const tileAt = (tx: number, ty: number) => (tx >= 0 && ty >= 0 && tx < W && ty < H ? world.terrain[ty * W + tx]! : -1);
  const clear = (x: number, y: number) => {
    const tx = Math.floor(x), ty = Math.floor(y);
    const t = tileAt(tx, ty);
    if (t !== Terrain.Ground && t !== Terrain.Rough && t !== Terrain.Forest) return false;
    if (world.occupancy[ty * W + tx] !== 0) return false;
    for (let i = 0; i < hq.length; i += 2) if (Math.hypot(x - hq[i]!, y - hq[i + 1]!) < 4) return false;
    return true;
  };

  const grass: PropSpot[] = [];
  const flowers: PropSpot[] = [];
  const stones: PropSpot[] = [];
  const logs: PropSpot[] = [];
  const saplings: PropSpot[] = [];

  for (let i = 0; i < world.terrain.length && grass.length < MAX_GRASS; i++) {
    const t = world.terrain[i]!;
    if (t !== Terrain.Ground && t !== Terrain.Rough && t !== Terrain.Forest) continue;
    const tx = i % W, ty = (i / W) | 0;
    // rough ground grows more, woods a little less (the canopy already covers them)
    const mul = t === Terrain.Rough ? 1.7 : t === Terrain.Forest ? 0.55 : 1;
    const at = (k: number) => ({ x: tx + rnd(i, k) * 0.9 + 0.05, y: ty + rnd(i, k + 30) * 0.9 + 0.05 });
    const drop = (): PropSpot | null => {
      const p = at(1);
      if (!clear(p.x, p.y)) return null;
      return { x: p.x, y: p.y, h: terrain.heightAt(p.x, p.y), s: 1, r: rnd(i, 3) * Math.PI * 2 };
    };
    if (rnd(i, 201) < d.grass * mul) {
      const sp = drop();
      if (sp) { sp.s = 0.75 + rnd(i, 202) * 0.6; grass.push(sp); }
    }
    if (rnd(i, 211) < d.flower && flowers.length < MAX_FLOWERS) {
      const sp = drop();
      if (sp) { sp.s = 0.7 + rnd(i, 212) * 0.5; flowers.push(sp); }
    }
    if (rnd(i, 221) < d.stone) {
      const sp = drop();
      if (sp) { sp.s = 0.7 + rnd(i, 222) * 0.9; stones.push(sp); }
    }
    if (rnd(i, 231) < d.log) {
      const sp = drop();
      if (sp) { sp.s = 0.8 + rnd(i, 232) * 0.5; logs.push(sp); }
    }
    // saplings like the edge of the woods: on open ground beside trees, and in clearings
    if (rnd(i, 241) < d.sapling * (t !== Terrain.Forest && (tileAt(tx + 1, ty) === Terrain.Forest || tileAt(tx - 1, ty) === Terrain.Forest || tileAt(tx, ty + 1) === Terrain.Forest || tileAt(tx, ty - 1) === Terrain.Forest) ? 2.2 : 1)) {
      const sp = drop();
      if (sp) { sp.s = 0.7 + rnd(i, 242) * 0.6; saplings.push(sp); }
    }
  }

  const m = getMats();
  const grassTint = new THREE.Color(GRASS_TINT[world.biome]);
  const stoneTint = new THREE.Color(STONE_TINT[world.biome]);
  addInstanced(scene, crossPlane(0.3, 0.26, 3), m.grass, grass, (sp, i) => {
    _c.copy(grassTint).multiplyScalar(0.82 + rnd((sp.x * 977 + sp.y * 311) | 0, i & 15) * 0.36);
    return _c;
  }, { sink: 0.02, shadows: false });
  addInstanced(scene, crossPlane(0.17, 0.2, 2), m.flower, flowers, (sp, i) => {
    _c.setRGB(1, 1, 1).multiplyScalar(0.8 + rnd((sp.x * 577 + sp.y * 191) | 0, i & 15) * 0.4);
    return _c;
  }, { sink: 0.015, shadows: false });
  addInstanced(scene, stoneGeo(seed), m.stone, stones, (sp, i) => {
    _c.copy(stoneTint).multiplyScalar(0.78 + rnd((sp.x * 331 + sp.y * 127) | 0, i & 15) * 0.44);
    return _c;
  }, { sink: 0.02, shadows: false });
  addInstanced(scene, logGeo(), m.log, logs, null, { sink: 0.015, shadows: true });
  addInstanced(scene, saplingGeo(), m.sapling, saplings, (sp, i) => {
    _c.setRGB(1, 1, 1).multiplyScalar(0.85 + rnd((sp.x * 271 + sp.y * 83) | 0, i & 15) * 0.3);
    return _c;
  }, { sink: 0.02, shadows: true });

  // ------------------------------------------------- fences along the roads --

  const road = (tx: number, ty: number) => tileAt(tx, ty) === Terrain.Road;
  const postable = (tx: number, ty: number) => {
    const t = tileAt(tx, ty);
    return t === Terrain.Ground || t === Terrain.Rough;
  };
  const posts: PropSpot[] = [];
  const wires: { ax: number; ay: number; bx: number; by: number; h: number; len: number; r: number }[] = [];
  const run = (tx: number, ty: number, dx: number, dy: number) => {
    // a fence stands on one side of a straight run at least 4 tiles long
    let len = 0;
    while (road(tx + dx * len, ty + dy * len)) len++;
    if (len < 4) return;
    // the fence's side: perpendicular to the run, on postable ground
    const px = dy !== 0 ? -1 : 0;
    const pz = dx !== 0 ? -1 : 0;
    const side = postable(tx + px, ty + pz) ? 1 : postable(tx - px, ty - pz) ? -1 : 0;
    if (!side) return;
    const ox = px * 0.62 * side;
    const oz = pz * 0.62 * side;
    const placed: PropSpot[] = [];
    for (let k = 0; k * 2 + 0.5 < len; k++) {
      const x = tx + dx * (k * 2 + 0.5) + ox;
      const y = ty + dy * (k * 2 + 0.5) + oz;
      if (!clear(x, y)) continue;
      placed.push({ x, y, h: terrain.heightAt(x, y), s: 0.9 + rnd((x * 733 + y * 137) | 0, 9) * 0.3, r: rnd((x * 911 + y * 53) | 0, 8) * 0.5 });
    }
    for (let k = 1; k < placed.length; k++) {
      const a = placed[k - 1]!, b = placed[k]!;
      const ddx = b.x - a.x, ddy = b.y - a.y;
      const len2 = Math.hypot(ddx, ddy);
      if (len2 > 3.2) continue; // a gap where a prop was skipped: no wire across it
      wires.push({ ax: a.x, ay: a.y, bx: b.x, by: b.y, h: 0, len: len2, r: Math.atan2(-ddy, ddx) });
    }
    posts.push(...placed);
  };
  for (let ty = 0; ty < H; ty++)
    for (let tx = 0; tx < W; tx++) {
      if (!road(tx, ty)) continue;
      if (!road(tx - 1, ty)) run(tx, ty, 1, 0);
      if (!road(tx, ty - 1)) run(tx, ty, 0, 1);
    }

  addInstanced(scene, postGeo(), m.post, posts, null, { sink: 0.03, shadows: false });
  if (wires.length) {
    const geo = wireGeo();
    const mesh = new THREE.InstancedMesh(geo, m.post, wires.length * 2);
    wires.forEach((w, i) => {
      const mx = (w.ax + w.bx) / 2, my = (w.ay + w.by) / 2;
      const h0 = terrain.heightAt(w.ax, w.ay), h1 = terrain.heightAt(w.bx, w.by);
      for (let lane = 0; lane < 2; lane++) {
        const y = (h0 + h1) / 2 + (lane ? 0.27 : 0.17);
        _q.setFromAxisAngle(UP, w.r);
        _m.compose(_p.set(mx, y, my), _q, _s.set(w.len, 1, 1));
        mesh.setMatrixAt(i * 2 + lane, _m);
      }
    });
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.computeBoundingSphere();
    scene.add(mesh);
  }
}
