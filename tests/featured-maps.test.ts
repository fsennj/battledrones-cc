import { expect, it } from "vitest";
import { FEATURED_MAPS } from "../src/game/featured-maps";
import { mapById } from "../src/sim/maps";
import { Terrain } from "../src/sim/types";

it("links each featured battlefield to a distinct named skirmish layout", () => {
  const fields = FEATURED_MAPS.map(({id, name}) => {
    const map = mapById(id);
    expect(map.id).toBe(id);
    expect(map.name).toBe(name);
    expect(map.random?.terrain.length).toBe(map.size ** 2);
    if (map.random?.layout === "lake") {
      const mid = map.size / 2;
      const deck = map.random.terrain.some((tile, i) => tile === Terrain.Bridge &&
        Math.hypot(i % map.size - mid, Math.floor(i / map.size) - mid) < 8);
      expect(deck).toBe(true);
    }
    return map.random?.layout;
  });
  expect(fields).toEqual(["lake", "twin-rivers", "canyon"]);
});
