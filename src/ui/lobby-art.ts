/**
 * Look lane W5 — four-player lobby art pass. Applied from src/ffa/lobby.ts
 * after its sheets render: seat rows as team panel columns (coloured header
 * line, tinted card, ready pill), a legend header over the seat column, a
 * procedural map-preview card painted from the map's own seed, and a
 * connect-status indicator with a pulsing dot and a progress shimmer.
 *
 * All styles go on inline (lobby.css belongs to the CSS lane); the pulse and
 * shimmer keyframes ride in one <style> element injected once. Every theme
 * function is idempotent, so lobby.ts can call it after each of its renders.
 */
import { mapById, valueNoise } from "../sim/maps";
import { SIDE_CSS, SIDE_NAME } from "../game/side-style";
import { Terrain, type Faction } from "../sim/types";

const MONO = `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace`;
const AMBER = "#ffd66e";
const SIDES: Faction[] = ["blue", "red", "green", "purple"];

/** An #rrggbb with alpha, for tints of a side colour. */
const withA = (hex: string, a: number): string => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

let stylesInjected = false;
/** Pulse (status dot, ready pill) and shimmer (progress) — transforms and opacity only. */
function ensureStyles(): void {
  if (stylesInjected) return;
  stylesInjected = true;
  const st = document.createElement("style");
  st.textContent = `
@keyframes bd-pulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(0.72); opacity: 0.55; } }
@keyframes bd-shimmer { from { transform: translateX(-110%); } to { transform: translateX(280%); } }
@media (prefers-reduced-motion: reduce) { .bd-pulse, .bd-shimmer-i { animation: none !important; } }
`;
  document.head.appendChild(st);
}

/** The sheet's headline on an amber rail. Safe to call on every render. */
export function themeSheet(sheet: HTMLElement): void {
  ensureStyles();
  const h2 = sheet.querySelector<HTMLElement>("h2");
  if (h2 && !h2.dataset.bdArt) {
    h2.dataset.bdArt = "1";
    h2.style.borderLeft = `3px solid ${AMBER}`;
    h2.style.paddingLeft = "10px";
    h2.style.textTransform = "uppercase";
    h2.style.letterSpacing = "0.06em";
  }
  // the seat column's coloured header: one chip per side, the lobby's legend
  const seats = sheet.querySelector<HTMLElement>(".ffa-seats");
  if (seats && !sheet.querySelector(".bd-legend")) {
    const legend = document.createElement("div");
    legend.className = "bd-legend";
    legend.setAttribute("aria-hidden", "true");
    legend.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 4px;";
    legend.innerHTML = SIDES.map(
      (f) =>
        `<span style="color:${SIDE_CSS[f]};border:1px solid ${withA(SIDE_CSS[f], 0.5)};background:${withA(
          SIDE_CSS[f],
          0.1
        )};border-radius:999px;padding:2px 10px;font-family:${MONO};font-size:10px;letter-spacing:0.14em;text-transform:uppercase;">${SIDE_NAME[f]}</span>`
    ).join("");
    seats.parentElement!.insertBefore(legend, seats);
  }
}

/**
 * The map-preview card: a small thumbnail painted from the map's own seed
 * (valueNoise, the same field the terrain painter reads), plus its rules line.
 * Re-attaching for the same map is a no-op; a new map repaints the card.
 */
export function attachMapCard(sheet: HTMLElement, mapId: string): void {
  ensureStyles();
  if (sheet.dataset.bdMap === mapId) return;
  sheet.dataset.bdMap = mapId;
  sheet.querySelector(".bd-mapcard")?.remove();
  let def;
  try {
    def = mapById(mapId);
  } catch {
    return; // (an id this build doesn't know: no card, the sheet stands as it was)
  }
  const pal = BIOME_PAL[def.biome] ?? BIOME_PAL.temperate!;
  const card = document.createElement("div");
  card.className = "bd-mapcard";
  card.style.cssText = "margin:10px 0 2px;padding:8px;border:1px solid var(--line-hi);border-radius:12px;background:rgba(7,10,16,0.55);";
  const cv = document.createElement("canvas");
  const W = 132;
  const H = 74;
  cv.width = W * 2;
  cv.height = H * 2;
  cv.style.cssText = "display:block;width:100%;height:auto;border-radius:8px;image-rendering:pixelated;";
  const ctx = cv.getContext("2d");
  if (ctx) {
    ctx.scale(2, 2);
    // a generated map has its finished terrain grid: paint that tile by tile;
    // a built-in one paints its noise field, the same the terrain painter reads
    if (def.random) paintTerrainGrid(ctx, W, H, def.random.terrain, def.size, pal);
    else paintSeedThumb(ctx, W, H, def.seed, def.size, def.hq, def.players === 4, pal);
    if (def.random) paintHqPads(ctx, W, H, def.size, def.hq, def.players === 4);
  }
  const code = def.random?.code;
  const cap = document.createElement("div");
  cap.style.cssText = `margin-top:6px;color:var(--dim);font-family:${MONO};font-size:10px;letter-spacing:0.1em;text-transform:uppercase;overflow-wrap:anywhere;`;
  cap.textContent = `${def.name} · ${def.size}×${def.size} · ${def.biome}${code ? ` · #${code}` : ""}`;
  card.append(cv, cap);
  const sub = sheet.querySelector(".sh-sub") ?? sheet.querySelector("h2");
  sheet.insertBefore(card, sub ? sub.nextSibling : sheet.firstChild);
}

