import { describe, expect, it } from "vitest";
import { BUILDINGS } from "../src/sim/balance";
import { MAPS, createMapWorld } from "../src/sim/maps";
import type { Faction, World } from "../src/sim/types";
import { hqOf } from "../src/sim/world";
import { buildingFrame, detailScale, fitCamera, openingScale, startBox, wheelFactor, type Box } from "../src/game/framing";
import { CameraRig } from "../src/game/three/camera";

const DESKTOP_AREA: Box = { x0: 56, y0: 52, x1: 1136, y1: 792 };
const PHONE_AREA: Box = { x0: 56, y0: 128, x1: 404, y1: 728 };

interface ViewportSetup {
  label: string;
  width: number;
  height: number;
  area: Box;
}

const VIEWPORTS: readonly ViewportSetup[] = [
  { label: "desktop 1080x740", width: 1366, height: 800, area: DESKTOP_AREA },
  { label: "phone 348x600", width: 412, height: 850, area: PHONE_AREA }
];

function expectInsideArea(p: { x: number; y: number; behind: boolean }, area: Box): void {
  expect(p.behind).toBe(false);
  expect(p.x).toBeGreaterThanOrEqual(area.x0 - 1e-6);
  expect(p.x).toBeLessThanOrEqual(area.x1 + 1e-6);
  expect(p.y).toBeGreaterThanOrEqual(area.y0 - 1e-6);
  expect(p.y).toBeLessThanOrEqual(area.y1 + 1e-6);
}

function firstSquadUnit(w: World, faction: Faction) {
  const units = [...w.units.values()].filter((u) => u.faction === faction);
  return units.find((u) => u.kind === "trooper") ?? units.find((u) => u.kind === "condor") ?? units[0];
}

/** fitCamera with the openingScale cap must keep the whole startBox, HQ and first squad on screen. */
function expectStartFits(def: (typeof MAPS)[number], faction: "blue" | "red", setup: ViewportSetup): void {
  const w = createMapWorld(def.id);
  const box = startBox(w, faction);
  expect(box).not.toBeNull();
  const start = box!;
  const cap = openingScale(setup.area);
  expect(Number.isFinite(cap)).toBe(true);
  expect(cap).toBeGreaterThan(0);

  const rig = new CameraRig();
  rig.bounds = { x0: -4, y0: -4, x1: w.width + 4, y1: w.height + 4 };
  rig.setViewport(setup.width, setup.height);
  expect(fitCamera(rig, start, setup.area, cap)).toBe(true);

  expect(rig.zoom).toBeLessThanOrEqual(cap);
  expect(rig.zoom).toBeGreaterThanOrEqual(8);
  for (const px of [start.x0, start.x1])
    for (const py of [start.y0, start.y1]) expectInsideArea(rig.project(px, py), setup.area);
  // the start stays centred in the play area
  const centre = rig.project((start.x0 + start.x1) / 2, (start.y0 + start.y1) / 2);
  expect(Math.abs(centre.x - (setup.area.x0 + setup.area.x1) / 2)).toBeLessThan(2);
  expect(Math.abs(centre.y - (setup.area.y0 + setup.area.y1) / 2)).toBeLessThan(2);

  // the HQ footprint and the first squad (with a tile of room round it) are visible
  const hq = hqOf(w, faction)!;
  const size = BUILDINGS.hq.size;
  for (const px of [hq.tx, hq.tx + size])
    for (const py of [hq.ty, hq.ty + size]) expectInsideArea(rig.project(px, py), setup.area);

  const squad = firstSquadUnit(w, faction);
  expect(squad).toBeDefined();
  const s = squad!;
  for (const px of [s.x - 1, s.x + 1])
    for (const py of [s.y - 1, s.y + 1]) expectInsideArea(rig.project(px, py), setup.area);
}

