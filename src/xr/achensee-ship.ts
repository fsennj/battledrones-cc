import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { World } from "../sim/types";
import type { Language } from "./achensee-text";
import { achenseeText } from "./achensee-text";

type Surface = (x: number, z: number) => number;

type Point = readonly [x: number, z: number];
type Pier = { shore: Point; berth: Point };
type DetailLakeMask = { width: number; height: number; lakes?: readonly number[] };

const PIERS = {
  Pertisau: { shore: [26.38, 40.625], berth: [26.875, 40.625] },
  Gaisalm: { shore: [25.99, 27.375], berth: [26.625, 27.375] },
  Seehofkapelle: { shore: [28.43, 24.875], berth: [27.875, 24.875] },
  Scholastika: { shore: [28.07, 19.125], berth: [27.625, 19.625] },
  Buchau: { shore: [32.63, 43.375], berth: [32.125, 43.625] },
  Seespitz: { shore: [33.375, 46.67], berth: [33.375, 46] }
} as const satisfies Record<string, Pier>;

export const GAISALM_FOCUS = [26.1, 27.4] as const;
export const ACHENSEE_SHIP_DATE = "2026-07-18";
export const ACHENSEE_SHIP_TIME_SCALE = 180;
export const ACHENSEE_INTERMEDIATE_DWELL_MINUTES = 2;
const COURSE_PORTS = [
  { port: "Pertisau" }, { port: "Gaisalm", via: [27.375, 28.875] },
  { port: "Seehofkapelle" }, { port: "Scholastika" }, { port: "Gaisalm" },
  { port: "Pertisau", via: [27.375, 28.875] }, { port: "Buchau" }, { port: "Seespitz" }, { port: "Pertisau" }
] as const satisfies readonly { port: keyof typeof PIERS; via?: Point }[];

const COURSE_TIMES = [
  ["09:20", "09:40", "09:45", "10:05", "10:20", "10:40", "10:50", "10:55", "11:35"],
  ["11:35", "11:55", "12:00", "12:15", "12:30", "12:50", "13:00", "13:05", "13:45"],
  ["13:45", "14:05", "14:10", "14:25", "14:45", "15:10", "15:20", "15:25", "16:05"],
  ["16:05", "16:25", "16:30", "16:45", "17:00", "17:25", "17:35", "17:40", "18:00"]
] as const;
const SEESPITZ_DEPARTURES = ["11:10", "13:25", "15:45", "17:45"] as const;

export const ACHENSEE_SHIP_TIMETABLE = COURSE_TIMES.flatMap((times, course) =>
  COURSE_PORTS.flatMap((stop, i) => {
    if (course > 0 && i === 0) return [];
    const time = times[i]!;
    const isConnection = i === COURSE_PORTS.length - 1 && course < COURSE_TIMES.length - 1;
    const departure = stop.port === "Seespitz" ? SEESPITZ_DEPARTURES[course] : isConnection ? time : undefined;
    return [{ ...stop, time, departure }];
  }));

export interface AchenseeShipStatus {
  time: string;
  description: string;
}

const HULL = [
  [-0.33, -0.63], [-0.39, 0.33], [-0.28, 0.66], [0, 0.91],
  [0.28, 0.66], [0.39, 0.33], [0.33, -0.63], [0.22, -0.78], [-0.22, -0.78],
] as const;

// Metres from Achenseeschifffahrt's fleet sheet. The boarding deck height is a model estimate.
export const MS_TIROL = { length: 46.7, beam: 9.7, draught: 1.45, boardingDeck: 1.3 } as const;
// Display length in map tiles. All vessel-local coordinates, including attachments, are metres.
const SHIP_SCALE = 0.46 / MS_TIROL.length;
const WATER_OFFSET = 0.012;
const PONTOON_HALF_DEPTH = .066;
const WAKE_OUTLINE = [[20, 2.6], [32, 6], [46, 10],
  [46, 10], [32, 6], [51, 13]] as const;