/** Ground palettes per biome: water, two grounds, rock (the thumb's four paints). */
const BIOME_PAL: Partial<Record<string, string[]>> = {
  temperate: ["#2f6fb0", "#3d5a34", "#57794a", "#6b7280"],
  desert: ["#3f7fae", "#a8875a", "#c8ad7d", "#8a7a5e"],
  arctic: ["#3f6f96", "#93aab9", "#bfced9", "#7d8b99"],
  volcanic: ["#c65a2e", "#39282a", "#5d3f36", "#241a18"],
  tropical: ["#2fa4b8", "#4f7f52", "#d9cba0", "#b9b3a4"]
};

/** Paint W×H px of the map's noise field, one colour per 2×2 block, HQ pads on the corners. */
function paintSeedThumb(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  seed: number,
  size: number,
  hq: [number, number],
  four: boolean,
  pal: string[]
): void {
  const s = 4 / W; // sample scale: a couple of noise cells across the card
  for (let y = 0; y < H; y += 2) {
    for (let x = 0; x < W; x += 2) {
      const n = valueNoise(x * s, y * s, seed);
      ctx.fillStyle = n < 0.3 ? pal[0]! : n < 0.55 ? pal[1]! : n < 0.74 ? pal[2]! : pal[3]!;
      ctx.fillRect(x, y, 2, 2);
    }
  }
  paintHqPads(ctx, W, H, size, hq, four);
}

/** A generated map's finished terrain grid (mapgen.ts), tile by tile. */
function paintTerrainGrid(ctx: CanvasRenderingContext2D, W: number, H: number, grid: Uint8Array, size: number, pal: string[]): void {
  const cw = W / size;
  const ch = H / size;
  const paint = (t: number): string =>
    t === Terrain.Rock
      ? pal[3]!
      : t === Terrain.Water
        ? pal[0]!
      : t === Terrain.Deep
          ? shade(pal[0]!, 0.6)
          : t === Terrain.Shallows
            ? shade(pal[0]!, 1.3)
            : t === Terrain.Road || t === Terrain.Bridge
              ? "#9a8f78"
              : t === Terrain.Rough
                ? shade(pal[1]!, 0.72)
                : t === Terrain.Forest
                  ? shade(pal[1]!, 0.55)
                  : t === Terrain.Crystal
                    ? AMBER
                    : pal[1]!;
  for (let ty = 0; ty < size; ty++) {
    for (let tx = 0; tx < size; tx++) {
      ctx.fillStyle = paint(grid[ty * size + tx] ?? 0);
      ctx.fillRect(tx * cw, ty * ch, cw + 0.5, ch + 0.5);
    }
  }
}

/** A #rrggbb darkened (or lifted) by a factor, for woods and mud off the ground colour. */
function shade(hex: string, mul: number): string {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * mul)));
  return `rgb(${c((n >> 16) & 255)}, ${c((n >> 8) & 255)}, ${c(n & 255)})`;
}