describe("inspection camera", () => {
  it("keeps the gantry mast and front corners in the visible area", () => {
    for (const [width, height, area] of [[1366, 800, DESKTOP_AREA], [412, 850, PHONE_AREA]] as const) {
      const rig = new CameraRig();
      rig.setViewport(width, height);
      const frame = buildingFrame(area, true);
      rig.zoomAround(frame.zoom, (area.x0 + area.x1) / 2, frame.y, {x: 20, y: 20});
      expect(rig.project(18.71, 20, 4.59).y).toBeGreaterThan(area.y0);
      expect(rig.project(21.5, 21.5, 0).y).toBeLessThan(area.y1);
    }
  });

  it("holds the selected base through the transition from overview against the camera bounds", () => {
    const rig = new CameraRig();
    rig.bounds = { x0: -2, y0: -2, x1: 130, y1: 130 };
    rig.setViewport(844, 390);
    const area = { x0: 56, y0: 52, x1: 650, y1: 382 };
    fitCamera(rig, rig.bounds, area, openingScale(area));
    const hq = { x: 112.5, y: 32.5 };
    for (const z of [rig.zoom, 6, 12, 36, detailScale(area)]) rig.zoomAround(z, 353, 217, hq);
    const at = rig.project(hq.x, hq.y);
    expect(at.x).toBeCloseTo(353, 3);
    expect(at.y).toBeCloseTo(217, 3);
  });

  it("fits a whole headquarters on a phone and brings it close on a notebook", () => {
    for (const area of [DESKTOP_AREA, PHONE_AREA]) {
      expect(detailScale(area)).toBeGreaterThan(openingScale(area) * 2);
      expect(detailScale(area) * 4).toBeLessThan(area.x1 - area.x0);
    }
  });

  it("lowers the pitch gradually while holding the cursor on the same tile", () => {
    const rig = new CameraRig();
    rig.setViewport(1366, 800);
    rig.centerOn(31, 31);
    const before = rig.ground(520, 425);
    for (const zoom of [95, 155, 225]) {
      const old = rig.pitchFor(rig.zoom);
      rig.zoomAround(zoom, 520, 425);
      expect(rig.pitchFor(zoom)).toBeLessThan(old);
      const after = rig.ground(520, 425);
      expect(after.x).toBeCloseTo(before.x, 3);
      expect(after.y).toBeCloseTo(before.y, 3);
    }
  });
});

describe("openingScale", () => {
  it("targets 58..67 px/tile for a 1080x740 play area", () => {
    const scale = openingScale(DESKTOP_AREA);
    expect(scale).toBeGreaterThanOrEqual(58);
    expect(scale).toBeLessThanOrEqual(67);
  });

  it("is around 25 px/tile for a portrait 348x600 play area", () => {
    const scale = openingScale(PHONE_AREA);
    expect(scale).toBeGreaterThanOrEqual(20);
    expect(scale).toBeLessThanOrEqual(30);
    expect(scale).toBeLessThan(openingScale(DESKTOP_AREA));
  });

  it("keeps context on large displays", () => {
    expect(openingScale({ x0: 0, y0: 0, x1: 3840, y1: 2160 })).toBe(84);
  });
});

describe("start camera with openingScale", () => {
  for (const def of MAPS)
    for (const setup of VIEWPORTS)
      for (const faction of ["blue", "red"] as const)
        it(`${def.name}: ${faction} opening fits on ${setup.label}`, () => expectStartFits(def, faction, setup));
});

describe("wheelFactor", () => {
  it("responds gradually to tiny trackpad deltas", () => {
    expect(Math.abs(wheelFactor(1, 0) - 1)).toBeLessThan(0.02);
    expect(Math.abs(wheelFactor(-1, 0) - 1)).toBeLessThan(0.02);
    expect(wheelFactor(1, 0)).toBeLessThan(1);
    expect(wheelFactor(-1, 0)).toBeGreaterThan(1);
    const magnitude = (deltaY: number) => Math.abs(Math.log(wheelFactor(deltaY, 0)));
    expect(magnitude(1)).toBeLessThan(magnitude(5));
    expect(magnitude(5)).toBeLessThan(magnitude(10));
    expect(magnitude(10)).toBeLessThan(magnitude(100));
  });

  it("normalizes line and page input and reverses even large steps", () => {
    for (const [mode, step] of [[0, 100], [1, 3], [2, 1]] as const) {
      expect(wheelFactor(0, mode)).toBe(1);
      expect(wheelFactor(-step, mode)).toBeCloseTo(wheelFactor(-100, 0));
      expect(wheelFactor(-step, mode)).toBeGreaterThan(1);
      expect(wheelFactor(-5000, mode)).toBeLessThan(1.3);
      expect(wheelFactor(-5000, mode) * wheelFactor(5000, mode)).toBeCloseTo(1);
    }
  });
});