function box(parent: THREE.Group, material: THREE.Material, width: number, height: number, depth: number,
  x: number, y: number, z: number): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function batchByMaterial(group: THREE.Group): void {
  const parts = new Map<THREE.Material, THREE.BufferGeometry[]>();
  for (const mesh of group.children as THREE.Mesh<THREE.BufferGeometry, THREE.Material>[]) {
    mesh.updateMatrix();
    const list = parts.get(mesh.material) ?? [];
    list.push(mesh.geometry.applyMatrix4(mesh.matrix));
    parts.set(mesh.material, list);
  }
  group.clear();
  for (const [material, list] of parts) {
    const combined = mergeGeometries(list);
    if (!combined) throw new Error("Achensee model geometry could not be combined");
    group.add(new THREE.Mesh(combined, material));
    for (const part of list) part.dispose();
  }
}

function deck(parent: THREE.Group, material: THREE.Material, y: number, thickness: number, size: number): void {
  const geometry = new THREE.ShapeGeometry(new THREE.Shape(
    HULL.map(([x, z]) => new THREE.Vector2(x * size, -z * size))
  ));
  geometry.rotateX(-Math.PI / 2);
  const surface = new THREE.Mesh(geometry, material);
  surface.position.y = y;
  parent.add(surface);
  HULL.forEach(([x, z], i) => {
    const [nextX, nextZ] = HULL[(i + 1) % HULL.length]!;
    const side = box(parent, material, Math.hypot(nextX - x, nextZ - z) * size + 0.01,
      thickness, 0.045, (x + nextX) * size / 2, y - thickness / 2, (z + nextZ) * size / 2);
    side.rotation.y = -Math.atan2(nextZ - z, nextX - x);
  });
}

