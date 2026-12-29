/**
 * Look lane W5 — main-menu hero pass. Decorates the menu DOM that main.ts's
 * showMenu() builds, after it exists: a team-split title (royal blue over
 * enemy crimson), a drifting drone-silhouette strip (SVG, transform-only
 * animation), wave-6 panel buttons (amber hairlines, mono labels) and a
 * footer with the build version and the relay hint.
 *
 * Every style is applied inline to the nodes showMenu() made, and the two
 * keyframes ride in one <style> element we inject into the menu — no .css
 * file is touched (the CSS lane owns those), no behaviour, text or node is
 * added, moved or removed beyond the strip and the footer.
 */

declare const __VERSION_TAG__: string | null | undefined;

/** The label font: technical mono, what the console readouts read as. */
const MONO = `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace`;
/** The two teams, as the title wears them (blue side, red side — SIDE_CSS's family, lit for a big headline). */
const ROYAL = "#4d8ef7";
const CRIMSON = "#e8564a";
/** Amber: the game's one accent (ART.md's style contract — amber lights). */
const AMBER = "#ffd66e";

let stylesInjected = false;
/** The strip's two drift keyframes (translate only) plus a reduced-motion cut. */
function ensureStyles(menu: HTMLElement): void {
  if (stylesInjected) return;
  stylesInjected = true;
  const st = document.createElement("style");
  st.textContent = `
@keyframes bd-drift { from { transform: translateX(-14px); } to { transform: translateX(14px); } }
@keyframes bd-bob { from { transform: translateY(-4px); } to { transform: translateY(4px); } }
@media (prefers-reduced-motion: reduce) { .bd-strip g { animation: none !important; } }
`;
  menu.prepend(st);
}

