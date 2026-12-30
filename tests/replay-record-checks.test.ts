// What parseRecord refuses before the viewer sees it, and what it must keep accepting.
import { describe, expect, it } from "vitest";
import { MatchRecorder } from "../src/game/recorder";
import { parseRecord } from "../src/game/replay";
import { createMapWorld } from "../src/sim/maps";
import { step } from "../src/sim/sim";
import { battleRecord } from "../src/versus/records";

const showcase = Object.entries(import.meta.glob<string>("../battles/showcase/*.json", { query: "?raw", import: "default", eager: true }));
const good = JSON.parse(showcase[0]![1]) as Record<string, any>;

/** The committed record with one field broken. */
const broken = (change: (r: Record<string, any>) => void): string => {
  const r = structuredClone(good);
  change(r);
  return JSON.stringify(r);
};

describe("a battle record is checked before it plays", () => {
  const cases: [string, (r: Record<string, any>) => void][] = [
    ["no mutators", (r) => delete r.mutators],
    ["mutators not a list", (r) => (r.mutators = "fog")],
    ["no openers", (r) => delete r.openers],
    ["an unknown opener", (r) => (r.openers.blue = "toString")],
    ["no round length", (r) => delete r.round],
    ["a round length of nearly nothing", (r) => (r.round = 1e-20)],
    ["a zero round length", (r) => (r.round = 0)],
    ["a negative tick", (r) => (r.end = null, (r.tick = -5))],
    ["a fractional tick", (r) => (r.end.tick = 10.5)],
    ["a tick past any battle", (r) => (r.end.tick = 2_000_000_000)],
    ["a tick that is text", (r) => (r.end.tick = "100")],
    ["no radio", (r) => delete r.radio],
    ["a radio line that is no list", (r) => (r.radio = [null])],
    ["a player name that is no text", (r) => (r.seats.blue.player = 42)],
    ["a turn that is no list", (r) => (r.turns = [null])],
    ["a command that is a number", (r) => (r.turns = [[1, "blue", [5]]])],
    ["a command that is no object", (r) => (r.turns = [[1, "blue", [null]]])],
    ["a turn tick that is text", (r) => (r.turns = [["10", "blue", []]])],
    ["a turn tick that is no whole number", (r) => (r.turns = [[10.5, "blue", []]])],
    ["a turn tick before the battle", (r) => (r.turns = [[-1, "blue", []]])],
    ["a hash tick that is text", (r) => (r.hashes = [["100", "x"]])],
    ["a hash tick after the battle", (r) => (r.hashes = [[r.end.tick + 1, "x"]])],
    ["a radio tick that is text", (r) => (r.radio = [["abc", "blue", "hi"]])],
    ["a radio line without a side and text", (r) => (r.radio = [[1]])],
    ["a hash without its value", (r) => (r.hashes = [[1]])],
    ["a command that is a list", (r) => (r.turns = [[1, "blue", [[]]]])],
    ["a turn without commands", (r) => (r.turns = [[1, "blue"]])],
    ["a hash that is no pair", (r) => (r.hashes = [5])],
    ["no log", (r) => delete r.log],
    ["an empty log entry", (r) => (r.log = [null])],
    ["a log entry without orders", (r) => (r.log = [{ round: 1, side: "blue", results: [] }])],
    ["a log entry without results", (r) => (r.log = [{ round: 1, side: "blue", orders: [] }])]
  ];
  for (const [name, change] of cases)
    it(`refuses ${name}`, () => {
      expect(() => parseRecord(broken(change))).toThrow(/Invalid replay format/);
    });

  it("accepts a battle of 30 hours (the arena takes --max-minutes 1800)", () => {
    expect(() => parseRecord(broken((r) => (r.end.tick = 1800 * 60 * 10)))).not.toThrow();
  });

  it("accepts a battle an upgrade made shorter, with its later commands and radio lines kept (arena upgrade)", () => {
    expect(() =>
      parseRecord(broken((r) => ((r.turns = [[r.end.tick + 50, "blue", []]]), (r.radio = [[r.end.tick + 50, "blue", "late"]]))))
    ).not.toThrow();
  });

  it("accepts every committed showcase battle", () => {
    expect(showcase.length).toBeGreaterThan(5);
    for (const [name, json] of showcase) expect(() => parseRecord(json), name).not.toThrow();
  });

  it("accepts a match recorded in the game, a sound duel, and a side without an opener", () => {
    const w = createMapWorld("riverlands", { seed: 7 });
    const rec = new MatchRecorder(w.mapId, {}, { blue: { player: "none" }, red: { player: "none" } });
    for (let i = 0; i < 100; i++) {
      step(w, []);
      rec.stepped(w, []);
    }
    expect(() => parseRecord(JSON.stringify(rec.record(w)))).not.toThrow();

    const duel = battleRecord({
      setup: { map: "riverlands", seed: 7, mutators: [], openers: { blue: "blitz", red: "airwing" } },
      seats: { blue: "host", red: "guest" },
      turns: [], hashes: [], tick: 100, end: { tick: 100, winner: null, reason: "aborted" }, sim: null, created: ""
    } as Parameters<typeof battleRecord>[0]);
    expect(() => parseRecord(JSON.stringify(duel))).not.toThrow();
    expect(() => parseRecord(broken((r) => (r.openers = { blue: null })))).not.toThrow();
  });
});
