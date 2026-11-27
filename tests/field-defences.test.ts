import { describe, expect, it } from "vitest";
import { BUILDINGS, TICK_RATE, UNITS } from "../src/sim/balance";
import { createAiState, tickAi } from "../src/sim/ai/commander";
import { inBaseRange } from "../src/sim/economy";
import { createMapWorld, NEW_BATTLEFIELDS } from "../src/sim/maps";
import { findPath } from "../src/sim/movement";
import { step } from "../src/sim/sim";
import { Terrain, type BuildingKind, type World } from "../src/sim/types";
import { createWorld, passable, setTerrain, spawnBuilding, spawnUnit } from "../src/sim/world";
import { decode, encode } from "../src/versus/codec";
import { sanitizeCommand } from "../src/ffa/protocol";

function twoBases() {
  const w = createWorld(30, 30);
  spawnBuilding(w, "hq", "blue", 3, 3);
  spawnBuilding(w, "hq", "red", 23, 23);
  w.factions.blue.scrap = 2500;
  return w;
}

function ticks(w: World, count: number) {
  for (let i = 0; i < count; i++) step(w, []);
}

describe("field defences", () => {
  it.each(["wall", "gate", "flak-tower", "mine"] as BuildingKind[])("constructs a %s through the normal build commands", (kind) => {
    const w = twoBases();
    step(w, [{ type: "startBuilding", faction: "blue", building: kind }]);
    ticks(w, BUILDINGS[kind].buildTime * TICK_RATE);
    expect(w.factions.blue.pending?.ready).toBe(true);
    step(w, [{ type: "placeBuilding", faction: "blue", tx: 8, ty: 4 }]);
    expect([...w.buildings.values()].find((b) => b.tx === 8)?.kind).toBe(kind);
    expect(inBaseRange(w, "blue", 13, 4)).toBe(false);
  });

  it("lets the owner's ground units path through a gate in a wall line", () => {
    const w = twoBases();
    for (let y = 0; y < w.height; y++) setTerrain(w, 14, y, Terrain.Rock);
    for (const y of [13, 14, 15]) setTerrain(w, 14, y, Terrain.Ground);
    spawnBuilding(w, "wall", "blue", 14, 13);
    spawnBuilding(w, "gate", "blue", 14, 14);
    spawnBuilding(w, "wall", "blue", 14, 15);
    expect(findPath(w, 11.5, 14.5, 18.5, 14.5, "ground", "blue")).toContainEqual({ x: 14.5, y: 14.5 });
    expect(findPath(w, 18.5, 14.5, 11.5, 14.5, "ground", "red")).toBeNull();
    expect(passable(w, 14, 14, "air", "red")).toBe(true);
  });

  it.each([["stinger", "attackMove"], ["stinger", "attack"], ["goliath", "attackMove"]] as const)
    ("breaches a blocked pass with a %s and resumes %s", (kind, type) => {
    const w = twoBases();
    for (let y = 0; y < w.height; y++) if (y !== 14) setTerrain(w, 15, y, Terrain.Rock);
    const wall = spawnBuilding(w, "wall", "red", 15, 14);
    const tank = spawnUnit(w, kind, "blue", 6.5, 14.5);
    const HQ = [...w.buildings.values()].find((b) => b.kind === "hq" && b.faction === "red")!;
    const common = { unitIds: [tank.id], faction: "blue" as const };
    step(w, [type === "attack" ? { ...common, type, targetId: HQ.id } : { ...common, type, x: 21.5, y: 14.5 }]);
    ticks(w, 60 * TICK_RATE);
    expect(w.buildings.has(wall.id)).toBe(false);
    expect(tank.x).toBeGreaterThan(18);
  });

  it("drops an unreachable attack when only friendly barriers are reachable", () => {
    const w = twoBases();
    for (let y = 0; y < w.height; y++) if (y !== 14) setTerrain(w, 15, y, Terrain.Rock);
    spawnBuilding(w, "wall", "blue", 15, 14);
    for (let y = 11; y < 17; y++) spawnBuilding(w, "wall", "red", 20, y);
    const tank = spawnUnit(w, "stinger", "blue", 6.5, 14.5);
    const HQ = [...w.buildings.values()].find((b) => b.kind === "hq" && b.faction === "red")!;
    step(w, [{ type: "attack", faction: "blue", unitIds: [tank.id], targetId: HQ.id }]);
    expect(tank.order.type).toBe("idle");
  });

  it("detonates a mine once on a hostile ground unit and spares allies and aircraft", () => {
    const w = twoBases();
    const trap = spawnBuilding(w, "mine", "blue", 12, 12);
    const ally = spawnUnit(w, "harvester", "blue", 12.25, 12.5);
    const aircraft = spawnUnit(w, "scout", "red", 12.5, 12.5);
    ticks(w, 1);
    expect(w.buildings.has(trap.id)).toBe(true);
    const intruder = spawnUnit(w, "harvester", "red", 12.65, 12.5);
    ticks(w, 1);
    expect(w.buildings.has(trap.id)).toBe(false);
    expect(intruder.hp).toBeLessThan(UNITS.harvester.hp);
    expect(ally.hp).toBe(UNITS.harvester.hp);
    expect(aircraft.hp).toBe(UNITS.scout.hp);
    expect(w.fx.filter((fx) => fx.type === "explosion")).toHaveLength(1);
    expect(w.factions.red.stats.buildingsKilled).toBe(0);
  });

  it("uses the flak tower against aircraft only", () => {
    const w = twoBases();
    spawnBuilding(w, "flak-tower", "blue", 12, 12);
    const aircraft = spawnUnit(w, "scout", "red", 14.5, 12.5);
    const vehicle = spawnUnit(w, "harvester", "red", 12.5, 15.5);
    ticks(w, TICK_RATE);
    expect(aircraft.hp).toBeLessThan(UNITS.scout.hp);
    expect(vehicle.hp).toBe(UNITS.harvester.hp);
  });

  it("orders the Engineer to travel to and repair a specific damaged ally", () => {
    const w = twoBases();
    const engineer = spawnUnit(w, "engineer", "blue", 7.5, 7.5);
    const ally = spawnBuilding(w, "wall", "blue", 18, 7);
    ally.hp = 100;
    const command = { type: "fieldRepair", faction: "blue", unitIds: [engineer.id], targetId: ally.id } as const;
    const order = { ...command, unitIds: [...command.unitIds] };
    const wire = encode(order, w);
    expect(decode(wire.bits, wire.nbits, w, "blue")).toEqual(order);
    expect(sanitizeCommand(order, "blue")).toEqual(order);
    step(w, [order]);
    expect(engineer.order).toEqual({ type: "fieldRepair", targetId: ally.id });
    ticks(w, 10 * TICK_RATE);
    expect(ally.hp).toBeGreaterThan(100);
    expect(engineer.x).toBeGreaterThan(15);
  });
});

