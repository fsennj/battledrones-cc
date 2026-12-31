import * as THREE from "three";
import { discTexture } from "./textures";
import { terrainDetail } from "./terrain-tex";
import { POST } from "./post";

/**
 * Shared materials and the shader patches every lit object gets:
 *
 * - **Fog of war**: one (w+2)×(h+2) texture, a texel per tile, sampled by
 *   world position in every fogged material (terrain, models, trees, decals).
 *   Charted skirmishes keep the static land and water visible as a dim relief
 *   map. Other modes and all dynamic objects retain the full shroud.
 * - **Cloud shadows**: a tiling noise texture drifting over the world, the
 *   shade a little bluer than the sunlit ground.
 * - **Model shading**: vertex-coloured, flat-shaded models with a per-vertex
 *   glow attribute (lights, engines, crystals), walls darkening toward the
 *   ground they stand on, and uniform variants for the hit flash, burnt
 *   wrecks, damaged buildings, elite shimmer and placement ghosts — variants
 *   share one shader program, so swapping is cheap.
 */

export const FOW_COLOR = 0x0b1219;

/**
 * Fog colours are display-space (the fog mixes in after tone mapping), so
 * they're stored as given: `setHex(hex, LinearSRGBColorSpace)` skips the
 * sRGB → linear conversion.
 */
const raw = (hex: number) => new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace);

export const fowUniforms = {
  uFowMap: { value: null as THREE.Texture | null },
  uFowSize: { value: new THREE.Vector2(1, 1) },
  uFowOn: { value: 1 },
  uChart: { value: 0 },
  uFowColor: { value: raw(FOW_COLOR) },
  uFowWisp: { value: raw(0x1c2a35) },
  uFowMemory: { value: new THREE.Color(0.86, 0.96, 1.12) },
  uCloudMap: { value: null as THREE.Texture | null },
  uCloudOffset: { value: new THREE.Vector2() },
  uCloudK: { value: 0.3 },
  uCloudTint: { value: new THREE.Color(1, 0.92, 0.8) },
  uTime: { value: 0 }
};

/** A biome's fog of war and cloud shade (display-space). */
export interface FogLook {
  /** The unexplored shroud and its drifting wisps. */
  shroud: number;
  wisp: number;
  /** Tint of explored-but-unseen ground (multiplies its greyed brightness; keep its luminance ≤ 1). */
  memory: [number, number, number];
  /** How much of each channel a cloud's shade takes (less blue: a cooler shade). */
  cloud: [number, number, number];
}

export function setFogLook(l: FogLook): void {
  fowUniforms.uFowColor.value.setHex(l.shroud, THREE.LinearSRGBColorSpace);
  fowUniforms.uFowWisp.value.setHex(l.wisp, THREE.LinearSRGBColorSpace);
  fowUniforms.uFowMemory.value.setRGB(...l.memory, THREE.LinearSRGBColorSpace);
  fowUniforms.uCloudTint.value.setRGB(...l.cloud, THREE.LinearSRGBColorSpace);
}

