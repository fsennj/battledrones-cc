import { describe, expect, it, vi } from "vitest";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { hdPixelRatio } from "../src/game/three/stage";
import { loadGlbModels } from "../src/game/three/glb-models";
import { buildingDef, invalidateGlb, unitDef } from "../src/game/three/models";

const fs: { readFileSync(path: URL): Uint8Array } = await import(/* @vite-ignore */ ["node", "fs"].join(":"));

describe("HD rendering", () => {
  it("supersamples a desktop and caps high-density and large displays", () => {
    expect(hdPixelRatio(1920, 1080, 1)).toBe(1.5);
    expect(hdPixelRatio(412, 850, 3)).toBe(2);
    expect(hdPixelRatio(2560, 1440, 2)).toBe(1.5);
    expect(hdPixelRatio(3840, 2160, 2)).toBe(1);
  });

  it.each(["stinger", "mastodon", "hq", "fab-plant", "harvester"] as const)("loads just the visible %s and keeps team colours and pivots", async kind => {
    const model = (team: "blue" | "red") => kind === "hq" || kind === "fab-plant"
      ? buildingDef(kind, team) : unitDef(kind, team);
    const fallback = model("blue");
    const file = fs.readFileSync(new URL(`../public/assets/models/${kind}.glb`, import.meta.url));
    const loader = new GLTFLoader();
    const fetch = vi.spyOn(GLTFLoader.prototype, "loadAsync").mockImplementation(() =>
      loader.parseAsync(new Uint8Array(file).buffer, ""));
    try {
      await loadGlbModels(invalidateGlb, "./", kind);
      expect(fetch).toHaveBeenCalledTimes(1);
      expect(fetch.mock.calls[0]![0].split("?")[0]).toBe(`./assets/models/${kind}.glb`);
    } finally {
      fetch.mockRestore();
    }
    const blue = model("blue");
    const red = model("red");
    expect(blue.hull).not.toBe(fallback.hull);
    expect(blue.hull.attributes.position!.count).toBe(red.hull.attributes.position!.count);
    const paint = blue.hull.attributes.color!.array;
    expect(paint.some((c, i) => c !== red.hull.attributes.color!.array[i])).toBe(true);
    if (kind === "hq" || kind === "fab-plant" || kind === "harvester") return;
    const turret = blue.turret!.boundingBox!;
    expect(turret.min.y + blue.mount[1]).toBeCloseTo(blue.mount[1], 1);
    expect(turret.min.z).toBeCloseTo(blue.muzzle[2], 2);
    expect(blue.mount).toEqual(fallback.mount);
  });
});
