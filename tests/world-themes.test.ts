import { afterEach, describe, expect, it, vi } from "vitest";
import { gameMode, loadSettings, matchOptions, saveSettings } from "../src/game/mode";
import { THEMES, WORLDS, currentWorldTheme, selectWorldTheme, themeById, worldMaps } from "../src/game/world-themes";
import { battlefieldLook } from "../src/game/three/stage";
import { PLAYABLE_MAPS } from "../src/sim/maps";
import { BIOMES } from "../src/sim/mapgen";

const defaults = { ...gameMode };
afterEach(() => {
  selectWorldTheme("");
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  Object.assign(gameMode, defaults);
});

describe("World and theme picker", () => {
  it("offers every available battlefield once and keeps the original map order intact", () => {
    const original = worldMaps("original", PLAYABLE_MAPS);
    expect(original.map(c => c.map)).toEqual(PLAYABLE_MAPS);
    expect(original.every(c => !c.theme && !c.recommended)).toBe(true);
    for (const world of ["tiberium", "alert", "generals"] as const) {
      const choices = worldMaps(world, PLAYABLE_MAPS);
      expect(choices.map(c => c.map.id).sort()).toEqual(PLAYABLE_MAPS.map(m => m.id).sort());
      expect(choices.every(c => c.theme?.world === world)).toBe(true);
      const picks = THEMES.filter(t => t.world === world).map(t => t.mapId);
      expect(choices.slice(0, new Set(picks).size).map(c => c.map.id)).toEqual([...new Set(picks)]);
    }
  });

  it("pairs the field with its theme and lets every preset override that pairing", () => {
    const paired = worldMaps("generals", PLAYABLE_MAPS);
    expect(paired.slice(0, 3).map(c => c.theme?.id)).toEqual(["generals", "zero-hour", "aurora"]);
    for (const t of THEMES) {
      const choices = worldMaps(t.world, PLAYABLE_MAPS, t.id);
      expect(choices[0]?.map.id).toBe(t.mapId);
      expect(choices.every(c => c.theme === t)).toBe(true);
    }
  });

  it("keeps unavailable fields out of Last Stand even if the preset recommends one", () => {
    const allowed = PLAYABLE_MAPS.filter(m => m.lastStand !== false);
    const choices = worldMaps("alert", allowed, "ra3");
    expect(choices).toHaveLength(allowed.length);
    expect(choices.every(c => c.map.lastStand !== false && c.theme?.id === "ra3")).toBe(true);
    expect(worldMaps("alert", [], "ra3")).toEqual([]);
  });

  it("covers the PC collection and gives each preset a distinct identity and a playable map", () => {
    expect(THEMES.filter(t => t.edition === "PC").map(t => t.id).sort()).toEqual([
      "dawn", "covert", "sun", "firestorm", "renegade", "wars", "wrath", "twilight",
      "red-alert", "counterstrike", "aftermath", "ra2", "revenge", "ra3", "uprising",
      "generals", "zero-hour"
    ].sort());
    expect(THEMES).toHaveLength(30);
    expect(new Set(THEMES.map(t => t.id)).size).toBe(THEMES.length);
    expect(new Set(THEMES.map(t => t.scene)).size).toBe(THEMES.length);
    expect(new Set(THEMES.map(t => [t.sun, t.sky, t.haze].join("/"))).size).toBe(THEMES.length);
    for (const t of THEMES) {
      expect(WORLDS[t.world]).toBeDefined();
      expect(PLAYABLE_MAPS.some(m => m.id === t.mapId), t.title).toBe(true);
      expect(themeById(t.id)).toBe(t);
    }
  });

  it("applies lighting to every biome without altering the biome defaults or visibility", () => {
    for (const biome of BIOMES) {
      const original = structuredClone(battlefieldLook(biome));
      for (const t of THEMES) {
        const look = battlefieldLook(biome, t);
        expect(look.sun).toBe(t.sun);
        expect(look.sky).toBe(t.sky);
        expect(look.haze).toBe(t.haze);
        expect(look.fog.shroud).not.toBe(original.fog.shroud);
        expect(look.fog.memory).toEqual(original.fog.memory);
        expect(look.hazeK).toBe(original.hazeK);
      }
      expect(battlefieldLook(biome)).toEqual(original);
    }
  });

  it("shares the gallery selection without changing match settings", () => {
    const saved = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => saved.get(key),
      setItem: (key: string, value: string) => saved.set(key, value)
    });
    gameMode.mapId = "frostbite";
    saveSettings();
    const settings = saved.get("battledrones.settings");
    selectWorldTheme("aurora");
    expect(currentWorldTheme()?.id).toBe("aurora");
    expect(saved.get("battledrones.settings")).toBe(settings);
    Object.assign(gameMode, defaults);
    loadSettings();
    expect(gameMode.mapId).toBe("frostbite");
    saved.set("battledrones.world-theme", "unknown");
    expect(currentWorldTheme()).toBeUndefined();
    selectWorldTheme("ra2");
    selectWorldTheme("");
    expect(currentWorldTheme()).toBeUndefined();
  });

  it("keeps local choices when storage is disabled", () => {
    vi.stubGlobal("localStorage", undefined);
    selectWorldTheme("zero-hour");
    expect(currentWorldTheme()?.id).toBe("zero-hour");
    selectWorldTheme("");
    expect(currentWorldTheme()).toBeUndefined();
  });

  it("leaves simulation options identical for every theme", () => {
    vi.stubGlobal("localStorage", undefined);
    vi.spyOn(Math, "random").mockReturnValue(0.27);
    const original = matchOptions();
    for (const t of THEMES) {
      selectWorldTheme(t.id);
      expect(matchOptions()).toEqual(original);
    }
  });
});
