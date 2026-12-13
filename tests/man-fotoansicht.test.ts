import { expect, it } from "vitest";
import { PerspectiveCamera, Vector3 } from "three";
import type { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { frameManPhoto } from "../tools/bundesheer-katalog/man-fotoansicht";

// Points on the foremost truck, measured in the uncropped 1920 × 1280 source image.
const landmarks = [
  { point: [.99, 3.15, -3.29], image: [908, 305] },
  { point: [-.99, 3.15, -3.29], image: [1395, 307] },
  { point: [.89, 0, -2.23], image: [894, 1048] },
  { point: [-.89, 0, -2.23], image: [1362, 1041] },
  { point: [.89, 0, 2.18], image: [819, 989] },
  { point: [.974, 2.938, 3.50], image: [754, 405] },
  { point: [1.018, 1.675, 3.50], image: [756, 651] }
];

it.each([[1280, 560], [640, 900], [960, 640]])("keeps the MAN aligned with the contained photo at %i × %i", (width, height) => {
  const camera = new PerspectiveCamera(36, width / height);
  const target = new Vector3();
  const controls = { target, update() { camera.lookAt(target); camera.updateMatrixWorld(); } };
  frameManPhoto(camera, controls as OrbitControls);
  const scale = Math.min(width / 1920, height / 1280);
  for (const { point, image } of landmarks) {
    const ndc = new Vector3().fromArray(point).project(camera);
    const photoX = (width * (ndc.x + 1) / 2 - (width - 1920 * scale) / 2) / scale;
    const photoY = (height * (1 - ndc.y) / 2 - (height - 1280 * scale) / 2) / scale;
    expect(Math.hypot(photoX - image[0]!, photoY - image[1]!)).toBeLessThan(36);
  }
});