const VERT_DECL = /* glsl */ `
varying vec3 vFowW;
`;
const VERT_CODE = /* glsl */ `
  {
    vec4 fowW = vec4( transformed, 1.0 );
    #ifdef USE_INSTANCING
      fowW = instanceMatrix * fowW;
    #endif
    vFowW = ( modelMatrix * fowW ).xyz;
  }
`;
const FRAG_DECL = /* glsl */ `
varying vec3 vFowW;
uniform sampler2D uFowMap;
uniform vec2 uFowSize;
uniform float uFowOn;
uniform float uChart;
uniform vec3 uFowColor;
uniform vec3 uFowWisp;
uniform vec3 uFowMemory;
uniform sampler2D uCloudMap;
uniform vec2 uCloudOffset;
uniform float uCloudK;
uniform vec3 uCloudTint;
uniform float uTime;
float fowAt( vec2 p ) { return texture2D( uFowMap, ( p + 1.0 ) / uFowSize ).r; }
`;
// fog texels: 0 visible, 0.5 explored, 0.94 unexplored, 1 under Uncharted (blurred between; terrain.ts FOG_TARGET)
const fragCode = (clouds: boolean, landscape: boolean | "scouted") => /* glsl */ `
  {
    ${POST ? "// (post: the encode is OutputPass's job, so the fog's display-space maths runs in sRGB and goes back to linear)\n    gl_FragColor = sRGBTransferOETF( gl_FragColor );" : ""}
    vec2 fp = vFowW.xz;
    ${clouds ? "float cl = texture2D( uCloudMap, fp * 0.032 + uCloudOffset ).r; gl_FragColor.rgb *= 1.0 - cl * uCloudK * uCloudTint;" : ""}
    float fw = 0.0;
    if ( uFowOn > 0.5 ) fw = fowAt( fp );
    ${landscape === "scouted" ? "if (uChart > 0.5 && fw > 0.55) discard;" : ""}
    // visible ground (most of the screen in play) skips the rest
    if ( fw > 0.002 ) {
      // the wisps only touch the shroud (fw > 0.5): elsewhere they'd change nothing, so skip the lookup.
      // They're looked up where this pixel's view ray meets the ground, so a tree or rock in the
      // shroud is exactly the shroud behind it: no silhouettes. (Explicit LOD: this branch isn't uniform.)
      float mist = 0.0;
      if ( fw > 0.5 ) {
        vec2 gp = cameraPosition.xz + ( vFowW.xz - cameraPosition.xz ) * ( cameraPosition.y / max( 0.01, cameraPosition.y - vFowW.y ) );
        mist = textureLod( uCloudMap, gp * 0.09 + vec2( uTime * 0.005, uTime * -0.0035 ), 0.0 ).r;
        // the shroud's edge billows outward, never in
        fw = min( 1.0, fw + mist * 0.45 * smoothstep( 0.5, 0.6, fw ) * ( 1.0 - smoothstep( 0.86, 0.94, fw ) ) );
      }
      fw = fw * fw * ( 3.0 - 2.0 * fw );
      // Keep explored roads legible while the opaque shroud still covers unseen terrain.
      vec3 col = gl_FragColor.rgb;
      vec3 memory = mix( col, dot( col, vec3( 0.3, 0.59, 0.11 ) ) * uFowMemory, 0.56 ) * 0.71;
      float shroud = clamp( fw * 2.2 - 1.1, 0.0, 1.0 );
      ${landscape ? `if (uChart > 0.5) {
        memory = mix(col, memory, 0.74);
        shroud *= 0.42;
      }` : ""}
      col = mix( col, memory, min( 1.0, fw * 2.0 ) );
      col = mix( col, mix( uFowColor, uFowWisp, mist ), shroud );
      // a faint mist bank where the shroud meets the known map
      gl_FragColor.rgb = col + uFowWisp * ( shroud * ( 1.0 - shroud ) * 0.5 );
    }
    ${POST ? "gl_FragColor = sRGBTransferEOTF( gl_FragColor );" : ""}
  }
`;

type Shader = THREE.WebGLProgramParametersWithUniforms;

/** Project grain in local space so it stays attached to swaying plants and shrinking resource piles. */
const FINISH = {
  foliage: `diffuseColor.rgb *= 0.62 + 0.48 * relief.r + 0.28 * relief.g;`,
  timber: `diffuseColor.rgb *= 0.49 + 0.78 * relief.g + 0.24 * relief.r;`,
  stone: `diffuseColor.rgb *= 0.68 + 0.49 * relief.r + 0.22 * relief.a
    - 0.20 * (1.0 - smoothstep(0.0,0.025,relief.b));`,
  salvage: `
    float oxide = smoothstep(0.51,0.77,0.62*relief.a+0.38*relief.r) * (1.0-vGlow);
    diffuseColor.rgb *= mix(vec3(1.0),vec3(1.16,0.60,0.31),oxide);
    diffuseColor.rgb *= 0.57 + 0.62 * relief.r + 0.24 * relief.g;
  `
};