export function passengerShip(): THREE.Group {
  const ship = new THREE.Group();
  ship.name = "Achensee · Fahrgastschiff";
  const cream = new THREE.MeshLambertMaterial({ color: 0xffefcb });
  const red = new THREE.MeshLambertMaterial({ color: 0xb6292d });
  const linen = new THREE.MeshLambertMaterial({ color: 0xfdf9e7 });
  const timber = new THREE.MeshLambertMaterial({ color: 0xa26439 });
  const trim = new THREE.MeshLambertMaterial({ color: 0x203847 });
  const glass = new THREE.MeshLambertMaterial({ color: 0x93cbd2, emissive: 0x142b32 });
  deck(ship, red, 0.18, 0.20, 0.94);
  deck(ship, cream, 0.29, 0.12, 1);
  deck(ship, timber, 0.31, 0.025, 0.95);
  box(ship, cream, 0.61, 0.26, 0.94, 0, 0.44, -0.12);
  box(ship, linen, 0.68, 0.055, 1.04, 0, 0.58, -0.12);
  box(ship, cream, 0.40, 0.20, 0.38, 0, 0.69, 0.22);
  box(ship, glass, 0.35, 0.095, 0.026, 0, 0.72, 0.42);
  box(ship, linen, 0.48, 0.05, 0.46, 0, 0.8, 0.22);
  box(ship, trim, 0.13, 0.27, 0.15, 0, 0.71, -0.39);
  box(ship, red, 0.14, 0.07, 0.16, 0, 0.79, -0.39);
  for (const side of [-1, 1]) {
    for (const z of [-0.47, -0.29, -0.11, 0.07, 0.25]) {
      box(ship, glass, 0.024, 0.122, 0.135, side * 0.311, 0.46, z);
    }
    box(ship, glass, 0.024, 0.095, 0.22, side * 0.204, 0.72, 0.24);
    box(ship, linen, 0.025, 0.025, 0.39, side * 0.28, 0.43, 0.50);
    for (const z of [0.34, 0.51, 0.68]) box(ship, linen, 0.025, 0.13, 0.025, side * 0.28, 0.38, z);
    const lifebuoy = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 5, 13), red);
    lifebuoy.rotation.y = Math.PI / 2;
    lifebuoy.position.set(side * 0.327, 0.47, 0.30);
    ship.add(lifebuoy);
  }
  box(ship, timber, 0.31, 0.06, 0.12, 0, 0.36, -0.66);
  box(ship, trim, 0.023, 0.42, 0.023, -0.11, 0.49, -0.69);
  for (const [i, material] of [red, linen, red].entries()) {
    box(ship, material, 0.18, 0.036, 0.015, -0.02, 0.68 - i * 0.036, -0.69);
  }
  // The walkways, the boarding edge and the passenger camera stay clear.
  for (const side of [-1, 1]) {
    for (const z of [-.55, -.37, -.19, -.01, .17]) {
      box(ship, linen, .015, .098, .012, side * .355, .36, z);
    }
    box(ship, linen, .012, .012, .79, side * .355, .412, -.18);
    box(ship, linen, .011, .011, .79, side * .355, .372, -.18);
    for (const z of [-.61, .52]) {
      box(ship, trim, .029, .041, .032, side * .244, .333, z);
      box(ship, trim, .042, .01, .054, side * .244, .357, z);
    }
    // Twin bridge windows, rub rails and fenders on the straight part of the hull.
    box(ship, cream, .012, .097, .012, side * .093, .72, .437);
    for (const z of [-.40, -.06, .21]) {
      const fender = new THREE.Mesh(new THREE.CapsuleGeometry(.018,.063,3,8), trim);
      const hullX = .33 + (z + .63) * .0625;
      fender.position.set(side * hullX, .212, z);
      ship.add(fender);
      box(ship, linen, .009, .06, .008, side * hullX, .28, z);
    }
    box(ship, side === 1 ? red : new THREE.MeshLambertMaterial({color:0x487b67}), .027,.02,.023,side*.224,.786,.35);
  }
  for (const z of [-.67, -.45]) {
    box(ship, timber, .24, .02, .04, 0, .612, z + .23);
    box(ship, cream, .22, .024, .015, 0, .64, z + .207);
  }
  const emblem = new THREE.MeshLambertMaterial({ color: 0xe6be59 });
  for (let i = 0; i < 6; i++) {
    const angle = i * Math.PI / 3;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 5), linen);
    petal.scale.set(0.56, 1.22, 0.28);
    petal.position.set(-Math.sin(angle) * 0.025, 0.427 + Math.cos(angle) * 0.025, 0.352);
    petal.rotation.z = angle;
    ship.add(petal);
  }
  const center = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 5), emblem);
  center.position.set(0, 0.427, 0.367);
  ship.add(center);
  batchByMaterial(ship);
  const bounds = new THREE.Box3().setFromObject(ship, true);
  const size = bounds.getSize(new THREE.Vector3());
  // Fit the keel below the waterline and the wooden deck at the boarding height.
  const vertical = (MS_TIROL.boardingDeck + MS_TIROL.draught) / (.31 - bounds.min.y);
  const waterline = MS_TIROL.boardingDeck - .31 * vertical;
  for (const mesh of ship.children as THREE.Mesh[]) {
    mesh.geometry.scale(MS_TIROL.beam / size.x, vertical, MS_TIROL.length / size.z);
    mesh.geometry.translate(0, waterline, 0);
  }
  return ship;
}

