import * as THREE from "three";
import type { TirolRegion } from "./tirol-missions";
import { ACHENSEE_RAIL_STATIONS, achenseeMarshallingAt, achenseeRailAt } from "./achensee-rail-timetable";
import { coupledOffset, runaroundPose, shuntLimit, sidingOffset, sidingPoints } from "./achensee-runaround";

type TilePoint = readonly [x: number, z: number];
type HeightAt = (x: number, z: number) => number;

interface Stop {
  readonly name: string;
  readonly position: TilePoint | number;
  readonly pause: number;
}

interface RailLine {
  readonly name: string;
  readonly path: readonly TilePoint[];
  readonly stops: readonly Stop[];
  readonly speed: number;
  readonly timeOffset: number;
}

export interface TirolRail {
  readonly group: THREE.Group;
  readonly locomotive?: THREE.Object3D;
  readonly passengerView?: THREE.Object3D;
  update(elapsedSeconds: number, localMinute?: number): void;
}

export interface TirolRailSample {
  readonly x: number;
  readonly z: number;
  readonly y: number;
}

export interface TirolRailCrossing extends TirolRailSample {
  readonly roadX: number;
  readonly roadZ: number;
  readonly angle: number;
  readonly raised: boolean;
}

// Datenquelle: Land Tirol - data.tirol.gv.at, CC BY 4.0.
// Bahnachsen E600/E800 aus ogd_infrastruktur/MapServer/53, Haltestellen aus /1.
// Die Achsen sind auf die Tirol-Spielkarten projiziert und gerundet. Haltezeiten
// und Fahrzeugmaße sind für das Diorama gewählt.
const lines: Partial<Record<TirolRegion, RailLine>> = {
  achensee: {
    name: "Achenseebahn",
    path: [
      [45.46, 60.2], [46.36, 59.7], [46.51, 59.29], [46.46, 58.97], [46.02, 58.4],
      [45.59, 58.07], [44.69, 56.74], [44.22, 56.52], [43.9, 56.22], [43.59, 55.55],
      [43.11, 55.04], [43.07, 54.66], [43.41, 54.29], [43.46, 54.06], [43, 52.39],
      [42.17, 51.77], [42.01, 51.55], [41.78, 50.91], [40.83, 50.15], [39.92, 49.02],
      [39.72, 48.45], [39.4, 48.02], [39.04, 47.82], [38.54, 47.8], [38.01, 47.61],
      [36.24, 46.76], [34.89, 46.71], [32.94, 46.31],
    ],
    stops: ACHENSEE_RAIL_STATIONS.map(({ name, km }) => ({ name, position: km, pause: 0 })),
    speed: 1, timeOffset: 0,
  },
  zillertal: {
    name: "Zillertalbahn",
    path: [
      [28.35, 0.59], [28.49, 1.12], [29.94, 4.27], [29.94, 4.44], [29.8, 4.78],
      [29.79, 5.06], [29.86, 5.64], [30.09, 6.35], [30.42, 6.77], [30.71, 7.79],
      [31.2, 8.6], [31.26, 8.93], [31.25, 9.34], [31.37, 9.67], [31.58, 9.89],
      [32.37, 10.46], [32.82, 11.17], [33.5, 11.59], [33.85, 12.29], [33.93, 12.9],
      [33.61, 15], [33.49, 16.28], [33.6, 16.99], [33.64, 17.92], [33.54, 18.79],
      [32.8, 19.66], [32.78, 20.06], [32.72, 20.16], [32.12, 20.43], [31.44, 21.09],
      [30.85, 22.53], [30.25, 23.36], [29.7, 24.5], [29.05, 25.21], [28.87, 25.6],
      [29.03, 26.43], [28.79, 28.7], [29.06, 30.65], [29.21, 31.12], [28.93, 32.3],
      [28.46, 33.01], [28.32, 33.39], [28.21, 34.63], [28.31, 35.51], [28.08, 36.29],
      [28.07, 37.31], [27.8, 38.38], [27.35, 39.02],
    ],
    stops: [
      { name: "Kaltenbach–Stumm", position: [29.94, 5.91], pause: 2.55 },
      { name: "Aschau", position: [33.78, 13.72], pause: 1.6 },
      { name: "Zell am Ziller", position: [30.92, 22.3], pause: 2.6 },
      { name: "Ramsau–Hippach", position: [28.86, 29.31], pause: 1.85 },
      { name: "Mayrhofen", position: [27.35, 39.02], pause: 3.4 },
    ],
    speed: 2.18,
    timeOffset: 12,
  },
};