describe("new battlefields", () => {
  for (const map of NEW_BATTLEFIELDS) {
    it(`${map.name} provides traversable flanking approaches`, () => {
      const w = createMapWorld(map.id);
      const start = [...w.units.values()].find((u) => u.faction === "blue" && u.kind === "harvester")!;
      expect(map.flanks).toHaveLength(4);
      for (const [x, y] of map.flanks!) {
        expect(passable(w, x, y, "ground", "blue")).toBe(true);
        expect(findPath(w, start.x, start.y, x, y, "ground", "blue")).not.toBeNull();
      }
    });
  }

  it("lets ground units reach the opposite bank via each of Crosswind's five crossings alone", () => {
    for (const open of [19, 36, 56, 76, 93]) {
      const w = createMapWorld("crosswind-basin-expanded");
      for (let y = 0; y < w.height; y++) for (let x = 0; x < w.width; x++) {
        const t = w.terrain[y * w.width + x];
        if ((t === Terrain.Bridge || t === Terrain.Shallows) && Math.abs(y + 0.5 - open) > 2) setTerrain(w, x, y, Terrain.Water);
      }
      expect(findPath(w, 20.5, 56.5, 90.5, 56.5, "ground", "blue")).not.toBeNull();
    }
  });

  it("splits an AI assault into a flank and a direct push", () => {
    const map = NEW_BATTLEFIELDS[0]!;
    const w = createMapWorld(map.id);
    for (let i = 0; i < 16; i++) spawnUnit(w, "stinger", "blue", 21.5 + (i % 4) * 0.3, 76 + Math.floor(i / 4) * 0.3);
    w.tick = 1150;
    const ai = createAiState("rush", "hard", 21);
    const orders = tickAi(w, "blue", ai);
    const flank = orders.find((c) => c.type === "attackMove" && map.flanks?.some(([x, y]) => x === c.x && y === c.y));
    expect(flank).toBeDefined();
    expect(ai.flankers?.size).toBeGreaterThan(1);
    expect(orders.some((c) => c.type === "attackMove" && c.unitIds.length > ai.flankers!.size && c !== flank)).toBe(true);
  });
});
