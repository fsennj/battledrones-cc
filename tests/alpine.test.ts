import { describe, expect, it } from "vitest";
import { alpineLandmark } from "../src/game/three/alpine";
import { bridgeGeometry } from "../src/game/three/terrain-bridges";
import { createMapWorld, EXPANDED_MAPS, mapById, NEW_BATTLEFIELDS } from "../src/sim/maps";
import { findPath } from "../src/sim/movement";
import { Terrain } from "../src/sim/types";
import { setTerrain } from "../src/sim/world";
import { fieldTactics, mapStats } from "../src/ui/map-preview";
import { confHash } from "../src/versus/pairing";

const rail = "woergl-sidings-expanded";
const river = "inn-bend-expanded";

describe("Alpine Front", () => {
  for (const id of [rail, river]) {
    it(`${id} recommends an opening compatible with each army`, () => {
      expect(fieldTactics(id, ["airwar"])!.join(" ")).not.toMatch(/tank|squad|infantry|armour/i);
      expect(fieldTactics(id, ["infantrywar"])!.join(" ")).not.toMatch(/tank|armour|aircraft/i);
      expect(fieldTactics(id, ["armada"])![0]).toContain("Goliath");
      expect(fieldTactics(id, [])![0]).toContain("tanks");
    });

    it(`${id} gives both sides routes to their resources, flanks and all three uplinks`, () => {
      const w = createMapWorld(id, { objectives: true });
      const def = mapById(id);
      expect(w.mapId).toBe(id);
      expect(w.terrain).toEqual(createMapWorld(id).terrain);
      expect(w.terrain).toEqual(w.terrain.slice().reverse());
      expect(w.objectives.uplinks).toHaveLength(3);
      expect(mapStats(def)).toMatchObject({ scrap: 6, crystal: 2, bridges: id === river ? 1 : 0, fords: id === river ? 2 : 0 });
      for (const side of ["blue", "red"] as const) {
        const truck = [...w.units.values()].find(u => u.kind === "harvester" && u.faction === side)!;
        const reachable = (x: number, y: number) => findPath(w, truck.x, truck.y, x, y, "ground", side) !== null;
        for (const site of w.objectives.uplinks) expect(reachable(site.x, site.y)).toBe(true);
        for (const [x, y] of def.flanks!) {
          expect(side === "blue" ? reachable(x, y) : reachable(w.width - x, w.height - y)).toBe(true);
        }
        for (const resource of [Terrain.Scrap, Terrain.Crystal]) {
          expect(w.terrain.some((tile, i) => {
            const x = i % w.width + 0.5, y = Math.floor(i / w.width) + 0.5;
            return tile === resource && (resource === Terrain.Crystal || Math.hypot(x - truck.x, y - truck.y) < 9) && reachable(x, y);
          })).toBe(true);
        }
      }
    });

    it(`${id} builds one bounded landmark over the terrain without changing it`, () => {
      const w = createMapWorld(id);
      const tiles = w.terrain.slice();
      const { geo, spans } = bridgeGeometry(w, 0x888888, true);
      expect(spans).toHaveLength(id === river ? 1 : 0);
      const landmark = alpineLandmark(id, spans, () => 0)!;
      expect(landmark.boundingBox!.min.x).toBeGreaterThan(0);
      expect(landmark.boundingBox!.max.z).toBeLessThan(w.height);
      expect(landmark.attributes.position!.count / 3).toBeLessThan(16000);
      expect(w.terrain).toEqual(tiles);
      landmark.dispose();
      geo?.dispose();
    });
  }

  it.each([16, 44, 72, null])("allows a convoy across the Inn with just crossing %s open", open => {
    const w = createMapWorld(river);
    for (let y = 0; y < w.height; y++) for (let x = 0; x < w.width; x++) {
      const t = w.terrain[y * w.width + x];
      if ((t === Terrain.Bridge || t === Terrain.Shallows) && (!open || Math.abs(y + 0.5 - open) > 3)) {
        setTerrain(w, x, y, Terrain.Water);
      }
    }
    const route = findPath(w, 19.5, 44.5, 68.5, 43.5, "ground", "blue");
    expect(route !== null).toBe(open !== null);
  });

  it("distinguishes both pages of expanded fields in the phone lobby handshake", () => {
    const code = (mapId: string) => confHash({ mapId, mutators: [], delay: 4, hostSide: "blue", fast: false }, "high", 1, 2);
    const fields = [...EXPANDED_MAPS, ...NEW_BATTLEFIELDS].filter(m => m.players !== 4);
    expect(new Set(fields.map(m => code(m.id))).size).toBe(fields.length);
  });
});