const miniatureTrackScale = 0.23;
export const achenseeRailGrade = 0.16;
const carSpacing = 1.37;
const boxGeometry = new THREE.BoxGeometry();
const wheelGeometry = new THREE.CylinderGeometry(0.105, 0.105, 0.055, 10).rotateZ(Math.PI / 2);
const material = (color: number) => new THREE.MeshLambertMaterial({ color });
type Box = readonly [x: number, y: number, z: number, width: number, height: number, length: number];

function boxes(parent: THREE.Group, paint: THREE.Material, parts: readonly Box[]): void {
  const mesh = new THREE.InstancedMesh(boxGeometry, paint, parts.length);
  const transform = new THREE.Object3D();
  parts.forEach(([x, y, z, width, height, length], i) => {
    transform.position.set(x, y, z);
    transform.scale.set(width, height, length);
    transform.updateMatrix();
    mesh.setMatrixAt(i, transform.matrix);
  });
  parent.add(mesh);
}

interface TrackPoint {
  readonly point: THREE.Vector3;
  readonly right: THREE.Vector3;
}

interface Track {
  readonly points: TrackPoint[];
  readonly length: number;
  readonly step: number;
}

function sampleTrack(path: RailLine["path"], heightAt: HeightAt, limit: number,
  crossings: readonly TirolRailCrossing[] = [], trackScale = miniatureTrackScale): Track {
  const ballastHalfWidth = .39 * trackScale, railTop = .097 * trackScale;
  const curve = new THREE.CatmullRomCurve3(path.map(([x, z]) => new THREE.Vector3(x, 0, z)));
  curve.arcLengthDivisions = 800;
  const length = curve.getLength();
  const segments = Math.ceil(length / 0.12);
  let centerline = curve.getSpacedPoints(segments);
  // Round short survey oscillations in the miniature while preserving the termini.
  for (let pass = 0; pass < 4; pass++) {
    centerline = centerline.map((p, i) => i === 0 || i === segments ? p : p.clone().lerp(
      centerline[i - 1]!.clone().lerp(centerline[i + 1]!, 0.5), 0.65));
  }
  const points = centerline.map((point, i) => {
    const tangent = centerline[Math.min(segments, i + 1)]!.clone().sub(centerline[Math.max(0, i - 1)]!);
    const right = new THREE.Vector3(tangent.z, 0, -tangent.x).normalize();
    const shoulderHeight = (side: number) =>
      heightAt(point.x + right.x * ballastHalfWidth * side, point.z + right.z * ballastHalfWidth * side);
    point.y = Math.max(heightAt(point.x, point.z), shoulderHeight(-1), shoulderHeight(1)) + 0.065 * trackScale;
    return { point, right };
  });
  const offsets = [0];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]!.point, b = points[i]!.point;
    offsets.push(offsets[i - 1]! + Math.hypot(b.x - a.x, b.z - a.z));
  }
  const metric = trackScale < 0.05;
  const envelope = (sign: number) => {
    const heights = points.map(frame => sign * frame.point.y);
    for (const direction of [1, -1]) {
      for (let i = direction > 0 ? 1 : segments - 1; i >= 0 && i <= segments; i += direction) {
        const previous = i - direction;
        const run = Math.abs(offsets[i]! - offsets[previous]!);
        heights[i] = Math.min(heights[i]!, heights[previous]! + limit * run);
      }
    }
    return heights;
  };
  const limitGrades = () => {
    const upper = envelope(-1);
    const lower = metric ? envelope(1) : undefined;
    for (let i = 0; i < points.length; i++) {
      // The metric track is a cut-and-fill profile. An elevated-only fit
      // turns narrow ridges in the coarse relief into a long, high embankment.
      points[i]!.point.y = lower ? (lower[i]! - upper[i]!) / 2 : -upper[i]!;
    }
  };
  limitGrades();
  for (let pass = 0; pass < 6; pass++) {
    const heights = points.map(frame => frame.point.y);
    for (let i = 1; i < points.length - 1; i++) {
      const middle = 0.5 * (heights[i - 1]! + heights[i + 1]!);
      const smooth = THREE.MathUtils.lerp(heights[i]!, middle, 0.54);
      points[i]!.point.y = metric ? smooth : Math.max(heights[i]!, smooth);
    }
  }
  limitGrades();
  const fixed = new Map<number, number>();
  for (const crossing of crossings) {
    if (crossing.raised) continue;
    let best = Infinity, nearest = 0;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1]!.point, b = points[i]!.point;
      const dx = b.x - a.x, dz = b.z - a.z, span = dx * dx + dz * dz;
      const t = THREE.MathUtils.clamp(((crossing.x - a.x) * dx + (crossing.z - a.z) * dz) / span, 0, 1);
      const gap = (crossing.x - a.x - t * dx) ** 2 + (crossing.z - a.z - t * dz) ** 2;
      if (gap < best) { best = gap; nearest = i; }
    }
    if (nearest) {
      fixed.set(nearest - 1, crossing.y - railTop);
      fixed.set(nearest, crossing.y - railTop);
    }
  }
  if (fixed.size) {
    const limits = offsets.map(offset => {
      let minimum = -Infinity, maximum = Infinity;
      for (const [index, y] of fixed) {
        const range = Math.abs(offset - offsets[index]!) * limit;
        minimum = Math.max(minimum, y - range);
        maximum = Math.min(maximum, y + range);
      }
      return { minimum, maximum };
    });
    let levels = points.map(({ point }, i) => {
      const { minimum, maximum } = limits[i]!;
      return THREE.MathUtils.clamp(point.y, minimum, maximum);
    });
    for (let pass = 0; pass < 12; pass++) {
      levels = levels.map((y, i) => {
        if (i === 0 || i === segments || fixed.has(i)) return y;
        const left = offsets[i]! - offsets[i - 1]!, right = offsets[i + 1]! - offsets[i]!;
        const mean = THREE.MathUtils.lerp(levels[i - 1]!, levels[i + 1]!, left / (left + right));
        const { minimum, maximum } = limits[i]!;
        return THREE.MathUtils.clamp(THREE.MathUtils.lerp(y, mean, 0.61), minimum, maximum);
      });
    }
    for (const [i, { point }] of points.entries()) point.y = levels[i]!;
    limitGrades();
  }
  return { points, length, step: length / segments };
}

