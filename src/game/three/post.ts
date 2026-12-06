import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { SMAAPass } from "three/examples/jsm/postprocessing/SMAAPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

/**
 * Optional post-processing (?post=1): the scene renders to a linear target, SMAA smooths the
 * edges, and OutputPass applies the tone mapping (ACES) and the sRGB encode — plus the screen
 * grade below, which is patched into that same pass, so the pass count is unchanged. Off by
 * default: the plain renderer path is unchanged. The fog-of-war shader works in display space,
 * so with post on it converts to sRGB around its maths and back (materials.ts fragCode). It is
 * read once at module load, so switching is a page reload, not a live toggle: the sky's colours
 * and the canvas's compositor filter are authored for the one path in use.
 */
export const POST = typeof location !== "undefined" && new URLSearchParams(location.search).get("post") === "1";

/** The grade's uniforms; shared by the (single) output pass and setPostGrade. */
const grade = {
  uTint: { value: new THREE.Color(1, 1, 1) },
  uSat: { value: 1.07 },
  uCon: { value: 1.05 },
  // the HUD already paints its own CSS vignette over the whole frame (style.css `#hud::after`),
  // so this is only the filmic edge on top of it, not the frame's corner darkening
  uVig: { value: 0.13 },
  /** The film grain's amplitude: very low on purpose — the frame breathes like film, it does not fizz. */
  uGrain: { value: 0.022 },
  /** The chromatic aberration at the frame's edges (radial: zero at the centre, a few pixels at the corners). */
  uCA: { value: 0.006 },
  /** The frame counter that walks the grain around, so it animates. */
  uTime: { value: 0 }
};

/**
 * Point the grade at a biome: its haze tints the frame (a little), and the filmic curve
 * gains a touch of saturation and contrast, with a soft vignette framing the battlefield.
 * Called from Stage.setBiome; cheap, and it is a no-op with post off.
 */
export function setPostGrade(tintHex: number, strength = 0.16): void {
  // the grade runs on tone-mapped colour, just before the sRGB encode: the tint is authored as it
  // shows on screen, so keep the hex as written (LinearSRGBColorSpace skips the sRGB → linear move)
  const tint = new THREE.Color().setHex(tintHex, THREE.LinearSRGBColorSpace);
  grade.uTint.value.setRGB(1, 1, 1).lerp(tint, strength);
}

/**
 * The grade, appended to OutputPass's own shader (display-space-free: it runs on tone-mapped colour).
 * It is inserted between the pass's pars includes and `main`, so it can call `ACESFilmicToneMapping`
 * (always defined by the tonemapping pars) when it re-tonemaps the chromatic-aberration samples:
 * a mild radial R/B walk at the frame's edges only, then tint, contrast, a soft vignette, and a
 * gentle animated film grain heaviest in the mid tones.
 */
const GRADE = /* glsl */ `
  uniform vec3 uTint;
  uniform float uSat, uCon, uVig, uGrain, uCA, uTime;
  vec3 bdGrade( vec3 c, vec2 uv ) {
    vec2 q = uv - 0.5;
    float edge = dot( q, q );
    // chromatic aberration, frame edges only: R and B walk apart radially. The tDiffuse samples
    // are pre-tone-map, so each passes through the same curve the pass applies (highlights do not
    // blow out into bright fringes); inside uCA*edge ~ 0 the branch is skipped entirely.
    float ca = uCA * edge;
    if ( ca > 2e-4 ) {
      vec2 o = q * ca;
      c.r = ACESFilmicToneMapping( texture2D( tDiffuse, uv + o ).rgb ).r;
      c.b = ACESFilmicToneMapping( texture2D( tDiffuse, uv - o ).rgb ).b;
    }
    float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
    c = mix( vec3( l ), c, uSat );
    c = ( c - 0.5 ) * uCon + 0.5;
    c *= uTint;
    c *= 1.0 - uVig * 2.0 * edge;
    // film grain: hashed per pixel, stepped by the golden angle each frame, heaviest in the mid tones
    float g = fract( sin( dot( uv, vec2( 12.9898, 78.233 ) ) + uTime * 2.399963 ) * 43758.5453 );
    c += ( g - 0.5 ) * uGrain * ( 1.0 - abs( l - 0.5 ) * 1.7 );
    return max( c, vec3( 0.0 ) );
  }
`;

export class PostFx {
  private composer: EffectComposer;

  constructor(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.composer = new EffectComposer(renderer);
    this.composer.addPass(new RenderPass(scene, camera));
    this.composer.addPass(new SMAAPass()); // linear: must run before OutputPass
    const out = new OutputPass();
    // the grade rides the pass that was already there: it is inserted after the pass's pars
    // includes (so its chromatic-aberration samples can call the tone curve they declare),
    // then applied after the tone mapping, before the encode, so it reads as film and not as
    // a washed-out overlay
    out.material.fragmentShader = out.material.fragmentShader
      .replace("varying vec2 vUv;", GRADE + "\nvarying vec2 vUv;")
      .replace("// color space", "gl_FragColor.rgb = bdGrade( gl_FragColor.rgb, vUv );\n\n\t\t\t// color space");
    Object.assign(out.material.uniforms, grade);
    this.composer.addPass(out);
  }

  setSize(w: number, h: number, ratio: number): void {
    this.composer.setPixelRatio(ratio);
    this.composer.setSize(w, h);
  }

  render(): void {
    grade.uTime.value = (grade.uTime.value + 1) % 1024; // walks the grain; 1024 frames is plenty of decorrelation
    this.composer.render();
  }
}
