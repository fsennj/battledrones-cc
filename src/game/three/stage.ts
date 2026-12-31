import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { Biome } from "../../sim/types";
import { themeSunScale, type WorldTheme } from "../world-themes";
import { graphicsLimits, type Quality } from "../graphics";
import { Weather } from "./weather";
import { CameraRig } from "./camera";
import { GroundGfx } from "./ground-gfx";
import { SquadRig } from "./infantry";
import { discMat, glowMat, modelMat, reflections, setFogLook, type FogLook } from "./materials";
import { ScreenLayer } from "./screen";
import { POST, PostFx, setPostGrade } from "./post";

/**
 * The WebGL stage: renderer, scene, the sun and sky light per biome, the sky
 * (a gradient dome: the biome's haze at the map's edge, the sun's glow, drifting
 * streaks, faint stars), the camera rig, the 2D overlay and a full-screen flash.
 * The sun's shadow frustum follows the camera so shadows stay sharp wherever
 * you look.
 *
 * Light is mostly the sun, so models read with lit tops and shaded flanks
 * and their shadows ground them; a hemisphere light (sky above, the biome's
 * sunlit ground bouncing back up at the flanks) and a little studio
 * environment (reflections on metal and water) fill in. Colour goes through
 * filmic (ACES) tone mapping, and every biome brings its own distance haze,
 * sky gradient and screen grade, so the land recedes into weather instead of
 * just getting smaller.
 */

interface Look {
  /** The void the skirt past the map's edge fades into: a deep shade of the biome's ground, so the land recedes rather than ends in night. */
  bg: number;
  sky: number;
  ground: number;
  hemi: number;
  sun: number;
  sunI: number;
  exposure: number;
  reflection: number;
  /** How dark a shadow's core is (1 = black): shaded flanks keep their colour at the cost of less punch. */
  shade: number;
  /** The PCF kernel's spread, in texels of a 2048 shadow map: the softness of a shadow's edge. */
  penumbra: number;
  /** The sky's band at the map's edge — also the colour distance haze fades the land into. */
  haze: number;
  /** Distance haze (FogExp2 density): how fast the far ground dissolves into `haze`. */
  hazeK: number;
  /** The glow the sun's side of the sky takes. */
  sunGlow: number;
  /** The haze streaks that drift over the sky's band, and how many stars show. */
  cloud: number;
  stars: number;
  /** The screen grade: the sky's tint at the top, the ground's bounce at the bottom, the sun's wash from the upper-left. */
  grade: [top: number, bottom: number, sunward: number];
  fog: FogLook;
}

const LOOKS: Record<Biome, Look> = {
  temperate: {
    bg: 0x0b100c, sky: 0xbccfff, ground: 0x767764, hemi: 0.66, sun: 0xffeed0, sunI: 4.05, exposure: 1.06, reflection: 0.27,
    shade: 0.84, penumbra: 2.2, haze: 0x27384e, hazeK: 0.0034,
    sunGlow: 0x9d7f5c, cloud: 0x1b2637, stars: 0.6, grade: [0x0d1826, 0x241a10, 0xb9906a],
    fog: { shroud: 0x0b1219, wisp: 0x1c2a35, memory: [0.86, 0.96, 1.12], cloud: [1, 0.92, 0.8] }
  },
  desert: {
    bg: 0x15110b, sky: 0xc7ddff, ground: 0xb09060, hemi: 0.62, sun: 0xffe4b8, sunI: 4.15, exposure: 1.05, reflection: 0.22,
    shade: 0.87, penumbra: 2.2, haze: 0x4a3a28, hazeK: 0.0042,
    sunGlow: 0xc79968, cloud: 0x392f24, stars: 0.42, grade: [0x1a1a22, 0x2a1c0e, 0xd8a86a],
    fog: { shroud: 0x16130f, wisp: 0x342e27, memory: [1.06, 0.97, 0.84], cloud: [1, 0.9, 0.78] }
  },
  arctic: {
    bg: 0x10161e, sky: 0xbaccff, ground: 0xa8b4c4, hemi: 0.64, sun: 0xf7f4ff, sunI: 4.0, exposure: 1.06, reflection: 0.33,
    shade: 0.75, penumbra: 2.4, haze: 0x54688a, hazeK: 0.0045,
    sunGlow: 0xa9bcd6, cloud: 0x35445e, stars: 0.75, grade: [0x101c2e, 0x1b2433, 0xa9c4e8],
    fog: { shroud: 0x0c1420, wisp: 0x21334a, memory: [0.88, 0.97, 1.14], cloud: [1, 0.9, 0.72] }
  },
  volcanic: {
    bg: 0x120b0a, sky: 0xb1b8da, ground: 0x805643, hemi: 0.66, sun: 0xffd2b0, sunI: 4.1, exposure: 1.06, reflection: 0.2,
    shade: 0.77, penumbra: 2.2, haze: 0x54301f, hazeK: 0.0050,
    sunGlow: 0xd06a34, cloud: 0x291915, stars: 0.85, grade: [0x1c1016, 0x2c1408, 0xe08048],
    fog: { shroud: 0x141012, wisp: 0x302727, memory: [1.1, 0.94, 0.86], cloud: [1, 1, 1] }
  },
  // afternoon over the reef: a white-gold sun, cool sea-glass bounce light, a night-ocean shroud
  tropical: {
    bg: 0x05202b, sky: 0xb5cffb, ground: 0x8e926f, hemi: 0.54, sun: 0xffedc4, sunI: 4.35, exposure: 1.01, reflection: 0.25,
    shade: 0.94, penumbra: 1.65, haze: 0x2e6b78, hazeK: 0.0036,
    sunGlow: 0xc7b183, cloud: 0x1f4b58, stars: 0.35, grade: [0x06222e, 0x123024, 0xe0c896],
    fog: { shroud: 0x061a20, wisp: 0x15363c, memory: [0.84, 1.0, 1.1], cloud: [1, 0.93, 0.8] }
  }
};

