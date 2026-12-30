// The arena's loopback server: a body over the limit ends the request, and only POST changes anything.
import { afterEach, describe, expect, it } from "vitest";
import { Arena, parseSeat } from "../src/arena/match";

/** tools/arena/server.ts serveArena, as far as this test uses it (Node code, loaded untyped like arena.test.ts). */
type ServeArena = (a: Arena, o: { port: number; log?: (line: string) => void }) => Promise<{ urls: { blue: string; control: string }; close(): Promise<void> }>;

let close: (() => Promise<void>) | null = null;
afterEach(async () => close?.());

async function start() {
  const arena = new Arena({ map: "riverlands", seed: 4, seats: { blue: parseSeat("agent"), red: parseSeat("agent") }, maxTicks: 300 });
  const serverModule = "../tools/arena/server";
  const { serveArena } = (await import(/* @vite-ignore */ serverModule)) as { serveArena: ServeArena };
  const log: string[] = [];
  const srv = await serveArena(arena, { port: 0, log: (l) => log.push(l) });
  close = () => srv.close();
  return { arena, srv, log };
}

describe("the arena server", () => {
  it("settles a request whose body is over the limit, and goes on serving", async () => {
    const { srv, log } = await start();
    await fetch(`${srv.urls.blue}/observe`, { method: "POST", body: "x".repeat(2_000_000) }).catch(() => null);
    await expect.poll(() => log.join("\n"), { timeout: 3000 }).toMatch(/body too large/);
    expect((await fetch(`${srv.urls.control}/state`)).status).toBe(200);
  });

  it("changes nothing on a GET to a control call that acts", async () => {
    const { arena, srv } = await start();
    for (const name of ["abort", "seat_info", "usage"]) expect((await fetch(`${srv.urls.control}/${name}`)).status, name).toBe(405);
    expect(arena.over).toBe(false);
    expect((await fetch(`${srv.urls.control}/abort`, { method: "POST", body: "{}" })).status).toBe(200);
    expect(arena.over).toBe(true);
  });

  it("changes nothing on a GET to a seat tool that acts", async () => {
    const { arena, srv } = await start();
    for (const name of ["orders", "end_round", "wait"]) expect((await fetch(`${srv.urls.blue}/${name}`)).status, name).toBe(405);
    expect(arena.turnOpen("blue")).toBe(true);
    expect((await fetch(`${srv.urls.blue}/observe`)).status).toBe(200);
  });
});