/** Rail-head samples in table coordinates, shared by scene geometry and road crossings. */
function gaugeScale(region: TirolRegion, metresPerTile?: number) {
  return region === "achensee" && metresPerTile ? 1 / (.34 * metresPerTile) : miniatureTrackScale;
}

export function sampleTirolRail(region: TirolRegion, heightAt: HeightAt, crossings: readonly TirolRailCrossing[] = [], metresPerTile?: number): TirolRailSample[] {
  const line = lines[region];
  const scale = gaugeScale(region, metresPerTile);
  return line ? sampleTrack(line.path, heightAt, region === "achensee" ? achenseeRailGrade : 0.12, crossings, scale).points.map(({ point }) =>
    ({ x: point.x, z: point.z, y: point.y + .097 * scale })) : [];
}

/** Grade the ground and lay the rails from the same DEM-derived profile. Re-fitting after a cut
 * or fill would smooth the elevation a second time and bury the train on steeper slopes. */
export function prepareAchenseeRail(heightAt: HeightAt, metresPerTile: number) {
  const scale = gaugeScale("achensee", metresPerTile);
  const track = sampleTrack(lines.achensee!.path, heightAt, achenseeRailGrade, [], scale);
  const samples = track.points.map(({ point }) => ({ x: point.x, z: point.z, y: point.y + .097 * scale }));
  return { track, samples };
}

function samplePose(track: Track, distance: number, target: THREE.Vector3): THREE.Vector3 {
  const sample = THREE.MathUtils.clamp(distance / track.step, 0, track.points.length - 1);
  const index = Math.min(Math.floor(sample), track.points.length - 2);
  return target.copy(track.points[index]!.point).lerp(track.points[index + 1]!.point, sample - index);
}

function passingLoop(track: Track, station: number, scale: number): Track {
  const length = 2 * sidingPoints * scale, steps = 80, step = length / steps;
  const before = new THREE.Vector3(), after = new THREE.Vector3();
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const offset = i * step - length / 2;
    const distance = station + offset;
    const point = samplePose(track, distance, new THREE.Vector3());
    samplePose(track, distance - .1 * scale, before);
    samplePose(track, distance + .1 * scale, after);
    const right = new THREE.Vector3(after.z - before.z, 0, before.x - after.x).normalize();
    point.addScaledVector(right, scale * sidingOffset(offset / scale));
    // Three millimetres' separation prevents coplanar ballast flicker at the points.
    point.y += .001 * scale;
    return { point, right };
  });
  points.forEach((frame, i) => {
    const prev = points[Math.max(0, i - 1)]!.point;
    const next = points[Math.min(steps, i + 1)]!.point;
    frame.right.set(next.z - prev.z, 0, prev.x - next.x).normalize();
  });
  return { points, length, step };
}

function closestDistance(track: Track, [x, z]: TilePoint): number {
  let best = Infinity;
  let distance = 0;
  track.points.forEach(({ point }, i) => {
    const gap = (point.x - x) ** 2 + (point.z - z) ** 2;
    if (gap < best) {
      best = gap;
      distance = i * track.step;
    }
  });
  return distance;
}

