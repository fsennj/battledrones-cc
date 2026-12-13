import { language, setupCatalogLanguage, t } from "./catalog-language";
import { studies, localized, frontPositiveZ, photoInventory, photoOwner } from "./catalogue-data";
import { frameManPhoto } from "./man-fotoansicht";
import { setupPhotoComparison } from "./fotovergleich";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { createReferences, referenceLabels } from "../../src/catalog/scale-reference";

const get = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const category = get<HTMLSelectElement>("category");
const selection = get<HTMLSelectElement>("model");
const compare = get<HTMLButtonElement>("compare");
const status = get("status");
const references = get("references");
const stage = get("stage");
const modelData = get("models");
const modelSources: Record<string, string> = JSON.parse(modelData.textContent!);
const scene = new THREE.Scene();
const subject = new THREE.Group();
scene.add(subject);
scene.background = new THREE.Color(0x374341);
const camera = new THREE.PerspectiveCamera(36, 1, .01, 500);
const loader = new GLTFLoader();
const models = new Map<string, Promise<THREE.Object3D>>();
let renderer: THREE.WebGLRenderer | undefined;
let controls: OrbitControls | undefined;
let current: THREE.Object3D | undefined;
let compareGroup: THREE.Group | undefined;

function draw() { renderer?.render(scene, camera); }

