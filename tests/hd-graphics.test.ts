import { describe, expect, it, vi } from "vitest";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { hdPixelRatio } from "../src/game/three/stage";
import { graphicsLimits, graphicsQuality, selectGraphics } from "../src/game/graphics";
import { weatherFor } from "../src/game/three/weather";
import { themeById } from "../src/game/world-themes";
import { loadGlbModels } from "../src/game/three/glb-models";
import { buildingDef, invalidateGlb, unitDef } from "../src/game/three/models";

const fs: { readFileSync(path: URL): Uint8Array } = await import(/* @vite-ignore */ ["node", "fs"].join(":"));

describe("HD rendering", () => {
  it("uses a 4K budget and finer desktop shadows, respecting phone and renderer limits", () => {
    expect(graphicsLimits("ultra", 1920, 1080, 1, false, false, 8192))
      .toMatchObject({ ratio: 2, shadowSize: 4096, sky: true, shadows: true });
    expect(graphicsLimits("ultra", 3840, 2160, 2, false, false, 4096).ratio).toBe(1);
    expect(graphicsLimits("ultra", 4000, 360, 1, false, false, 4096).ratio).toBe(1.024);
    const phone = graphicsLimits("ultra", 1080, 1920, 3, false, true, 8192);
    expect(phone.shadowSize).toBe(2048);
    expect(phone.ratio ** 2 * 1080 * 1920).toBeLessThanOrEqual(2560 * 1440);
    for (const mode of ["auto", "hd", "ultra"] as const) {
      expect(graphicsLimits(mode, 1920, 1080, 2, true, false, 8192))
        .toMatchObject({ ratio: 1, shadows: false, sky: false });
    }
  });

  it("picks weather by terrain and world without changing a map's biome", () => {
    expect(weatherFor("arctic", themeById("covert"))).toBe("snow");
    expect(weatherFor("volcanic", themeById("firestorm"))).toBe("embers");
    expect(weatherFor("temperate", themeById("dawn"))).toBe("pollen");
    expect(weatherFor("temperate", themeById("zero-hour"))).toBe("dust");
    expect(weatherFor("tropical")).toBe("mist");
  });

  it("respects linked quality until the player changes it and preserves other link settings", () => {
    const replaceState = vi.fn();
    const setItem = vi.fn();
    try {
      vi.stubGlobal("location", new URL("https://example.test/?graphics=hd&map=ashlands#play"));
      vi.stubGlobal("localStorage", { getItem: () => "auto", setItem });
      vi.stubGlobal("history", { replaceState, state: null });
      expect(graphicsQuality()).toBe("hd");
      selectGraphics("ultra");
      expect(graphicsQuality()).toBe("ultra");
      expect(setItem).toHaveBeenCalledWith("battledrones.graphics", "ultra");
      expect(replaceState.mock.calls[0]?.[2].href).toBe("https://example.test/?map=ashlands#play");
    } finally {
      vi.unstubAllGlobals();
    }
  });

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
