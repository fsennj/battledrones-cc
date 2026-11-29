import { describe, expect, it } from "vitest";
import { createMapWorld, PLAYABLE_MAPS } from "../src/sim/maps";
import { bridgeGeometry } from "../src/game/three/terrain-bridges";

describe("bridge models", () => {
  it("has only finite vertices on every built-in map", () => {
    for (const def of PLAYABLE_MAPS) {
      const { geo } = bridgeGeometry(createMapWorld(def.id), 0x8a7a64, false);
      if (!geo) continue;
      expect((geo.getAttribute("position").array as Float32Array).every(Number.isFinite), def.id).toBe(true);
    }
  });
});