try {
  renderer = new THREE.WebGLRenderer({ canvas: document.querySelector("canvas")!, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  controls = new OrbitControls(camera, renderer.domElement);
  controls.maxPolarAngle = Math.PI * .495;
  controls.addEventListener("change", draw);
} catch {
  status.textContent = "Für die 3D-Ansicht bitte WebGL 2 im Browser aktivieren.";
}
scene.add(new THREE.HemisphereLight(0xf0f5fa, 0x92948a, 1.72));
const sun = new THREE.DirectionalLight(0xfff1de, 2.35);
sun.position.set(-4, 7, -5);
scene.add(sun);
const rimLight = new THREE.DirectionalLight(0xd4e8ff, 1.02);
rimLight.position.set(4, 4, 3);
scene.add(rimLight);
const grid = new THREE.GridHelper(180, 180, 0x657772, 0x4a5854);
grid.position.y = -.027;
grid.material.transparent = true;
grid.material.opacity = .33;
scene.add(grid);

function frame() {
  if (!controls || !current) return;
  if (selection.value === "heer-man" && stage.dataset.layout !== "solo" && compare.getAttribute("aria-pressed") !== "true") {
    frameManPhoto(camera, controls);
    draw();
    return;
  }
  camera.fov = 36;
  controls.maxPolarAngle = Math.PI * .495;
  const bounds = new THREE.Box3().setFromObject(subject, true);
  const centre = bounds.getCenter(new THREE.Vector3());
  const single = compare.getAttribute("aria-pressed") !== "true";
  const direction = new THREE.Vector3(.39, .56, -.92);
  if (single) {
    const model = studies.find(item => item.id === selection.value);
    if (model?.category === "Figuren") direction.set(.44,.13,-.94);
    else if (model?.category === "Gebäude") direction.set(.66,.43,-.9);
    else direction.set(.78,.31,-.83);
    if (["heer-husar","heer-dingo","heer-dingo-ac"].includes(selection.value)) direction.set(.94,.27,-.58);
    if (["heer-pionierpanzer","heer-mv4","heer-mv10"].includes(selection.value)) direction.set(.64,.27,-.82);
    // Both Blender logistics studies face +Z after glTF axis conversion.
    if (model && frontPositiveZ(model)) direction.z *= -1;
  }
  direction.normalize();
  const right = camera.up.clone().cross(direction).normalize();
  const up = direction.clone().cross(right);
  const tanY = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  let distance = 0;
  const delta = new THREE.Vector3();
  function fitPoint(point: THREE.Vector3) {
    delta.copy(point).sub(centre);
    const projected = Math.max(Math.abs(delta.dot(right)) / (tanY * camera.aspect), Math.abs(delta.dot(up)) / tanY);
    distance = Math.max(distance, delta.dot(direction) + projected);
  }
  if (single) {
    const point = new THREE.Vector3();
    current.traverse(part => {
      if (!(part instanceof THREE.Mesh)) return;
      const positions = part.geometry.getAttribute("position");
      for (let i=0; i<positions.count; i++) fitPoint(point.fromBufferAttribute(positions,i).applyMatrix4(part.matrixWorld));
    });
  } else for (const x of [bounds.min.x, bounds.max.x])
    for (const y of [bounds.min.y, bounds.max.y])
      for (const z of [bounds.min.z, bounds.max.z]) {
        fitPoint(new THREE.Vector3(x,y,z));
      }
  distance *= 1.15;
  controls.target.copy(centre);
  controls.minDistance = Math.max(.1, distance * .07);
  controls.maxDistance = distance * 5;
  camera.near = Math.min(.05, distance / 1000);
  camera.far = Math.max(250, distance * 9);
  camera.updateProjectionMatrix();
  camera.position.copy(centre).addScaledVector(direction, distance);
  controls.update();
  draw();
}

function updateComparison() {
  if (compareGroup) subject.remove(compareGroup);
  const enabled = compare.getAttribute("aria-pressed") === "true";
  if (enabled && current) {
    compareGroup = createReferences(new THREE.Box3().setFromObject(current, true), 1);
    subject.add(compareGroup);
  }
  references.hidden = !enabled;
  frame();
}

compare.onclick = () => {
  compare.setAttribute("aria-pressed", String(compare.getAttribute("aria-pressed") !== "true"));
  updateComparison();
};
get("reset").onclick = frame;
const modelPane = get("model-pane");
const updatePhoto = setupPhotoComparison(() => {
  if (selection.value === "heer-man" && stage.dataset.layout !== "solo" && compare.getAttribute("aria-pressed") === "true") {
    compare.setAttribute("aria-pressed", "false");
    updateComparison();
  } else frame();
}, photoInventory, photoOwner);
new ResizeObserver(() => {
  renderer?.setSize(modelPane.clientWidth, modelPane.clientHeight, false);
  camera.aspect = modelPane.clientWidth / Math.max(1, modelPane.clientHeight);
  camera.updateProjectionMatrix();
  frame();
}).observe(modelPane);

async function show(keepCamera = false) {
  const model = studies.find(item => item.id === selection.value)!;
  get("position").textContent = (selection.selectedIndex + 1) + " / " + selection.length;
  get<HTMLButtonElement>("previous").disabled = get<HTMLButtonElement>("next").disabled = selection.length < 2;
  const copy = localized(model);
  updatePhoto(model.id, model.source, copy.photoAlt);
  get("title").textContent = copy.name;
  get("description").textContent = copy.description;
  const number = new Intl.NumberFormat(t("de-AT", "en-GB"), { maximumFractionDigits: 2 });
  get("dimensions").textContent = t("Modellmaße (B × T × H) ", "Model dimensions (W × D × H) ") + model.dimensions.map(n => number.format(n)).join(" × ") + " m";
  const link = get<HTMLAnchorElement>("source");
  link.href = model.source;
  link.textContent = copy.sourceLabel + " ↗";
  history.replaceState(null, "", "#" + model.id);
  if (!renderer) {
    status.textContent = t("Für die 3D-Ansicht bitte WebGL 2 im Browser aktivieren.", "Enable WebGL 2 in your browser to use the 3D viewer.");
    return;
  }
  if (keepCamera && stage.dataset.loaded === model.id) return;
  status.textContent = t("Modell wird geladen …", "Loading model …");
  delete stage.dataset.loaded;
  subject.clear();
  current = undefined;
  draw();
  try {
    if (!models.has(model.id)) {
      const source = modelSources[model.file];
      if (!source) throw new Error("Missing model source: " + model.file);
      const load = modelData.dataset.source === "remote"
        ? loader.loadAsync(source)
        : loader.parseAsync(Uint8Array.from(atob(source), char => char.charCodeAt(0)).buffer, "");
      models.set(model.id, load.then(gltf => {
        const root = gltf.scene;
        if (model.fit) {
          const size = new THREE.Box3().setFromObject(root, true).getSize(new THREE.Vector3());
          const [width, depth, height] = model.dimensions;
          root.scale.multiply(new THREE.Vector3(width!, height!, depth!).divide(size));
        }
        const bounds = new THREE.Box3().setFromObject(root, true);
        const centre = bounds.getCenter(new THREE.Vector3());
        root.position.sub(new THREE.Vector3(centre.x, bounds.min.y, centre.z));
        return root;
      }));
    }
    const root = await models.get(model.id)!;
    if (selection.value !== model.id) return;
    current = root;
    subject.add(root);
    updateComparison();
    stage.dataset.loaded = model.id;
    status.textContent = "";
  } catch {
    models.delete(model.id);
    if (selection.value === model.id) status.textContent = t("Dieses Modell konnte nicht geladen werden.", "This model could not be loaded.");
  }
}

function filter(preferred?: string, keepCamera = false) {
  const choices = studies.filter(model => !category.value || model.category === category.value);
  selection.replaceChildren(...choices.map(model => new Option(localized(model).name, model.id)));
  if (choices.some(model => model.id === preferred)) selection.value = preferred!;
  void show(keepCamera);
}
function step(direction: number) {
  if (selection.length < 2) return;
  selection.selectedIndex = (selection.selectedIndex + direction + selection.length) % selection.length;
  void show();
}
get("previous").onclick = () => step(-1);
get("next").onclick = () => step(1);
document.addEventListener("keydown", event => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if ((event.target as HTMLElement)?.closest("select,input,textarea,[contenteditable=true]")) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  }
});
function refreshLanguage() {
  const selectedCategory = category.value;
  const selectedModel = selection.value || location.hash.slice(1);
  const categories = new Map(studies.map(model => [model.category, localized(model).category]));
  const sorted = [...categories].sort((a, b) => a[1].localeCompare(b[1], language));
  category.replaceChildren(new Option(t("Alle Kategorien", "All categories"), ""),
    ...sorted.map(([key, name]) => new Option(name, key)));
  category.value = selectedCategory;
  references.textContent = t(referenceLabels, "House 10 × 8 × 7.2 m · Car length 4.5 m · Person height 1.75 m");
  filter(selectedModel, true);
}
category.onchange = () => filter(selection.value);
selection.onchange = () => void show();
setupCatalogLanguage(refreshLanguage);
refreshLanguage();
