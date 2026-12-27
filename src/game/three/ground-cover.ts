import * as THREE from "three";
import type { Biome } from "../../sim/types";
import { fogged } from "./materials";
import { prng } from "./terrain-props";

const COVER: Record<Biome, [number, number]> = {
  temperate: [0x43502d, 0xa2ab5d],
  tropical: [0x3f5b2f, 0xa8bb70],
  desert: [0x75623e, 0xcbb580],
  arctic: [0x73796a, 0xc1c6b7],
  volcanic: [0x514638, 0x9b8663]
};

/** Irregular grass tufts and taller bank reeds. Each is rendered as an instance. */
export function coverGeos(biome: Biome): THREE.BufferGeometry[] {
  const base = new THREE.Color(COVER[biome][0]);
  const tip = new THREE.Color(COVER[biome][1]);
  const gold = tip.clone().lerp(new THREE.Color(0xdfb35c), 0.55);
  const darkSeed = base.clone().multiplyScalar(0.36);
  const litterBase = new THREE.Color(0x2e2113).lerp(base, 0.32);
  return [false, true].map((reeds) => {
    const rnd = prng(reeds ? 19 : 32);
    const positions: number[] = [];
    const colors: number[] = [];
    const color = new THREE.Color();
    const wind = rnd() * Math.PI * 2;
    const vertex = (x: number, y: number, z: number, light: number, kind: "leaf" | "gold" | "dark" | "litter") => {
      positions.push(x, y, z);
      if (kind === "gold") color.copy(base).lerp(gold, light);
      else if (kind === "dark") color.copy(darkSeed).lerp(base, light * 0.35);
      else if (kind === "litter") color.copy(litterBase).lerp(base, light * 0.45);
      else color.copy(base).lerp(tip, light);
      colors.push(color.r, color.g, color.b);
    };
    // Tapered ribbon: base quad plus tip triangle, bent quadratically along bend.
    const blade = (
      x: number, z: number, h: number, width: number,
      bendAngle: number, bend: number, mid: number, warm: number,
      kind: "leaf" | "gold", yBase: number
    ) => {
      const bx = Math.cos(bendAngle) * bend;
      const bz = Math.sin(bendAngle) * bend;
      const px = -Math.sin(bendAngle);
      const pz = Math.cos(bendAngle);
      const midX = x + bx * mid * mid;
      const midZ = z + bz * mid * mid;
      const midW = width * 0.5 * (1 - mid * 0.55);
      const lx = x + px * width * 0.5;
      const lz = z + pz * width * 0.5;
      const rx = x - px * width * 0.5;
      const rz = z - pz * width * 0.5;
      const mlx = midX + px * midW;
      const mlz = midZ + pz * midW;
      const mrx = midX - px * midW;
      const mrz = midZ - pz * midW;
      vertex(lx, yBase, lz, 0, kind);
      vertex(rx, yBase, rz, 0, kind);
      vertex(mlx, yBase + mid * h, mlz, mid * warm, kind);
      vertex(rx, yBase, rz, 0, kind);
      vertex(mrx, yBase + mid * h, mrz, mid * warm, kind);
      vertex(mlx, yBase + mid * h, mlz, mid * warm, kind);
      vertex(mlx, yBase + mid * h, mlz, mid * warm, kind);
      vertex(mrx, yBase + mid * h, mrz, mid * warm, kind);
      vertex(x + bx, yBase + h, z + bz, warm, kind);
    };
    // Elongated diamond head; crossed planes for reed seed heads.
    const head = (
      x: number, y: number, z: number, bendAngle: number,
      len: number, wid: number, kind: "gold" | "dark", crossed: boolean
    ) => {
      const planes = crossed ? [bendAngle, bendAngle + Math.PI / 2] : [bendAngle];
      for (const plane of planes) {
        const px = -Math.sin(plane);
        const pz = Math.cos(plane);
        const topX = x + Math.cos(bendAngle) * len * 0.22;
        const topZ = z + Math.sin(bendAngle) * len * 0.22;
        vertex(x, y, z, 0.15, kind);
        vertex(x + px * wid * 0.5, y + len * 0.45, z + pz * wid * 0.5, 0.3, kind);
        vertex(topX, y + len, topZ, 0.5, kind);
        vertex(x, y, z, 0.15, kind);
        vertex(topX, y + len, topZ, 0.5, kind);
        vertex(x - px * wid * 0.5, y + len * 0.45, z - pz * wid * 0.5, 0.3, kind);
      }
    };
    // Dark leaf-litter / root cluster at the base: low triangles, a few raised mounds.
    const litterCount = reeds ? 10 : 12;
    for (let i = 0; i < litterCount; i++) {
      const mound = i < (reeds ? 2 : 3);
      const a = (i / litterCount) * Math.PI * 2 + rnd() * 0.9;
      const r = mound ? 0.02 + rnd() * 0.035 : 0.05 + rnd() * 0.12;
      const cx = Math.cos(a) * r;
      const cz = Math.sin(a) * r;
      const size = mound ? 0.035 + rnd() * 0.02 : 0.03 + rnd() * 0.025;
      const y = mound ? 0.012 + rnd() * 0.008 : 0.005 + rnd() * 0.008;
      const lift = mound ? 0.01 + rnd() * 0.01 : 0.006 + rnd() * 0.008;
      const a2 = a + 1.15 + rnd() * 0.4;
      const a3 = a - 1.05 - rnd() * 0.3;
      vertex(cx, y, cz, 0.25 + rnd() * 0.3, "litter");
      vertex(cx + Math.cos(a2) * size, y + lift * 0.5, cz + Math.sin(a2) * size, 0.15 + rnd() * 0.25, "litter");
      vertex(cx + Math.cos(a3) * size * 0.85, y + lift, cz + Math.sin(a3) * size * 0.85, 0.35 + rnd() * 0.25, "litter");
    }
    if (!reeds) {
      // Mixed short centre blades and tall outer blades, spiralled, all leaning to wind.
      for (let i = 0; i < 12; i++) {
        const angle = wind + (i / 12) * Math.PI * 2.3 + (rnd() - 0.5) * 1.1;
        const r = 0.02 + rnd() * 0.10;
        const h = r < 0.055 ? 0.07 + rnd() * 0.06 : r > 0.09 ? 0.17 + rnd() * 0.09 : 0.12 + rnd() * 0.07;
        blade(
          Math.cos(angle) * r, Math.sin(angle) * r, h,
          0.016 + rnd() * 0.012,
          wind + (rnd() - 0.5) * 0.55, 0.035 + rnd() * 0.045,
          0.48 + rnd() * 0.22, 0.68 + rnd() * 0.32, "leaf", 0
        );
      }
      // Dry golden seed spikes, narrower and paler than the green blades.
      for (let i = 0; i < 4; i++) {
        const angle = wind + 0.7 + i * 1.35 + rnd() * 0.6;
        const r = 0.05 + rnd() * 0.07;
        const h = 0.18 + rnd() * 0.06;
        const bendAngle = wind + (rnd() - 0.5) * 0.4;
        const bend = 0.03 + rnd() * 0.035;
        const x = Math.cos(angle) * r;
        const z = Math.sin(angle) * r;
        blade(x, z, h, 0.009 + rnd() * 0.004, bendAngle, bend, 0.55 + rnd() * 0.15, 0.85 + rnd() * 0.15, "gold", 0);
        head(x + Math.cos(bendAngle) * bend, h, z + Math.sin(bendAngle) * bend, bendAngle, 0.035 + rnd() * 0.015, 0.016 + rnd() * 0.008, "gold", false);
      }
    } else {
      for (let i = 0; i < 6; i++) {
        const angle = wind + i * 1.05 + rnd() * 0.8;
        const r = 0.02 + rnd() * 0.11;
        const h = 0.24 + rnd() * 0.04;
        const bendAngle = wind + (rnd() - 0.5) * 0.45;
        const bend = 0.03 + rnd() * 0.04;
        const x = Math.cos(angle) * r;
        const z = Math.sin(angle) * r;
        blade(x, z, h, 0.011 + rnd() * 0.006, bendAngle, bend, 0.55 + rnd() * 0.15, 0.7 + rnd() * 0.3, "leaf", 0);
        // One side leaf per stem, still leaning windward.
        blade(
          x + Math.cos(bendAngle) * bend * 0.38, z + Math.sin(bendAngle) * bend * 0.38,
          0.08 + rnd() * 0.04, 0.013 + rnd() * 0.007,
          bendAngle + (i % 2 === 0 ? 0.65 : -0.65) + (rnd() - 0.5) * 0.3,
          0.045 + rnd() * 0.03, 0.5 + rnd() * 0.2, 0.7 + rnd() * 0.3, "leaf", h * 0.42 + rnd() * 0.06
        );
        // Five of six stems carry a dark, crossed seed head; the sixth stays bare.
        if (i < 5) {
          head(x + Math.cos(bendAngle) * bend, h, z + Math.sin(bendAngle) * bend, bendAngle, 0.045 + rnd() * 0.015, 0.02 + rnd() * 0.008, "dark", true);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    return g;
  });
}

let shared: THREE.MeshLambertMaterial | undefined;

/** Thin plants sway under the same clock and fog as the rest of the landscape. */
export function groundCoverMat(): THREE.MeshLambertMaterial {
  return (shared ??= fogged(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), {
    key: "ground-cover",
    finish: "foliage",
    landscape: true,
    also: (s) => {
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nuniform float uTime;")
        .replace("#include <begin_vertex>", /* glsl */ `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec2 root = instanceMatrix[ 3 ].xz;
          float bend = position.y * position.y * 0.62;
          float wave = sin( dot( root, vec2( 0.47, 0.32 ) ) + uTime * 1.65 );
          transformed.xz += vec2( 0.82, 0.55 ) * bend * wave;
        #endif`);
    }
  }));
}