function strip(track: Track, section: (frame: TrackPoint) => readonly THREE.Vector3[]): THREE.BufferGeometry {
  const vertices: number[] = [];
  const indices: number[] = [];
  track.points.forEach((frame, i) => {
    const profile = section(frame);
    const size = profile.length;
    for (const { x, y, z } of profile) vertices.push(x, y, z);
    const start = i * size;
    if (i === 0) return;
    for (let j = 0; j < size - 1; j++) {
      const a = start + j - size;
      const b = start + j;
      indices.push(a, b, a + 1, a + 1, b, b + 1);
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  const faces = geometry.toNonIndexed();
  geometry.dispose();
  faces.computeVertexNormals();
  return faces;
}

function addTrack(parent: THREE.Group, track: Track, heightAt: HeightAt, rackEnd: number,
  crossings: readonly TirolRailCrossing[], trackScale: number, rackStart = 0): void {
  const ballastHalfWidth = .39 * trackScale, railHalfGauge = .17 * trackScale;
  const stone = strip(track, ({ point, right }) => {
    const shoulder = (u: number) => {
      const p = point.clone().addScaledVector(right, u);
      p.y = point.y - 0.054 * trackScale;
      return p;
    };
    return [shoulder(-ballastHalfWidth), point.clone().addScaledVector(right, -0.32 * trackScale),
      point.clone().addScaledVector(right, 0.32 * trackScale), shoulder(ballastHalfWidth)];
  });
  const ballast = new THREE.Mesh(stone, material(0x827867));
  ballast.name = "Schotterbett";
  parent.add(ballast);
  const bankSection = ({ point, right }: TrackPoint) => {
    const maximumRunout = trackScale < 0.05 ? 2.5 * trackScale : 0.49;
    const bank = (side: number) => {
      const close = point.clone().addScaledVector(right, side * ballastHalfWidth);
      const rise = Math.max(0, close.y - heightAt(close.x, close.z));
      const p = point.clone().addScaledVector(right,
        side * (ballastHalfWidth + THREE.MathUtils.clamp(rise * 1.8, .17 * trackScale, maximumRunout)));
      p.y = heightAt(p.x, p.z) - .045 * trackScale;
      return p;
    };
    const top = (side: number) => {
      const p = point.clone().addScaledVector(right, side * ballastHalfWidth);
      p.y -= 0.055 * trackScale;
      return p;
    };
    return [bank(-1), top(-1), top(1), bank(1)] as const;
  };
  const bankMesh = new THREE.Mesh(strip(track, bankSection), material(0x69715b));
  bankMesh.name = "Bahndamm";
  parent.add(bankMesh);
  // At a raised terminus the two longitudinal slopes need an end face down to
  // the shoreline terrain. The passing loops terminate within the main ballast.
  if (trackScale < .05 && rackEnd > 0) {
    const face: number[] = [];
    for (const i of [0, track.points.length - 1]) {
      const [toeL, left, edge, toeR] = bankSection(track.points[i]!);
      const footL = left.clone(), footR = edge.clone();
      footL.y = heightAt(left.x, left.z) - .045 * trackScale;
      footR.y = heightAt(edge.x, edge.z) - .045 * trackScale;
      for (const p of [toeL, footL, left, left, footL, edge, edge, footL, footR, edge, footR, toeR]) face.push(p.x, p.y, p.z);
    }
    const end = new THREE.BufferGeometry();
    end.setAttribute("position", new THREE.Float32BufferAttribute(face, 3));
    end.computeVertexNormals();
    parent.add(new THREE.Mesh(end, new THREE.MeshLambertMaterial({ color: 0x69715b, side: THREE.DoubleSide })));
  }
  const steel = material(0xc5b8a0);
  for (const rail of [-railHalfGauge, railHalfGauge]) {
    const geometry = strip(track, ({ point, right }) => {
      const at = (offset: number, y: number) => {
        const p = point.clone().addScaledVector(right, rail + offset * trackScale);
        p.y += y * trackScale;
        return p;
      };
      return [at(-0.023, 0.031), at(-0.023, 0.097), at(0.023, 0.097), at(0.023, 0.031)];
    });
    parent.add(new THREE.Mesh(geometry, steel));
  }
  const sample = new THREE.Object3D();
  const count = Math.floor(track.length / (0.265 * trackScale));
  const ties = new THREE.InstancedMesh(boxGeometry, material(0x544438), count);
  for (let i = 0; i < count; i++) {
    const distance = (i + .5) * track.length / count;
    const { right } = track.points[Math.round(distance / track.step)]!;
    samplePose(track, distance, sample.position).y += .023 * trackScale;
    sample.rotation.y = Math.atan2(-right.z, right.x);
    sample.scale.set(0.6, 0.065, 0.095).multiplyScalar(trackScale);
    sample.updateMatrix();
    ties.setMatrixAt(i, sample.matrix);
  }
  parent.add(ties);
  for (const crossing of crossings) {
    if (crossing.raised) continue;
    const boards = new THREE.Group();
    boards.name = "Fiktiver Bahnübergang";
    boards.rotation.y = Math.atan2(crossing.roadX, crossing.roadZ);
    boards.position.set(crossing.x, crossing.y, crossing.z);
    const span = Math.min(0.35, 0.21 / Math.max(0.62, Math.sin(crossing.angle)));
    for (const side of [-1, 1]) {
      const sign = new THREE.Group();
      sign.name = "Andreaskreuz";
      sign.position.set(side * 0.16, 0, side * (span * 0.5 + 0.09));
      boxes(sign, material(0x9c9b90), [[0, 0.047, 0, 0.008, 0.105, 0.009]]);
      for (const direction of [-1, 1]) {
        const arm = new THREE.Group();
        arm.position.y = 0.103;
        arm.rotation.z = direction * Math.PI / 4;
        boxes(arm, material(0xe4dfc6), [[0, 0, 0, 0.068, 0.011, 0.005]]);
        boxes(arm, material(0xa03c2d), [[-0.026, 0, -0.004, 0.014, 0.012, 0.004],
          [0.026, 0, -0.004, 0.014, 0.012, 0.004]]);
        sign.add(arm);
      }
      boards.add(sign);
    }
    parent.add(boards);
  }
  if (rackEnd > 0) {
    const count = Math.floor((rackEnd - rackStart) / (0.125 * trackScale));
    const rack = new THREE.InstancedMesh(boxGeometry, material(0x966e46), count);
    for (let i = 0; i < count; i++) {
      const distance = rackStart + (i + .5) * (rackEnd - rackStart) / count;
      const { right } = track.points[Math.round(distance / track.step)]!;
      samplePose(track, distance, sample.position);
      sample.position.y += 0.071 * trackScale;
      sample.rotation.y = Math.atan2(-right.z, right.x);
      sample.scale.set(0.12, 0.046, 0.069).multiplyScalar(trackScale);
      sample.updateMatrix();
      rack.setMatrixAt(i, sample.matrix);
    }
    parent.add(rack);
  }
}

function station(
  name: string, distance: number, track: Track, heightAt: HeightAt, steam: boolean, trackScale: number,
): THREE.Group {
  const group = new THREE.Group();
  group.name = name;
  const angleBefore = samplePose(track, distance - 0.32, new THREE.Vector3());
  const angleAfter = samplePose(track, distance + 0.32, new THREE.Vector3());
  const yaw = Math.atan2(angleAfter.x - angleBefore.x, angleAfter.z - angleBefore.z);
  samplePose(track, distance, group.position);
  const side = name === "Jenbach" ? -1 : 1;
  group.scale.setScalar(trackScale);
  const lateral = side * 0.96 * trackScale;
  group.position.x += Math.cos(yaw) * lateral;
  group.position.z -= Math.sin(yaw) * lateral;
  group.position.y = Math.max(group.position.y - 0.08 * trackScale, heightAt(group.position.x, group.position.z));
  group.rotation.y = yaw;
  const platform = material(steam ? 0xbcb39d : 0x99948a);
  const wall = material(steam ? 0xd6bf99 : 0xc7c7b3);
  const canopy = material(steam ? 0x6e493b : 0x4b615d);
  const glazing = material(0x374c4e);
  const body = steam ? 1.06 : 1.38;
  boxes(group, platform, [[0, 0.028, 0, 0.95, 0.16, 3.7]]);
  boxes(group, wall, [[side * 0.18, 0.35, 0, 0.37, 0.59, body]]);
  boxes(group, glazing, [[side * -0.012, 0.38, 0, 0.027, 0.21, body * 0.79]]);
  boxes(group, canopy, [
    [side * 0.09, 0.675, 0, 0.64, 0.11, body + 0.22],
    [side * 0.31, 0.21, -0.91, 0.15, 0.1, 0.38],
  ]);
  return group;
}

function wheels(car: THREE.Group, paint: THREE.Material): void {
  const mesh = new THREE.InstancedMesh(wheelGeometry, paint, 4);
  const transform = new THREE.Object3D();
  let i = 0;
  for (const x of [-0.19, 0.19]) {
    for (const z of [-0.39, 0.39]) {
      transform.position.set(x, 0.104, z);
      transform.updateMatrix();
      mesh.setMatrixAt(i++, transform.matrix);
    }
  }
  car.add(mesh);
}

function addCylinder(
  parent: THREE.Group, mat: THREE.Material, radius: number, length: number,
  y: number, z: number, horizontal = false,
): void {
  const part = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 10), mat);
  part.position.set(0, y, z);
  if (horizontal) part.rotation.x = Math.PI / 2;
  parent.add(part);
}

/** Open Achensee coach. Keep the miniature's coupling length; width and seating height
 * follow the metre gauge (.34 local units per metre). The operator lists a 2.5 m body. */
function openSummerCoach(car: THREE.Group): THREE.Object3D {
  const floor = .247, sill = .49, lintel = .85, side = .416;
  const red = material(0x813e32), oak = material(0xab774c), darkWood = material(0x5f392b);
  const ceiling = material(0xd0ae80), iron = material(0x414641);
  boxes(car, darkWood, [[0, floor - .014, 0, .85, .028, 1.21]]);

  const panels: Box[] = [], frames: Box[] = [], trim: Box[] = [], hardware: Box[] = [];
  for (const x of [-side, side]) {
    panels.push([x, (sill + floor) / 2, 0, .018, sill - floor, 1.19]);
    trim.push([x, sill, 0, .023, .017, 1.20], [x, lintel, 0, .028, .035, 1.21]);
    // Doorposts leave the whole upper half open to the scenery.
    for (const z of [-.588, -.294, 0, .294, .588]) {
      frames.push([x, (lintel + sill) / 2, z, .025, lintel - sill, .023]);
    }
    for (const z of [-.455, -.16, .135, .43]) {
      hardware.push([x + Math.sign(x) * .012, sill - .042, z, .009, .012, .042]);
    }
  }
  for (const z of [-.595, .595]) {
    panels.push([0, (sill + floor) / 2, z, .82, sill - floor, .018]);
    trim.push([0, sill, z, .85, .017, .023], [0, lintel, z, .85, .035, .025]);
  }
  for (const x of [-.19, .19]) {
    frames.push([x, lintel + .022, 0, .024, .028, 1.21]);
  }
  boxes(car, red, panels);
  boxes(car, darkWood, trim);
  boxes(car, oak, frames);
  boxes(car, iron, hardware);
  boxes(car, ceiling, [[0, lintel + .045, 0, .87, .032, 1.25]]);
  boxes(car, material(0x4b4c49), [[0, lintel + .071, 0, .91, .035, 1.28]]);

  const slats: Box[] = [], benchFrames: Box[] = [];
  for (const z of [-.425, -.13, .165, .46]) {
    for (const dz of [-.047, 0, .047]) slats.push([0, floor + .145, z + dz, .725, .018, .043]);
    for (const dy of [.204, .25]) slats.push([0, floor + dy, z - .07, .72, .038, .018]);
    for (const x of [-.27, .27]) {
      benchFrames.push([x, floor + .07, z, .025, .14, .034], [x, floor + .202, z - .078, .023, .13, .018]);
    }
  }
  boxes(car, oak, slats);
  boxes(car, iron, benchFrames);

  const eye = new THREE.Object3D();
  eye.name = "Fensterplatz im Sommerwagen";
  eye.position.set(-.12, floor + .40, .165);
  eye.rotation.set(.045, -1.50, 0, "YXZ");
  car.add(eye);
  return eye;
}

function makeTrain(parent: THREE.Group, steam: boolean): {
  cars: THREE.Group[]; smoke: THREE.InstancedMesh | null; passengerView?: THREE.Object3D;
} {
  const train = new THREE.Group();
  train.name = steam ? "Zahnrad-Dampfzug" : "Rote Zillertalbahn";
  parent.add(train);
  const gray = material(0x262b2b);
  const roof = material(steam ? 0x565651 : 0x6b7774);
  const paint = material(steam ? 0x6a4630 : 0xb91f32);
  const stripe = material(steam ? 0xc7a375 : 0xdcd9c0);
  const window = material(0x263c46);
  const rim = material(steam ? 0x9b3e30 : 0x383c3c);
  const headlight = new THREE.MeshBasicMaterial({ color: 0xffdf9a });
  let smoke: THREE.InstancedMesh | null = null;
  let passengerView: THREE.Object3D | undefined;
  const cars = Array.from({ length: 3 }, (_, i) => {
    const car = new THREE.Group();
    const engine = steam && i === 0;
    car.name = engine ? "Zahnrad-Dampflok" : i === 1 ? "Mittelwagen" : "Personenwagen";
    train.add(car);
    wheels(car, rim);
    boxes(car, engine ? rim : gray, [[0, 0.18, 0, 0.54, 0.115, 1.19]]);
    if (engine) {
      boxes(car, gray, [[0, 0.37, 0.31, 0.46, 0.34, 0.43]]);
      boxes(car, roof, [[0, 0.56, 0.32, 0.53, 0.07, 0.49]]);
      boxes(car, stripe, [[0, 0.393, 0.53, 0.31, 0.13, 0.022]]);
      addCylinder(car, gray, 0.163, 0.65, 0.35, -0.14, true);
      for (const z of [-.34, -.17, .00]) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(.164, .006, 5, 20), roof);
        band.position.set(0, .35, z);
        car.add(band);
      }
      addCylinder(car, gray, 0.057, 0.17, 0.57, -0.36);
      addCylinder(car, gray, 0.072, 0.055, 0.665, -0.36);
      addCylinder(car, stripe, 0.063, 0.10, 0.55, -0.10);
      boxes(car, headlight, [[0, 0.392, -0.475, 0.12, 0.105, 0.04]]);
      smoke = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0),
        new THREE.MeshBasicMaterial({ color: 0xd4d7cd, transparent: true, opacity: 0.63, depthWrite: false }), 5);
      smoke.frustumCulled = false;
      car.add(smoke);
    } else if (steam && i === 2) {
      passengerView = openSummerCoach(car);
    } else {
      boxes(car, paint, [[0, 0.36, 0, 0.52, 0.30, 1.21]]);
      boxes(car, roof, [[0, 0.54, 0, 0.58, 0.09, 1.26]]);
      boxes(car, stripe, [
        [-0.264, 0.287, 0, 0.015, 0.049, 1.13],
        [0.264, 0.287, 0, 0.015, 0.049, 1.13],
      ]);
      const windows: Box[] = [];
      for (const x of [-0.267, 0.267]) {
        for (const z of [-0.42, -0.14, 0.14, 0.42]) windows.push([x, 0.433, z, 0.022, 0.149, 0.196]);
      }
      if (!steam && i !== 1) {
        const end = i === 0 ? -1 : 1;
        windows.push([0, 0.425, end * 0.611, 0.38, 0.157, 0.025]);
        boxes(car, headlight, [[-0.16, 0.285, end * 0.615, 0.07, 0.053, 0.02],
          [0.16, 0.285, end * 0.615, 0.07, 0.053, 0.02]]);
      }
      boxes(car, window, windows);
    }
    // Grab rails and steps sit on the coach sides, below the passenger sightline.
    const rails: Box[] = [], steps: Box[] = [];
    for (const side of [-1, 1]) {
      if (engine) {
        // Cab side glazing and its centre stile, plus the connecting rod outside the wheels.
        boxes(car, window, [[side * .232, .428, .31, .012, .119, .242]]);
        rails.push([side * .241, .43, .32, .012, .14, .014],
          [side * .219, .12, 0, .013, .021, .80], [side * .159, .412, -.15, .012, .012, .49]);
        for (const z of [-.34, -.08, .08]) rails.push([side * .15, .398, z, .018, .036, .012]);
        steps.push([side * .235, .193, .34, .11, .019, .15]);
      } else {
        const sideX = steam && i === 2 ? .422 : .269;
        for (const end of [-1, 1]) {
          rails.push([side * sideX, .351, end * .551, .012, .13, .012]);
          steps.push([side * (sideX - .015), .197, end * .506, .095, .019, .16]);
        }
        // The open summer coach already has timber window posts and slatted benches.
        if (!(steam && i === 2)) {
          rails.push([side * sideX, .433, .001, .016, .157, .015]);
          for (const z of [-.51,.51]) {
            rails.push([side * sideX,.369,z,.012,.197,.012], [side * sideX,.344,z-.027,.013,.012,.024]);
          }
        }
      }
    }
    boxes(car, roof, steps);
    boxes(car, stripe, rails);
    return car;
  });
  return { cars, smoke, passengerView };
}

