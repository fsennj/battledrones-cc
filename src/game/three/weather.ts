import * as THREE from "three";
import type { Biome } from "../../sim/types";
import type { WorldTheme } from "../world-themes";
import { fowUniforms } from "./materials";
import type { CameraRig } from "./camera";

const air = {
  snow:   { tint: 0xe7f5ff, speed: [0.48, -0.85, 0.25], radius: 0.048, alpha: 0.76 },
  embers: { tint: 0xff9a52, speed: [0.28,  0.64, 0.15], radius: 0.036, alpha: 0.73 },
  pollen: { tint: 0xbeff95, speed: [0.35,  0.12, 0.17], radius: 0.044, alpha: 0.56 },
  dust:   { tint: 0xffd69a, speed: [1.32,  0.08, 0.49], radius: 0.065, alpha: 0.36 },
  mist:   { tint: 0xffedc4, speed: [0.28, -0.10, 0.26], radius: 0.052, alpha: 0.38 }
};

export function weatherFor(biome: Biome, theme?: WorldTheme): keyof typeof air {
  if (biome === "arctic") return "snow";
  if (biome === "volcanic") return "embers";
  if (theme?.world === "tiberium") return "pollen";
  if (biome === "desert" || theme?.world === "generals") return "dust";
  return "mist";
}

/** One draw call. World-space particles drift past the camera and wrap outside its view. */
export class Weather {
  private readonly motion = matchMedia("(prefers-reduced-motion: reduce)");
  private readonly u = {
    uFowMap: fowUniforms.uFowMap, uFowSize: fowUniforms.uFowSize, uFowOn: fowUniforms.uFowOn,
    uTint: { value: new THREE.Color() }, uSpeed: { value: new THREE.Vector3() },
    uCentre: { value: new THREE.Vector2() }, uTime: { value: 0 },
    uRadius: { value: 0 }, uAlpha: { value: 0 }, uFocal: { value: 0 }, uRatio: { value: 1 }
  };
  readonly field: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;

  constructor() {
    // Use a private sequence. Weather must never consume the simulation's random stream.
    let seed = 92417;
    const points = new Float32Array(1536 * 3);
    for (let i = 0; i < points.length; i++) {
      seed = Math.imul(1664525, seed) + 1013904223;
      points[i] = (seed >>> 0) / 4294967296;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(points, 3));
    const material = new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, toneMapped: false,
      vertexShader: /* glsl */ `
        uniform sampler2D uFowMap;
        uniform vec2 uCentre, uFowSize;
        uniform vec3 uSpeed;
        uniform float uTime, uRadius, uFocal, uAlpha, uFowOn, uRatio;
        varying float vAlpha;
        void main() {
          float phase = position.x * 91.0;
          float t = uTime * (0.72 + position.z * 0.5);
          float life = fract(position.y + t * uSpeed.y / 6.0);
          vec2 pos = position.xz * 48.0 + uSpeed.xz * t +
            vec2(sin(t * 0.86 + phase), cos(t * 0.55 + phase)) * 0.30;
          vec2 delta = mod(pos - uCentre + 24.0, 48.0) - 24.0;
          vec3 p = vec3(uCentre.x + delta.x, 0.2 + 6.0 * life, uCentre.y + delta.y);
          vec4 mv = viewMatrix * vec4(p, 1.);
          float diameter = uRadius * uFocal / max(0.1, -mv.z) * (0.7 + position.y);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(diameter, 1.0, 12.0) * uRatio;
          float fade = (1.0 - smoothstep(17.0, 24.0, length(delta))) * sin(life * 3.14159);
          if (uFowOn > 0.5) {
            vec2 ground = cameraPosition.xz + (p.xz - cameraPosition.xz) *
              cameraPosition.y / max(0.01, cameraPosition.y - p.y);
            float fog = texture2D(uFowMap, (ground + 1.0) / uFowSize).r;
            fade *= 1.0 - smoothstep(0.03, 0.45, fog);
          }
          vAlpha = uAlpha * fade * smoothstep(0.38, 1.4, diameter);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uTint;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          gl_FragColor = vec4(uTint, (1.0 - smoothstep(0.09, 0.5, d)) * vAlpha);
          #include <colorspace_fragment>
        }`
    });
    this.field = new THREE.Points(geometry, material);
    this.field.frustumCulled = false;
    this.field.visible = false;
    this.field.renderOrder = 3;
  }

  look(biome: Biome, theme?: WorldTheme): void {
    const kind = weatherFor(biome, theme);
    const style = air[kind];
    this.u.uTint.value.setHex(style.tint);
    this.u.uSpeed.value.fromArray(style.speed);
    this.u.uRadius.value = style.radius;
    this.u.uAlpha.value = style.alpha;
    this.field.geometry.setDrawRange(0, kind === "snow" ? 1536 : 740);
  }

  update(enabled: boolean, rig: CameraRig, ratio: number, time: number): void {
    this.field.visible = enabled && !this.motion.matches;
    if (!this.field.visible) return;
    this.u.uCentre.value.set(rig.x, rig.y);
    this.u.uRatio.value = ratio;
    this.u.uFocal.value = rig.height * 0.5 * rig.camera.projectionMatrix.elements[5];
    this.u.uTime.value = time;
  }

  dispose(): void {
    this.field.geometry.dispose();
    this.field.material.dispose();
  }
}
