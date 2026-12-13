import { MathUtils, type PerspectiveCamera } from "three";
import type { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Fit in metres to the lead truck in the 1920 × 1280 Bundesheer image.
// Front and rear tyre contacts, cab roof, lamps and rear canvas edge constrain the fit.
export function frameManPhoto(camera: PerspectiveCamera, controls: OrbitControls) {
  const photoAspect = 1920 / 1280;
  const tanHalfField = 640 / 6536.213;
  // The photo uses object-fit: contain. Match both its pillarbox and letterbox cases.
  camera.fov = MathUtils.radToDeg(2 * Math.atan(tanHalfField * Math.max(1, photoAspect / camera.aspect)));
  camera.near = .05;
  camera.far = 300;
  camera.updateProjectionMatrix();
  controls.minDistance = 2;
  controls.maxDistance = 120;
  controls.maxPolarAngle = Math.PI * .55;
  controls.target.set(.41076, 1.73177, 0);
  camera.position.set(4.05449, 1.77850, -29.47745);
  controls.update();
}
