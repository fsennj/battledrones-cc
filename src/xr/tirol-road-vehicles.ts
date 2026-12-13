import * as THREE from "three";
import type { World } from "../sim/types";
import { passable, spawnUnit } from "../sim/world";
import type { TirolRegion } from "./tirol-missions";
import type { RoadEdgeRef } from "./tirol-road-driving";

type Point = { x: number; z: number };
type VehicleKey = "alpen-jeep" | "uebungs-kettenwagen";
type Material = THREE.MeshLambertMaterial;

interface RoadGraph {
  readonly nodes: readonly Point[];
  readonly edges: readonly RoadEdgeRef[];
  readonly anchors: ReadonlyMap<string, number>;
  readonly waterContains?: (x: number, z: number) => boolean;
}

export interface RoadVehicleView {
  key: VehicleKey;
  roadNode: number;
  object: THREE.Object3D;
  radius: number;
  selectionRadius: number;
  label: string;
}

const PAINT = {
  achensee: { jeep: 0x80915d, tracked: 0x728582 },
  inntal: { jeep: 0x608578, tracked: 0x849279 },
  zillertal: { jeep: 0xa98055, tracked: 0x7f8788 },
  reutte: { jeep: 0x76829a, tracked: 0x899075 }
} satisfies Record<TirolRegion, { jeep: number; tracked: number }>;

const paint = (color: number) => new THREE.MeshLambertMaterial({ color });

function block(root: THREE.Group, name: string, mat: Material, size: [number, number, number], at: [number, number, number]) {
  const part = new THREE.Mesh(new THREE.BoxGeometry(...size), mat);
  part.name = name;
  part.position.set(...at);
  root.add(part);
  return part;
}

function disk(root: THREE.Group, name: string, mat: Material, size: [number, number], at: [number, number, number], axle: "x" | "z") {
  const [radius, width] = size;
  const part = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 12), mat);
  part.name = name;
  part.position.set(...at);
  if (axle === "x") part.rotation.z = Math.PI / 2;
  else part.rotation.x = Math.PI / 2;
  root.add(part);
}

type DetailBlock = readonly [x: number, y: number, z: number, width: number, height: number, depth: number, pitch?: number, roll?: number];
const detailCube = new THREE.BoxGeometry(1, 1, 1);

function fittings(root: THREE.Group, name: string, material: Material, parts: DetailBlock[]): void {
  const mesh = new THREE.InstancedMesh(detailCube, material, parts.length);
  const transform = new THREE.Object3D();
  for (const [index, [x, y, z, width, height, depth, pitch = 0, roll = 0]] of parts.entries()) {
    transform.position.set(x, y, z);
    transform.scale.set(width, height, depth);
    transform.rotation.set(pitch, 0, roll);
    transform.updateMatrix();
    mesh.setMatrixAt(index, transform.matrix);
  }
  mesh.name = name;
  root.add(mesh);
}