/** Keep terrain reflectivity and visibility rules local to the biome. */
export function battlefieldLook(biome: Biome, theme?: WorldTheme): Look {
  const base = LOOKS[biome];
  if (!theme) return base;
  const { sky, sun, haze, stars } = theme;
  const tint = (color: number, strength: number) =>
    new THREE.Color(color).lerp(new THREE.Color(haze), strength).getHex();
  return {
    ...base, sky, sun, haze, stars,
    ground: tint(base.ground, 0.32),
    sunI: base.sunI * themeSunScale(theme),
    sunGlow: tint(sun, 0.54),
    bg: tint(base.bg, 0.06),
    cloud: tint(base.cloud, 0.38),
    grade: [tint(base.grade[0], 0.4), tint(base.grade[1], 0.26), tint(sun, 0.35)],
    fog: { ...base.fog, shroud: tint(base.fog.shroud, 0.09), wisp: tint(base.fog.wisp, 0.4) }
  };
}

/**
 * The sky's horizon colours, in display space, shared by reference with the terrain's
 * skirt fade (`FAR_FADE` in terrain-glsl.ts): the land past the map's edge fades into
 * the haze plus the same horizon lift and sun-side glow the dome shows on that ray,
 * so sky and land meet without a seam. `Stage.setBiome` writes them through `Sky.look`.
 */
export const SKY_FAR = {
  /** The additive horizon haze band (matches the dome's `uHaze * 0.22 * exp(-|h|*14)`). */
  lift: new THREE.Color(0, 0, 0),
  /** The additive sun-side glow (matches the dome's `uSunGlow * side^3 * band`). */
  glow: new THREE.Color(0, 0, 0)
};

/**
 * The cloud strips' texture: soft, wide streaks on a transparent canvas. Tiny (256×64),
 * deterministic, made once — the strips are billboards of this, tinted per biome.
 */