function pier(name: string, shore: Point, head: Point, heightAt: Surface, floatingLanding?: number): THREE.Group {
  const group = new THREE.Group();
  group.name = `Anleger · ${name}`;
  const wooden = new THREE.MeshLambertMaterial({ color: 0x825539 });
  const oak = new THREE.MeshLambertMaterial({ color: 0xc29258 });
  const roof = new THREE.MeshLambertMaterial({ color: 0x4f2525 });
  const white = new THREE.MeshLambertMaterial({ color: 0xf4dfa9 });
  const x = (shore[0] + head[0]) / 2;
  const z = (shore[1] + head[1]) / 2;
  const length = Math.hypot(head[0] - shore[0], head[1] - shore[1]);
  const waterHeight = heightAt(head[0], head[1]);
  const shoreLevel = Math.max(heightAt(...shore), waterHeight) + 0.045;
  group.position.set(x, floatingLanding ?? shoreLevel, z);
  group.rotation.y = Math.atan2(head[0] - shore[0], head[1] - shore[1]);
  const planks = 7;
  const rise = shoreLevel - group.position.y;
  const deckAt = (along: number) => rise * (.5 - along);
  for (let i = 0; i < planks; i++) {
    const along = (i - (planks - 1) / 2) / planks;
    const board = box(group, i % 2 ? wooden : oak, 0.17, 0.025, Math.hypot(length, rise) / planks - 0.003,
      0, deckAt(along), along * length);
    board.rotation.x = Math.atan2(rise, length);
  }
  if (floatingLanding !== undefined) {
    // The side of the moored hull meets the lake-facing edge of the pontoon.
    box(group, oak, .33, .028, PONTOON_HALF_DEPTH * 2, 0, 0, length / 2);
  }
  for (const side of [-1, 1]) {
    for (const along of [-0.42, 0.42]) {
      box(group, wooden, 0.024, 0.23, 0.024, side * 0.082, deckAt(along) - 0.09, along * length);
    }
    const railing = box(group, wooden, 0.022, 0.022, Math.hypot(length, rise) * 0.48, side * 0.082,
      deckAt(-.24) + 0.045, -length * 0.24);
    railing.rotation.x = Math.atan2(rise, length);
  }
  box(group, wooden, 0.025, 0.15, 0.025, 0.058, deckAt(-.33) + 0.068, -length * 0.33);
  box(group, white, 0.045, 0.045, 0.045, 0.058, deckAt(-.33) + 0.153, -length * 0.33);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.04, 4), roof);
  cap.rotation.y = Math.PI / 4;
  cap.position.set(0.058, deckAt(-.33) + 0.192, -length * 0.33);
  group.add(cap);
  batchByMaterial(group);
  return group;
}

function gaisalm(heightAt: Surface): THREE.Group {
  const hut = new THREE.Group();
  hut.name = "Gaisalm · Almhütte";
  const x = 25.76, z = 27.37;
  const wood = new THREE.MeshLambertMaterial({ color: 0x9c6841 });
  const trim = new THREE.MeshLambertMaterial({ color: 0x66442e });
  const lime = new THREE.MeshLambertMaterial({ color: 0xe9d4a4 });
  const tile = new THREE.MeshLambertMaterial({ color: 0x684740 });
  const glass = new THREE.MeshLambertMaterial({ color: 0x487984 });
  hut.position.set(x, heightAt(x, z) + 0.015, z);
  box(hut, trim, 0.43, 0.05, 0.36, 0, 0.025, 0);
  box(hut, lime, 0.38, 0.18, 0.31, 0, 0.13, 0);
  box(hut, wood, 0.38, 0.10, 0.31, 0, 0.26, 0);
  box(hut, wood, 0.17, 0.07, 0.31, 0, 0.33, 0);
  for (const side of [-1, 1]) {
    const roof = box(hut, tile, 0.25, 0.024, 0.36, side * 0.102, 0.337, 0);
    roof.rotation.z = -side * 0.39;
    box(hut, glass, 0.055, 0.065, 0.012, side * 0.12, 0.185, 0.16);
  }
  box(hut, trim, 0.068, 0.114, 0.018, 0, 0.109, 0.16);
  box(hut, trim, 0.053, 0.137, 0.056, -0.11, 0.406, -0.069);
  // Lake-facing terrace, with little beer-garden tables and flower boxes.
  box(hut, trim, 0.165, 0.025, 0.36, 0.271, 0.027, 0);
  for (const z of [-0.087, 0.087]) {
    box(hut, wood, 0.046, 0.012, 0.105, 0.273, 0.079, z);
    box(hut, trim, 0.02, 0.04, 0.055, 0.273, 0.054, z);
    for (const side of [-1, 1]) box(hut, wood, 0.019, 0.018, 0.095, 0.273 + side * 0.04, 0.054, z);
  }
  const flowers = new THREE.MeshLambertMaterial({ color: 0xab4744 });
  for (const x of [-0.12, 0.12]) {
    box(hut, trim, 0.084, 0.019, 0.022, x, 0.147, 0.172);
    box(hut, flowers, 0.078, 0.011, 0.023, x, 0.161, 0.172);
  }
  batchByMaterial(hut);
  return hut;
}

