import { describe, expect, it } from "vitest";
import { createMapWorld, EXPANDED_MAPS, mapById, NEW_BATTLEFIELDS } from "../src/sim/maps";
import { findPath } from "../src/sim/movement";
import { sidesOf } from "../src/sim/sides";
import { Terrain } from "../src/sim/types";
import { setTerrain } from "../src/sim/world";
import { LOBBY_PROTO, readLobbyFrame, writeLobbyFrame } from "../src/versus/pairing";

describe("expanded battlefields", () => {
  for (const def of EXPANDED_MAPS) {
    it(`${def.name} quadruples the area and connects every starting position`, () => {
      const classic = mapById(def.id.replace(/-expanded$/, ""));
      const w = createMapWorld(def.id, { objectives: true });
      const old = createMapWorld(classic.id, { objectives: true });
      expect(w.terrain.length).toBe(old.terrain.length * 4);
      expect(w.objectives.uplinks.length).toBeGreaterThan(old.objectives.uplinks.length);
      expect(w.terrain.filter((t) => t === Terrain.Road).length)
        .toBeGreaterThan(old.terrain.filter((t) => t === Terrain.Road).length * 4);
      const starters = [...w.units.values()].filter((u) => u.kind === "engineer");
      expect(starters.map((u) => u.faction)).toEqual(sidesOf(w));
      const home = starters[0]!;
      for (const hq of w.buildings.values()) {
        let nearbyScrap = 0;
        for (let y = hq.ty - 7; y <= hq.ty + 10; y++) for (let x = hq.tx - 7; x <= hq.tx + 10; x++) {
          if (Math.hypot(x - hq.tx - 1, y - hq.ty - 1) <= 9 && w.terrain[y * w.width + x] === Terrain.Scrap) nearbyScrap++;
        }
        expect(nearbyScrap).toBeGreaterThanOrEqual(4);
      }
      for (const enemy of starters.slice(1)) {
        expect(findPath(w, home.x, home.y, enemy.x, enemy.y, "ground", home.faction)).not.toBeNull();
      }
    });
  }

  for (const def of [...EXPANDED_MAPS, ...NEW_BATTLEFIELDS]) {
    if (def.players !== 4) it(`shares ${def.name} over the sound duel protocol`, () => {
      const f = writeLobbyFrame({
        role: "host", proto: LOBBY_PROTO, build: 123, nonce: 1, heard: 0, rxq: 0, ping: 0, echo: 0, hold: 0,
        config: { mapId: def.id, mutators: [], delay: 4, hostSide: "blue", fast: false },
        confHash: 0, pick: null, picked: false, go: false, theirs: null
      });
      expect(readLobbyFrame(f.bits, f.nbits).config?.mapId).toBe(def.id);
    });
  }

  it("Riverlands has a usable northern and southern route even with the central crossing closed", () => {
    const w = createMapWorld("riverlands-expanded");
    const [blue, red] = [...w.units.values()].filter((u) => u.kind === "harvester");
    for (const north of [true, false]) {
      const blocked = createMapWorld(w.mapId);
      for (let y = 0; y < w.height; y++) for (let x = 0; x < w.width; x++) {
        const t = w.terrain[y * w.width + x];
        const open = north ? x + y < 96 : x + y > 128;
        if ((t === Terrain.Bridge || t === Terrain.Shallows) && !open) setTerrain(blocked, x, y, Terrain.Water);
      }
      expect(findPath(blocked, blue!.x, blue!.y, red!.x, red!.y, "ground", "blue")).not.toBeNull();
    }
  });
});