function cloudStripTex(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const g = c.getContext("2d")!;
  let s = 0x2f6e23;
  const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  for (let i = 0; i < 6; i++) {
    const w = 60 + rnd() * 150;
    const h = 3 + rnd() * 6;
    const a = 0.1 + rnd() * 0.22;
    g.save();
    g.translate(rnd() * 256, 6 + rnd() * 52);
    g.scale(1, h / w);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, w / 2);
    gr.addColorStop(0, `rgba(255,255,255,${a.toFixed(3)})`);
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.beginPath();
    g.arc(0, 0, w / 2, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/**
 * The sky: one inverted sphere plus a few drifting cloud strips, kept centred on the
 * camera, drawn before everything with no depth test (so it is the background, and the
 * terrain's skirt simply paints over it). Colours are display-space, like the fog's: the
 * game's rig looks 40–74° down, so what shows is the sky's low band past the map's edge —
 * the biome's haze there over the void, a lighter band hugging the horizon, the sun's
 * glow on the sun's side, the sun's disc and a moonlit fill for the night skies, stars
 * fading in where that band is dark, and streaks drifting through.
 */
class Sky {
  /** The dome and the cloud strips, moved as one (the band is a direction, not a place). */
  readonly group = new THREE.Group();
  readonly mesh: THREE.Mesh;
  private geo = new THREE.SphereGeometry(100, 32, 16);
  private stripGeo = new THREE.PlaneGeometry(96, 11);
  private cloudMat = new THREE.MeshBasicMaterial({
    map: cloudStripTex(),
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
    toneMapped: false,
    side: THREE.DoubleSide
  });
  private clouds: THREE.Mesh[] = [];
  private cloudBase = [-64, 24, 78];
  private cloudSpeed = [0.16, 0.1, 0.22];
  private u = {
    uHaze: { value: new THREE.Color() },
    uVoid: { value: new THREE.Color() },
    uSunGlow: { value: new THREE.Color() },
    uCloud: { value: new THREE.Color() },
    uMoon: { value: new THREE.Color() },
    uSunDir: { value: SUN_DIR.clone() },
    uStars: { value: 0.6 },
    uDetail: { value: 1 },
    uExposure: { value: 1 },
    uTime: { value: 0 },
    uLinear: { value: POST ? 1 : 0 }
  };

  constructor() {
    const mat = new THREE.ShaderMaterial({
      uniforms: this.u,
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
        }`,
      fragmentShader: /* glsl */ `
        varying vec3 vDir;
        uniform vec3 uHaze, uVoid, uSunGlow, uCloud, uMoon, uSunDir;
        uniform float uStars, uDetail, uExposure, uTime, uLinear;

        float hash21( vec2 p ) {
          vec3 p3 = fract( vec3( p.xyx ) * 0.1031 );
          p3 += dot( p3, p3.yzx + 33.33 );
          return fract( ( p3.x + p3.y ) * p3.z );
        }
        float vnoise( vec2 p ) {
          vec2 i = floor( p ), f = fract( p );
          f = f * f * ( 3.0 - 2.0 * f );
          return mix( mix( hash21( i ), hash21( i + vec2( 1.0, 0.0 ) ), f.x ),
                      mix( hash21( i + vec2( 0.0, 1.0 ) ), hash21( i + vec2( 1.0, 1.0 ) ), f.x ), f.y );
        }

        void main() {
          vec3 d = normalize( vDir );
          float h = d.y;
          // Only the sky's low band is ever on screen: the rig looks 40–74° down with a 15° view,
          // so every ray leaves the camera below the horizon. That band is the biome's haze at the
          // horizon over the void the map's skirt fades into — dark at the bottom of the frame,
          // hazier toward the top, which is what the far ground dissolves into.
          float band = exp( - max( 0.0, - h ) * 2.4 );
          vec3 col = mix( uVoid, uHaze, band );
          // the layered gradient: a lighter haze band hugging the horizon; the skirt's far fade
          // adds the same lift on the same ray (SKY_FAR.lift), so sky and land meet seamless
          col += uHaze * ( 0.22 * exp( - abs( h ) * 14.0 ) );
          // the sun's side of the sky glows (the sun itself is 48° up, out of frame at play pitch)
          vec2 azv = vec2( d.x, d.z );
          float al = length( azv );
          vec2 az = al > 1e-4 ? azv / al : vec2( 0.0, 1.0 );
          vec2 sunAz = normalize( uSunDir.xz );
          float side = max( 0.0, dot( az, sunAz ) );
          col += uSunGlow * ( side * side * side ) * band;
          // the sun's disc with its own glow, tracking the sun's light (SUN_DIR): off-frame at
          // play pitch, there for anything that looks up
          float sdot = dot( d, normalize( uSunDir ) );
          col += uSunGlow * pow( max( 0.0, sdot ), 40.0 ) * 1.6;
          col += vec3( 1.0, 0.97, 0.9 ) * ( smoothstep( 0.9994, 0.9997, sdot ) * 2.2 );
          // moonlit ambience for the game's night skies: a cool fill from the anti-sun side,
          // scaled by the biome's star count (a dark sky is where the moon's light shows)
          float mSide = max( 0.0, dot( az, - sunAz ) );
          col += uMoon * ( mSide * mSide ) * band * uStars * 0.3;
          if ( uDetail > 0.5 ) {
            // stars in the deep void, and fading in near the horizon where it is dark — thinned
            // where the sky glows (the sun's side, the moon's side)
            vec2 sp = vec2( atan( d.z, d.x ), asin( clamp( h, -1.0, 1.0 ) ) ) * 46.0;
            vec2 cell = floor( sp ), f = sp - cell;
            float sd = hash21( cell );
            vec2 c2 = vec2( hash21( cell + 1.7 ), hash21( cell + 3.3 ) );
            float dot2 = ( 1.0 - smoothstep( 0.0, 0.07, length( f - c2 ) ) ) * step( 0.962, sd );
            float tw = 0.65 + 0.35 * sin( uTime * 1.6 + sd * 62.0 );
            float dark = 1.0 - min( 1.0, ( side * side * side ) * 2.0 + mSide * mSide * 0.5 );
            col += vec3( 0.72, 0.8, 1.0 ) * ( dot2 * tw * uStars * dark * ( 0.35 + 0.65 * ( 1.0 - band ) ) );
            // streaks of haze drifting over the band, on the same ground-plane projection the
            // shroud's wisps use, so the sky and the ground read as the same weather
            vec2 cp = d.xz / max( 0.14, abs( d.y ) );
            float n = vnoise( cp * 1.3 + vec2( uTime * 0.004, uTime * 0.0026 ) );
            col = mix( col, uCloud, smoothstep( 0.5, 0.9, n ) * band * 0.45 );
          }
          if ( uLinear > 0.5 ) {
            // post on: the colours are authored for the screen, so hand linear colour to
            // OutputPass — its tone mapping is the shoulder here
            gl_FragColor = sRGBTransferEOTF( vec4( col, 1.0 ) );
          } else {
            // plain: a filmic shoulder keeps the sky's glow inside 0..1 and follows the biome's
            // exposure (look() pre-inverts the authored colours through it, see there)
            col = vec3( 1.0 ) - exp( - max( col, vec3( 0.0 ) ) * ( uExposure * 1.4 ) );
            gl_FragColor = vec4( col, 1.0 );
          }
        }`,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
      toneMapped: false
    });
    this.mesh = new THREE.Mesh(this.geo, mat);
    this.mesh.renderOrder = -1000; // the background: drawn first, everything paints over it
    this.mesh.frustumCulled = false;
    this.group.add(this.mesh);
    // three drifting cloud strips: billboards of the canvas streak texture riding the sky's low
    // band, parented to the dome's group so they follow the camera. Transparent, so they draw
    // after the opaque world and the terrain occludes them by depth; fog-tinted by the biome.
    this.cloudBase.forEach((base, i) => {
      const m = new THREE.Mesh(this.stripGeo, this.cloudMat);
      m.position.set(base, -6 - i * 1.6, -50 - i * 14);
      m.lookAt(0, 0, 0); // the group sits at the camera: face its centre
      m.renderOrder = -900;
      m.frustumCulled = false;
      this.clouds.push(m);
      this.group.add(m);
    });
  }

  look(l: Look): void {
    // Sky colours are authored as they should END UP on screen, in display space like the fog's
    // (LinearSRGBColorSpace keeps a hex as written). The shader rolls them off with a shoulder,
    // so on the plain path each colour is pre-inverted through it: the band at the map's edge
    // then shows exactly `bg`/`haze` — what the terrain's skirt fades to, and what the haze fades
    // the land to — no seam, and the shoulder is left to shape only the sun.
    const k = l.exposure * 1.4;
    const raw = (hex: number) => {
      const c = new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace);
      if (POST) return c; // with post the shoulder runs before OutputPass's tone mapping
      const inv = (x: number) => -Math.log(1 - Math.min(0.995, x)) / k;
      return new THREE.Color(inv(c.r), inv(c.g), inv(c.b));
    };
    // the sky's void is exactly what the terrain's skirt fades into, so the map's edge has no seam
    this.u.uVoid.value.copy(raw(l.bg));
    this.u.uHaze.value.copy(raw(l.haze));
    this.u.uSunGlow.value.copy(raw(l.sunGlow));
    this.u.uCloud.value.copy(raw(l.cloud));
    this.u.uMoon.value.copy(raw(l.sky)).multiplyScalar(0.45); // a cool moonlit fill, on the night palette
    this.u.uStars.value = l.stars;
    this.u.uExposure.value = l.exposure;
    // the cloud strips take the biome's haze colour as authored (the material is untonemapped)
    this.cloudMat.color.setHex(l.cloud, THREE.LinearSRGBColorSpace);
    // and the terrain's skirt fade gets the sky's own horizon layers, by reference (SKY_FAR)
    SKY_FAR.lift.copy(new THREE.Color().setHex(l.haze, THREE.LinearSRGBColorSpace)).multiplyScalar(0.22);
    SKY_FAR.glow.setHex(l.sunGlow, THREE.LinearSRGBColorSpace);
  }

  /** Stars, drifting haze and the cloud strips: the first thing to go when the frame runs short. */
  get detailed(): boolean {
    return this.u.uDetail.value === 1;
  }

  detail(on: boolean): void {
    this.u.uDetail.value = on ? 1 : 0;
    for (const m of this.clouds) m.visible = on;
  }

  time(t: number): void {
    this.u.uTime.value = t;
    // the strips creep west-to-east and wrap, so the sky's weather drifts
    this.clouds.forEach((m, i) => {
      const base = this.cloudBase[i] ?? 0;
      const speed = this.cloudSpeed[i] ?? 0.15;
      m.position.x = ((base + t * speed + 130) % 260) - 130;
    });
  }

  /** Keep the dome around the camera: its band is a direction, not a place. */
  placeAt(p: THREE.Vector3): void {
    this.group.position.copy(p);
  }

  dispose(): void {
    this.geo.dispose();
    this.stripGeo.dispose();
    this.cloudMat.map?.dispose();
    this.cloudMat.dispose();
    (this.mesh.material as THREE.Material).dispose();
  }
}

/**
 * One of each look that may first turn up mid-battle, for precompile: a squad
 * of robots (a skinned mesh, and its shadow), tracers and beams (additive and
 * blended glow), a light pool (glow disc), a placement ghost, and marks on
 * the ground of each kind (selection and combat rings, calldown reticles) —
 * at (x, y), far under the map, drawn even there (no culling, the marks all
 * but clear) but hidden by the ground. Drawn, not just compiled: a driver
 * may set up the rest of what a draw needs the first time it's made.
 */
function standIns(rig: CameraRig, x: number, y: number): { group: THREE.Group; dispose: () => void } {
  const group = new THREE.Group();
  const robots = new SquadRig("trooper", "blue");
  robots.root.position.set(x, -20, y);
  const quad = new THREE.PlaneGeometry(0.5, 0.5);
  if (!standMats) {
    const blended = glowMat(0xffffff);
    blended.blending = THREE.NormalBlending;
    standMats = [glowMat(0xffffff), blended, discMat(0xffffff), modelMat("ghostOk")];
  }
  group.add(robots.root);
  for (const m of standMats) {
    const mesh = new THREE.Mesh(quad, m);
    mesh.position.set(x, -20, y);
    group.add(mesh);
  }
  const marks = [{ fog: true }, {}, { onTop: true }].map((o) => new GroundGfx(rig, () => -20, o));
  for (const g of marks) {
    g.lineStyle(2, 0xffffff, 0.004).strokeCircle(x, y, 0.3);
    g.fillStyle(0xffffff, 0.004).fillCircle(x, y, 0.1);
    g.flush();
    group.add(g.mesh);
  }
  group.traverse((o) => (o.frustumCulled = false));
  return {
    group,
    dispose: () => {
      robots.dispose();
      quad.dispose();
      for (const g of marks) g.dispose();
    }
  };
}
/**
 * The stand-ins' materials, kept: a shader program goes when the last material
 * using it does, and the effects make and drop theirs (a beam's, say) as they go.
 */
let standMats: THREE.Material[] | null = null;

/** Is this WebGL context rasterising on the CPU (SwiftShader, llvmpipe…)? */
function isSoftwareGl(r: THREE.WebGLRenderer): boolean {
  try {
    const gl = r.getContext();
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    return /swiftshader|llvmpipe|software|softpipe/i.test(name);
  } catch {
    return false;
  }
}

/** #rrggbb + alpha (0..1) as a css colour. */
const rgba = (hex: number, a: number) =>
  `rgba(${(hex >> 16) & 255},${(hex >> 8) & 255},${hex & 255},${a})`;

/**
 * Direction the sunlight comes FROM: north-west (the painted art's upper-left
 * light), ~34° up — low enough that units cast a shadow you can see at phone size.
 */
export const SUN_DIR = new THREE.Vector3(-0.85, 0.69, -0.54).normalize();

/**
 * The tone curve the game's plain path renders with, for the asset page (models.html) to match:
 * a model judged under Neutral reads brighter and flatter than it does in the real frame.
 */
export const GAME_TONE = { mapping: THREE.ACESFilmicToneMapping, exposure: 1.05 };

export { hdPixelRatio } from "../graphics";

export class Stage {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly rig = new CameraRig();
  readonly screen: ScreenLayer;
  readonly sun: THREE.DirectionalLight;
  readonly hemi: THREE.HemisphereLight;
  readonly sky = new Sky();
  private readonly weather = new Weather();
  private readonly coarse = matchMedia("(pointer: coarse)").matches;
  private readonly maxSize: number;
  private targetRatio = 1;
  private mode: Quality = "auto";
  private recoveredShadows = false;
  /** The land's distance haze: the far ground dissolves into the sky's own band. */
  private haze = new THREE.FogExp2(0x000000, 0.002);
  private biomeHaze = this.haze.density;
  private flashEl: HTMLDivElement;
  /** A still, cheap colour grade: the sky's tint above, the ground's bounce below, the sun's wash at the upper-left. */
  private gradeEl: HTMLDivElement;
  private post: PostFx | null = null;
  private shadowHalf = 0;
  /** The biome's shadow softness, in texels of a 2048 map (see `applyPenumbra`). */
  private pen = 1.7;
  /** Adaptive resolution: the 3D view's current pixel ratio and the controller's state. */
  private ratio: number;
  private autoSettings?: { ratio: number | undefined; shadows: boolean; size: number; sky: boolean };
  private ema = 16;
  private slowFor = 0;
  private slowFrames = 0;
  private fastFor = 0;
  private settle = 0;
  /** No GPU (Chrome's software fallback): start at the cheapest look. */
  readonly software: boolean;

  constructor(private parent: HTMLElement, public dpr: number) {
    const r = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance", alpha: false });
    const gl = r.getContext();
    this.maxSize = Math.min(r.capabilities.maxTextureSize, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
    this.software = isSoftwareGl(r);
    const limits = this.limits();
    this.ratio = this.targetRatio = limits.ratio;
    r.setPixelRatio(this.ratio);
    r.outputColorSpace = THREE.SRGBColorSpace;
    // Filmic: highlights roll off into white instead of clipping, shadows keep a little colour,
    // and the whole frame gains the contrast the old near-neutral curve had none of.
    r.toneMapping = THREE.ACESFilmicToneMapping;
    // ACES spends saturation to buy its highlight roll-off; the compositor gives a little back.
    // One full-screen filter in the compositor, no render pass, nothing per frame. (With post on,
    // the grade is in OutputPass itself, so the canvas stays untouched and isn't filtered twice.)
    if (!POST) r.domElement.style.filter = "saturate(1.08) contrast(1.04)";
    r.shadowMap.enabled = true;
    // three r185 has no PCFSoft path (it compiles as the unfiltered BASIC one): PCF is the
    // filtered one — 5 rotated Vogel-disk samples, 4 hardware taps each, spread by shadow.radius.
    r.shadowMap.type = THREE.PCFShadowMap;
    r.domElement.className = "view3d";
    parent.appendChild(r.domElement);
    this.renderer = r;
    this.scene.fog = this.haze;
    this.scene.add(this.sky.group, this.weather.field);

    // The grade rides over the 3D view, under the 2D overlay's labels; it costs one composited
    // layer, no shader and no frame work. (?post=1 grades in OutputPass itself, see post.ts.)
    this.gradeEl = document.createElement("div");
    Object.assign(this.gradeEl.style, {
      position: "absolute", inset: "0", pointerEvents: "none", display: POST ? "none" : "block"
    });
    parent.appendChild(this.gradeEl);
    this.screen = new ScreenLayer(parent, this.rig);
    if (POST) this.post = new PostFx(r, this.scene, this.rig.camera);

    this.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1.4);
    this.scene.add(this.hemi);
    const sun = new THREE.DirectionalLight(0xffffff, 2.3);
    sun.castShadow = true;
    // phones get a lighter shadow map; desktops a crisper one
    const size = limits.shadowSize;
    sun.shadow.mapSize.set(size, size);
    // soft edges, for free: the kernel's spread in texels of the shadow map (setBiome sets the
    // biome's own value; the ladder's 1024 map gets proportionally fewer texels for the same
    // world-space softness)
    sun.shadow.radius = 2.2;
    // bias in shadow-map depth units, normalBias in world units along the surface's normal:
    // enough to float the sample off the ground it lies on (no acne on the terrain, and clear of
    // the kernel's own spread), little enough that a tank's shadow still starts at its tracks
    // (no peter-panning)
    sun.shadow.bias = -0.00018;
    sun.shadow.normalBias = 0.036;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 140;
    this.scene.add(sun, sun.target);
    this.sun = sun;

    const pmrem = new THREE.PMREMGenerator(r);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = LOOKS.temperate.reflection;
    pmrem.dispose();

    if (this.software) {
      r.shadowMap.enabled = false;
      sun.castShadow = false;
      this.sky.detail(false);
      r.domElement.style.filter = "none"; // even a compositor filter is fill cost with no GPU
    }

    this.flashEl = document.createElement("div");
    this.flashEl.className = "screenflash";
    Object.assign(this.flashEl.style, {
      position: "absolute", inset: "0", pointerEvents: "none", opacity: "0", background: "#fff"
    });
    parent.appendChild(this.flashEl);
    this.resize();
  }

  get canvas(): HTMLCanvasElement {
    return this.renderer.domElement;
  }

  /** HUD portrait export needs a solid black or white backdrop to recover alpha. */
  setStudioBackground(color: string): void {
    this.sky.group.visible = false;
    this.gradeEl.style.display = "none";
    this.canvas.style.filter = "none";
    this.scene.fog = null;
    this.scene.background = new THREE.Color(color);
  }

  setBiome(b: Biome, theme?: WorldTheme): void {
    const l = battlefieldLook(b, theme);
    this.scene.background = new THREE.Color(l.bg);
    this.hemi.color.setHex(l.sky);
    this.hemi.groundColor.setHex(l.ground);
    reflections.uSkyLight.value.setHex(l.sky);
    reflections.uGroundLight.value.setHex(l.ground);
    this.hemi.intensity = l.hemi;
    this.sun.color.setHex(l.sun);
    this.sun.intensity = l.sunI;
    this.sun.shadow.intensity = l.shade;
    this.pen = l.penumbra;
    this.applyPenumbra();
    this.scene.environmentIntensity = l.reflection;
    this.renderer.toneMappingExposure = l.exposure;
    this.haze.color.setHex(l.haze);
    this.biomeHaze = l.hazeK;
    this.sky.look(l);
    this.weather.look(b, theme);
    setPostGrade(l.haze);
    if (!POST) {
      const [top, bottom, sunward] = l.grade;
      this.gradeEl.style.background =
        `radial-gradient(115% 78% at 24% -6%, ${rgba(sunward, 0.1)} 0%, rgba(0,0,0,0) 58%),` +
        `linear-gradient(180deg, ${rgba(top, 0.16)} 0%, rgba(0,0,0,0) 46%),` +
        `linear-gradient(0deg, ${rgba(bottom, 0.11)} 0%, rgba(0,0,0,0) 38%)`;
    }
    setFogLook(l.fog);
  }

  private limits() {
    return graphicsLimits(this.mode, this.parent.clientWidth || window.innerWidth,
      this.parent.clientHeight || window.innerHeight, this.dpr, this.software, this.coarse, this.maxSize);
  }

  resize(): void {
    const w = this.parent.clientWidth || window.innerWidth;
    const h = this.parent.clientHeight || window.innerHeight;
    this.dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
    const atTarget = this.ratio >= this.targetRatio;
    this.targetRatio = this.limits().ratio;
    this.ratio = atTarget ? this.targetRatio : Math.min(this.ratio, this.targetRatio);
    if (this.renderer.getPixelRatio() !== this.ratio) this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(w, h, false);
    this.post?.setSize(w, h, this.ratio);
    this.rig.setViewport(w, h);
    this.screen.resize(w, h, this.dpr);
  }

  /**
   * Compile every shader the battle will need now (during loading), not
   * mid-battle: the scene as it is, plus stand-ins for the looks that only
   * turn up later (standIns), drawn once out of sight under the map so their
   * shadow passes compile too. Then every program is put to use: a driver
   * may only finish linking one when it is first used, and a mark drawn on
   * the ground for the first time (say) would stall the frame it appears.
   */
  precompile(): void {
    const stand = standIns(this.rig, this.rig.x, this.rig.y);
    this.scene.add(stand.group);
    this.renderer.compile(this.scene, this.rig.camera);
    this.render();
    this.scene.remove(stand.group);
    stand.dispose();
    for (const p of this.renderer.info.programs ?? []) p.getUniforms();
  }

  get quality(): Quality {
    return this.mode;
  }

  /** Preserve the adaptive state through HD ↔ Ultra switches. */
  setQuality(quality: Quality): void {
    if (this.mode === quality) return;
    if (this.mode === "auto") {
      this.autoSettings = {
        ratio: this.ratio < this.targetRatio ? this.ratio : undefined, shadows: this.renderer.shadowMap.enabled,
        size: this.sun.shadow.mapSize.x, sky: this.sky.detailed
      };
    }
    this.mode = quality;
    this.recoveredShadows = false;
    reflections.uReflection.value = quality === "ultra" ? 1 : 0;
    const limits = this.limits();
    const saved = quality === "auto" ? this.autoSettings : undefined;
    this.targetRatio = limits.ratio;
    this.ratio = Math.min(this.targetRatio, saved?.ratio ?? limits.ratio);
    this.setShadowSize(saved?.size ?? limits.shadowSize);
    this.setShadows(saved?.shadows ?? limits.shadows);
    this.applyPenumbra();
    this.sky.detail(saved?.sky ?? limits.sky);
    this.resize();
    this.ema = 16;
    this.slowFor = this.slowFrames = this.fastFor = 0;
    this.settle = 1500;
  }

  /**
   * Adaptive resolution. Fed every frame's real interval: when the view runs
   * slow for a while, the 3D canvas renders fewer pixels (fill cost scales
   * with the pixel ratio squared, so one proportional step usually lands
   * near 30 fps); as a last resort, shadows go. When there's headroom again
   * the resolution creeps back up. The HUD and overlay stay crisp.
   */
  adapt(frameMs: number): void {
    // Bound a hitch's influence. A single shader compile must not demote the scene.
    const ms = Math.min(250, Math.max(1, frameMs));
    this.ema += (ms - this.ema) * 0.2;
    this.settle = Math.max(0, this.settle - ms);
    if (this.settle > 0) return;
    const slow = this.ema > 42 && ms > 33;
    this.slowFor = slow ? this.slowFor + ms : 0;
    this.slowFrames = slow ? this.slowFrames + 1 : 0;
    this.fastFor = this.ema < 22 ? this.fastFor + ms : 0;
    // (a crawl acts within a few frames; a mild slump only once it has lasted)
    const adaptive = this.mode === "auto" || this.software;
    if (this.slowFor > (adaptive ? 1200 : 5000) || (adaptive && this.ema > 150 && this.slowFrames >= 3)) {
      this.slowFor = 0;
      this.slowFrames = 0;
      this.degrade();
      this.settle = Math.min(1500, this.ema * 2);
    } else if (this.fastFor > 6000) {
      this.fastFor = 0;
      const limits = this.limits();
      if (this.ratio < Math.min(1, this.targetRatio)) {
        this.setRatio(Math.min(1, this.targetRatio, this.ratio * 1.2));
      } else if (limits.shadows && !this.renderer.shadowMap.enabled && !this.recoveredShadows) {
        this.setShadows(true);
        this.recoveredShadows = true;
      } else if (this.renderer.shadowMap.enabled && this.sun.shadow.mapSize.x < limits.shadowSize) {
        this.setShadowSize(this.sun.shadow.mapSize.x * 2);
      } else if (limits.sky && !this.sky.detailed) this.sky.detail(true);
      else if (this.ratio < this.targetRatio) this.setRatio(Math.min(this.targetRatio, this.ratio * 1.2));
      else return;
      this.settle = 3000;
    }
  }

  /**
   * Scale the penumbra with the shadow map up to HD. Keep the five PCF taps closer
   * together at 4096 for sharper edges without widely spaced samples.
   */
  private applyPenumbra(): void {
    this.sun.shadow.radius = Math.min(2.8, this.pen * (this.sun.shadow.mapSize.x / 2048));
  }

  /** One step cheaper, in order of what costs most for the least loss: pixels above 1× (and the sky's stars), the shadow map, shadows, then pixels again. */
  private degrade(): void {
    const k = Math.min(0.85, Math.sqrt(30 / this.ema));
    const shadow = this.sun.shadow;
    if (this.ratio > 1.01) {
      this.setRatio(Math.max(1, this.ratio * k));
      if (this.ratio <= 1.01) this.sky.detail(false); // at 1× the sky's noise is pure fill cost
    } else if (this.sky.detailed) this.sky.detail(false);
    else if (this.renderer.shadowMap.enabled && shadow.mapSize.x > 1024) {
      this.setShadowSize(shadow.mapSize.x / 2);
    } else if (this.renderer.shadowMap.enabled) this.setShadows(false);
    else if (this.ratio > 0.5) this.setRatio(Math.max(0.5, this.ratio * k));
  }

  private setRatio(r: number): void {
    this.ratio = r;
    this.resize();
    this.ema = 30;
  }

  private setShadowSize(size: number): void {
    const shadow = this.sun.shadow;
    if (shadow.mapSize.x === size) return;
    shadow.mapSize.set(size, size);
    this.applyPenumbra();
    shadow.map?.dispose();
    shadow.map = null;
    this.shadowHalf = 0;
  }

  private setShadows(on: boolean): void {
    if (this.renderer.shadowMap.enabled === on) return;
    this.renderer.shadowMap.enabled = on;
    this.sun.castShadow = on;
    this.scene.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
      if (!m) return;
      for (const mm of Array.isArray(m) ? m : [m]) mm.needsUpdate = true;
    });
  }

  /** Current 3D pixel ratio (adaptive). */
  get pixelRatio(): number {
    return this.ratio;
  }

  /** Keep the sun's shadow box over what the camera sees. */
  private fitShadow(): void {
    const v = this.rig.viewRect();
    const cx = (v.x0 + v.x1) / 2;
    const cz = (v.y0 + v.y1) / 2;
    const half = Math.min(60, Math.max(v.x1 - v.x0, v.y1 - v.y0) / 2 + 3);
    // resize in steps (a new projection every frame would shimmer)
    if (Math.abs(half - this.shadowHalf) > this.shadowHalf * 0.12 || this.shadowHalf === 0) {
      this.shadowHalf = Math.ceil(half);
      const cam = this.sun.shadow.camera;
      cam.left = cam.bottom = -this.shadowHalf;
      cam.right = cam.top = this.shadowHalf;
      cam.updateProjectionMatrix();
    }
    // snap to whole shadow texels so edges don't crawl while panning
    const texel = (this.shadowHalf * 2) / this.sun.shadow.mapSize.x;
    const sx = Math.round(cx / texel) * texel;
    const sz = Math.round(cz / texel) * texel;
    this.sun.target.position.set(sx, 0, sz);
    this.sun.position.set(sx + SUN_DIR.x * 60, SUN_DIR.y * 60, sz + SUN_DIR.z * 60);
    this.sun.target.updateMatrixWorld();
  }

  render(): void {
    // FogExp2 integrates the entire camera distance. Bound its contribution at
    // the look-at point to about 3% even on a tall screen framing a large map.
    this.haze.density = Math.min(this.biomeHaze, 0.18 / this.rig.distance);
    this.fitShadow();
    // the sky is a set of directions, not a place: keep its dome on the camera
    this.sky.placeAt(this.rig.camera.position);
    const time = performance.now() * 0.001;
    this.sky.time(time);
    this.weather.update(this.mode === "ultra" && this.sky.group.visible && this.ratio >= 0.9, this.rig, this.ratio, time);
    if (this.post) this.post.render();
    else this.renderer.render(this.scene, this.rig.camera);
  }

  /** A full-screen flash that fades over `ms`. */
  flash(ms: number, r: number, g: number, b: number): void {
    const el = this.flashEl;
    el.style.transition = "none";
    el.style.background = `rgb(${r},${g},${b})`;
    el.style.opacity = "1";
    void el.offsetWidth;
    el.style.transition = `opacity ${ms}ms ease-out`;
    el.style.opacity = "0";
  }

  destroy(): void {
    reflections.uReflection.value = 0;
    this.weather.dispose();
    this.sky.dispose();
    this.sun.shadow.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
    this.screen.destroy();
    this.gradeEl.remove();
    this.flashEl.remove();
  }
}