export function railModel(region: "achensee" | "zillertal"): THREE.Group {
  const group = new THREE.Group();
  const { cars, smoke } = makeTrain(group, region === "achensee");
  if (smoke) smoke.visible = false;
  cars.forEach((car, index) => { car.position.z = (index - 1) * carSpacing; });
  return group;
}

interface Timing {
  readonly start: number;
  readonly duration: number;
  readonly from: number;
  readonly to: number;
}

function makeSchedule(line: RailLine, stops: number[]): Timing[] {
  const visits = [...stops.map((_, i) => i), ...stops.slice(0, -1).map((_, i) => stops.length - 2 - i)];
  const timings: Timing[] = [];
  let clock = 0;
  visits.slice(0, -1).forEach((i, visit) => {
    const from = stops[i]!;
    const to = stops[visits[visit + 1]!]!;
    const dwell = line.stops[i]!.pause;
    timings.push({ start: clock, duration: dwell, from, to: from });
    clock += dwell;
    const duration = Math.abs(to - from) / line.speed;
    timings.push({ start: clock, duration, from, to });
    clock += duration;
  });
  return timings;
}

export function createTirolRail(
  region: TirolRegion, heightAt: HeightAt, crossings: readonly TirolRailCrossing[] = [], metresPerTile?: number,
  alignment?: ReturnType<typeof prepareAchenseeRail>
): TirolRail | null {
  const line = lines[region];
  if (!line) return null;
  const group = new THREE.Group();
  group.name = line.name;
  const steam = region === "achensee";
  const trackScale = gaugeScale(region, metresPerTile);
  const railTop = .097 * trackScale, terminalMargin = (carSpacing + .77) * trackScale;
  const track = alignment?.track ?? sampleTrack(line.path, heightAt, steam ? achenseeRailGrade : 0.12, crossings, trackScale);
  const jenbachMargin = (1.5 * carSpacing + .8) * trackScale;
  const lakeMargin = (shuntLimit + .8) * trackScale;
  const chainage = (km: number) => jenbachMargin + km / 6.760 * (track.length - jenbachMargin - lakeMargin);
  const stops = line.stops.map(stop => typeof stop.position === "number" ? chainage(stop.position)
    : THREE.MathUtils.clamp(closestDistance(track, stop.position), terminalMargin, track.length - terminalMargin));
  addTrack(group, track, heightAt, steam ? chainage(3.634) : 0, crossings, trackScale, steam ? chainage(.176) : 0);
  line.stops.forEach(({ name }, i) => group.add(station(name, stops[i]!, track, heightAt, steam, trackScale)));
  const loops = new Map<string, Track>();
  if (steam) {
    for (const index of [2, 5]) {
      const name = line.stops[index]!.name;
      const loop = passingLoop(track, stops[index]!, trackScale);
      const siding = new THREE.Group();
      siding.name = `Umfahrgleis · ${name}`;
      addTrack(siding, loop, heightAt, 0, [], trackScale);
      group.add(siding);
      loops.set(name, loop);
    }
  }
  const { cars, smoke, passengerView } = makeTrain(group, steam);
  const timings = steam ? [] : makeSchedule(line, stops);
  const lastTiming = timings.at(-1);
  const period = lastTiming ? lastTiming.start + lastTiming.duration : 0;
  const tangent = new THREE.Vector3();
  const behind = new THREE.Vector3();
  const puff = new THREE.Object3D();
  const update = (elapsedSeconds: number, localMinute = 560 + elapsedSeconds / 60) => {
    let center: number;
    if (steam) center = chainage(achenseeRailAt(localMinute).km);
    else {
      const time = THREE.MathUtils.euclideanModulo(elapsedSeconds + line.timeOffset, period);
      const timing = timings.find(part => time < part.start + part.duration)!;
      const fraction = (time - timing.start) / timing.duration;
      center = THREE.MathUtils.lerp(timing.from, timing.to, fraction * fraction * (3 - 2 * fraction));
    }
    const engine = steam ? achenseeMarshallingAt(localMinute) : null;
    const shunt = engine?.operation ? runaroundPose(engine.progress, engine.lakeEnd, carSpacing) : null;
    const loop = shunt?.siding && engine?.operation ? loops.get(engine.operation) : undefined;
    function pose(distance: number, target: THREE.Vector3, onLoop: boolean) {
      const offset = distance - center;
      if (onLoop && loop && Math.abs(offset) <= loop.length / 2) {
        return samplePose(loop, offset + loop.length / 2, target);
      }
      return samplePose(track, distance, target);
    }
    cars.forEach((car, i) => {
      let offset = (i - 1) * carSpacing;
      if (engine) {
        if (i === 0) offset = shunt?.offset ?? coupledOffset(engine.lakeEnd, carSpacing);
        else offset = (i - 1.5) * carSpacing;
      }
      const distance = center + offset * trackScale;
      car.scale.setScalar(trackScale);
      pose(distance, car.position, i === 0);
      car.position.y += railTop;
      const halfWheelbase = 0.67 * trackScale;
      pose(distance - halfWheelbase, behind, i === 0);
      pose(distance + halfWheelbase, tangent, i === 0).sub(behind);
      // The smokebox faces the lake. Running around does not turn the locomotive.
      if (steam && i === 0) tangent.negate();
      car.rotation.set(-Math.atan2(tangent.y, Math.hypot(tangent.x, tangent.z)),
        Math.atan2(tangent.x, tangent.z), 0, "YXZ");
    });
    if (smoke) {
      for (let i = 0; i < smoke.count; i++) {
        const age = THREE.MathUtils.euclideanModulo(elapsedSeconds * 0.9 + i / smoke.count, 1);
        puff.position.set(Math.sin(i * 2.4) * age * 0.11, 0.68 + 0.69 * age, -0.36 + 0.37 * age);
        puff.scale.setScalar((0.07 + 0.15 * age) * Math.min(1, (1 - age) * 5));
        puff.updateMatrix();
        smoke.setMatrixAt(i, puff.matrix);
      }
      smoke.instanceMatrix.needsUpdate = true;
    }
  };
  update(0);
  return { group, update, locomotive: steam ? cars[0] : undefined, passengerView };
}