function patchFinish(s: Shader, finish: keyof typeof FINISH): void {
  s.uniforms.uGrain = { value: terrainDetail() };
  s.vertexShader = s.vertexShader
    .replace("#include <common>", "#include <common>\nvarying vec2 vGrain;")
    .replace("#include <begin_vertex>", `#include <begin_vertex>
      vGrain = position.xz + position.y * vec2(0.64,-0.83);`);
  s.fragmentShader = s.fragmentShader
    .replace("#include <common>", "#include <common>\nvarying vec2 vGrain; uniform sampler2D uGrain;")
    .replace("#include <color_fragment>", `#include <color_fragment>
      vec4 relief = texture2D(uGrain, vGrain * ${finish === "timber" ? "vec2(0.31,1.35)" : "0.91"});
      ${FINISH[finish]}`);
}

/** Patch a material so the fog of war (and optionally cloud shadows) darken it. */
export function fogged<T extends THREE.Material>(
  m: T,
  o: { clouds?: boolean; landscape?: boolean | "scouted"; finish?: keyof typeof FINISH; key?: string; also?: (s: Shader) => void } = {}
): T {
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, fowUniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${VERT_DECL}`)
      .replace("#include <fog_vertex>", `#include <fog_vertex>\n${VERT_CODE}`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${FRAG_DECL}`)
      .replace("#include <fog_fragment>", `#include <fog_fragment>\n${fragCode(o.clouds ?? true, o.landscape ?? false)}`);
    o.also?.(shader);
    if (o.finish) patchFinish(shader, o.finish);
  };
  m.customProgramCacheKey = () => `fow:${o.clouds ?? true}:${o.landscape ?? false}:${o.key ?? ""}:${o.finish ?? ""}`;
  return m;
}

// ---------------------------------------------------------------- models --

export type Variant = "normal" | "flash" | "warm" | "burnt" | "damaged" | "elite" | "ghostOk" | "ghostBad";

interface VariantSpec {
  tint: number;
  /** Light added on top of the shaded model (so it keeps its form). */
  flash: number;
  flashColor: number;
  glow: number;
  /** How far the flash also bleaches the diffuse colour. */
  bleach?: number;
  /** Flash light thrown on the paint (scales with it, so the hue survives: a fire's glow, not a coat of orange). */
  flashLit?: number;
  /** Greys the paint first (0 keeps it, 1 is all grey). */
  desat?: number;
  /** Elite gold, ghost scan: an edge light plus a glint sweeping across the hull. */
  sheen?: number;
  sheenColor?: number;
  roughness?: number;
  metalness?: number;
  ghost?: boolean;
}

const VARIANTS: Record<Variant, VariantSpec> = {
  normal: { tint: 0xffffff, flash: 0, flashColor: 0xffffff, glow: 1 },
  flash: { tint: 0xffffff, flash: 0.42, flashColor: 0xfff4e4, glow: 1, bleach: 0.3 },
  warm: { tint: 0xffffff, flash: 0.03, flashColor: 0xffa860, glow: 1, bleach: 0, flashLit: 0.55 },
  burnt: { tint: 0x9a9088, flash: 0, flashColor: 0x000000, glow: 0, desat: 1, roughness: 0.92, metalness: 0.1 },
  damaged: { tint: 0xa8a098, flash: 0, flashColor: 0x000000, glow: 0.6, desat: 0.35 },
  elite: { tint: 0xffffff, flash: 0, flashColor: 0x000000, glow: 1.2, sheenColor: 0xffb428 },
  ghostOk: { tint: 0xb8ffc8, flash: 0.35, flashColor: 0x37d67a, glow: 1, sheen: 0.5, sheenColor: 0x9affc0, ghost: true },
  ghostBad: { tint: 0xff9090, flash: 0.45, flashColor: 0xe25555, glow: 1, sheen: 0.5, sheenColor: 0xff9a8a, ghost: true }
};