function gaisalmWoods(heightAt: Surface, waterAt: (x: number, z: number) => boolean): THREE.Group {
  const trees = new THREE.Group();
  trees.name = "Gaisalm · Bergwald";
  const bark = new THREE.MeshLambertMaterial({ color: 0x725845 });
  const needles = new THREE.MeshLambertMaterial({ color: 0x36533e, flatShading: true });
  const spruces: THREE.Object3D[] = [];
  const tones: THREE.Color[] = [];
  let seed = 7231;
  const random = () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296; };
  // Three stands above the inn leave a clearing around the terrace and jetty.
  const stands = [[24.5, 27.3, .8, 1.2, 31], [25.2, 26, .64, .75, 20], [25.35, 28.7, .59, .93, 24]] as const;
  for (const [cx, cz, rx, rz, count] of stands) {
    for (let i = 0; i < count; i++) {
      const a = random() * Math.PI * 2, r = Math.sqrt(random());
      const x = cx + Math.cos(a) * r * rx, z = cz + Math.sin(a) * r * rz;
      if (waterAt(x, z) || Math.hypot(x - 25.76, z - 27.37) < .53) continue;
      const tree = new THREE.Object3D();
      const h = .14 + random() * .24;
      tree.position.set(x, heightAt(x, z), z);
      tree.rotation.y = random() * Math.PI;
      tree.scale.set(h * (.83 + .26 * random()), h, h);
      tree.updateMatrix();
      spruces.push(tree);
      tones.push(new THREE.Color().setRGB(.72 + random() * .25, .81 + random() * .18, .7 + random() * .27));
    }
  }
  const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.047, .063, .32, 5).translate(0, .12, 0), bark, spruces.length);
  const crowns = new THREE.InstancedMesh(new THREE.ConeGeometry(.27, .91, 6).translate(0, .56, 0), needles, spruces.length);
  spruces.forEach((tree, i) => {
    trunks.setMatrixAt(i, tree.matrix);
    crowns.setMatrixAt(i, tree.matrix);
    crowns.setColorAt(i, tones[i]!);
  });
  trees.add(trunks, crowns);
  return trees;
}

export function timetableMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours! * 60 + minutes!;
}

export const formatTime = (minute: number) =>
  `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(Math.floor(minute) % 60).padStart(2, "0")}`;