/** HQ pads: blue at its tile, the rest on the corners the map is symmetric under. */
function paintHqPads(ctx: CanvasRenderingContext2D, W: number, H: number, size: number, hq: [number, number], four: boolean): void {
  const at = (tx: number, ty: number): [number, number] => [Math.max(6, Math.min(W - 6, (tx / size) * W)), Math.max(6, Math.min(H - 6, (ty / size) * H))];
  const pads: [Faction, number, number][] = [
    ["blue", ...at(hq[0], hq[1])],
    ["red", ...at(size - hq[0], size - hq[1])]
  ];
  if (four) {
    pads.push(["green", ...at(hq[0], size - hq[1])], ["purple", ...at(size - hq[0], hq[1])]);
  }
  for (const [f, cx, cy] of pads) {
    ctx.fillStyle = SIDE_CSS[f];
    ctx.shadowColor = SIDE_CSS[f];
    ctx.shadowBlur = 5;
    ctx.fillRect(cx - 3, cy - 3, 6, 6);
    ctx.shadowBlur = 0;
  }
}

/** Seat rows as team panels: a coloured header line, a tinted card, a ready pill. Idempotent. */
export function themeSeats(root: HTMLElement): void {
  ensureStyles();
  root.querySelectorAll<HTMLElement>(".ffa-seat").forEach((seat) => {
    if (seat.dataset.bdArt === "1") return;
    seat.dataset.bdArt = "1";
    const side = SIDES.find((f) => seat.classList.contains(f));
    const col = side ? SIDE_CSS[side] : AMBER;
    seat.style.borderLeft = `3px solid ${col}`;
    seat.style.background = `linear-gradient(90deg, ${withA(col, 0.12)}, rgba(12, 18, 28, 0.6) 45%)`;
    seat.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.07)";
    // the side name as the column's header
    const name = seat.querySelector<HTMLElement>(".ffa-who b");
    if (name) {
      name.style.fontFamily = MONO;
      name.style.fontSize = "11px";
      name.style.letterSpacing = "0.18em";
      name.style.textTransform = "uppercase";
    }
    // ready state as a pill: green here (it pulses), amber away
    seat.querySelectorAll<HTMLElement>(".ffa-who em").forEach((em) => {
      const on = em.classList.contains("on");
      const c = on ? "#7ef29b" : AMBER;
      em.style.cssText =
        `display:inline-block;margin-top:2px;padding:1px 9px;border-radius:999px;border:1px solid ${withA(c, 0.55)};` +
        `background:${withA(c, 0.13)};font-family:${MONO};font-size:10px;letter-spacing:0.08em;`;
      if (on) {
        em.classList.add("bd-pulse");
        em.style.animation = "bd-pulse 1.8s ease-in-out infinite";
      }
    });
  });
}

/** The opener chips on the mono panel font. Idempotent. */
export function themePicks(root: HTMLElement): void {
  root.querySelectorAll<HTMLElement>(".ffa-picks button").forEach((b) => {
    if (b.dataset.bdArt === "1") return;
    b.dataset.bdArt = "1";
    b.style.fontFamily = MONO;
    b.style.fontSize = "12px";
    b.style.letterSpacing = "0.08em";
    b.style.textTransform = "uppercase";
  });
}

/**
 * A connect-status line as a live indicator: a pulsing amber dot before the
 * text and a progress shimmer under it (the loading states). Idempotent.
 */
export function themeStatus(root: HTMLElement): void {
  ensureStyles();
  root.querySelectorAll<HTMLElement>(".duel-status").forEach((el) => {
    if (el.dataset.bdArt === "1") return;
    el.dataset.bdArt = "1";
    el.style.textTransform = "uppercase";
    el.style.letterSpacing = "0.08em";
    const dot = document.createElement("span");
    dot.setAttribute("aria-hidden", "true");
    dot.style.cssText =
      `display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:8px;background:${AMBER};` +
      `box-shadow:0 0 10px ${withA(AMBER, 0.8)};animation:bd-pulse 1.4s ease-in-out infinite;`;
    el.style.alignItems = "center";
    el.style.display = "flex";
    const text = document.createElement("span");
    while (el.firstChild) text.appendChild(el.firstChild);
    const track = document.createElement("span");
    track.className = "bd-shimmer";
    track.setAttribute("aria-hidden", "true");
    track.style.cssText = "position:relative;display:block;height:4px;margin-top:8px;border-radius:2px;background:#1a2233;overflow:hidden;";
    const slide = document.createElement("span");
    slide.className = "bd-shimmer-i";
    slide.style.cssText = `position:absolute;inset:0;width:40%;background:linear-gradient(90deg, transparent, ${withA(AMBER, 0.7)}, transparent);animation:bd-shimmer 1.4s linear infinite;`;
    track.appendChild(slide);
    el.append(dot, text);
    el.parentElement!.insertBefore(track, el.nextSibling);
  });
}