// trees: a per-instance `canopy` (0–1) dissolves the tree above a stump of its trunk (tree space, see canopyMat)
const CANOPY_VERT_DECL = `\nattribute float canopy;\nvarying float vCanopy;\nvarying float vTreeY;`;
const CANOPY_VERT = `\nvCanopy = canopy;\nvTreeY = position.y;`;
const CANOPY_FRAG_DECL = `\nvarying float vCanopy;\nvarying float vTreeY;`;
const CANOPY_CLIP = `
          diffuseColor.a *= 1.0 - vCanopy * smoothstep( 0.12, 0.2, vTreeY );
          if ( diffuseColor.a < 0.02 ) discard;`;
const CANOPY_FRAG = `${CANOPY_CLIP}
          // Break up green crowns into shadow pockets and pale sunlit tips.
          float leaf = smoothstep(0.0,0.038,diffuseColor.g - diffuseColor.r * 0.72)
            * smoothstep(0.12,0.26,vTreeY);
          vec2 uvLeaf = vPaint * mat2(0.76, 0.47, -0.47, 0.76);
          float bunch = texture2D(uPaintGrain, uvLeaf * 0.123).r;
          float tip = texture2D(uPaintGrain, uvLeaf * 0.335).r;
          float dapple = smoothstep(0.21,0.82,bunch*0.49+tip*0.51);
          diffuseColor.rgb *= mix(vec3(1.),mix(vec3(0.18,0.23,0.20), vec3(1.81,1.46,0.93),dapple),leaf);
          diffuseColor.rgb += leaf * smoothstep(0.66,0.9,tip) * vec3(0.068,0.068,0.018);`;

/** The elite shimmer's strength (animated by the entity renderer, 0.04–0.16). */
export const eliteUniform = { value: 0.12 };
/** …scaled up into the elite sheen's colour. */
const ELITE_SHEEN = 6;