/** One drone silhouette: gunmetal hull, four rotor rings, a lit amber eye. */
const drone = (x: number, y: number, s: number, rim: string, drift: number, bob: number, delay: number): string => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <g style="animation: bd-drift ${drift}s ease-in-out ${delay}s infinite alternate;">
      <g style="animation: bd-bob ${bob}s ease-in-out ${delay}s infinite alternate;">
        <polygon points="0,-15 6,-5 4,12 -4,12 -6,-5" fill="#131a26" stroke="${rim}" stroke-width="1.4" />
        <path d="M -5,-6 L -18,-12 M 5,-6 L 18,-12 M -4,2 L -15,7 M 4,2 L 15,7" stroke="#1d2636" stroke-width="3" />
        <circle cx="-18" cy="-12" r="7" fill="none" stroke="${rim}" stroke-width="1.4" />
        <circle cx="18" cy="-12" r="7" fill="none" stroke="${rim}" stroke-width="1.4" />
        <circle cx="-15" cy="7" r="6" fill="none" stroke="${rim}" stroke-width="1.2" opacity="0.75" />
        <circle cx="15" cy="7" r="6" fill="none" stroke="${rim}" stroke-width="1.2" opacity="0.75" />
        <circle cx="0" cy="-8" r="2" fill="${AMBER}" />
      </g>
    </g>
  </g>`;

/** The strip: a squadron drifting across under the brand, far ranks dimmer. */
function droneStrip(): string {
  const drones = [
    drone(90, 62, 1.5, ROYAL, 7.5, 3.2, 0),
    drone(235, 40, 1.0, CRIMSON, 9.5, 4.1, -2.5),
    drone(360, 78, 0.8, ROYAL, 11, 3.7, -1.2),
    drone(500, 46, 1.25, CRIMSON, 8.5, 3.4, -3.8),
    drone(650, 72, 0.7, ROYAL, 12, 4.6, -0.8),
    drone(790, 50, 1.1, CRIMSON, 9, 3.9, -5.1)
  ].join("");
  return `
  <svg viewBox="0 0 900 120" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true" focusable="false"
       style="display:block; opacity:0.55; filter: drop-shadow(0 8px 14px rgba(0,0,0,0.55));">${drones}</svg>`;
}

/** Wave-6 panel: amber hairline, mono caps. `strong` is the hero button. */
function panel(el: HTMLElement, strong: boolean): void {
  el.style.border = `1px solid ${strong ? "rgba(255, 214, 110, 0.65)" : "rgba(255, 214, 110, 0.35)"}`;
  el.style.fontFamily = MONO;
  el.style.textTransform = "uppercase";
  el.style.letterSpacing = strong ? "0.1em" : "0.09em";
}

/**
 * Dress the menu showMenu() built. Call once per menu, after it is in the
 * document. Idempotent: a second call on a dressed menu does nothing.
 */
export function decorateMenu(menu: HTMLElement): void {
  if (menu.dataset.bdArt === "1") return;
  menu.dataset.bdArt = "1";
  ensureStyles(menu);

  // hero title: BATTLE in royal blue, DRONES in crimson, the two teams facing off
  const logo = menu.querySelector<HTMLElement>(".logo");
  if (logo) {
    logo.style.color = ROYAL;
    logo.style.fontWeight = "800";
    logo.style.letterSpacing = "0.06em";
    logo.style.textShadow = `0 4px 30px rgba(77, 142, 247, 0.4), 0 8px 40px rgba(0, 0, 0, 0.8)`;
    const span = logo.querySelector<HTMLElement>("span");
    if (span) {
      span.style.color = CRIMSON;
      span.style.textShadow = `0 4px 30px rgba(232, 86, 74, 0.4), 0 8px 40px rgba(0, 0, 0, 0.8)`;
    }
  }
  // the seam between the two teams: a hairline under the title, blue running into crimson
  const brand = menu.querySelector<HTMLElement>(".menu-brand");
  if (brand) {
    const seam = document.createElement("div");
    seam.setAttribute("aria-hidden", "true");
    seam.style.cssText = `height:3px;width:min(240px,60%);margin-top:14px;border-radius:2px;opacity:0.85;` +
      `background:linear-gradient(90deg, ${ROYAL}, ${AMBER} 55%, ${CRIMSON});box-shadow:0 0 14px rgba(255,214,110,0.25);`;
    const sub = brand.querySelector(".sub");
    brand.insertBefore(seam, sub ?? null);
    // the drone squadron strip, under the brand block
    const strip = document.createElement("div");
    strip.className = "bd-strip";
    strip.setAttribute("aria-hidden", "true");
    strip.style.cssText = "height:clamp(42px,8vh,84px);margin-top:14px;min-width:0;overflow:hidden;border-radius:10px;";
    strip.innerHTML = droneStrip();
    brand.appendChild(strip);
  }

  // wave-6 panels: Play as the hero, every other menu button on the same amber hairline
  const play = menu.querySelector<HTMLElement>("#play");
  if (play) {
    panel(play, true);
    play.style.boxShadow = "0 4px 16px rgba(61, 134, 240, 0.4), 0 0 26px rgba(255, 214, 110, 0.18)";
  }
  menu.querySelectorAll<HTMLElement>(".menu-links button").forEach((el) => {
    panel(el, false);
    el.style.background = "rgba(255, 214, 110, 0.05)";
    el.style.fontSize = "13px";
  });
  menu.querySelectorAll<HTMLElement>(".cta.alt").forEach((el) => {
    panel(el, false);
    el.style.fontSize = "13px";
  });

  // footer: this build, and where online battles get their connection
  const shell = menu.querySelector<HTMLElement>(".menu-shell");
  if (shell) {
    const foot = document.createElement("footer");
    const version = typeof __VERSION_TAG__ === "string" ? `v${__VERSION_TAG__}` : "Alpine Front";
    foot.innerHTML = `<span>BATTLE DRONES · ${version}</span><span>Online battles pair over the public relay</span>`;
    foot.style.cssText = `grid-column:1 / -1;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;` +
      `padding-top:12px;border-top:1px solid rgba(255, 214, 110, 0.18);color:var(--dim);` +
      `font-family:${MONO};font-size:11px;letter-spacing:0.12em;text-transform:uppercase;min-width:0;`;
    shell.appendChild(foot);
  }
}
