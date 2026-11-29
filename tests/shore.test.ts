import { describe, expect, it } from "vitest";
import { shoreDistance } from "../src/game/three/shore";

describe("curved shore", () => {
  // a staircase, a one-tile river and a lone pond: the hardest cases for a smoothed outline
  const wet = (x: number, y: number) => x > y + 2 || y === 12 || (x === 3 && y === 8);

  it("never moves a tile centre to the other side", () => {
    for (let y = 0; y < 18; y++)
      for (let x = 0; x < 18; x++)
        expect(shoreDistance(x + 0.5, y + 0.5, wet) > 0, `tile ${x},${y}`).toBe(wet(x, y));
  });
});