export function createTirolJeep(region: TirolRegion = "achensee"): THREE.Group {
  const root = new THREE.Group();
  root.name = "Alpen-Jeep";
  const body = paint(PAINT[region].jeep), graphite = paint(0x273233), tire = paint(0x242929);
  const seat = paint(0x664a39), glass = paint(0x8bc5cc), light = paint(0xffdf9d), steel = paint(0x828b82);
  const badge = paint(0xe3ae62);
  block(root, "Chassis", graphite, [0.45, 0.094, 0.93], [0, 0.15, 0]);
  block(root, "Offene Karosserie", body, [0.51, 0.137, 0.91], [0, 0.221, 0]);
  block(root, "Motorhaube", body, [0.45, 0.105, 0.36], [0, 0.342, -0.282]);
  block(root, "Kühlergrill", graphite, [0.25, 0.107, 0.025], [0, 0.338, -0.467]);
  block(root, "Stoßfänger", steel, [0.58, 0.054, 0.042], [0, 0.202, -0.501]);
  block(root, "Heckträger", graphite, [0.50, 0.046, 0.057], [0, 0.218, 0.467]);
  block(root, "Windschutzscheibenrahmen", graphite, [0.44, 0.157, 0.028], [0, 0.429, -0.068]);
  for (const side of [-1, 1]) {
    block(root, "Windschutzscheibe", glass, [0.184, 0.111, 0.016], [side * 0.104, 0.43, -0.085]);
    block(root, "Freier Kabinensitz", seat, [0.166, 0.033, 0.156], [side * 0.12, 0.31, 0.095]);
    block(root, "Sitzlehne", seat, [0.168, 0.122, 0.043], [side * 0.12, 0.366, 0.18]);
    block(root, "Seitenschweller", body, [0.041, 0.073, 0.47], [side * 0.259, 0.254, 0.159]);
    block(root, "Überrollbügel · Stütze", graphite, [0.024, 0.23, 0.024], [side * 0.227, 0.407, 0.285]);
    disk(root, "Scheinwerfer", light, [0.056, 0.024], [side * 0.176, 0.34, -0.465], "z");
    for (const axle of [-0.326, 0.324]) {
      disk(root, "Geländereifen", tire, [0.128, 0.106], [side * 0.28, 0.128, axle], "x");
      disk(root, "Radnabe", steel, [0.059, 0.016], [side * 0.339, 0.128, axle], "x");
      block(root, "Kotflügel", body, [0.172, 0.037, 0.272], [side * 0.252, 0.304, axle]);
    }
  }
  block(root, "Überrollbügel · Querstrebe", graphite, [0.48, 0.026, 0.025], [0, 0.523, 0.285]);
  block(root, "Lose Ausrüstung", badge, [0.11, 0.11, 0.13], [-0.17, 0.344, 0.357]);
  disk(root, "Ersatzrad", tire, [0.121, 0.076], [0.038, 0.321, 0.52], "z");
  disk(root, "Ersatzradnabe", steel, [0.059, 0.014], [0.038, 0.321, 0.564], "z");
  const tread: DetailBlock[] = [], lugs: DetailBlock[] = [], fittingsSteel: DetailBlock[] = [], trim: DetailBlock[] = [];
  for (const side of [-1, 1]) {
    for (const axle of [-.326, .324]) {
      // Alternate shoulders around each tyre, leaving the previous contact radius at ground level.
      for (let i = 0; i < 20; i++) {
        const a = i * Math.PI / 10;
        tread.push([side * (.279 + (i % 2 ? .013 : -.013)), .128 + .125 * Math.cos(a),
          axle + .125 * Math.sin(a), .066, .005, .027, a]);
      }
      for (let i = 0; i < 5; i++) {
        const a = i * 2 * Math.PI / 5;
        lugs.push([side * .349, .128 + Math.cos(a) * .038, axle + Math.sin(a) * .038, .008, .012, .012]);
      }
    }
    fittingsSteel.push([side * .235, .422, -.065, .012, .095, .012, 0, -side * .45],
      [side * .257, .465, -.065, .048, .036, .013],
      [side * .265, .264, .088, .012, .012, .071],
      [side * .206, .364, -.31, .012, .049, .025]);
    trim.push([side * .102, .409, -.097, .117, .009, .009, 0, side * .18],
      [side * .258, .271, .34, .015, .016, .12]);
  }
  for (let i = -3; i <= 3; i++) trim.push([i * .029, .338, -.482, .009, .08, .008]);
  fittings(root, "Profilblöcke der Geländereifen", graphite, tread);
  fittings(root, "Radmuttern", steel, lugs);
  fittings(root, "Außenspiegel, Haubenverschlüsse und Griffe", steel, fittingsSteel);
  fittings(root, "Scheibenwischer, Halteschienen und Kühlerlamellen", graphite, trim);
  fittings(root, "Heckleuchten", paint(0x9b3d31), [-1, 1].map(s => [s * .203, .261, .46, .044, .026, .012]));
  return root;
}

function outline(points: readonly (readonly [number, number])[]): THREE.Shape {
  return new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
}

