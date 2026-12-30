// The stored Last Stand records: only numbers come back out of the browser's storage.
import { afterEach, describe, expect, it, vi } from "vitest";
import { loadBest } from "../src/game/survival";

afterEach(() => vi.unstubAllGlobals());

const stored = (value: unknown) => vi.stubGlobal("localStorage", { getItem: () => JSON.stringify(value), setItem() {} });

describe("loadBest", () => {
  it("returns a stored record", () => {
    stored({ "riverlands:normal": { best: 7, kills: 40, runs: 3 } });
    expect(loadBest("riverlands", "normal")).toEqual({ best: 7, kills: 40, runs: 3 });
  });

  it("ignores an entry without a number, and never passes text on", () => {
    stored({ "riverlands:normal": { best: "<b>", kills: 1, runs: 1 }, "frostbite:normal": null });
    expect(loadBest("riverlands", "normal")).toBeNull();
    expect(loadBest("frostbite", "normal")).toBeNull();
    stored({ "riverlands:normal": { best: 2, kills: "<img src=x>" } });
    expect(loadBest("riverlands", "normal")).toEqual({ best: 2, kills: 0, runs: 0 });
  });

  it("takes no negative number", () => {
    stored({ "riverlands:normal": { best: -1, kills: 1, runs: 1 }, "frostbite:normal": { best: 2, kills: -5, runs: -1 } });
    expect(loadBest("riverlands", "normal")).toBeNull();
    expect(loadBest("frostbite", "normal")).toEqual({ best: 2, kills: 0, runs: 0 });
  });
});
