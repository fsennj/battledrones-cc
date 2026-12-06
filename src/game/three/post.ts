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
  uVig: { value: 0.12 }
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

/** The grade, appended to OutputPass's own shader (display-space-free: it runs on tone-mapped colour). */
const GRADE = /* glsl */ `
  uniform vec3 uTint;
  uniform float uSat, uCon, uVig;
  vec3 bdGrade( vec3 c, vec2 uv ) {
    float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
    c = mix( vec3( l ), c, uSat );
    c = ( c - 0.5 ) * uCon + 0.5;
    c *= uTint;
    vec2 q = uv - 0.5;
    c *= 1.0 - uVig * 2.0 * dot( q, q );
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
    // the grade rides the pass that was already there: declare it, then apply it after the
    // tone mapping, before the encode, so it reads as film and not as a washed-out overlay
    out.material.fragmentShader = out.material.fragmentShader
      .replace("uniform sampler2D tDiffuse;", "uniform sampler2D tDiffuse;\n" + GRADE)
      .replace("// color space", "gl_FragColor.rgb = bdGrade( gl_FragColor.rgb, vUv );\n\n\t\t\t// color space");
    Object.assign(out.material.uniforms, grade);
    this.composer.addPass(out);
  }

  setSize(w: number, h: number, ratio: number): void {
    this.composer.setPixelRatio(ratio);
    this.composer.setSize(w, h);
  }

  render(): void {
    this.composer.render();
  }
}