export function createTirolTrackedVehicle(region: TirolRegion = "achensee"): THREE.Group {
  const root = new THREE.Group();
  root.name = "Übungs-Kettenwagen";
  const armor = paint(PAINT[region].tracked), armorDark = paint(0x495c58), rubber = paint(0x202b2c);
  const steel = paint(0x74817c), optics = paint(0x82b9c5), amber = paint(0xe8b85f);
  const tread = outline([[-0.53, 0.067], [-0.466, 0], [0.471, 0], [0.544, 0.069], [0.529, 0.179],
    [0.457, 0.236], [-0.44, 0.236], [-0.527, 0.174]]);
  for (const side of [-1, 1]) {
    const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(tread, { depth: 0.145, bevelEnabled: false }), rubber);
    mesh.name = "Umlaufende Kette";
    mesh.rotation.y = -Math.PI / 2;
    mesh.position.x = side * 0.277 + 0.0725;
    root.add(mesh);
    for (const z of [-0.363, -0.18, 0, 0.18, 0.363]) {
      disk(root, "Laufrad", steel, [0.067, 0.025], [side * 0.351, 0.111, z], "x");
    }
    for (const z of [-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36]) {
      block(root, "Kettenglied", armorDark, [0.143, 0.014, 0.035], [side * 0.277, 0.238, z]);
    }
  }
  const silhouette = outline([[-0.285, 0.39], [-0.224, 0.522], [0.224, 0.522], [0.285, 0.39],
    [0.285, -0.42], [0.218, -0.50], [-0.218, -0.50], [-0.285, -0.42]]);
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(silhouette, { depth: 0.138, bevelEnabled: false }), armor);
  hull.name = "Kantige Panzerwanne";
  hull.rotation.x = -Math.PI / 2;
  hull.position.y = 0.172;
  root.add(hull);
  const cab = new THREE.Mesh(new THREE.CylinderGeometry(0.191, 0.264, 0.153, 8), armorDark);
  cab.name = "Geschlossene Übungskasematte";
  cab.position.set(0, 0.378, 0.047);
  cab.rotation.y = Math.PI / 8;
  root.add(cab);
  block(root, "Gepanzerte Sehschlitze", optics, [0.182, 0.043, 0.026], [0, 0.383, -0.151]);
  block(root, "Übungsmarkierung", amber, [0.185, 0.017, 0.076], [0, 0.318, -0.383]);
  block(root, "Oberluke", armor, [0.165, 0.028, 0.123], [0.019, 0.462, 0.075]);
  block(root, "Heckgitter", armorDark, [0.32, 0.024, 0.128], [0, 0.318, 0.373]);
  for (const x of [-0.2, 0.2]) {
    block(root, "Scheinwerfer", amber, [0.048, 0.042, 0.023], [x, 0.267, -0.513]);
  }
  const pads: DetailBlock[] = [], service: DetailBlock[] = [], handrails: DetailBlock[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 20; i++) {
      const z = -.425 + i * .045;
      pads.push([side * .277, .009, z, .144, .014, .031]);
      pads.push([side * .35, .11, z, .008, .045, .012]);
    }
    for (const z of [-.363, -.18, 0, .18, .363]) {
      for (let i = 0; i < 5; i++) {
        const a = i * 2 * Math.PI / 5;
        service.push([side * .366, .111 + Math.cos(a) * .041, z + Math.sin(a) * .041, .012, .012, .012]);
      }
    }
    for (const z of [-.21, .18]) {
      handrails.push([side * .248, .328, z, .017, .015, .092]);
      for (const dz of [-.038, .038]) handrails.push([side * .248, .317, z + dz, .013, .025, .012]);
    }
  }
  for (let i = -4; i <= 4; i++) service.push([i * .031, .333, .373, .009, .006, .113]);
  fittings(root, "Gummipolster und Kettenbolzen", armorDark, pads);
  fittings(root, "Schraubkränze und Wartungsgitter", steel, service);
  fittings(root, "Haltebügel der Seitenplattformen", steel, handrails);
  fittings(root, "Verzurrter Werkzeugkasten", armorDark, [[-.17, .336, .27, .095, .048, .13]]);
  fittings(root, "Kastenscharniere und Zurrbänder", steel, [-.032,.032].map(z => [-.17,.361,.27+z,.1,.006,.012]));
  return root;
}

const SPAWN_SPECS = [
  { key: "alpen-jeep", anchor: "road-jeep-start", label: "Alpen-Jeep", model: createTirolJeep,
    scale: 0.0961, radius: 0.12, selectionRadius: 0.13 },
  { key: "uebungs-kettenwagen", anchor: "road-tracked-start", label: "Übungs-Kettenwagen", model: createTirolTrackedVehicle,
    scale: 0.149, radius: 0.15, selectionRadius: 0.17 }
] as const;

const registered = new WeakMap<World, ReadonlyMap<number, RoadVehicleView>>();
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z);
const facing = (a: Point, b: Point) => Math.atan2(b.x - a.x, a.z - b.z);

interface RoadVehicleStart {
  id: number;
  point: Point;
  heading: number;
  degree: number;
}

