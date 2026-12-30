// The stored rematch plan: ids this build doesn't know are dropped, not handed to the lobby.
import { afterEach, describe, expect, it, vi } from "vitest";
import { FFA_REMATCH_KEY } from "../src/ffa/feed";
import { takeRematch } from "../src/ffa/lobby";

afterEach(() => vi.unstubAllGlobals());

describe("takeRematch", () => {
  it("keeps the known mutators only, and takes the plan once", () => {
    const store = new Map([[FFA_REMATCH_KEY, JSON.stringify({ code: "ABCD", map: "riverlands", mutators: ["rapidfab", "gone", 7], difficulty: "hard" })]]);
    vi.stubGlobal("sessionStorage", { getItem: (k: string) => store.get(k) ?? null, removeItem: (k: string) => store.delete(k) });
    expect(takeRematch()).toEqual({ code: "ABCD", map: "riverlands", mutators: ["rapidfab"], difficulty: "hard" });
    expect(takeRematch()).toBeNull();
  });

  it("hands over no duplicate, inherited or conflicting mutator", () => {
    const plan = JSON.stringify({ code: "ABCD", map: "riverlands", mutators: ["toString", "airwar", "infantrywar", "airwar"] });
    vi.stubGlobal("sessionStorage", { getItem: () => plan, removeItem() {} });
    expect(takeRematch()?.mutators).toEqual(["airwar"]);
  });

  it("falls back to normal for a difficulty this build doesn't know", () => {
    for (const difficulty of ["toString", ["hard"], 3, null]) {
      const plan = JSON.stringify({ code: "ABCD", map: "riverlands", mutators: [], difficulty });
      vi.stubGlobal("sessionStorage", { getItem: () => plan, removeItem() {} });
      expect(takeRematch()?.difficulty, String(difficulty)).toBe("normal");
    }
  });
});
