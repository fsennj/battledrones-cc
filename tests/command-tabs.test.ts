// The ⚔ on the build-bar tabs: a countering defence belongs to the Defences tab, never to Base.
import { describe, expect, it } from "vitest";
import { createWorld, spawnBuilding } from "../src/sim/world";
import type { Controller } from "../src/game/controller";
import type { UnitKind } from "../src/sim/types";
import { CommandUi } from "../src/ui/command";

const TAB_IDS = ["build", "defense", "ground", "infantry", "air"] as const;

/** The ⚔ marker of each tab while `open` is shown with `keys` as its buttons and hornets have been seen. */
function markers(open: (typeof TAB_IDS)[number], keys: string[]): Record<string, boolean> {
  const world = createWorld(40, 40);
  spawnBuilding(world, "hq", "blue", 4, 4);
  spawnBuilding(world, "radar", "blue", 8, 4);
  const buttons = keys.map((key) => ({ dataset: { key }, classList: { toggle() {}, contains: () => false } }));
  const root = {
    querySelectorAll: () => buttons,
    querySelector: (sel: string) => {
      const [, prefix, value] = /data-key(\^?)="([^"]*)"/.exec(sel)!;
      return buttons.find((b) => (prefix ? b.dataset.key.startsWith(value!) : b.dataset.key === value)) ?? null;
    }
  };
  // spectator: nothing is mounted (no DOM here); the tab notes are stood in below
  const ui = new CommandUi({ root: root as unknown as HTMLElement, world, ctrl: {} as Controller, spectator: true, glideTo() {}, tip() {}, offerHint() {} });
  const inner = ui as unknown as {
    intel: { count(k: UnitKind): number };
    tabNotes: Map<string, { idle: unknown; ctr: { hidden: boolean } }>;
    badges(now: number): void;
  };
  inner.intel.count = (k) => (k === "hornet" ? 6 : 0);
  for (const t of TAB_IDS) {
    const tab = { classList: { contains: () => t === open } };
    inner.tabNotes.set(t, { idle: { hidden: true, closest: () => tab }, ctr: { hidden: true, closest: () => tab } as never });
  }
  inner.badges(0);
  return Object.fromEntries(TAB_IDS.map((t) => [t, !inner.tabNotes.get(t)!.ctr.hidden]));
}

describe("build-bar counter markers", () => {
  it("never marks Base for a defence, whichever tab is open", () => {
    expect(markers("defense", ["b:turret", "b:sam-site"]).build).toBe(false);
    expect(markers("build", ["b:fab-plant", "b:radar"]).build).toBe(false);
    expect(markers("ground", ["u:harvester"]).build).toBe(false);
  });

  it("marks the Defences tab while another tab is open", () => {
    expect(markers("build", ["b:fab-plant", "b:radar"]).defense).toBe(true);
    expect(markers("ground", ["u:harvester"]).defense).toBe(true);
    expect(markers("defense", ["b:turret", "b:sam-site"]).defense).toBe(false); // the open tab shows its buttons instead
  });
});