/** Mipmapped paint grain. One shared 16 KiB noise tile keeps distant units stable. */
function paintGrain(): THREE.DataTexture {
  const pixels = new Uint8Array(128 * 128);
  let state = 0x61b121;
  for (let i = 0; i < pixels.length; i++) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    pixels[i] = state >>> 24;
  }
  const tex = new THREE.DataTexture(pixels, 128, 128, THREE.RedFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
const grain = paintGrain();

/** Reflection colours follow the same sky and terrain as the stage's hemisphere light. */
export const reflections = {
  uSkyLight: { value: new THREE.Color() },
  uGroundLight: { value: new THREE.Color() },
  uReflection: { value: 0 }
};

function modelMaterial(v: VariantSpec, elite: boolean, canopy = false, clear = false, finish?: "timber" | "stone" | "salvage"): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: v.roughness ?? 0.78,
    metalness: v.metalness ?? 0.14,
    side: THREE.DoubleSide,
    transparent: !!v.ghost,
    opacity: v.ghost ? 0.6 : 1,
    depthWrite: !v.ghost
  });
  // (alpha to coverage: with MSAA the canopy fades in steps with no sorting; without, it's cut at half)
  m.alphaToCoverage = canopy;
  const uniforms = {
    ...reflections,
    uTint: { value: new THREE.Color(v.tint) },
    uFlash: { value: v.flash },
    uFlashColor: { value: new THREE.Color(v.flashColor) },
    uGlowK: { value: v.glow },
    uBleach: { value: v.bleach ?? 0.5 },
    uFlashLit: { value: v.flashLit ?? 0 },
    uDesat: { value: v.desat ?? 0 },
    uSheen: elite ? eliteUniform : { value: v.sheen ?? 0 },
    uSurfaceFinish: { value: canopy || v.ghost || v.roughness !== undefined ? 0 : 1 },
    uEnamel: { value: canopy || finish || v.ghost || v.roughness !== undefined ? 0 : 1 },
    uPaintGrain: { value: grain },
    uSheenColor: { value: new THREE.Color(v.sheenColor ?? 0xffffff).multiplyScalar(elite ? ELITE_SHEEN : 1) }
  };
  return fogged(m, {
    landscape: canopy || finish === "timber" || finish === "stone",
    finish: canopy ? "foliage" : finish,
    key: `model${v.ghost ? "g" : ""}${canopy ? "c" : ""}`,
    also: (s) => {
      Object.assign(s.uniforms, uniforms);
      // a fog-free twin: the same program, its own switch held off (see clearMat)
      if (clear) s.uniforms.uFowOn = CLEAR_FOW;
      s.vertexShader = s.vertexShader
        .replace("#include <common>", `#include <common>\nattribute float glow;\nvarying float vGlow; varying vec2 vPaint;${canopy ? CANOPY_VERT_DECL : ""}`)
        .replace("#include <color_vertex>", `#include <color_vertex>
          vPaint = position.xz + position.y * vec2(0.73, -0.61);
          vGlow = glow;${canopy ? CANOPY_VERT : ""}`);
      s.fragmentShader = s.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
          varying float vGlow;${canopy ? CANOPY_FRAG_DECL : ""}
          varying vec2 vPaint;
          uniform sampler2D uPaintGrain;
          uniform vec3 uTint; uniform float uFlash; uniform vec3 uFlashColor; uniform float uGlowK; uniform float uBleach;
          uniform float uFlashLit; uniform float uDesat; uniform float uSheen; uniform vec3 uSheenColor;
          uniform float uSurfaceFinish;
          uniform vec3 uSkyLight, uGroundLight;
          uniform float uReflection;
          uniform float uEnamel;`
        )
        // lamps light themselves: less lit diffuse, more emission, so they stay saturated under tone mapping
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>${canopy ? CANOPY_FRAG : ""}
          diffuseColor.rgb = mix( diffuseColor.rgb, vec3( dot( diffuseColor.rgb, vec3( 0.3, 0.59, 0.11 ) ) ), uDesat ) * uTint;
          vec3 glowBase = diffuseColor.rgb;
          // Local coordinates keep wear attached to moving hulls and rotating turrets.
          float wear = 0.0;
          if (uSurfaceFinish > 0.0) {
            float patches = texture2D(uPaintGrain, vPaint * 0.075).r - 0.5;
            float grain = texture2D(uPaintGrain, vPaint * 0.58).r - 0.5;
            float grit = texture2D(uPaintGrain, vPaint * 2.4).r - 0.5;
            wear = (0.32 * patches + 0.40 * grain + 0.38 * grit) * (1.0 - min(1.0, vGlow));
            diffuseColor.rgb *= 0.94 + wear;
          }
          diffuseColor.rgb *= 1.0 - min( 1.0, vGlow * uGlowK ) * 0.8;`
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `#include <roughnessmap_fragment>
          // Coloured panels and dark rubber stay matte. Neutral midtones on exposed fittings catch the light.
          float brightest = max( glowBase.r, max( glowBase.g, glowBase.b ) );
          float chroma = ( brightest - min( glowBase.r, min( glowBase.g, glowBase.b ) ) ) / max( brightest, 0.01 );
          float steel = uSurfaceFinish * ( 1.0 - smoothstep( 0.18, 0.52, chroma ) )
            * smoothstep( 0.028, 0.18, brightest ) * ( 1.0 - min( 1.0, vGlow ) );
          // Blue-green glazing is separate from all four team paints. Glass reflects the
          // sky more strongly than coloured armour, black tyres and unpainted metal.
          float glazing = uEnamel * smoothstep(0.06, 0.17, min(glowBase.g, glowBase.b) - glowBase.r)
            * smoothstep(0.51, 0.65, glowBase.g / max(0.01, glowBase.b))
            * smoothstep(0.65, 0.86, glowBase.b / max(0.01, glowBase.g));
          float enamel = uEnamel * smoothstep(0.43, 0.83, chroma)
            * smoothstep(0.045, 0.32, brightest) * (1.0 - min(1.0, vGlow));
          roughnessFactor = clamp( roughnessFactor + 0.035 * uSurfaceFinish - 0.30 * steel
            - 0.32 * wear - 0.24 * enamel - 0.36 * glazing, 0.23, 1.0 );`
        )
        .replace(
          "#include <metalnessmap_fragment>",
          `#include <metalnessmap_fragment>
          metalnessFactor = clamp( metalnessFactor - 0.055 * uSurfaceFinish + 0.26 * steel, 0.0, 0.56 );`
        )
        .replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
          // contact shade: walls darken toward the ground they stand on (roofs and lamps don't)
          float wall = 1.0 - max( 0.0, dot( normal, viewMatrix[ 1 ].xyz ) );
          diffuseColor.rgb *= 1.0 - 0.38 * wall * ( 1.0 - smoothstep( -0.02, 0.32, vFowW.y ) ) * ( 1.0 - min( 1.0, vGlow ) );
          totalEmissiveRadiance += glowBase * vGlow * uGlowK * 1.05 + uFlashColor * ( uFlash + glowBase * uFlashLit );
          if (uEnamel > 0.0) {
            // Grazing light separates silhouettes in shadow. The broad sky reflection
            // moves with the normal, so the curved HQ reads differently from flat roofs.
            float rim = 1.0 - abs(dot(normal, normalize(vViewPosition)));
            float sky = dot(normal, viewMatrix[1].xyz);
            float horizon = 1.0 - smoothstep(0.0, 0.18, abs(sky - 0.63 + wear * 0.36));
            totalEmissiveRadiance += vec3(0.50, 0.77, 1.0) * (rim * rim * (0.046 + steel * 0.12 + enamel * 0.04)
              + glazing * (0.055 + 0.32 * horizon + 0.12 * max(sky, 0.0)));
            diffuseColor.rgb *= 1.0 + enamel * 0.35;
            totalEmissiveRadiance += glowBase * (enamel * 0.14 + vGlow * uGlowK * 0.45);
            if (uReflection > 0.0) {
              // The reflected horizon rolls over glass and fittings as the camera turns.
              vec3 ray = reflect(-normalize(vViewPosition), normal);
              float elevation = dot(ray, viewMatrix[1].xyz);
              float blur = 0.04 + roughnessFactor * 0.25;
              vec3 light = mix(uGroundLight * 0.45, uSkyLight, smoothstep(-blur, blur, elevation));
              float fresnel = 0.09 + 0.91 * pow(clamp(rim, 0.0, 1.0), 4.0);
              float gloss = 0.42 * steel + 0.12 * enamel + 1.1 * glazing;
              totalEmissiveRadiance += light * gloss * fresnel * uReflection;
            }
          }
          diffuseColor.rgb = mix( diffuseColor.rgb, uFlashColor, uFlash * uBleach );
          if ( uSheen > 0.0 ) {
            float edge = 1.0 - abs( dot( normal, normalize( vViewPosition ) ) );
            float band = fract( ( vFowW.x - vFowW.z ) * 0.35 - uTime * 0.45 );
            float glint = smoothstep( 0.0, 0.04, band ) - smoothstep( 0.04, 0.13, band );
            totalEmissiveRadiance += uSheenColor * ( uSheen * ( edge * edge + glint * 1.6 ) );
          }`
        );
    }
  });
}

let modelMats: Record<Variant, THREE.MeshStandardMaterial> | null = null;
let clearMats: Record<Variant, THREE.MeshStandardMaterial> | null = null;
/** The fog switch every fog-free twin reads: always off. */
const CLEAR_FOW = { value: 0 };

/** The shared model material for a variant. */
export function modelMat(v: Variant = "normal"): THREE.MeshStandardMaterial {
  if (!modelMats) {
    const out = {} as Record<Variant, THREE.MeshStandardMaterial>;
    for (const k of Object.keys(VARIANTS) as Variant[]) out[k] = modelMaterial(VARIANTS[k], k === "elite");
    modelMats = out;
  }
  return modelMats[v];
}

/**
 * The fog-free twin of a variant's model material, for what the enemy always
 * sees (a Goliath, a Gantry and the mech taking shape on it): drawn live and
 * in full colour through explored ground and the shroud alike, where the
 * plain material would grey it to memory or hide it under the shroud. It
 * compiles to the same program as the plain one (only its fog switch, a
 * uniform, differs), so it costs no shader and no stall the first time a
 * Goliath walks on.
 */
export function clearMat(v: Variant = "normal"): THREE.MeshStandardMaterial {
  if (!clearMats) {
    const out = {} as Record<Variant, THREE.MeshStandardMaterial>;
    for (const k of Object.keys(VARIANTS) as Variant[]) out[k] = modelMaterial(VARIANTS[k], k === "elite", false, true);
    clearMats = out;
  }
  return clearMats[v];
}

/**
 * Draw every model mesh under `root` clear of the fog from now on (its
 * variant swaps keep to the fog-free twins): see clearMat.
 */
export function clearOfFog(root: THREE.Object3D): void {
  root.traverse((o) => {
    if (!(o as THREE.Mesh).isMesh || !o.userData.model) return;
    const m = o as THREE.Mesh;
    o.userData.clear = true;
    const v = (Object.keys(VARIANTS) as Variant[]).find((k) => modelMats?.[k] === m.material) ?? "normal";
    m.material = clearMat(v);
  });
}

/** Only for fixed scenery with no ownership or live resource information. */
export const landscapeMat = modelMaterial(VARIANTS.normal, false, false, false, "stone");
export const bridgeMat = modelMaterial(VARIANTS.normal, false, false, false, "timber");
/** Resource quantities are only visible under normal object fog. */
export const salvageMat = modelMaterial(VARIANTS.normal, false, false, false, "salvage");

let canopyMat_: THREE.MeshStandardMaterial | null = null;

/** The instanced canopy attribute fades each tree above its stump. */
export function canopyMat(): THREE.MeshStandardMaterial {
  return (canopyMat_ ??= modelMaterial(VARIANTS.normal, false, true));
}

/** Clip the same crowns in the sun's depth pass as in the main view. */
export const canopyDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
canopyDepth.onBeforeCompile = (s) => {
  s.vertexShader = s.vertexShader
    .replace("#include <common>", `#include <common>${CANOPY_VERT_DECL}`)
    .replace("#include <begin_vertex>", `#include <begin_vertex>${CANOPY_VERT}`);
  s.fragmentShader = s.fragmentShader
    .replace("#include <common>", `#include <common>${CANOPY_FRAG_DECL}`)
    .replace("#include <alphatest_fragment>", `#include <alphatest_fragment>${CANOPY_CLIP}`);
};

/** Swap every swappable mesh under `root` to a material variant (fog-free meshes to its fog-free twin). */
export function setVariant(root: THREE.Object3D, v: Variant): void {
  const mat = modelMat(v);
  root.traverse((o) => {
    if ((o as THREE.Mesh).isMesh && o.userData.model) (o as THREE.Mesh).material = o.userData.clear ? clearMat(v) : mat;
  });
}

// ------------------------------------------------------------- unlit fx --

/** An additive, unlit, fog-free material (beams, glows, tracers). */
export function glowMat(color: number, opacity = 1): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false
  });
}

/** An additive soft disc (light pools, loot glow, beacons): use on a flat quad. */
export function discMat(color: number, opacity = 1): THREE.MeshBasicMaterial {
  const m = glowMat(color, opacity);
  m.map = discTexture();
  return m;
}