// Achenseeschifffahrt Hauptsaison 2026, die vier MS-Tirol-Kurse ab Pertisau.
// Archived operator PDF, page 4: https://web.archive.org/web/20251210030608id_/https://achenseeschifffahrt.at/wp-content/uploads/sites/35/2025/11/Fahrplan26.pdf#page=4
export function createAchenseeShip(world: World, heightAt: Surface, detail?: DetailLakeMask): {
  root: THREE.Group;
  vessel: THREE.Group;
  passengerView: THREE.Object3D;
  update(elapsedSeconds: number, language?: Language): AchenseeShipStatus;
  restart(elapsedSeconds?: number, language?: Language): AchenseeShipStatus;
} | null {
  if (!detail?.lakes?.length) return null;
  const { width, height } = detail;
  const scaleX = width / world.width, scaleZ = height / world.height;
  const lake = new Set(detail.lakes);
  const waterAt = (x: number, z: number) => {
    const column = Math.floor(x * scaleX), row = Math.floor(z * scaleZ);
    return column >= 0 && row >= 0 && column < width && row < height && lake.has(row * width + column);
  };
  const point = new THREE.Vector3();
  const front = new THREE.Vector3();
  const clearance = Array.from({ length: 24 }, (_, i) => {
    const angle = i * Math.PI / 12;
    return [0.262 * Math.cos(angle), 0.262 * Math.sin(angle)] as const;
  });
  const navigable = (x: number, z: number) => waterAt(x, z) && Number.isFinite(heightAt(x, z)) &&
    clearance.every(([dx, dz]) => waterAt(x + dx, z + dz));
  const piers = Object.entries<Pier>(PIERS).map(([name, { shore, berth }]) => {
    const distance = Math.hypot(berth[0] - shore[0], berth[1] - shore[1]);
    const reach = name === "Seespitz"
      ? 1 - (PONTOON_HALF_DEPTH + .46 * MS_TIROL.beam * SHIP_SCALE) / distance : .74;
    const head = [THREE.MathUtils.lerp(shore[0], berth[0], reach),
      THREE.MathUtils.lerp(shore[1], berth[1], reach)] as const;
    return { name, shore, head, berth };
  });
  if (piers.some(({ shore, head, berth }) => waterAt(...shore) || !waterAt(...head) || !navigable(...berth))) return null;

  const verified = (curve: THREE.Curve<THREE.Vector3>) => {
    const samples = Math.ceil(curve.getLength() / 0.025);
    for (let i = 0; i <= samples; i++) {
      curve.getPointAt(i / samples, point);
      if (!navigable(point.x, point.z)) return false;
    }
    return true;
  };
  const bearingAt = (curve: THREE.Curve<THREE.Vector3>, progress: number) => {
    curve.getTangentAt(progress, front);
    return Math.atan2(front.x, front.z);
  };

  const calls = ACHENSEE_SHIP_TIMETABLE;
  const firstMinute = timetableMinutes(calls[0]!.time), lastMinute = timetableMinutes(calls[calls.length - 1]!.time);
  const legs: {
    from: (typeof calls)[number]; to: (typeof calls)[number]; leave: number; arrival: number;
    curve: THREE.Curve<THREE.Vector3>; startBearing: number; endBearing: number;
  }[] = [];
  for (let i = 1; i < calls.length; i++) {
    const from = calls[i - 1]!, to = calls[i]!;
    const waypoints = [PIERS[from.port].berth, ...("via" in to ? [to.via] : []), PIERS[to.port].berth];
    const points = waypoints.map(([x, z]) => new THREE.Vector3(x, 0, z));
    let curve: THREE.Curve<THREE.Vector3> = new THREE.LineCurve3(points[0]!, points[1]!);
    if (points.length > 2) {
      curve = new THREE.CatmullRomCurve3(points);
      if (!verified(curve)) {
        const path = new THREE.CurvePath<THREE.Vector3>();
        for (let j = 1; j < points.length; j++) {
          path.add(new THREE.LineCurve3(points[j - 1]!, points[j]!));
        }
        curve = path;
      }
    }
    if (!verified(curve)) return null;
    const leave = timetableMinutes(from.departure ?? from.time);
    // Intermediate entries with one advertised time depart at that time.
    // Their short displayed berthing comes out of the preceding sailing time.
    const arrival = timetableMinutes(to.time) - (i === calls.length - 1 || to.departure ? 0 : ACHENSEE_INTERMEDIATE_DWELL_MINUTES);
    legs.push({ from, to, leave, arrival, curve, startBearing: bearingAt(curve, 0), endBearing: bearingAt(curve, 1) });
  }

  const root = new THREE.Group();
  root.name = "Achensee-Schifffahrt";
  const ship = passengerShip();
  ship.scale.setScalar(SHIP_SCALE);
  const passengerView = new THREE.Object3D();
  passengerView.position.set(0, MS_TIROL.boardingDeck + 1.65, 15.5);
  passengerView.rotation.x = 0.12;
  ship.add(passengerView);
  root.add(ship, ...piers.map(({ name, shore, head, berth }) => pier(name, shore, head, heightAt,
    name === "Seespitz" ? heightAt(...berth) + WATER_OFFSET + MS_TIROL.boardingDeck * SHIP_SCALE - .014 : undefined)),
    gaisalm(heightAt), gaisalmWoods(heightAt, waterAt));
  const wakeMaterial = new THREE.MeshBasicMaterial({ color: 0xd5f5ef, opacity: 0.62, transparent: true,
    depthWrite: false, side: THREE.DoubleSide });
  const strips = [-1, 1].map(side => {
    const geometry = new THREE.BufferGeometry();
    const position = new THREE.Float32BufferAttribute(new Float32Array(18), 3);
    position.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute("position", position);
    const mesh = new THREE.Mesh(geometry, wakeMaterial);
    mesh.frustumCulled = false;
    mesh.name = "Kielwasser";
    root.add(mesh);
    return { side, mesh, position };
  });

  let origin: number | undefined;
  function render(seconds: number, language: Language = "de"): AchenseeShipStatus {
    const minute = Math.min(lastMinute, firstMinute + seconds * ACHENSEE_SHIP_TIME_SCALE / 60);
    const next = legs.findIndex(leg => minute < leg.arrival);
    const finished = next < 0;
    const index = finished ? legs.length - 1 : next;
    const leg = legs[index]!;
    const travel = THREE.MathUtils.clamp((minute - leg.leave) / (leg.arrival - leg.leave), 0, 1);
    const eased = THREE.MathUtils.smoothstep(travel, 0, 1);
    leg.curve.getPointAt(eased, point);
    let heading = bearingAt(leg.curve, eased);
    const previous = legs[index - 1];
    if (travel === 0 && previous) {
      const turn = THREE.MathUtils.smoothstep(minute, previous.arrival, leg.leave);
      const delta = leg.startBearing - previous.endBearing;
      heading = previous.endBearing + turn * Math.atan2(Math.sin(delta), Math.cos(delta));
    }
    // Approach the transfer pontoon broadside and keep that bearing throughout boarding.
    if (leg.to.port === "Seespitz" || leg.from.port === "Seespitz") {
      const alongside = -Math.PI / 2;
      const blend = leg.to.port === "Seespitz" ? THREE.MathUtils.smoothstep(travel, .78, 1)
        : 1 - THREE.MathUtils.smoothstep(travel, 0, .18);
      const turn = alongside - heading;
      heading += blend * Math.atan2(Math.sin(turn), Math.cos(turn));
    }
    const speed = 4 * travel * (1 - travel);
    ship.position.set(point.x, heightAt(point.x, point.z) + WATER_OFFSET + speed * .0015 * Math.sin(seconds * 2.8), point.z);
    ship.rotation.set(speed * .008 * Math.sin(seconds * 2), heading, speed * .015 * Math.sin(seconds * 2.5));
    wakeMaterial.opacity = speed * 0.65;
    const dx = Math.sin(heading), dz = Math.cos(heading);
    for (const { side, mesh, position } of strips) {
      mesh.visible = speed > 0.08;
      if (!mesh.visible) continue;
      let vertex = 0;
      for (const [depth, width] of WAKE_OUTLINE) {
        const x = point.x + (-dx * depth + dz * width * side) * SHIP_SCALE;
        const z = point.z + (-dz * depth - dx * width * side) * SHIP_SCALE;
        if (!waterAt(x, z)) mesh.visible = false;
        position.setXYZ(vertex++, x, heightAt(x, z) + 0.012, z);
      }
      position.needsUpdate = true;
    }
    const description = finished ? achenseeText(language, "shipEnd") : travel === 0
      ? achenseeText(language, "shipBerth", { port: leg.from.port, time: formatTime(leg.leave) })
      : achenseeText(language, "shipSailing", { port: leg.to.port, time: leg.to.time });
    return { time: formatTime(minute), description };
  }

  let status = render(0);
  return { root, vessel: ship, passengerView, update(elapsedSeconds, language) {
    if (Number.isFinite(elapsedSeconds)) {
      origin ??= elapsedSeconds;
      status = render(Math.max(0, elapsedSeconds - origin), language);
    }
    return status;
  }, restart(elapsedSeconds, language) {
    origin = elapsedSeconds !== undefined && Number.isFinite(elapsedSeconds) ? elapsedSeconds : undefined;
    status = render(0, language);
    return status;
  } };
}