export function planTirolRoadVehicleStarts(world: World, graph: RoadGraph, metresPerTile?: number):
  readonly [RoadVehicleStart, RoadVehicleStart] | undefined {
  const neighbors: number[][] = graph.nodes.map(() => []);
  for (const [a, b, underground] of graph.edges) {
    if (underground) continue;
    neighbors[a]?.push(b);
    neighbors[b]?.push(a);
  }
  const occupied = [...world.units.values()].map(unit => ({ x: unit.x, z: unit.y }));
  const occupiedGap = metresPerTile ? 12 / metresPerTile : 1.52;
  const minimumPairGap = metresPerTile ? 16 / metresPerTile : 1.05;
  const maximumPairGap = metresPerTile ? Infinity : 2.25;
  const reach = new Set<number>();
  const demo = graph.anchors.get("road-demo-target");
  if (metresPerTile && demo !== undefined && neighbors[demo]?.length) {
    const connected = [demo];
    reach.add(demo);
    for (const node of connected) {
      for (const next of neighbors[node]!) {
        if (reach.has(next)) continue;
        reach.add(next);
        connected.push(next);
      }
    }
  }
  const candidates = graph.nodes.flatMap((point, id) => {
    const linked = neighbors[id]!.flatMap(index => graph.nodes[index] ? [graph.nodes[index]!] : []);
    const dry = graph.waterContains ? !graph.waterContains(point.x, point.z)
      : passable(world, Math.floor(point.x), Math.floor(point.z), "ground");
    if (!linked.length || (reach.size && !reach.has(id)) || !dry ||
      occupied.some(other => distance(other, point) < occupiedGap)) return [];
    return [{ id, point, heading: facing(point, linked[0]!), degree: linked.length }];
  });
  const anchor = (key: string) => candidates.find(candidate => candidate.id === graph.anchors.get(key));
  const preferredA = anchor(SPAWN_SPECS[0].anchor), preferredB = anchor(SPAWN_SPECS[1].anchor);
  const parkNear = (a: RoadVehicleStart, b: RoadVehicleStart) => {
    const separation = distance(a.point, b.point);
    return separation >= minimumPairGap && separation <= maximumPairGap;
  };
  let chosen: readonly [RoadVehicleStart, RoadVehicleStart] | undefined;
  if (preferredA && preferredB && parkNear(preferredA, preferredB)) chosen = [preferredA, preferredB];
  else {
    const center = preferredA?.point ?? preferredB?.point ?? (metresPerTile && demo !== undefined ? graph.nodes[demo] : undefined)
      ?? { x: world.width / 2, z: world.height / 2 };
    const near = candidates.sort((a, b) => distance(a.point, center) - distance(b.point, center)).slice(0, 64);
    const preferredGap = metresPerTile ? 24 / metresPerTile : 1.22;
    let best = Infinity;
    for (const a of near) {
      for (const b of near) {
        if (!parkNear(a, b)) continue;
        const midpoint = { x: (a.point.x + b.point.x) / 2, z: (a.point.z + b.point.z) / 2 };
        const score = distance(midpoint, center) + 2 * Math.abs(distance(a.point, b.point) - preferredGap) - 0.5 * Math.max(a.degree, b.degree);
        if (score < best) { best = score; chosen = [a, b]; }
      }
    }
  }
  return chosen;
}

export function registerTirolRoadVehicles(world: World, graph: RoadGraph, region: TirolRegion = "achensee",
  metresPerTile?: number, allowSingle = false): ReadonlyMap<number, RoadVehicleView> {
  const existing = registered.get(world);
  if (existing) return existing;
  let chosen: readonly RoadVehicleStart[] | undefined = planTirolRoadVehicleStarts(world, graph, metresPerTile);
  if (!chosen && allowSingle) {
    const id = graph.anchors.get("road-jeep-start");
    const segment = graph.edges.find(([a, b, underground]) => !underground && (a === id || b === id));
    if (id !== undefined && segment) {
      const point = graph.nodes[id]!, neighbor = graph.nodes[segment[0] === id ? segment[1] : segment[0]]!;
      chosen = [{ id, point, heading: facing(point, neighbor), degree: 1 }];
    }
  }
  const vehicles = new Map<number, RoadVehicleView>();
  if (!chosen) return vehicles;
  for (const [index, { id, point, heading }] of chosen.entries()) {
    const spec = SPAWN_SPECS[index]!;
    const unit = spawnUnit(world, "harvester", "blue", point.x, point.z);
    unit.facing = unit.aim = heading;
    const object = spec.model(region);
    object.scale.setScalar(spec.scale);
    vehicles.set(unit.id, { key: spec.key, roadNode: id, object,
      label: spec.label, radius: spec.radius, selectionRadius: spec.selectionRadius });
  }
  registered.set(world, vehicles);
  return vehicles;
}
