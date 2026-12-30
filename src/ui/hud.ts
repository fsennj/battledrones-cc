import { BUILDINGS, ECONOMY, GOLIATH, INFANTRY as INF, LIFELINE, OBJECTIVES, POWERS, TICK_RATE, UNITS } from "../sim/balance";
import { buildingBlocker, queuesOf, unitBlocker } from "../sim/economy";
import { Vis } from "../sim/fog";
import { anchorBlocker, modeProgress, unitCost, weaponReady } from "../sim/goliath";
import { isTransport, squadAlive, squadSize, unitSeenBy } from "../sim/infantry";
import { liftedBy } from "../sim/lift";
import { goliathBase } from "../sim/rules";
import type { BuildingKind, Faction, GoliathWeapon, PerSide, QueueItem, Unit, UnitKind, World } from "../sim/types";
import { hasBuilding } from "../sim/world";
import { sfx } from "../game/audio";
import { mapThumbUrl } from "../game/assets";
import type { Controller } from "../game/controller";
import { PLAYER, isArmyUnit, isProducer, isRooted, pickProducer } from "../game/controller";
import { onAnnounce, type Announcement } from "../game/announce";
import { radioCue } from "../game/announcer";
import { mountAudioToggles } from "./audio-panel";
import { createSurvivalHud } from "./survival";
import { NAMED_RANK, heroLine, killsLabel, stars } from "../game/heroes";
import { addReportSection, showReport } from "./report";
import { markBanned, pauseRulesHtml } from "./career";
import { rematchToken } from "../game/mode";
import { createOpsHud } from "./ops";
import { mountHudLayout } from "./layout";
import { HINTS, HintQueue, type HintOffer } from "../game/hints";
import { fullscreen } from "./fullscreen";
import { mapById } from "../sim/maps";
import { SIDE_NAME, iconUrl } from "../game/side-style";
import { sidesOf } from "../sim/sides";
import { dialogKeys } from "./dialog-keys";

/* ---------------------------------------------------------------- look ---- */
/**
 * The HUD's look layer: one machined panel system over the chrome this file
 * builds (top bar, minimap, ticker, dock, build bar, pause, end screen, menu).
 *
 * It is a string, not a .css file, on purpose: this look pass may not touch
 * `src/ui/style.css` or `index.html`, so the sheet is appended to `<head>` when
 * this module loads — after style.css, so its rules win the ties, and every one
 * of them targets a class or id that already exists here. Nothing in it adds,
 * renames, moves or sizes a hook: no selector below is a JS query target, no
 * box metric that `src/ui/layout.ts` measures changes, and the game's own
 * colours (--gold, --blue, --green, --red, the side colours) keep carrying
 * their meaning. The duel overlay and the duel lobby style their own sheets
 * (src/versus/hud.css, src/versus/lobby.css).
 *
 * Lane W4 (2026-12-06) extended this layer with the centre reticle, the HQ
 * damage vignette, the kill-feed slide, the mono numerals and the scoreboard
 * stripes. It added exactly two decorative nodes (`.dmg-vig`, `.reticle`) to
 * the markup this file builds — no existing id/class was renamed, moved or
 * resized, and both are pointer-events:none.
 */
const HUD_LOOK = `
/* ---- tokens: gunmetal faces, a royal-blue accent for what you can touch,
       amber for values, crimson for damage; the game's own tokens stay ---- */
:root {
  --hud-face: linear-gradient(180deg, rgba(31, 41, 58, 0.9), rgba(16, 22, 32, 0.94) 52%, rgba(9, 13, 20, 0.96));
  --hud-slab: linear-gradient(180deg, rgba(19, 27, 40, 0.96), rgba(8, 12, 19, 0.98));
  --hud-metal: linear-gradient(180deg, #1b2431, #0c121b);
  --hud-rim: rgba(148, 180, 224, 0.3);
  --hud-rim-hi: rgba(174, 205, 250, 0.58);
  --hud-bevel: inset 0 1px 0 rgba(255, 255, 255, 0.1), inset 0 -1px 0 rgba(0, 0, 0, 0.4), inset 0 0 0 1px rgba(0, 0, 0, 0.3);
  --hud-lift: 0 2px 5px rgba(0, 0, 0, 0.5), 0 12px 26px rgba(0, 0, 0, 0.42);
  --hud-blur: blur(10px) saturate(1.3);
  --hud-blue: #5aa2ff;
  --hud-blue-lo: #163254;
  --hud-amber: #ffc766;
  --hud-crimson: #ff6a5a;
  --hud-tick: repeating-linear-gradient(90deg, rgba(4, 8, 14, 0.5) 0 1px, rgba(0, 0, 0, 0) 1px 7px);
  --hud-tick-45: repeating-linear-gradient(45deg, rgba(4, 8, 14, 0.45) 0 2px, rgba(0, 0, 0, 0) 2px 8px);
  --hud-r-sm: 8px;
  --hud-r: 11px;
  --hud-r-lg: 16px;
  --hud-label: 0.08em;
  /* the one mono for every number the HUD shows (same stack style.css uses
     for its readouts; JetBrains Mono when the reader has it, else the system
     mono — the game ships Rajdhani for prose and loads no webfont for digits) */
  --hud-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  /* the reticle's lock colour: idle blue, target-lock in the side's team colour */
  --ret-col: #4c9dff;
}

/* ---- one panel language for every widget floating over the battlefield ---- */
.topbar .res,
.topbar .clock,
.versus,
.wavepill,
.objpill,
.chip,
.selpanel,
.minimap-wrap,
.pw-meter,
.card,
.toast {
  background: var(--hud-face);
  border-color: var(--hud-rim);
  box-shadow: var(--hud-lift), var(--hud-bevel);
  backdrop-filter: var(--hud-blur);
  -webkit-backdrop-filter: var(--hud-blur);
}
.res,
.clock,
.versus,
.wavepill,
.opspill,
.objpill {
  border-radius: var(--hud-r);
}
/* the op goal pill keeps its gold frame: it is the one top-bar widget that means
   "your objective", so only its face and lift join the family */
.opspill {
  background: linear-gradient(180deg, rgba(46, 38, 22, 0.9), rgba(14, 18, 26, 0.96));
  box-shadow: var(--hud-lift), var(--hud-bevel);
  backdrop-filter: var(--hud-blur);
  -webkit-backdrop-filter: var(--hud-blur);
}

/* ---- top bar: the scrap line is the number you watch, so it reads first ---- */
.res {
  color: var(--hud-amber);
  text-shadow: 0 0 14px rgba(255, 199, 102, 0.3);
}
.res .gear {
  color: #d8b26c;
  opacity: 0.9;
}
.res .rate {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 199, 102, 0.12);
  border: 1px solid rgba(255, 199, 102, 0.24);
  color: var(--hud-amber);
  font-weight: 700;
}
.clock {
  color: #a7b6cf;
  letter-spacing: var(--hud-label);
}
.wavepill .wv,
.opspill .ol,
.objpill .ol {
  color: #a9c6ee;
}
.wavepill .wc,
.opspill .ov {
  text-shadow: 0 0 12px rgba(255, 214, 110, 0.35);
}
#versus {
  border-color: var(--hud-rim-hi);
}
/* objective framing: the pips sit in a recessed well, so a row of them reads as
   one instrument and a held Uplink's colour carries */
.objpill .pips {
  padding: 2px 6px;
  border-radius: 999px;
  background: rgba(4, 8, 14, 0.55);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.6), inset 0 0 0 1px rgba(148, 180, 224, 0.16);
}
.objpill .pip {
  box-shadow: 0 0 6px rgba(0, 0, 0, 0.6);
}
.objpill .pip.blue {
  box-shadow: 0 0 8px rgba(79, 163, 255, 0.55);
}
.objpill .pip.red {
  box-shadow: 0 0 8px rgba(255, 90, 74, 0.55);
}

/* ---- the round controls: a machined face, lit from above ---- */
.round,
.zb {
  background: radial-gradient(circle at 50% 18%, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0) 46%), var(--hud-metal);
  border-color: var(--hud-rim-hi);
  box-shadow: var(--hud-lift), inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 0 0 1px rgba(0, 0, 0, 0.35);
}
.round:active,
.zb:active {
  background: radial-gradient(circle at 50% 30%, #2c4468, #182538);
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.55);
}

/* ---- minimap: an instrument in a bezel with corner brackets ---- */
.minimap-wrap {
  border-radius: var(--hud-r-lg);
  border-color: var(--hud-rim-hi);
  background: linear-gradient(180deg, #1a2432, #080c13);
}
#minimap {
  border-radius: 8px;
}
.minimap-wrap::after {
  content: "";
  position: absolute;
  inset: 2px;
  border-radius: 13px;
  pointer-events: none;
  background:
    linear-gradient(var(--hud-blue), var(--hud-blue)) left top / 13px 2px,
    linear-gradient(var(--hud-blue), var(--hud-blue)) left top / 2px 13px,
    linear-gradient(var(--hud-blue), var(--hud-blue)) right bottom / 13px 2px,
    linear-gradient(var(--hud-blue), var(--hud-blue)) right bottom / 2px 13px,
    /* compass ticks: the cardinals sit mid-edge (north amber, the rest steel),
       the minor ticks a quarter in — the bezel reads as an instrument dial */
    linear-gradient(var(--hud-amber), var(--hud-amber)) center top / 2px 7px,
    linear-gradient(var(--hud-rim-hi), var(--hud-rim-hi)) center bottom / 2px 6px,
    linear-gradient(var(--hud-rim-hi), var(--hud-rim-hi)) left center / 6px 2px,
    linear-gradient(var(--hud-rim-hi), var(--hud-rim-hi)) right center / 6px 2px,
    linear-gradient(var(--hud-rim), var(--hud-rim)) 25% top / 5px 1px,
    linear-gradient(var(--hud-rim), var(--hud-rim)) 75% top / 5px 1px,
    linear-gradient(var(--hud-rim), var(--hud-rim)) 25% bottom / 5px 1px,
    linear-gradient(var(--hud-rim), var(--hud-rim)) 75% bottom / 5px 1px,
    linear-gradient(var(--hud-rim), var(--hud-rim)) left 25% / 1px 5px,
    linear-gradient(var(--hud-rim), var(--hud-rim)) left 75% / 1px 5px;
  background-repeat: no-repeat;
  opacity: 0.8;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.55), inset 0 2px 7px rgba(0, 0, 0, 0.5);
}

/* ---- the chip row: one toolbar, lit when a call is armed, red when it hurts ---- */
.chip {
  border-radius: var(--hud-r);
}
.chip:active {
  background: linear-gradient(180deg, #2a4368, #16253c);
}
.chip.active {
  background: linear-gradient(180deg, #2f6cb2, var(--hud-blue-lo));
  border-color: var(--hud-blue);
  color: #fff;
  box-shadow: var(--hud-lift), 0 0 14px rgba(90, 162, 255, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.16);
}
.chip.warn {
  background: linear-gradient(180deg, rgba(255, 106, 90, 0.24), rgba(255, 106, 90, 0.08));
  border-color: rgba(255, 106, 90, 0.6);
  color: #ffb3a6;
}

/* ---- the selection panel: portrait in a frame, type hierarchy, lit pips ---- */
.selpanel {
  border-radius: var(--hud-r-lg);
}
.selpanel .pi {
  border-radius: 10px;
  background: radial-gradient(circle at 50% 28%, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0) 62%);
  box-shadow: inset 0 0 0 1px rgba(148, 180, 224, 0.22);
}
.selpanel .pt > b {
  letter-spacing: 0.01em;
}
.selpanel .hp {
  color: #8ff0ab;
  text-shadow: 0 0 10px rgba(126, 242, 155, 0.28);
}
.selpanel .hint {
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #8090a9;
}
.selpanel .gmode {
  padding: 0 6px;
  border-radius: 999px;
  background: rgba(255, 199, 102, 0.14);
  box-shadow: inset 0 0 0 1px rgba(255, 199, 102, 0.28);
}
.selpanel .gw {
  border-color: var(--hud-rim);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
.selpanel .gw.on {
  box-shadow: 0 0 10px rgba(79, 220, 134, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.3);
}
.selpanel .gw.boot {
  box-shadow: 0 0 12px rgba(255, 214, 110, 0.6);
}
.selpanel .qi,
.selpanel .seat {
  border-color: var(--hud-rim);
  background: #10192a;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07), 0 2px 6px rgba(0, 0, 0, 0.4);
}
.qi .qp {
  background: linear-gradient(0deg, rgba(110, 176, 255, 0.62), rgba(110, 176, 255, 0.26)), var(--hud-tick);
  box-shadow: 0 0 8px rgba(110, 176, 255, 0.4);
}
.selpanel .cargo .seat.empty {
  background: rgba(255, 255, 255, 0.03);
}

/* ---- build bar: the dock slab, a lit seam on top, tabs as a segmented switch ---- */
.buildbar {
  position: relative;
  background: linear-gradient(180deg, rgba(21, 29, 43, 0.95), rgba(7, 10, 16, 0.98));
  border-color: var(--hud-rim);
  box-shadow: 0 -12px 34px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.07);
}
.buildbar::before {
  content: "";
  position: absolute;
  left: 10%;
  right: 10%;
  top: 0;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, transparent, var(--hud-blue), transparent);
  opacity: 0.55;
  pointer-events: none;
}
.tab {
  border-radius: 9px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.02));
  border-color: rgba(148, 180, 224, 0.18);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 12px;
}
.tab.on {
  background: linear-gradient(180deg, #2f6cb2, var(--hud-blue-lo));
  border-color: var(--hud-blue);
  color: #fff;
  box-shadow: 0 0 12px rgba(90, 162, 255, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.16);
}
.tab.on::before {
  content: "";
  position: absolute;
  left: 18%;
  right: 18%;
  top: -1px;
  height: 2px;
  border-radius: 2px;
  background: var(--hud-amber);
  box-shadow: 0 0 10px rgba(255, 199, 102, 0.8);
}
.bb {
  border-radius: 7px;
  border-color: rgba(148, 180, 224, 0.42);
  background: radial-gradient(ellipse at 50% 6%, #3b4d61, #1b242e 62%, #12181f);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15), inset 0 -2px 6px rgba(0, 0, 0, 0.4), 0 3px 10px rgba(0, 0, 0, 0.45);
  transition: transform 0.12s ease, border-color 0.12s ease;
}
.bb .nm {
  text-transform: uppercase;
  letter-spacing: 0.02em;
}
.bb .cost {
  color: var(--hud-amber);
  text-shadow: 0 1px 2px #000, 0 0 10px rgba(255, 199, 102, 0.35);
}
.bb.poor .cost {
  color: var(--hud-crimson);
  text-shadow: 0 1px 2px #000;
}
.bb .prog {
  background: linear-gradient(0deg, rgba(126, 242, 155, 0.42), rgba(126, 242, 155, 0.16)), var(--hud-tick);
  border-top-color: rgba(126, 242, 155, 0.85);
  box-shadow: 0 0 10px rgba(126, 242, 155, 0.35);
}
.bb.ready {
  box-shadow: 0 0 0 1px #37d67a inset, 0 0 14px rgba(55, 214, 122, 0.55);
}

/* ---- the ticker (kill feed, callouts, radio captions): a tone stripe on the left ---- */
.toast {
  border-radius: var(--hud-r);
  border-left: 3px solid var(--hud-blue);
  letter-spacing: 0.01em;
}
.toast.good {
  border-left-color: var(--green);
}
.toast.bad {
  border-left-color: var(--hud-crimson);
}
.toast.hint {
  border-left-color: var(--hud-amber);
}
.toast.radio {
  border-left: 3px solid currentColor;
  background: linear-gradient(180deg, rgba(20, 28, 44, 0.92), rgba(8, 12, 20, 0.95));
}

/* ---- the banner: framed, with a lit seam in its own tone ---- */
.banner {
  border-radius: var(--hud-r-lg);
  border-color: var(--hud-rim-hi);
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(var(--tone), 0.35), inset 0 0 0 1px rgba(0, 0, 0, 0.35);
}
.banner::before {
  content: "";
  position: absolute;
  left: 14%;
  right: 14%;
  top: -1px;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, transparent, rgba(var(--tone), 0.95), transparent);
  pointer-events: none;
}
.banner b {
  letter-spacing: 0.1em;
}

/* ---- the build info card ---- */
.card {
  border-radius: var(--hud-r-lg);
  background: var(--hud-slab);
  border-color: var(--hud-rim-hi);
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
.card .ch {
  padding-bottom: 8px;
  border-bottom: 1px solid var(--hud-rim);
}
.card .ch b {
  letter-spacing: 0.02em;
}

/* ---- the calldown block: the energy meter as a segmented cell ---- */
.pw-meter {
  position: relative;
  border-color: var(--hud-rim);
  box-shadow: var(--hud-lift), inset 0 1px 0 rgba(255, 255, 255, 0.1), inset 0 0 0 1px rgba(0, 0, 0, 0.35);
}
.pw-meter::after {
  content: "";
  position: absolute;
  inset: 2px;
  border-radius: 8px;
  background: var(--hud-tick);
  opacity: 0.5;
  pointer-events: none;
}
.pw-face {
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 3px 10px rgba(0, 0, 0, 0.45);
}

/* ---- screens (pause, end, the game's dialogs): the panel is a machined slab ---- */
.screen {
  background: radial-gradient(ellipse at 50% 32%, rgba(6, 10, 18, 0.62), rgba(2, 4, 8, 0.88));
}
.panel {
  background: linear-gradient(180deg, #18202e, #0d131e 62%, #0b1017);
  border-color: var(--hud-rim-hi);
  border-radius: 20px;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.09);
}
.panel h1 {
  letter-spacing: 0.12em;
}
.panel .time {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 13px;
}
.help {
  border-radius: 12px;
}
.help h3 {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 13px;
}

/* ---- buttons: lit, with a real press ---- */
.cta {
  background: linear-gradient(180deg, #6db3ff, #2f7de0 55%, #2a6ec6);
  border-radius: var(--hud-r);
  box-shadow: 0 4px 16px rgba(47, 125, 224, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.35), inset 0 -2px 6px rgba(0, 0, 0, 0.22);
  transition: transform 0.12s ease, box-shadow 0.12s ease, filter 0.12s ease;
}
.cta:active {
  transform: translateY(1px) scale(0.985);
  box-shadow: 0 2px 8px rgba(47, 125, 224, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.2);
}
.cta.alt {
  background: linear-gradient(180deg, #1f2d47, #141d2e);
  border-color: var(--hud-rim);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07);
}
.cta.warn {
  background: linear-gradient(180deg, #4a2424, #2f1616);
  color: #ff9c8c;
}
.cta.big {
  box-shadow: 0 8px 30px rgba(47, 125, 224, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.35), inset 0 -3px 8px rgba(0, 0, 0, 0.22);
}
.cta.small {
  border-radius: 9px;
}
.p-duel .cta,
.p-ask {
  letter-spacing: 0.02em;
}

/* ---- loading: the deployment screen carries the brand ---- */
#loading {
  background: radial-gradient(ellipse at 50% 40%, #0d1523, #05080e 70%);
}
.loadbox {
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #9fb0c9;
}
.loadtrack {
  background: #10192a;
  box-shadow: inset 0 0 0 1px rgba(148, 180, 224, 0.2), inset 0 1px 3px rgba(0, 0, 0, 0.6);
}
#loadbar {
  position: relative;
  background: linear-gradient(90deg, #3d86f0, #6ec8ff 55%, #7ef29b);
  box-shadow: 0 0 12px rgba(110, 200, 255, 0.55);
}
#loadbar::after {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--hud-tick-45);
  opacity: 0.45;
}

/* ---- the menu: the panel lifts off the key art, the key art gets a vignette ---- */
.keyart::after {
  background:
    radial-gradient(ellipse at 50% 45%, rgba(0, 0, 0, 0) 44%, rgba(3, 5, 9, 0.55) 100%),
    linear-gradient(90deg, rgba(4, 6, 10, var(--cover-edge)) 4%, rgba(4, 6, 10, var(--cover-mid)) 44%, rgba(4, 6, 10, 0.86) 100%),
    linear-gradient(180deg, transparent 24%, rgba(4, 6, 10, var(--cover-base)));
}
@media (orientation: portrait), (max-width: 640px) {
  .keyart::after {
    background:
      radial-gradient(ellipse at 50% 40%, rgba(0, 0, 0, 0) 40%, rgba(3, 5, 9, 0.5) 100%),
      linear-gradient(180deg, rgba(4, 6, 10, var(--cover-edge)) 0%, rgba(4, 6, 10, var(--cover-mid)) 34%, rgba(4, 6, 10, 0.95) 90%);
  }
}
.menu-inner {
  background: var(--hud-slab);
  border-color: var(--hud-rim-hi);
  box-shadow: 0 26px 70px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
.menu-label {
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #9fb0c9;
}
.menu-art-link {
  background: var(--hud-face);
}
.seg {
  background: rgba(8, 13, 22, 0.85);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(148, 180, 224, 0.14);
}
.seg button {
  border-radius: 9px;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}
.seg button.on {
  background: linear-gradient(180deg, #2f6cb2, var(--hud-blue-lo));
  box-shadow: 0 0 12px rgba(90, 162, 255, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.18);
}
.mapcard {
  border-radius: 14px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.5);
}
.mapcard img {
  border-radius: 9px;
}
.mapcard.on {
  box-shadow: 0 10px 26px rgba(255, 214, 110, 0.3), 0 0 0 1px rgba(255, 214, 110, 0.5);
}

/* ---- the after-action report: each block is a panel, its head a caption ---- */
.aar-tip,
.aar-readout {
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
.aar .aar-head h1 {
  letter-spacing: 0.1em;
}

/* ---- lane W4: the reticle — screen-centre instrument reading selection state.
   Idle: one breathing steel ring. Locked (unit/building selected, a placement
   or calldown armed): four brackets and a dot in the selected side's team
   colour. Decorative: pointer-events none, transform/opacity only. ---- */
.reticle {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 72px;
  height: 72px;
  margin: -36px 0 0 -36px;
  pointer-events: none;
  z-index: 2;
  opacity: 0;
  transition: opacity 0.18s ease;
}
.reticle.ret-idle,
.reticle.ret-lock {
  opacity: 1;
}
.reticle.ret-blue { --ret-col: #4c9dff; }
.reticle.ret-red { --ret-col: #ff7a6a; }
.reticle.ret-green { --ret-col: #4fd86a; }
.reticle.ret-purple { --ret-col: #b685ff; }
.reticle .ret-ring {
  position: absolute;
  inset: 26px;
  border: 1.5px solid rgba(148, 180, 224, 0.42);
  border-radius: 50%;
  opacity: 0;
  transform: scale(0.82);
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.reticle.ret-idle .ret-ring {
  opacity: 1;
  transform: scale(1);
  animation: ret-breathe 3.4s ease-in-out infinite;
}
.reticle .ret-b {
  position: absolute;
  width: 14px;
  height: 14px;
  border: 2px solid var(--ret-col);
  opacity: 0;
  transform: scale(1.5);
  transition: opacity 0.16s ease, transform 0.16s cubic-bezier(0.2, 1.4, 0.4, 1);
  filter: drop-shadow(0 0 6px var(--ret-col));
}
.reticle.ret-lock .ret-b {
  opacity: 1;
  transform: scale(1);
}
.reticle .ret-tl { left: 6px; top: 6px; border-right: 0; border-bottom: 0; border-top-left-radius: 6px; }
.reticle .ret-tr { right: 6px; top: 6px; border-left: 0; border-bottom: 0; border-top-right-radius: 6px; }
.reticle .ret-bl { left: 6px; bottom: 6px; border-right: 0; border-top: 0; border-bottom-left-radius: 6px; }
.reticle .ret-br { right: 6px; bottom: 6px; border-left: 0; border-top: 0; border-bottom-right-radius: 6px; }
.reticle .ret-dot {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 3px;
  height: 3px;
  margin: -1.5px 0 0 -1.5px;
  border-radius: 50%;
  background: var(--ret-col);
  box-shadow: 0 0 8px var(--ret-col);
  opacity: 0;
  transition: opacity 0.16s ease;
}
.reticle.ret-lock .ret-dot { opacity: 0.9; }
@keyframes ret-breathe {
  50% { opacity: 0.45; transform: scale(0.9); }
}

/* ---- lane W4: damage vignette — a crimson pulse at the screen edge when the
   player's HQ takes a hit (throttled in hud.ts). Pure paint: opacity only. ---- */
.dmg-vig {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  opacity: 0;
  background: radial-gradient(ellipse at center, rgba(255, 60, 40, 0) 52%, rgba(255, 64, 44, 0.18) 82%, rgba(255, 40, 30, 0.42) 100%);
}
.dmg-vig.hit {
  animation: dmg-pulse 0.9s ease-out;
}
@keyframes dmg-pulse {
  0% { opacity: 0; }
  12% { opacity: 1; }
  100% { opacity: 0; }
}

/* ---- lane W4: the kill feed slides in from the ticker's left and its tone
   stripe glows in the team's colour (radio captions glow in their own currentColor) ---- */
.toast {
  animation: hud-feed-in 0.26s cubic-bezier(0.2, 1, 0.35, 1);
}
.toast.good {
  box-shadow: var(--hud-lift), var(--hud-bevel), -10px 0 22px -8px rgba(126, 242, 155, 0.65);
}
.toast.bad {
  box-shadow: var(--hud-lift), var(--hud-bevel), -10px 0 22px -8px rgba(255, 106, 90, 0.65);
}
.toast.hint {
  box-shadow: var(--hud-lift), var(--hud-bevel), -10px 0 22px -8px rgba(255, 199, 102, 0.55);
}
.toast.radio {
  box-shadow: var(--hud-lift), var(--hud-bevel), -10px 0 22px -8px currentColor;
}
@keyframes hud-feed-in {
  from { opacity: 0; transform: translateX(-18px); }
}

/* ---- lane W4: every number the HUD reads out is mono, tabular, and reads
   like an instrument; the scrap counter ticks its way to the new value ---- */
.res #scrap,
.res .rate,
.clock,
.bb .cost,
.bb .badge,
.tab .tbadge,
.wavepill .wc,
.wavepill .wv,
.wavepill .wt,
.opspill .ov,
.pw-meter b,
.pw-tag,
.selpanel .hp,
#versus {
  font-family: var(--hud-mono);
  font-variant-numeric: tabular-nums;
}
#scrap {
  display: inline-block;
}
#scrap.tick-up {
  animation: scrap-tick-up 0.28s ease-out;
}
@keyframes scrap-tick-up {
  30% { color: #fff; transform: translateY(-2px); text-shadow: 0 0 12px rgba(255, 199, 102, 0.85); }
}

/* ---- lane W4: one panel family, tightened — every floating panel carries a
   true 1 px rim and the panel heads take the amber accent once ---- */
.topbar .res,
.topbar .clock,
.pw-meter {
  border: 1px solid var(--hud-rim);
}
.selpanel .pi {
  outline: 1px solid rgba(255, 199, 102, 0.2);
  outline-offset: 1px;
}
.card .ch b {
  color: var(--hud-amber);
}

/* ---- lane W4: the scoreboard — a team stripe under each side's column head
   in the side's own colour, and a small hull glyph marking every stat row
   (inline SVG as a mask, so the amber token paints it) ---- */
.aar-stats th.hb {
  position: relative;
}
.aar-stats th.hb::after {
  content: "";
  position: absolute;
  left: 12%;
  right: 12%;
  bottom: -1px;
  height: 2px;
  border-radius: 2px;
  background: var(--hb-col, var(--hud-amber));
  box-shadow: 0 0 8px var(--hb-col, var(--hud-amber));
}
.aar-stats th.hb:has(> i.blue) { --hb-col: var(--blue); }
.aar-stats th.hb:has(> i.red) { --hb-col: var(--red); }
.aar-stats th.hb:has(> i.green) { --hb-col: var(--side-green); }
.aar-stats th.hb:has(> i.purple) { --hb-col: var(--side-purple); }
.aar-stats td:first-child {
  position: relative;
  padding-left: 22px;
}
.aar-stats td:first-child::before {
  content: "";
  position: absolute;
  left: 4px;
  top: 50%;
  width: 11px;
  height: 11px;
  margin-top: -5.5px;
  background: var(--hud-amber);
  opacity: 0.5;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2 3 7v6c0 5 4 8 9 9 5-1 9-4 9-9V7z' fill='none' stroke='%23000' stroke-width='2.4'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2 3 7v6c0 5 4 8 9 9 5-1 9-4 9-9V7z' fill='none' stroke='%23000' stroke-width='2.4'/%3E%3C/svg%3E") center / contain no-repeat;
}


/* ---- pointers on desktop, a visible ring for the keyboard, calm on request ---- */
@media (hover: hover) {
  .bb:hover {
    border-color: var(--hud-rim-hi);
    transform: translateY(-2px);
  }
  .bb:hover .ic {
    filter: drop-shadow(0 3px 5px rgba(0, 0, 0, 0.8)) brightness(1.08);
  }
  .round:hover,
  .zb:hover,
  .chip:hover {
    border-color: var(--hud-rim-hi);
  }
  .cta:hover {
    filter: brightness(1.07);
    box-shadow: 0 6px 22px rgba(47, 125, 224, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.4);
  }
  .cta.alt:hover {
    background: #24365a;
    border-color: var(--hud-rim-hi);
    color: #fff;
    filter: none;
  }
  .cta.warn:hover {
    background: linear-gradient(180deg, #5b2b2b, #3a1b1b);
    filter: none;
  }
  .menu-links button:hover,
  .mapcard:hover {
    border-color: var(--gold);
  }
}
#hud :is(button, a, input, summary, [tabindex]):focus-visible,
.screen :is(button, a, input, summary):focus-visible {
  outline: 2px solid var(--hud-amber);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .cta,
  .bb,
  .mapcard {
    transition: none;
  }
  .toast,
  .toast.radio::before,
  .bb.ready,
  .pw.charging .pw-face {
    animation: none;
  }
  .reticle .ret-ring,
  .reticle.ret-idle .ret-ring,
  .reticle,
  .reticle .ret-b,
  .reticle .ret-dot,
  #scrap.tick-up {
    animation: none;
  }
  .reticle,
  .reticle .ret-ring,
  .reticle .ret-b,
  .reticle .ret-dot {
    transition: none;
  }
  .dmg-vig.hit {
    animation-duration: 1ms;
  }
}
`;

/** Appends the look layer once, after style.css, so its rules win the ties. */
function mountHudLook(): void {
  if (document.getElementById("hud-look")) return;
  const sheet = document.createElement("style");
  sheet.id = "hud-look";
  sheet.textContent = HUD_LOOK;
  document.head.appendChild(sheet);
}

if (typeof document !== "undefined") mountHudLook();

export interface HudApi {
  world: World;
  graphics?: { readonly hd: boolean; setHD(enabled: boolean): void };
  ctrl: Controller;
  /** The ground the camera sees (tiles; a trapezoid under the tilted view), outlined on the minimap. */
  viewQuad(): { x: number; y: number }[];
  centerCamera(wx: number, wy: number): void;
  zoomBy(factor: number): void;
  cameraPreset(view: "map" | "base" | "detail"): void;
  matchSeconds(): number;
  /** Spectator mode: each side's AI strategy name (a four-player map's four), else null. */
  strategies: PerSide<string> | null;
  enemy: { strategy: string; difficulty: string };
  /** Extra info-card line for a build option (the counter advisor). */
  cardNote?(kind: UnitKind | BuildingKind): string | null;
  /** Battlefield wrecks the player knows about (tiles), drawn as gold minimap dots. */
  wrecks?: () => { x: number; y: number }[];
  /** While a calldown is armed: the "Tap map: …" chip and its cancel (powers). */
  targetChip?: () => { label: string; cancel(): void } | null;
  /** Calldown reticles in flight (tiles), drawn as rings on the minimap. */
  calldowns?: () => { x: number; y: number; r: number; enemy: boolean }[];
  /** A big moment owns the screen (opener cards, the finale): no new hints, the hint clock stops. */
  busy?: () => boolean;
  /** Extra minimap marks (map objectives), drawn over the unit blips; k = minimap px per tile. */
  minimapOverlay?: (ctx: CanvasRenderingContext2D, k: number) => void;
  /**
   * Uncharted (mode.ts unchartedMatch, read once at the start): the map is played blind. The minimap
   * shows only what's been scouted, the pause menu has no map reveal, and the end screen reveals it.
   */
  uncharted?: boolean;
  /** A sound duel (an interactive feed): its pause menu and report buttons. Absent in single player and replays. */
  duel?: DuelHud;
  /** The match as a battle record (GameScene.battleRecord): the end screen's Copy replay JSON. Null: none to copy. */
  battleRecord?: () => object | null;
}

/**
 * A sound duel's parts of the HUD (SOUND-DUEL.md "MatchFeed and GameScene"),
 * from its feed (src/versus/feed.ts): the pause menu's line and its ways out
 * in place of "Quit to menu", and the report's buttons.
 */
export interface DuelHud {
  /** Who the other phone is: "your friend". */
  opponent: string;
  /** The input delay in ms (the pause line: "vs your friend · 🔊 400 ms"). */
  delayMs(): number;
  /** Resign, confirmed in the pause menu. `leave` ("Resign and leave"): no finale, straight to the report once it lands. */
  resign(leave: boolean): void;
  /** "Leave (no result)", confirmed: the match ends here for both phones. */
  leave(): void;
  /** The pause menu's ways out besides Resign: "Resign and leave" while the friend's packets arrive, "Leave (no result)" once the link is lost. */
  exits(): { resignAndLeave: boolean; leave: boolean };
  /** A resign is on its way: the pause menu offers none. */
  resigning(): boolean;
  /** The report's Rematch and Main menu: each leaves the duel first (its end frames go out), then reloads. */
  rematch(): void;
  menu(): void;
  /** The report's buttons between Rematch and the menu (Save battle). */
  actions(): { id: string; label: string; cls?: string; on(): void }[];
  /** A practice link (no sound): no record kept, and the report says so. */
  practice: boolean;
  /** An online duel, through the relay. */
  online?: boolean;
  /** The confirm lines, where a duel's don't fit (a four-player battle: resigning knocks you out, the others play on). */
  asks?: { resign: string; leave: string; leaveButton: string };
  /** Who played each side, for the report (a four-player online battle's names). */
  names?: Partial<PerSide<string>>;
}

/** What a duel's end screen adds: a head instead of VICTORY / DEFEAT (no result), and more buttons (Copy debug info). */
export interface EndOpts {
  head?: { title: string; cls: "win" | "lose"; sub: string };
  actions?: { id: string; label: string; cls?: string; on(): void }[];
}

export interface Hud {
  /** Every frame; `dtMs` is the frame's real time (drives hint pacing). */
  update(dtMs?: number): void;
  /** The end screen: who won, or "draw" (Robot Love), which never reads as a defeat; null: a duel with no result (`opts.head` says why). */
  showEnd(winner: Faction | "draw" | null, opts?: EndOpts): void;
  alert(msg: string, x: number, y: number): void;
  /** A small radio caption for an announcer line (tap jumps to x, y). */
  radio(msg: string, tone: string, x?: number, y?: number): void;
  /** A minimap ping; "inbound" is a bigger amber pulse for an approaching raid. */
  ping(x: number, y: number, kind?: "hit" | "inbound"): void;
  /** A tip in the ticker right now (feedback to a tap), shown for `ms`; tapping it jumps to (x, y). */
  hint(msg: string, ms?: number, x?: number, y?: number): void;
  /**
   * A one-time onboarding hint, paced through the hint queue (src/game/hints.ts):
   * at most one every 12 s, most important first, never over a banner or the
   * opener cards. Re-offering a waiting id is a no-op.
   */
  offerHint(h: HintOffer): void;
  /** Is a banner whose key starts with `prefix` showing or waiting? */
  bannerUp(prefix: string): boolean;
  /** A small toast (veteran promoted / lost…); tapping it jumps to (x, y). */
  notice(msg: string, tone: "good" | "bad" | "info", x: number, y: number): void;
  /** A plain short toast (e.g. why a calldown can't fire). */
  notify(msg: string, tone?: "bad" | "good"): void;
  /** A free-for-all player knocked out: the build dock and the ⚡ panel go, as a spectator sees the battle. */
  watchOnly(): void;
  togglePause(): void;
  destroy(): void;
}

type Tab = "build" | "defense" | "ground" | "infantry" | "air";
/** The duel exit a pause menu is asking about. */
type DuelAsk = "resign" | "resign-leave" | "leave";

/** The end screen's button that copies the match's battle record. */
const COPY_REPLAY = "📋 Copy replay JSON";

const TABS: { id: Tab; label: string }[] = [
  { id: "build", label: "Base" },
  { id: "ground", label: "Vehicles" },
  { id: "infantry", label: "Infantry" },
  { id: "air", label: "Aircraft" },
  { id: "defense", label: "Defences" }
];

const BASE: BuildingKind[] = ["fab-plant", "airpad", "assembly-bay", "tech-lab", "depot", "radar", "gantry"];
const DEFENCES: BuildingKind[] = ["wall", "gate", "turret", "flak-tower", "sam-site", "mine"];
const BUILDABLE = [...BASE, ...DEFENCES];
const GROUND: UnitKind[] = ["harvester", "stinger", "flak-crawler", "mortar", "mastodon", "juggernaut", "lancer", "goliath"];
const INFANTRY: UnitKind[] = ["trooper", "rocket-squad", "sniper", "engineer"];
const AIR: UnitKind[] = ["scout", "wasp", "raptor", "hornet", "mender", "condor"];
const UNIT_TABS: { tab: Tab; kinds: UnitKind[] }[] = [
  { tab: "ground", kinds: GROUND },
  { tab: "infantry", kinds: INFANTRY },
  { tab: "air", kinds: AIR }
];
const ALL_UNITS = UNIT_TABS.flatMap((t) => t.kinds);
/** The build-bar tab a unit's button sits on. */
const tabOf = (kind: UnitKind): Tab => UNIT_TABS.find((t) => t.kinds.includes(kind))?.tab ?? "ground";

/** Counter hints for the info card, distilled from the duel matrix (tools/balance.ts). */
const MATCHUPS: Record<UnitKind | BuildingKind, { strong: string; weak: string }> = {
  harvester: { strong: "—", weak: "Everything. Guard it." },
  scout: { strong: "Spotting through the fog", weak: "Flak, Raptors, SAMs" },
  stinger: { strong: "Flak, Mortars, Lancers, Harvesters", weak: "Wasps, Mastodons, Hornets" },
  "flak-crawler": { strong: "All aircraft", weak: "Any ground unit" },
  mortar: { strong: "Buildings, clumped armies", weak: "Stingers up close, aircraft" },
  mastodon: { strong: "Stingers, Flak, Mortars", weak: "Rocket Squads, Lancers, Wasps" },
  juggernaut: { strong: "Bases, Turrets, slow clumped armies from far away", weak: "Anything that closes in: Stingers, Wasps, Lancers, aircraft" },
  lancer: { strong: "Mastodons, Goliaths, Flak, Raptors; crosses water", weak: "Stinger swarms, Hornets" },
  goliath: { strong: "Ground armies and bases; a walking base itself", weak: "Rocket Squads, Wasps, Lancers, Hornets" },
  wasp: { strong: "Stingers, Mastodons, Goliaths, Mortars", weak: "Flak, Raptors, Lancers" },
  raptor: { strong: "Wasps, Hornets, Scouts", weak: "Flak, Lancers, SAMs" },
  hornet: { strong: "Bases, Mastodons, Goliaths, clumps", weak: "Flak, Raptors, SAMs" },
  mender: { strong: "Keeps your army alive; the only repair a Goliath takes", weak: "Anything that shoots air" },
  engineer: { strong: "Repairs friendly ground units and buildings", weak: "Unarmed; keep it behind your troops" },
  trooper: { strong: "Rocket Squads, light raids; shoots air too", weak: "Snipers, Mortars, Hornets, Turrets" },
  "rocket-squad": { strong: "Mastodons, Goliaths, Hornets, heavy armour", weak: "Troopers, Snipers, Mortars" },
  sniper: { strong: "Infantry at long range; hides in woods", weak: "Stingers, Wasps, anything armoured" },
  condor: { strong: "Drops 2 squads anywhere, over water and rock", weak: "Flak, Raptors, SAMs" },
  turret: { strong: "Raids by ground or air, infantry", weak: "Mortars, Hornets" },
  "sam-site": { strong: "Aircraft at long range", weak: "Any ground unit" },
  "assembly-bay": { strong: "Cheap squads that hold woods and Uplinks", weak: "Splash: Mortars, Hornets" },
  gantry: { strong: "Builds Goliaths, the base that walks", weak: "Always in the enemy's sight; Mortars, Hornets" },
  hq: { strong: "Swats early drone raids", weak: "Ground assaults. Guard it." },
  "fab-plant": { strong: "Ground vehicles, the heavy ones with a Tech Lab", weak: "Unarmed. Guard it." },
  airpad: { strong: "Flying drones: fast, over water and rock", weak: "Unarmed. Guard it." },
  "tech-lab": { strong: "Opens the heavy units in every factory", weak: "Unarmed. Guard it." },
  depot: { strong: "Shorter Harvester trips from far fields", weak: "Unarmed. Raiders like it." },
  radar: { strong: "A wide view through the fog", weak: "Unarmed and fragile" },
  wall: { strong: "Stopping ground units", weak: "Aircraft fly over it; Mortars break it" },
  gate: { strong: "Yours drive through, theirs are stopped", weak: "Aircraft fly over it; Mortars break it" },
  "flak-tower": { strong: "Drone packs that come close", weak: "Any ground unit" },
  mine: { strong: "Bunched enemy ground units", weak: "One blast only; aircraft fly over it" }
};

/** A Goliath's weapon systems in the order damage takes them, with short labels for the selection panel. */
const GOLIATH_STRIP: { k: GoliathWeapon; short: string }[] = [
  { k: "mortars", short: "Mortars" },
  { k: "laser", short: "Laser" },
  { k: "cannons", short: "Cannons" },
  { k: "mg", short: "MG" }
];

/** A Goliath's state for the selection panel: walking, anchoring (with progress), anchored, packing up, or on a lift. */
function goliathMode(u: Unit): string {
  const g = u.goliath!;
  if (g.lift) return g.lift.phase === "hooking" ? "Condors hooking on…" : "⇡ On a lift";
  const pct = `${Math.floor(modeProgress(u) * 20) * 5}%`;
  if (g.mode === "anchoring") return `⚓ Anchoring ${pct}`;
  if (g.mode === "packing") return `⇡ Packing up ${pct}`;
  return g.mode === "anchored" ? "⚓ Anchored" : "Walking";
}

/** One weapon system's state: firing, held (grounded to its machine guns on a lift), rebooting or offline. */
function weaponState(u: Unit, k: GoliathWeapon): "on" | "held" | "boot" | "off" {
  const ws = u.goliath!.weapons[k];
  if (ws.online) return weaponReady(u, k) ? "on" : "held";
  return ws.reboot >= 0 ? "boot" : "off";
}

/** Compact labels for the narrow build buttons. */
const SHORT: Partial<Record<UnitKind | BuildingKind, string>> = {
  "fab-plant": "Fab", "tech-lab": "Tech", "sam-site": "SAM", "flak-crawler": "Flak", harvester: "Harvester",
  "assembly-bay": "Bay", "flak-tower": "Flak Tower", trooper: "Troopers", "rocket-squad": "Rockets", sniper: "Snipers"
};

const MINIMAP_PX = 256;
/** Under Uncharted, unscouted ground on the minimap: solid (the usual shroud's colour, opaque). */
const MINIMAP_SHROUD = "rgb(5,7,12)";
/**
 * Minimap marks in side colours, not friend and foe: blue is blue on both
 * phones of a sound duel. Unit blips come in two tints of each side's colour,
 * the brighter one for our own army so it still stands out. Blue's own tint
 * and red's foe tint are the two the minimap always used, so blue's player
 * sees it exactly as before; a red player sees red lifted a step and blue
 * dimmed by about the same step (7 L*), still clear of blue's building fill.
 */
const MINIMAP_SIDE: Record<Faction, { building: string; own: string; foe: string; ring: string; goliath: string; goliathRim: string }> = {
  blue: { building: "#3d8bff", own: "#9fd0ff", foe: "#78bcff", ring: "rgba(159,208,255,0.6)", goliath: "#cfe8ff", goliathRim: "#1d4f8f" },
  red: { building: "#ff4a3a", own: "#ffccc2", foe: "#ffb0a0", ring: "rgba(255,140,120,0.6)", goliath: "#ff7a66", goliathRim: "#5a0f08" },
  green: { building: "#2fbf55", own: "#c2f7cf", foe: "#8ee6a4", ring: "rgba(150,240,170,0.6)", goliath: "#c8ffd6", goliathRim: "#0f4d22" },
  purple: { building: "#9a55ff", own: "#e3ccff", foe: "#c9a8ff", ring: "rgba(200,160,255,0.6)", goliath: "#e6d4ff", goliathRim: "#3a1270" }
};

/**
 * The minimap blip of one of side `f`'s units, as `pov`'s player sees it. A
 * spectator (null) has no army of its own and sees what blue's player sees,
 * which is what spectators have always seen.
 */
export function minimapDot(f: Faction, pov: Faction | null): string {
  const side = MINIMAP_SIDE[f];
  return f === (pov ?? "blue") ? side.own : side.foe;
}

/**
 * Under Uncharted, the minimap's unexplored tiles as solid rects (x, y, w, h, … in px of an S-px
 * minimap): a run per row, on whole pixels, covering every pixel an unexplored tile touches —
 * translucent tiles meeting mid-pixel would let the map's thumbnail through at their seams.
 */
export function shroudRects(vis: ArrayLike<number>, W: number, H: number, S: number): number[] {
  const k = S / W;
  const out: number[] = [];
  for (let ty = 0; ty < H; ty++) {
    const y0 = Math.floor(ty * k);
    const y1 = Math.ceil((ty + 1) * k);
    for (let tx = 0; tx < W; ) {
      if (vis[ty * W + tx] !== Vis.Unexplored) {
        tx++;
        continue;
      }
      const run = tx;
      while (tx < W && vis[ty * W + tx] === Vis.Unexplored) tx++;
      const x0 = Math.floor(run * k);
      out.push(x0, y0, Math.ceil(tx * k) - x0, y1 - y0);
    }
  }
  return out;
}

const escHtml = (s: string) => s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]!);

/** Uncharted's end-screen reveal: the map played blind, its name, share code and whole thumbnail. */
export function revealHtml(mapId: string): string {
  const def = mapById(mapId);
  const code = def.random ? ` <small style="opacity:0.7">#${escHtml(def.random.code)}</small>` : "";
  return `<div class="aar-tip reveal" style="flex-direction:row;align-items:center;gap:12px;text-align:left">
    <img src="${mapThumbUrl(mapId)}" alt="" draggable="false" width="76" height="76" style="flex:none;border-radius:8px"/>
    <div style="display:flex;flex-direction:column;gap:2px;min-width:0">
      <b>Revealed</b><span>${escHtml(def.name)}${code}</span>
      <small style="color:#c3cde0">Play it again from the 🎲 card</small>
    </div></div>`;
}

/** A portrait in a side's paint (ours unless told otherwise): red's units and buildings show red, whoever is looking. */
const icon = (kind: string, f: Faction = PLAYER) => iconUrl(kind, f);

export function createHud(api: HudApi): Hud {
  const root = document.getElementById("hud")!;
  root.innerHTML = `
    <div class="dmg-vig" id="dmg-vig" aria-hidden="true"></div>
    <div class="topbar">
      <div class="res" id="res"><span class="gear">⚙</span><span id="scrap">0</span><span class="rate" id="rate"></span></div>
      <div class="clock" id="clock">0:00</div>
      <div id="versus" class="versus" hidden></div>
      <div class="wavepill" id="wavepill" hidden></div>
      <div class="opspill" id="opspill" hidden></div>
    </div>
    <div class="tl">
      <button id="btn-menu" class="round" aria-label="Pause" title="Pause (P)"></button>
      <button id="btn-mute" class="round" aria-label="Mute all" title="Mute all (sound settings in the pause menu)"></button>
    </div>
    <div id="toasts" class="toasts"></div>
    <div id="banner" class="banner" hidden></div>
    <div class="minimap-wrap"><canvas id="minimap"></canvas></div>
    <div class="reticle ret-idle" id="reticle" aria-hidden="true">
      <span class="ret-ring"></span>
      <span class="ret-b ret-tl"></span><span class="ret-b ret-tr"></span><span class="ret-b ret-bl"></span><span class="ret-b ret-br"></span>
      <span class="ret-dot"></span>
    </div>
    <div class="zoombtns">
      <div class="camera-presets">
        <button id="zoom-map" class="zb" title="Whole battlefield (0)">Map</button>
        <button id="zoom-base" class="zb" title="Return to base (Home)">Base</button>
        <button id="zoom-detail" class="zb" title="Inspect your selected building or view centre (Z)">Detail</button>
      </div>
      <button id="zoom-in" class="zb" aria-label="Zoom in" title="Zoom in (+)">+</button>
      <button id="zoom-out" class="zb" aria-label="Zoom out" title="Zoom out (−)">−</button>
    </div>
    <div class="dock">
      <div class="ctx">
        <div class="selpanel" id="selpanel" hidden></div>
        <div class="chips" id="chips"></div>
      </div>
      <div class="buildbar">
        <div class="tabs" id="tabs"></div>
        <div class="grid" id="grid"></div>
      </div>
    </div>
    <div id="card" class="card" hidden></div>
    <div id="pause" class="screen" role="dialog" aria-modal="true" aria-labelledby="p-title" tabindex="-1" hidden></div>
    <div id="endscreen" class="screen" hidden></div>
  `;
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const scrapEl = $("#scrap");
  const rateEl = $("#rate");
  const clockEl = $("#clock");
  const chipsEl = $("#chips");
  const selEl = $("#selpanel");
  const tabsEl = $("#tabs");
  const gridEl = $("#grid");
  const cardEl = $("#card");
  const pauseEl = $("#pause");
  const endEl = $("#endscreen");
  const toastsEl = $("#toasts");
  const bannerEl = $("#banner");
  const minimap = $<HTMLCanvasElement>("#minimap");
  // lane W4: the centre reticle and the HQ damage vignette (decorative, hud.ts-owned nodes)
  const reticleEl = $("#reticle");
  const vigEl = $("#dmg-vig");
  minimap.width = MINIMAP_PX;
  minimap.height = MINIMAP_PX;
  const mctx = minimap.getContext("2d")!;
  const uncharted = !!api.uncharted;
  // (under Uncharted it only ever shows through scouted tiles: drawMinimap)
  const thumb = new Image();
  thumb.src = mapThumbUrl(api.world.mapId);
  // the ticker and banner sit under whatever the top band really occupies (src/ui/layout.ts)
  const layout = mountHudLayout(root);

  // keep HUD touches from reaching the game canvas
  const shield = (el: HTMLElement) => el.addEventListener("pointerdown", (e) => e.stopPropagation());
  [root.querySelector(".dock"), root.querySelector(".tl"), root.querySelector(".zoombtns"), cardEl, toastsEl, bannerEl]
    .forEach((el) => el && shield(el as HTMLElement));

  const w = api.world;
  const f = () => w.factions[PLAYER];
  // Last Stand: wave pill, call-wave chip, minimap arrow, end screen
  const surv = w.survival
    ? createSurvivalHud($("#wavepill"), w, { ctrl: api.ctrl, spectator: api.ctrl.spectator, centerCamera: api.centerCamera })
    : null;
  /** Reload straight into another match ("1", "spectate", "daily", "op:<id>"). */
  const relaunch = (token: string) => {
    try {
      sessionStorage.setItem("battledrones.rematch", token);
    } catch {
      /* ignore */
    }
    fullscreen.reload();
  };
  // Ops: goal pill under the clock, objectives card, end-screen stars (ui/ops.ts)
  const ops = w.ops ? createOpsHud($("#opspill"), root, w, { rematch: relaunch }) : null;

  // ---------------------------------------------------------- build bar ---
  let tab: Tab = "build";
  const buttons = new Map<string, HTMLButtonElement>();
  /** Cached child elements of each build button (no per-frame DOM queries), and the price its label shows. */
  const parts = new Map<string, { prog: HTMLElement; lock: HTMLElement; badge: HTMLElement; cost: HTMLElement; price: number }>();

  for (const t of TABS) {
    const b = document.createElement("button");
    b.className = "tab";
    b.dataset.tab = t.id;
    b.innerHTML = `<span class="tl2">${t.label}</span><span class="tbadge" hidden></span>`;
    b.addEventListener("click", () => {
      sfx.play("click", 0.5);
      tab = t.id;
      renderGrid();
    });
    tabsEl.appendChild(b);
  }

  const makeButton = (key: string, kind: string, cost: number, name: string, onTap: () => void, onInfo: () => void) => {
    const b = document.createElement("button");
    b.className = "bb";
    b.dataset.key = key;
    b.innerHTML = `
      <img class="ic" src="${icon(kind)}" alt="" draggable="false" />
      <span class="nm">${name}</span>
      <span class="cost">${cost}</span>
      <span class="badge" hidden></span>
      <span class="prog" hidden></span>
      <span class="lock" role="img" aria-label="Locked" hidden></span>`;
    // long-press (touch) or right-click (mouse) opens the info card
    let timer = 0;
    let longFired = false;
    b.addEventListener("pointerdown", (e) => {
      longFired = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        longFired = true;
        if (navigator.vibrate) navigator.vibrate(8);
        onInfo();
      }, 420);
      if (e.button === 2) {
        window.clearTimeout(timer);
        onInfo();
        longFired = true;
      }
    });
    const clear = () => window.clearTimeout(timer);
    b.addEventListener("pointerup", clear);
    b.addEventListener("pointerleave", clear);
    b.addEventListener("pointercancel", clear);
    b.addEventListener("contextmenu", (e) => e.preventDefault());
    b.addEventListener("click", () => {
      if (longFired) return;
      onTap();
    });
    buttons.set(key, b);
    parts.set(key, {
      prog: b.querySelector<HTMLElement>(".prog")!,
      lock: b.querySelector<HTMLElement>(".lock")!,
      badge: b.querySelector<HTMLElement>(".badge")!,
      cost: b.querySelector<HTMLElement>(".cost")!,
      price: cost
    });
    return b;
  };

  for (const kind of BUILDABLE)
    makeButton(`b:${kind}`, kind, BUILDINGS[kind].cost, SHORT[kind] ?? BUILDINGS[kind].name, () => {
      // (a sound duel: orders still on their way count as applied, controller.ts BuildView)
      const view = api.ctrl.view();
      const p = view.pending;
      if (p?.kind === kind && p.ready) {
        api.ctrl.placing = kind;
        api.ctrl.clearSelection();
        sfx.play("click");
        return;
      }
      if (p) {
        toast(p.kind === kind ? "Under construction…" : "Already constructing a building");
        return;
      }
      const why = buildingBlocker(w, PLAYER, kind);
      if (why) return toast(why);
      if (view.scrap < BUILDINGS[kind].cost) {
        radioCue("no-scrap");
        return toast("Not enough scrap");
      }
      api.ctrl.enqueue({ type: "startBuilding", faction: PLAYER, building: kind });
      sfx.play("click");
    }, () => showCard(kind));

  for (const kind of ALL_UNITS)
    makeButton(`u:${kind}`, kind, unitCost(w, PLAYER, kind), SHORT[kind] ?? UNITS[kind].name, () => {
      const why = unitBlocker(w, PLAYER, kind);
      if (why) return toast(why);
      const view = api.ctrl.view();
      if (view.scrap < unitCost(w, PLAYER, kind)) {
        radioCue("no-scrap");
        return toast("Not enough scrap");
      }
      // (infantry: a selected anchored Goliath first, else the shortest queue, Bays and Goliaths alike)
      const at = pickProducer(w, kind, api.ctrl.selectedUnits, view);
      if (!at) return toast(kind === "goliath" ? "Gantry busy" : "Production queue full");
      api.ctrl.enqueue({ type: "produce", faction: PLAYER, buildingId: at.id, unit: kind });
      sfx.play("click");
    }, () => showCard(kind));

  function renderGrid(): void {
    gridEl.innerHTML = "";
    const keys =
      tab === "build" ? BASE.map((k) => `b:${k}`) :
        tab === "defense" ? DEFENCES.map((k) => `b:${k}`) : UNIT_TABS.find((t) => t.tab === tab)!.kinds.map((k) => `u:${k}`);
    for (const k of keys) gridEl.appendChild(buttons.get(k)!);
    for (const el of tabsEl.querySelectorAll<HTMLButtonElement>(".tab")) {
      const selected = el.dataset.tab === tab;
      el.classList.toggle("on", selected);
      el.setAttribute("aria-pressed", String(selected));
    }
    cardEl.hidden = true;
  }
  renderGrid();

  // ------------------------------------------------------------ info card ---
  function showCard(kind: UnitKind | BuildingKind): void {
    const isUnit = kind in UNITS;
    const s = isUnit ? UNITS[kind as UnitKind] : BUILDINGS[kind as BuildingKind];
    const m = MATCHUPS[kind];
    const rows: string[] = [];
    // (a Goliath's price climbs with every one you have: the card shows today's)
    const cost = isUnit ? unitCost(w, PLAYER, kind as UnitKind) : s.cost;
    rows.push(`<tr><td>Cost</td><td>${cost}</td><td>HP</td><td>${s.hp}</td></tr>`);
    /** A Goliath's four weapon systems, in a table of their own after the cost. */
    let weapons = "";
    if (kind === "goliath") {
      rows.push(`<tr><td>Price</td><td colspan="3">+${Math.round(GOLIATH.costStep * 100)}% for each Goliath you have</td></tr>`);
      // four weapon systems instead of one: the longest reach goes first as it is hurt
      weapons = `<table class="gwt"><tr class="gw-head"><td>Weapon</td><td>Range</td><td></td></tr>${GOLIATH_STRIP.map(({ k }) => {
        const ws = GOLIATH.weapons[k];
        const off = ws.lostBelow > 0 ? `offline below ${Math.round(ws.lostBelow * 100)}%` : "always on";
        return `<tr><td>${ws.name}</td><td>${ws.range}</td><td>${off}${ws.targets === "both" ? " · air too" : ""}</td></tr>`;
      }).join("")}</table>`;
    } else if (s.dps > 0) {
      const tgt = s.targets === "both" ? "Air + Ground" : s.targets === "air" ? "Air" : "Ground";
      rows.push(`<tr><td>DPS</td><td>${s.dps}</td><td>Range</td><td>${s.range}</td></tr>`);
      rows.push(`<tr><td>Hits</td><td colspan="3">${tgt}${s.splash ? " · splash" : ""}${s.minRange ? ` · min range ${s.minRange}` : ""}</td></tr>`);
    }
    if (isUnit) {
      const u = UNITS[kind as UnitKind];
      rows.push(`<tr><td>Speed</td><td>${u.speed}</td><td>Armor</td><td>${u.armor}</td></tr>`);
      if (u.heal) rows.push(`<tr><td>Repair</td><td colspan="3">${u.heal} HP/s</td></tr>`);
      // a squad is one unit drawn as several robots; the Condor is a flying bus
      if (u.squad) rows.push(`<tr><td>Squad</td><td colspan="3">${u.squad} robots · firepower drops as they fall</td></tr>`);
      if (u.capacity) rows.push(`<tr><td>Cargo</td><td colspan="3">Carries ${u.capacity} squads · unarmed</td></tr>`);
      if (kind === "goliath") rows.push(`<tr><td>Repair</td><td colspan="3">Menders only</td></tr>`);
      rows.push(`<tr><td>Built at</td><td colspan="3">${BUILDINGS[u.builtAt].name}${u.requires ? ` + ${BUILDINGS[u.requires].name}` : ""}</td></tr>`);
    } else {
      const b = BUILDINGS[kind as BuildingKind];
      // every prerequisite, ticked off as it stands (the Gantry needs all four)
      if (b.requiresAll)
        rows.push(`<tr><td>Needs</td><td colspan="3" class="needs">${b.requiresAll
          .map((k) => (hasBuilding(w, PLAYER, k) ? `<span class="have">✓ ${BUILDINGS[k].name}</span>` : `<span>${BUILDINGS[k].name}</span>`))
          .join(" ")}</td></tr>`);
      if (b.unique) rows.push(`<tr><td>Limit</td><td colspan="3">One per side</td></tr>`);
    }
    const note = api.cardNote?.(kind) ?? null;
    const view = api.ctrl.view();
    const queuedHere = isUnit
      ? queuesOf(w, PLAYER, kind as UnitKind).reduce((n, p) => n + p.queue.filter((q) => q.kind === kind).length + view.extra(p.id, kind as UnitKind), 0)
      : 0;
    cardEl.innerHTML = `
      <div class="ch"><img src="${icon(kind)}" alt="" /><div><b>${s.name}</b><p>${s.role}</p></div>
      <button class="x" id="card-x">✕</button></div>
      ${weapons ? `<table>${rows.slice(0, 2).join("")}</table>${weapons}<table>${rows.slice(2).join("")}</table>` : `<table>${rows.join("")}</table>`}
      ${m ? `<p class="good">▲ ${m.strong}</p><p class="bad">▼ ${m.weak}</p>` : ""}
      ${note ? `<p class="ctr">⚔ ${note}</p>` : ""}
      ${queuedHere > 0 ? `<button class="cta small" id="card-cancel">Cancel one (${queuedHere} queued)</button>` : ""}
      ${!isUnit && view.pending?.kind === kind ? `<button class="cta small warn" id="card-cancel-b">Cancel construction</button>` : ""}`;
    cardEl.hidden = false;
    layout.refresh(true); // (portrait: kept under the band at its real height)
    cardEl.querySelector("#card-x")!.addEventListener("click", () => (cardEl.hidden = true));
    cardEl.querySelector("#card-cancel")?.addEventListener("click", () => {
      const now = api.ctrl.view();
      const p = queuesOf(w, PLAYER, kind as UnitKind).find((p) => p.queue.some((q) => q.kind === kind) || now.extra(p.id, kind as UnitKind) > 0);
      if (p) api.ctrl.enqueue({ type: "cancelProduce", faction: PLAYER, buildingId: p.id, unit: kind as UnitKind });
      cardEl.hidden = true;
    });
    cardEl.querySelector("#card-cancel-b")?.addEventListener("click", () => {
      api.ctrl.enqueue({ type: "cancelBuilding", faction: PLAYER });
      api.ctrl.placing = null;
      cardEl.hidden = true;
    });
  }

  // --------------------------------------------------------------- chips ---
  type Chip = { id: string; label: string; cls?: string; on: () => void; active?: boolean };
  let lastChipKey = "";
  let lastChipShape = "";
  /** The class each chip was last given (so a refused tap's "nope" shake survives a label tick). */
  let chipCls: string[] = [];
  const chipClass = (c: Chip) => `chip ${c.cls ?? ""} ${c.active ? "active" : ""}`;
  /** The chips as last rendered: a tap runs the current chip's action (one updated in place may now do something else). */
  let chipList: Chip[] = [];
  function renderChips(list: Chip[]): void {
    chipList = list;
    const key = list.map((c) => c.id + (c.active ? "*" : "") + (c.cls ?? "") + c.label).join("|");
    if (key === lastChipKey) return;
    lastChipKey = key;
    // same chips, only a label or style ticked (the call-wave bonus, ✓ Place
    // turning ⚠ Blocked): update in place so a tap in progress isn't lost to a rebuilt button
    const shape = list.map((c) => c.id + (c.active ? "*" : "")).join("|");
    if (shape === lastChipShape && chipsEl.children.length === list.length) {
      list.forEach((c, i) => {
        const el = chipsEl.children[i] as HTMLElement;
        if (el.textContent !== c.label) el.textContent = c.label;
        const cls = chipClass(c);
        if (chipCls[i] !== cls) el.className = chipCls[i] = cls;
      });
      return;
    }
    lastChipShape = shape;
    chipCls = list.map(chipClass);
    chipsEl.innerHTML = "";
    list.forEach((c, i) => {
      const b = document.createElement("button");
      b.className = chipClass(c);
      b.dataset.id = c.id;
      b.textContent = c.label;
      b.addEventListener("click", () => {
        sfx.play("click", 0.5);
        chipList[i]?.on();
      });
      chipsEl.appendChild(b);
    });
  }

  /** Shake chip `id` with a buzz: that tap was refused. */
  function nope(id: string): void {
    sfx.play("deny", 0.6);
    const el = chipsEl.querySelector<HTMLElement>(`.chip[data-id="${id}"]`);
    if (!el) return;
    el.classList.remove("nope");
    void el.offsetWidth;
    el.classList.add("nope");
  }

  /**
   * The selected Goliaths' chip, one id through every state so it updates in
   * place: ⚓ Anchor (or ⚠ why it can't here, which says so and shakes), ⇡ Pack
   * up once anchored, and a progress readout while digging in or packing up
   * (the G key does the same). On a narrow phone the progress is short ("⚓
   * 40%": the panel above says it in full) and a reason wraps onto two lines,
   * so the row stays one row. Null with no Goliath on the ground selected.
   */
  function goliathChip(gs: Unit[], narrow: boolean): Chip | null {
    if (gs.length === 0) return null;
    const ctrl = api.ctrl;
    const walking = gs.filter((g) => g.goliath!.mode === "walking");
    if (walking.length > 0) {
      // (any one that can dig in makes it ⚓ Anchor: those that can, do)
      const why = walking.every((g) => anchorBlocker(w, g)) ? anchorBlocker(w, walking[0]!) : null;
      if (why)
        return { id: "anchor", label: `⚠ ${why}`, cls: "anchor bad", on: () => (ctrl.toggleAnchor(), nope("anchor")) };
      return { id: "anchor", label: "⚓ Anchor", cls: "anchor go", on: () => ctrl.toggleAnchor() };
    }
    if (gs.some((g) => g.goliath!.mode === "anchored"))
      return { id: "anchor", label: "⇡ Pack up", cls: "anchor", on: () => ctrl.toggleAnchor() };
    // digging in or packing up: progress only (the one furthest from done)
    const slow = gs.reduce((a, b) => (modeProgress(b) < modeProgress(a) ? b : a));
    const short = `${slow.goliath!.mode === "packing" ? "⇡" : "⚓"} ${Math.floor(modeProgress(slow) * 20) * 5}%`;
    return { id: "anchor", label: narrow ? short : goliathMode(slow), cls: "info", on: () => {} };
  }

  // ------------------------------------------------------ selection panel ---
  let lastSelKey = "";
  /**
   * What ticks between rebuilds, updated in place: a building's or a
   * Goliath's HP, its head queue item's progress bar, a Goliath digging in
   * or packing up.
   */
  let selHpEl: HTMLElement | null = null;
  let selHeadEl: HTMLElement | null = null;
  let selModeEl: HTMLElement | null = null;
  type Live = { hp: string; head: string; mode?: string };

  /** A producer's queue as cancel buttons (`p`: the building's or anchored Goliath's id, on side `f`). */
  const queueHtml = (p: number, q: readonly QueueItem[], f: Faction) =>
    `<div class="queue">${q
      .map((it) => `<button class="qi" data-p="${p}" data-kind="${it.kind}"><img src="${icon(it.kind, f)}" alt=""/><span class="qp" style="height:0%"></span></button>`)
      .join("")}</div>`;
  /** How far the head of a queue is (a CSS height). */
  const headShare = (q: readonly QueueItem[]) => {
    const head = q[0];
    return `${Math.round((head ? 1 - head.remaining / (UNITS[head.kind].buildTime * TICK_RATE) : 0) * 100)}%`;
  };

  /**
   * One Goliath's panel: its mode (and progress), its weapon systems (firing,
   * held on a lift, rebooting or offline), HP and, ours and anchored, its
   * training queue with cancel buttons. Rebuilt only when that structure
   * changes (HP and progress tick in place), so a tap on the queue isn't lost.
   * The enemy's, or any to a spectator: information only.
   */
  function goliathPanel(u: Unit): { key: string; html: string; live: Live } {
    const g = u.goliath!;
    const st = UNITS[u.kind];
    const own = u.faction === PLAYER && !api.ctrl.spectator;
    const states = GOLIATH_STRIP.map(({ k }) => weaponState(u, k));
    const mode = g.lift ? g.lift.phase : g.mode;
    const key = `g${u.id}:${mode}:${states.join(",")}:${g.queue.map((q) => q.kind).join(",")}:${u.rank}:${u.kills}:${own}`;
    const title = `${st.name}${u.rank ? ` <span class="rank">${stars(u.rank)}</span>` : ""}${u.kills ? ` · ${killsLabel(u.kills)}` : ""}`;
    const said = { on: "firing", held: "held on the lift", boot: "rebooting", off: "offline" };
    const strip = GOLIATH_STRIP.map(
      ({ k, short }, i) => `<span class="gw ${states[i]}" title="${GOLIATH.weapons[k].name}: ${said[states[i]!]}">${short}</span>`
    ).join("");
    // ours, anchored: it trains squads, and under Nomads or Goliath Armada Harvesters too (a queue that
    // stopped when it packed up stays cancellable)
    const train = !own
      ? ""
      : g.queue.length > 0
        ? queueHtml(u.id, g.queue, u.faction)
        : g.mode === "anchored" && !g.lift
          ? `<span class="hint">${goliathBase(w) ? "Trains Harvesters and squads" : "Trains squads"} · tap the map to rally</span>`
          : "";
    const live: Live = { hp: `${Math.ceil(u.hp)} / ${st.hp}`, head: headShare(g.queue), mode: goliathMode(u) };
    // (short landscape screens put the name and the HP line side by side: style.css)
    const html = `<img class="pi" src="${icon(u.kind, u.faction)}" alt=""/><div class="pt"><div class="ghead"><b>${title}</b>
      <span class="gline"><span class="hp">${live.hp}</span><span class="gmode">${live.mode}</span></span></div>
      <span class="gweap">${strip}</span>${train}</div>`;
    return { key, html, live };
  }

  function renderSelection(): void {
    const ctrl = api.ctrl;
    let html = "";
    let key = "";
    let live: Live | null = null;
    if (ctrl.selectedBuilding !== null) {
      const b = w.buildings.get(ctrl.selectedBuilding);
      if (b) {
        const st = BUILDINGS[b.kind];
        // rebuilt only when the queue itself changes: HP and progress tick in
        // place below, so a tap on a queue button (cancel) isn't lost to a rebuild
        key = `b${b.id}:${b.queue.map((x) => x.kind).join(",")}`;
        live = { hp: `${Math.ceil(b.hp)} / ${st.hp}`, head: headShare(b.queue) };
        // producers say how to set a rally point here (it used to be a chip; the row needs the room);
        // an outpost (built in a Goliath's ring) that it doesn't count as base
        const rally = isProducer(b.kind);
        const note = b.outpost
          ? "Outpost: doesn't extend build range"
          : rally && !ctrl.spectator ? "Tap the map to set a rally point" : st.role;
        html = `<img class="pi" src="${icon(b.kind, b.faction)}" alt=""/><div class="pt"><b>${st.name}${b.outpost ? ' <span class="outpost">· Outpost</span>' : ""}</b>
          <span class="hp">${Math.ceil(b.hp)} / ${st.hp}</span>
          ${b.queue.length ? queueHtml(b.id, b.queue, b.faction) : `<span class="hint">${note}</span>`}</div>`;
      }
    } else if (ctrl.selectedUnits.size > 0) {
      const counts = new Map<UnitKind, number>();
      /** Squads riding in the selected Condors, by kind. */
      const aboard = new Map<UnitKind, number>();
      /** Whose they are (a selection is one side's). */
      let side: Faction = PLAYER;
      for (const id of ctrl.selectedUnits) {
        const u = w.units.get(id);
        if (!u) continue;
        side = u.faction;
        counts.set(u.kind, (counts.get(u.kind) ?? 0) + 1);
        for (const p of u.passengers ?? []) aboard.set(p.kind, (aboard.get(p.kind) ?? 0) + 1);
      }
      key = `u:${side}:${[...counts].map(([k, n]) => k + n).join(",")}|${[...aboard].map(([k, n]) => k + n).join(",")}`;
      if (ctrl.selectedUnits.size === 1) {
        const u = w.units.get([...ctrl.selectedUnits][0]!);
        if (u?.goliath) ({ key, html, live } = goliathPanel(u));
        else if (u) {
          // a Condor on a lift shows the Goliath it carries
          const lifting = liftedBy(w, u);
          key += `:${Math.round(u.hp)}:${u.rank}:${u.kills}:${(u.passengers ?? []).map((p) => `${p.id}/${squadAlive(p)}`).join(",")}:${lifting?.goliath!.lift!.phase ?? ""}`;
          const st = UNITS[u.kind];
          // veterans earn a callsign: "★★ Viper · Lancer · 9 kills"
          const title =
            u.rank >= NAMED_RANK
              ? heroLine(w, u).replace(/^(★+)/, '<span class="rank">$1</span>')
              : `${st.name}${u.rank ? ` <span class="rank">${stars(u.rank)}</span>` : ""}${u.kills ? ` · ${killsLabel(u.kills)}` : ""}`;
          // a squad counts its robots still standing ("4/5 robots")
          const n = squadSize(u.kind);
          const robots = n > 1 ? `<span class="robots"> · ${squadAlive(u)}/${n} robots</span>` : "";
          // a Condor shows who is aboard, seat by seat, instead of its role line (or the Goliath it lifts)
          const transport = isTransport(u.kind);
          const empty =
            mine("gantry") || [...w.units.values()].some((o) => o.goliath && o.faction === PLAYER)
              ? `<span class="hint">Empty: tap a squad to load it</span><span class="hint">Select two and tap a Goliath to lift it</span>`
              : `<span class="hint">Empty: tap a squad to load it</span>`;
          const how = u.faction === PLAYER && !ctrl.spectator;
          const hint = lifting
            ? lifting.goliath!.lift!.phase === "hooking"
              ? `<span class="hint">Hooking onto a Goliath</span>`
              : `<span class="hint">Carrying a Goliath</span>${how ? `<span class="hint">Long-press the map to set it down</span>` : ""}`
            : transport
              ? (u.passengers?.length ?? 0) > 0 || ctrl.spectator ? "" : empty
              : `<span class="hint">${st.role}</span>`;
          const hold = lifting
            ? `<div class="cargo"><span class="seat lift" title="Goliath"><img src="${icon("goliath", u.faction)}" alt=""/></span></div>`
            : transport ? cargoHtml(u) : "";
          html = `<img class="pi" src="${icon(u.kind, u.faction)}" alt=""/><div class="pt"><b class="${u.rank >= NAMED_RANK ? "hero" : ""}">${title}</b>
            <span class="hp">${Math.ceil(u.hp)} / ${st.hp}${robots}</span>${hint}</div>${hold}`;
        }
      } else {
        html = `<div class="group">${[...counts]
          .map(([k, n]) => `<span class="gi"><img src="${icon(k, side)}" alt=""/><b>${n}</b></span>`)
          .join("")}${[...aboard]
          .map(([k, n]) => `<span class="gi aboard" title="Aboard a Condor"><img src="${icon(k, side)}" alt=""/><b>${n}</b></span>`)
          .join("")}</div>`;
      }
    }
    if (key !== lastSelKey) {
      lastSelKey = key;
      selEl.hidden = html === "";
      selEl.innerHTML = html;
      selHpEl = live ? selEl.querySelector<HTMLElement>(".hp") : null;
      selHeadEl = live ? selEl.querySelector<HTMLElement>(".qi .qp") : null;
      selModeEl = live?.mode !== undefined ? selEl.querySelector<HTMLElement>(".gmode") : null;
      // (each button names its producer: a building, or an anchored Goliath)
      selEl.querySelectorAll<HTMLButtonElement>(".qi").forEach((el) =>
        el.addEventListener("click", () => {
          if (ctrl.spectator) return;
          ctrl.enqueue({
            type: "cancelProduce", faction: PLAYER, buildingId: Number(el.dataset.p), unit: el.dataset.kind as UnitKind
          });
          sfx.play("sell", 0.5);
        })
      );
    }
    if (live) {
      if (selHpEl && selHpEl.textContent !== live.hp) selHpEl.textContent = live.hp;
      if (selHeadEl && selHeadEl.style.height !== live.head) selHeadEl.style.height = live.head;
      if (selModeEl && live.mode !== undefined && selModeEl.textContent !== live.mode) selModeEl.textContent = live.mode;
    }
  }
  shield(selEl);

  // ------------------------------------------------------------- toasts ---
  function toast(msg: string, onTap?: () => void, cls = "", ms = 2200): void {
    const t = document.createElement("div");
    t.className = `toast ${cls}`;
    const tx = document.createElement("span");
    tx.className = "tx";
    tx.textContent = msg;
    t.appendChild(tx);
    if (onTap) t.addEventListener("click", onTap);
    // nothing to tap: let touches fall through to the battlefield underneath
    else t.classList.add("passive");
    toastsEl.appendChild(t);
    // the ticker keeps two lines at most: the newest pushes the oldest out (a
    // waiting reader's hint outlives a burst of alerts)
    while (toastsEl.children.length > 2) {
      const kids = [...toastsEl.children].filter((c) => c !== t);
      const old = kids.find((c) => c.classList.contains("out")) ?? kids.find((c) => !c.classList.contains("hint")) ?? kids[0];
      old?.remove();
    }
    setTimeout(() => t.classList.add("out"), ms);
    setTimeout(() => t.remove(), ms + 500);
  }

  // ------------------------------------------------------------ banners ---
  // Big centre-top callouts for announce(): one at a time, the more
  // important line pre-empts, others wait in a short queue.
  let bannerCur: Announcement | null = null;
  let bannerTimer = 0;
  const bannerQueue: Announcement[] = [];
  const prio = (a: Announcement) => a.priority ?? 2;
  function showBanner(a: Announcement): void {
    bannerCur = a;
    bannerEl.className = `banner ${a.tone ?? "info"}`;
    bannerEl.innerHTML = `<b></b>${a.sub ? "<span></span>" : ""}`;
    bannerEl.querySelector("b")!.textContent = a.text;
    if (a.sub) bannerEl.querySelector("span")!.textContent = a.sub;
    bannerEl.hidden = false;
    layout.refresh(true); // centre it under the band at its real width
    // restart the entrance animation
    void bannerEl.offsetWidth;
    bannerEl.classList.add("in");
    layout.refresh(true); // (landscape: the ticker steps under it)
    window.clearTimeout(bannerTimer);
    bannerTimer = window.setTimeout(() => {
      bannerEl.classList.remove("in");
      bannerEl.classList.add("out");
      bannerTimer = window.setTimeout(() => {
        bannerEl.hidden = true;
        bannerCur = null;
        const next = bannerQueue.shift();
        if (next) showBanner(next);
        else layout.refresh(true);
      }, 260);
    }, prio(a) <= 1 ? 3000 : 2200);
  }
  bannerEl.addEventListener("click", () => {
    if (bannerCur?.x !== undefined && bannerCur.y !== undefined) api.centerCamera(bannerCur.x, bannerCur.y);
  });
  const offAnnounce = onAnnounce((a) => {
    if (bannerCur?.key === a.key || bannerQueue.some((q) => q.key === a.key)) return; // no stutter
    if (!bannerCur) return showBanner(a);
    if (prio(a) < prio(bannerCur)) return showBanner(a);
    bannerQueue.push(a);
    bannerQueue.sort((p, q) => prio(p) - prio(q));
    if (bannerQueue.length > 3) bannerQueue.pop();
  });

  // ---------------------------------------------------- first-run hints ---
  const TUTORIAL_KEY = "battledrones.tutorial";
  let hintStage = 99;
  try {
    hintStage = localStorage.getItem(TUTORIAL_KEY) === "done" ? 99 : 0;
  } catch {
    /* storage blocked: skip the hints */
  }
  if (api.ctrl.spectator || w.ops) hintStage = 99; // ops brief the player themselves
  // every one-time hint is paced through one queue (src/game/hints.ts)
  const hints = new HintQueue();
  const mine = (k: string) => [...w.buildings.values()].some((b) => b.faction === PLAYER && b.kind === k);
  const hasFactory = () => mine("fab-plant") || mine("airpad");
  const armySize = () => [...w.units.values()].filter(isArmyUnit).length;
  /** Move the tutorial on to stage `next`; at 99 it's done for good. */
  function advance(next: number): void {
    hintStage = next;
    if (next < 99) return;
    try {
      localStorage.setItem(TUTORIAL_KEY, "done");
    } catch {
      /* ignore */
    }
  }
  /** The tutorial's next stage, offered to the queue once its moment comes; the stage moves on when it is shown. */
  function tutorial(): void {
    if (hintStage >= 99 || hints.has(`tut-${hintStage}`)) return;
    const stage = hintStage;
    const secs = api.matchSeconds();
    let msg: string | null = null;
    let next = stage;
    let still = () => true;
    if (stage === 0 && secs > 4) {
      // quick-start openers hand out a factory (and maybe an army) up front
      const factory = hasFactory();
      const army = armySize() > 0;
      still = () => hasFactory() === factory && armySize() > 0 === army;
      if (factory) {
        msg = army
          ? "Your harvesters mine on their own. Tap a unit (or ⚔ Select army), then tap the map to send it."
          : "Your harvesters mine on their own. Train tanks in Vehicles, then tap a unit and tap the map to send it.";
        next = 2;
      } else {
        msg = "Your harvester mines scrap by itself. Open Base and tap Fab to build a factory.";
        next = 1;
      }
    } else if (stage === 1 && mine("fab-plant")) {
      msg = "Train tanks in Vehicles. Tap a unit, then tap the map to send it.";
      next = 2;
    } else if (stage === 2 && armySize() >= 3 && secs > 30) {
      msg = "Long-press any build button to see what it counters. ⚔ Select army grabs everyone.";
      next = 3;
    } else if (stage === 3 && secs > 150) {
      // (one already stands: nothing left to teach)
      if (mine("tech-lab")) return advance(99);
      msg = "Build a Tech Lab to unlock Mastodons, Lancers, Mortars, Hornets and Snipers.";
      still = () => !mine("tech-lab");
      next = 99;
    }
    if (!msg) return;
    hints.offer({
      id: `tut-${stage}`,
      msg,
      priority: HINTS.priority.tutorial,
      ttlS: 600,
      valid: () => hintStage === stage && still(),
      onShow: () => advance(next)
    });
  }

  const pings: { x: number; y: number; t: number; kind?: "hit" | "inbound" }[] = [];
  let lastReady: BuildingKind | null = null;
  /** The anchored Goliaths selected last frame (ids), to open the Infantry tab when one turns up. */
  let lastTrainers = "";

  // --------------------------------------------------------- top buttons ---
  const muteBtn = $<HTMLButtonElement>("#btn-mute");
  const syncMute = () => muteBtn.setAttribute("aria-pressed", String(sfx.muted));
  syncMute();
  // one-tap master mute; the per-bus switches live in the pause menu
  const offMute = sfx.onChange(syncMute);
  let offToggles: (() => void) | null = null;
  muteBtn.addEventListener("click", () => sfx.setMuted(!sfx.muted));
  const pauseButton = $("#btn-menu");
  pauseButton.addEventListener("click", () => togglePause());
  shield(pauseEl);
  dialogKeys(pauseEl, togglePause);

  for (const [id, factor] of [
    ["zoom-in", 1.45],
    ["zoom-out", 1 / 1.45]
  ] as const)
    $(`#${id}`).addEventListener("click", () => api.zoomBy(factor));
  for (const view of ["map", "base", "detail"] as const)
    $(`#zoom-${view}`).addEventListener("click", () => api.cameraPreset(view));

  // (a four-player online battle: who plays which colour, the player's own side "You")
  const roster = api.duel?.names && sidesOf(w).length > 2 ? api.duel.names : null;
  if (api.ctrl.spectator || roster) {
    if (api.ctrl.spectator) root.classList.add("spectator");
    const versus = $("#versus");
    versus.hidden = false;
    // (a four-player map's four commanders: two by two)
    const sides = sidesOf(w);
    const label = (f: Faction) => (roster ? (f === PLAYER ? "You" : roster[f] ?? SIDE_NAME[f]) : api.strategies?.[f] ?? SIDE_NAME[f]);
    versus.classList.toggle("multi", sides.length > 2);
    versus.innerHTML = sides.map((f) => `<span class="vs-${f}"></span>`).join("");
    for (const f of sides) versus.querySelector(`.vs-${f}`)!.textContent = label(f);
    versus.title = sides.map(label).join(" vs ");
  }
  /** A free-for-all's knocked-out sides, struck through on the spectator's pill as they go. */
  let outShown = 0;

  /** The match is over: the end screen is up (or a duel ended with no result). Nothing pauses any more. */
  let over = false;
  let pauseOpener: HTMLElement | null = null;

  function togglePause(): void {
    if (over || !endEl.hidden || w.winner) return; // over (the finale is playing): nothing to pause
    api.ctrl.paused = !api.ctrl.paused;
    pauseEl.hidden = !api.ctrl.paused;
    offToggles?.();
    offToggles = null;
    duelShown = null;
    if (!api.ctrl.paused) {
      (pauseOpener?.isConnected ? pauseOpener : pauseButton).focus({ preventScroll: true });
      pauseOpener = null;
      return;
    }
    const focused = document.activeElement;
    pauseOpener = focused instanceof HTMLElement && root.contains(focused) ? focused : pauseButton;
    const duel = api.duel;
    const line = duel
      ? `vs ${duel.opponent} · ${duel.online ? "🌐" : "🔊"} ${duel.delayMs()} ms`
      : ops ? ops.pauseLine() : surv ? surv.pauseLine() : api.strategies ? "AI vs AI" : `vs ${api.enemy.strategy} AI · ${api.enemy.difficulty}`;
    pauseEl.innerHTML = `
      <div class="panel">
        <h1 id="p-title">PAUSED</h1>
        <p class="time">${line}</p>
        ${ops ? ops.pauseHtml() : ""}
        ${pauseRulesHtml(w)}
        <button class="cta" id="p-resume">▶ Resume</button>
        <div id="p-sound"></div>
        ${api.graphics ? '<button class="cta alt" id="p-quality" aria-label="HD graphics"></button>' : ""}
        <button class="cta alt" id="p-help" aria-expanded="false" aria-controls="p-helptext">How to play</button>
        ${uncharted || duel ? "" : `<button class="cta alt" id="p-fog">${api.ctrl.showFog ? "Reveal map (debug)" : "Restore fog of war"}</button>`}
        ${duel ? `<div id="p-duel" class="p-duel"></div>` : `<button class="cta alt" id="p-quit">Quit to menu</button>`}
        <div id="p-helptext" class="help" hidden>${HELP_HTML}</div>
      </div>`;
    offToggles = mountAudioToggles(pauseEl.querySelector<HTMLElement>("#p-sound")!);
    const graphics = api.graphics;
    if (graphics) {
      const quality = pauseEl.querySelector<HTMLButtonElement>("#p-quality")!;
      const showQuality = () => {
        quality.textContent = graphics.hd ? "Graphics · HD" : "Graphics · Auto";
        quality.setAttribute("aria-pressed", String(graphics.hd));
      };
      quality.addEventListener("click", () => {
        graphics.setHD(!graphics.hd);
        showQuality();
      });
      showQuality();
    }
    const resume = pauseEl.querySelector<HTMLButtonElement>("#p-resume")!;
    resume.addEventListener("click", togglePause);
    resume.focus({ preventScroll: true });
    const help = pauseEl.querySelector<HTMLButtonElement>("#p-help")!;
    help.addEventListener("click", () => {
      const h = pauseEl.querySelector<HTMLElement>("#p-helptext")!;
      h.hidden = !h.hidden;
      help.setAttribute("aria-expanded", String(!h.hidden));
    });
    pauseEl.querySelector("#p-fog")?.addEventListener("click", () => {
      api.ctrl.showFog = !api.ctrl.showFog;
      togglePause();
    });
    pauseEl.querySelector("#p-quit")?.addEventListener("click", () => fullscreen.reload());
    if (duel) renderDuelExits(duel, null);
  }

  /** The duel buttons as last rendered (null: the pause menu is closed), so update() redraws them only when they change. */
  let duelShown: { ask: DuelAsk | null; key: string } | null = null;
  const exitsKey = (duel: DuelHud) => {
    const ex = duel.exits();
    return `${ex.resignAndLeave}|${ex.leave}|${duel.resigning()}`;
  };
  /**
   * A duel's ways out, in place of "Quit to menu": Resign, "Resign and leave"
   * while the friend's packets arrive, "Leave (no result)" once the link is
   * lost; each asks first (`ask`: the one being confirmed).
   */
  function renderDuelExits(duel: DuelHud, ask: DuelAsk | null): void {
    const box = pauseEl.querySelector<HTMLElement>("#p-duel");
    if (!box) return;
    const focused = document.activeElement;
    const focusId = focused instanceof HTMLElement && box.contains(focused) ? focused.id : null;
    const ex = duel.exits();
    const resigning = duel.resigning();
    duelShown = { ask, key: exitsKey(duel) };
    if (ask) {
      const q =
        ask === "leave"
          ? duel.asks?.leave ?? `Leave with no result? The match ends for ${duel.opponent} too.`
          : ask === "resign" && duel.asks
          ? duel.asks.resign
          : `Resign${ask === "resign-leave" ? " and leave" : ""}? ${duel.opponent.charAt(0).toUpperCase()}${duel.opponent.slice(1)} wins.`;
      box.innerHTML = `<p class="p-ask">${q}</p>
        <button class="cta alt warn" id="p-yes">${ask === "leave" ? "Leave" : ask === "resign" ? "🏳 Resign" : "Resign and leave"}</button>
        <button class="cta alt" id="p-no">Cancel</button>`;
      box.querySelector("#p-no")!.addEventListener("click", () => renderDuelExits(duel, null));
      box.querySelector("#p-yes")!.addEventListener("click", () => {
        // (the pause menu closes and the game runs on: the resign lands D ticks later, both phones step it)
        if (api.ctrl.paused) togglePause();
        if (ask === "leave") duel.leave();
        else duel.resign(ask === "resign-leave");
      });
      if (focusId !== null) box.querySelector<HTMLButtonElement>("#p-no")?.focus();
      return;
    }
    box.innerHTML = `${resigning ? "" : `<button class="cta alt" id="p-resign">🏳 Resign</button>`}
      ${ex.resignAndLeave && !resigning ? `<button class="cta alt" id="p-resign-leave">Resign and leave</button>` : ""}
      ${ex.leave ? `<button class="cta alt warn" id="p-leave">${duel.asks?.leaveButton ?? "Leave (no result)"}</button>` : ""}`;
    box.querySelector("#p-resign")?.addEventListener("click", () => renderDuelExits(duel, "resign"));
    box.querySelector("#p-resign-leave")?.addEventListener("click", () => renderDuelExits(duel, "resign-leave"));
    box.querySelector("#p-leave")?.addEventListener("click", () => renderDuelExits(duel, "leave"));
    if (focusId !== null) {
      const next = Array.from(box.querySelectorAll("button")).find((b) => b.id === focusId) ?? box.querySelector("button");
      (next ?? pauseEl.querySelector<HTMLButtonElement>("#p-resume"))?.focus();
    }
  }

  // ------------------------------------------------------------- minimap ---
  const miniMove = (e: PointerEvent) => {
    const r = minimap.getBoundingClientRect();
    api.centerCamera(((e.clientX - r.left) / r.width) * w.width, ((e.clientY - r.top) / r.height) * w.height);
  };
  let miniDown = false;
  minimap.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    miniDown = true;
    minimap.setPointerCapture(e.pointerId);
    miniMove(e);
  });
  minimap.addEventListener("pointermove", (e) => miniDown && miniMove(e));
  minimap.addEventListener("pointerup", () => (miniDown = false));

  let lastMinimapAt = 0;
  /** Scrap tick-up (lane W4): the shown number runs up to a new high; a spend snaps. */
  let shownScrap = -1;
  let lastTrueScrap = -1;
  let scrapRising = false;
  let lastClock = "";
  const incomeWindow: { t: number; v: number }[] = [];
  // lane W4: reticle state cache, and the HQ's last HP for the damage vignette
  let retKey = "";
  let hqHp = -1;
  let lastVigAt = -1e4;
  // lane W4: honors the reader's motion preference for the JS-driven count-up
  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  /**
   * The centre reticle (lane W4): a breathing idle ring; when something is
   * selected, a placement or a calldown is armed, it locks to four brackets in
   * the selected side's team colour. Class-swap only, and only on change.
   */
  function updateReticle(): void {
    const ctrl = api.ctrl;
    let key = "idle";
    if (ctrl.selectedUnits.size > 0) {
      let side: Faction = PLAYER;
      for (const id of ctrl.selectedUnits) {
        const u = w.units.get(id);
        if (u) {
          side = u.faction;
          break;
        }
      }
      key = side;
    } else if (ctrl.selectedBuilding !== null) {
      key = w.buildings.get(ctrl.selectedBuilding)?.faction ?? PLAYER;
    } else if (ctrl.placing || api.targetChip?.()) {
      key = PLAYER;
    }
    if (key === retKey) return;
    retKey = key;
    reticleEl.className = key === "idle" ? "reticle ret-idle" : `reticle ret-lock ret-${key}`;
  }

  /**
   * The damage vignette (lane W4): a crimson edge pulse when the player's HQ
   * loses HP, throttled to one pulse per second so a burst of hits reads as one.
   */
  function updateHqVignette(): void {
    if (api.ctrl.spectator) {
      hqHp = -1; // a spectator's screen: no personal HQ to defend
      return;
    }
    let hp = -1;
    for (const b of w.buildings.values())
      if (b.faction === PLAYER && b.kind === "hq") {
        hp = b.hp;
        break;
      }
    // a hit reads as a drop since the last frame; the killing blow counts too
    // (the building is gone the frame after, so pulse before clearing the cache)
    if (hqHp >= 0 && (hp < hqHp - 0.01 || hp < 0)) {
      const now = performance.now();
      if (now - lastVigAt > 900) {
        lastVigAt = now;
        vigEl.classList.remove("hit");
        void vigEl.offsetWidth; // restart the pulse
        vigEl.classList.add("hit");
      }
    }
    hqHp = hp;
  }

  let lastFrame = performance.now();
  function update(dtMs?: number): void {
    const nowMs = performance.now();
    const dt = dtMs ?? Math.min(250, nowMs - lastFrame);
    lastFrame = nowMs;
    layout.refresh();
    if ((api.ctrl.spectator || roster) && (w.out?.length ?? 0) !== outShown) {
      outShown = w.out?.length ?? 0;
      // (a replay rewound past a knockout: that side is back in)
      for (const f of sidesOf(w)) root.querySelector(`#versus .vs-${f}`)?.classList.toggle("out", !!w.out?.some((o) => o.faction === f));
    }
    // one-time hints: one at a time, never over a banner or the opener cards, paused time doesn't count
    const busy = api.busy?.() ?? false;
    const quiet = busy || api.ctrl.paused || !!w.winner || bannerCur !== null || bannerQueue.length > 0;
    const shown = hints.update(busy || api.ctrl.paused ? 0 : dt / 1000, quiet);
    if (shown) {
      const { x, y } = shown;
      toast(shown.msg, x !== undefined && y !== undefined ? () => api.centerCamera(x, y) : undefined, "hint", shown.ms ?? HINTS.showMs);
    }
    // (a duel's pause menu: Leave appears once the link is lost, "Resign and leave" while packets arrive)
    if (api.duel && api.ctrl.paused && duelShown && !duelShown.ask && duelShown.key !== exitsKey(api.duel)) renderDuelExits(api.duel, null);
    const fs = f();
    // (a sound duel: orders still on their way count as applied, controller.ts BuildView)
    const view = api.ctrl.view();
    const scrap = Math.floor(view.scrap);
    // tick-up (lane W4): a gain makes the number count up (flashing once per
    // run, restartable after it settles); a spend snaps to the true balance at
    // once, so the counter never shows more than you can pay for while a build
    // button already went dark, and never freezes mid-count. Reduced motion: snap.
    if (shownScrap < 0) {
      shownScrap = lastTrueScrap = scrap; // opening balance: paint it now, ticks run on deltas
      scrapEl.textContent = String(scrap);
    } else if (scrap !== lastTrueScrap) {
      if (scrap < lastTrueScrap) {
        // a spend (in the true balance): stop any run, snap, arm the next flash
        lastTrueScrap = scrap;
        scrapRising = false;
        shownScrap = scrap;
        scrapEl.textContent = String(scrap);
        scrapEl.classList.remove("tick-up");
      } else if (reduceQuery.matches) {
        lastTrueScrap = scrap;
        shownScrap = scrap;
        scrapEl.textContent = String(scrap);
      } else {
        lastTrueScrap = scrap;
        if (!scrapRising) {
          scrapRising = true; // a new rising run: (re)start the flash, even after the last one settled
          scrapEl.classList.remove("tick-up");
          void scrapEl.offsetWidth;
          scrapEl.classList.add("tick-up");
        }
      }
    }
    if (scrapRising && shownScrap !== scrap) {
      const step = Math.max(1, Math.ceil((scrap - shownScrap) * 0.18));
      shownScrap = Math.min(scrap, shownScrap + step);
      scrapEl.textContent = String(shownScrap);
      if (shownScrap === scrap) scrapRising = false;
    }
    const secs = api.matchSeconds();
    const clock = `${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, "0")}`;
    if (clock !== lastClock) {
      lastClock = clock;
      clockEl.textContent = clock;
      // income over the last 60 s of harvesting and salvage
      const os = w.objectives.stats[PLAYER];
      const earned = fs.stats.scrapHarvested + fs.stats.scrapSalvaged + os.uplinkScrap + os.crateScrap;
      incomeWindow.push({ t: secs, v: earned });
      while (incomeWindow.length > 1 && secs - incomeWindow[0]!.t > 60) incomeWindow.shift();
      const first = incomeWindow[0]!;
      const span = Math.max(10, secs - first.t);
      const rate = ((earned - first.v) / span) * 60;
      rateEl.textContent = secs > 10 ? `+${Math.round(rate)}/m` : "";
    }
    surv?.update();
    ops?.update();

    const ctrl = api.ctrl;
    tutorial();
    // chips
    const chips: Chip[] = [];
    // phones narrower than this get short chip labels so the squad chips fit on one row
    const narrow = window.innerWidth < 400;
    const armed = api.targetChip?.();
    if (armed) {
      // a calldown is armed: tap the map to fire it (src/ui/powers.ts)
      chips.push({ id: "target", label: armed.label, cls: "info", on: () => {} });
      chips.push({ id: "untarget", label: "✕", cls: "warn", on: () => armed.cancel() });
    } else if (ctrl.placing) {
      // the ghost's spot: build it here, or why not (src/game/placement-view.ts)
      const why = ctrl.placementProblem();
      chips.push({
        id: "place", label: why ? `⚠ ${why}` : `✓ Place ${BUILDINGS[ctrl.placing].name}`,
        cls: why ? "place bad" : "place go", on: () => ctrl.commitPlacement()
      });
      chips.push({ id: "cancel", label: "✕", cls: "warn", on: () => (ctrl.placing = null) });
    } else if (ctrl.selectedUnits.size > 0 && !ctrl.spectator) {
      // loaded Condors: drop the squads where they are (a long-press on the map drops them there);
      // a lift in the air: set its Goliath down where it hovers
      const aboard = ctrl.aboardSelected();
      const lifts = ctrl.liftsSelected();
      const setDown = lifts.some((g) => g.goliath!.lift!.phase === "carrying");
      const anchor = goliathChip(ctrl.goliathsSelected(), narrow);
      const unload = aboard > 0 || setDown;
      chips.push({ id: "stop", label: narrow && (unload || anchor) ? "■" : "■ Stop", on: () => ctrl.stopSelected() });
      if (unload)
        chips.push({ id: "unload", label: aboard > 0 ? `⇣ Unload ${aboard}` : "⇣ Set down", cls: "unload", on: () => ctrl.unloadSelected() });
      if (anchor) chips.push(anchor);
      // (unarmed Condors, lifts and anchored Goliaths have no fights to skip: Move only would
      // change nothing; on a phone the Unload or anchor chip takes its place in a mixed
      // selection, so the row stays one row. A sound duel: as the orders on their way leave them)
      const lifting = ctrl.liftMembers();
      const ahead = ctrl.ahead();
      const marchers = [...ctrl.selectedUnits].some((id) => {
        const u = w.units.get(id);
        return !!u && !isTransport(u.kind) && !lifting.has(id) && !isRooted(ahead.unit(u));
      });
      if (marchers && (!narrow || (!unload && !anchor) || ctrl.forceMove))
        chips.push({
          id: "move", label: narrow ? "➜ Move" : "➜ Move only", active: ctrl.forceMove,
          on: () => (ctrl.forceMove = !ctrl.forceMove)
        });
      chips.push({ id: "clear", label: "✕", on: () => ctrl.clearSelection() });
    } else if (ctrl.selectedBuilding !== null && !ctrl.spectator) {
      const b = w.buildings.get(ctrl.selectedBuilding);
      if (b && b.kind !== "mine" && (b.hp < BUILDINGS[b.kind].hp || b.repairing))
        chips.push({ id: "repair", label: b.repairing ? "Repairing…" : "Repair", active: !!b.repairing, on: () => ctrl.repairSelected() });
      if (b && b.kind !== "hq") {
        const refund = Math.floor(BUILDINGS[b.kind].cost * ECONOMY.sellRefund * (b.hp / BUILDINGS[b.kind].hp));
        chips.push({ id: "sell", label: `$ Sell +${refund}`, cls: "warn", on: () => ctrl.sellSelected() });
      }
      chips.push({ id: "clear", label: "✕", on: () => ctrl.clearSelection() });
    } else if (!ctrl.spectator) {
      // (anchored Goliaths stay put: they're neither the army ⚔ grabs nor idle)
      const army = ctrl.armyIds().length;
      // units with no orders, when that's not simply everyone
      const idle = army > 0 ? ctrl.idleArmy() : [];
      const showIdle = idle.length > 0 && idle.length < army;
      // Last Stand: bring the next wave in early
      const call = surv?.chip();
      if (army)
        chips.push({ id: "army", label: narrow && (showIdle || call) ? "⚔ Army" : "⚔ Select army", on: () => ctrl.selectArmy() });
      if (showIdle)
        chips.push({ id: "idle", label: `💤 Idle ${idle.length}`, cls: "idle", on: () => ctrl.selectUnits(ctrl.idleArmy()) });
      const engineer = [...w.units.values()].find((u) => u.faction === PLAYER && u.kind === "engineer");
      if (engineer && (!narrow || !call)) chips.push({ id: "engineer", label: "Engineer", on: () => {
        ctrl.selectUnits([engineer.id]);
        api.centerCamera(engineer.x, engineer.y);
        toast("Tap a damaged ally to send the Engineer there");
      } });
      if (call) chips.push(call);
    }
    renderChips(chips);
    renderSelection();
    updateReticle();
    updateHqVignette();
    // an anchored Goliath selected (or one selected finishing digging in): the
    // squads it trains are on the Infantry tab
    const trainers = ctrl.spectator ? "" : ctrl.goliathsSelected().filter((g) => g.goliath!.mode === "anchored").map((g) => g.id).join(",");
    if (trainers !== lastTrainers) {
      if (trainers && !lastTrainers && tab !== "infantry") {
        tab = "infantry";
        renderGrid();
      }
      lastTrainers = trainers;
    }

    // building buttons
    const p = view.pending;
    if (p?.ready && lastReady !== p.kind && !ctrl.spectator) {
      lastReady = p.kind;
      sfx.play("ready");
      toast(`${BUILDINGS[p.kind].name} ready — tap here to place it`, () => {
        // (not once it has been placed: in a sound duel the placement may still be on its way)
        if (ctrl.view().pending?.ready) ctrl.placing = p.kind;
      }, "good");
      const readyTab = DEFENCES.includes(p.kind) ? "defense" : "build";
      if (tab !== readyTab) {
        tab = readyTab;
        renderGrid();
      }
    }
    if (!p) lastReady = null;
    for (const kind of BUILDABLE) {
      const el = buttons.get(`b:${kind}`)!;
      const { prog, lock } = parts.get(`b:${kind}`)!;
      const pendingThis = p?.kind === kind;
      const blocked = buildingBlocker(w, PLAYER, kind);
      el.classList.toggle("locked", !!blocked);
      el.classList.toggle("poor", !pendingThis && view.scrap < BUILDINGS[kind].cost);
      el.classList.toggle("busy", !!p && !pendingThis);
      el.classList.toggle("ready", !!(pendingThis && p.ready));
      el.classList.toggle("placing", ctrl.placing === kind);
      lock.hidden = !blocked;
      markBanned(lock, w, kind);
      if (pendingThis && !p.ready) {
        prog.hidden = false;
        const total = BUILDINGS[kind].buildTime * TICK_RATE;
        prog.style.height = `${(1 - p.remaining / total) * 100}%`;
      } else prog.hidden = true;
    }
    // unit buttons
    const tabQ: Record<Tab, number> = { build: 0, defense: 0, ground: 0, infantry: 0, air: 0 };
    for (const kind of ALL_UNITS) {
      const el = buttons.get(`u:${kind}`)!;
      const pt = parts.get(`u:${kind}`)!;
      const { prog, lock, badge } = pt;
      // (Goliaths' training queues count with the Assembly Bays', paused ones too)
      let queued = 0;
      let headProg = -1;
      for (const p of queuesOf(w, PLAYER, kind)) {
        p.queue.forEach((q, i) => {
          if (q.kind !== kind) return;
          queued++;
          if (i === 0) headProg = Math.max(headProg, 1 - q.remaining / (UNITS[kind].buildTime * TICK_RATE));
        });
        queued += view.extra(p.id, kind);
      }
      queued = Math.max(0, queued);
      tabQ[tabOf(kind)] += queued;
      const blocked = unitBlocker(w, PLAYER, kind);
      // the live price (a Goliath's climbs with each one you have)
      const cost = unitCost(w, PLAYER, kind);
      if (pt.price !== cost) pt.cost.textContent = String((pt.price = cost));
      el.classList.toggle("locked", !!blocked);
      el.classList.toggle("poor", view.scrap < cost);
      lock.hidden = !blocked;
      markBanned(lock, w, kind);
      badge.hidden = queued === 0;
      if (badge.textContent !== String(queued)) badge.textContent = String(queued);
      prog.hidden = headProg < 0;
      if (headProg >= 0) prog.style.height = `${headProg * 100}%`;
    }
    for (const el of tabsEl.children) {
      const t = (el as HTMLElement).dataset.tab as Tab;
      const pendingHere = !!p && t === (DEFENCES.includes(p.kind) ? "defense" : "build");
      const n = pendingHere ? 1 : tabQ[t];
      const badge = el.querySelector<HTMLElement>(".tbadge")!;
      badge.hidden = n === 0 || t === tab;
      badge.textContent = pendingHere ? (p.ready ? "!" : "•") : String(n);
      badge.classList.toggle("hot", pendingHere && !!p.ready);
    }

    const now = performance.now();
    if (now - lastMinimapAt > 250) {
      lastMinimapAt = now;
      drawMinimap();
    }
  }

  function drawMinimap(): void {
    const S = MINIMAP_PX;
    const k = S / w.width;
    const fogOn = api.ctrl.showFog;
    const vis = w.fog[PLAYER].vis;
    mctx.clearRect(0, 0, S, S);
    if (thumb.complete && thumb.naturalWidth > 0) mctx.drawImage(thumb, 0, 0, S, S);
    else {
      mctx.fillStyle = "#26301f";
      mctx.fillRect(0, 0, S, S);
    }
    if (fogOn) {
      for (let ty = 0; ty < w.height; ty++)
        for (let tx = 0; tx < w.width; tx++) {
          const v = vis[ty * w.width + tx];
          if (v === Vis.Visible || (uncharted && v === Vis.Unexplored)) continue;
          mctx.fillStyle = v === Vis.Unexplored ? "rgba(5,7,12,0.96)" : "rgba(5,7,12,0.5)";
          mctx.fillRect(tx * k, ty * k, k + 0.5, k + 0.5);
        }
      if (uncharted) {
        mctx.fillStyle = MINIMAP_SHROUD;
        const r = shroudRects(vis, w.width, w.height, S);
        for (let i = 0; i < r.length; i += 4) mctx.fillRect(r[i]!, r[i + 1]!, r[i + 2]!, r[i + 3]!);
      }
    }
    // resource fields that still hold anything
    mctx.fillStyle = "rgba(255,214,110,0.55)";
    for (let i = 0; i < w.terrain.length; i++) {
      if (w.scrap[i]! <= 0) continue;
      const tx = i % w.width;
      const ty = (i - tx) / w.width;
      if (fogOn && vis[i] === Vis.Unexplored) continue;
      mctx.fillRect(tx * k + k * 0.25, ty * k + k * 0.25, k * 0.5, k * 0.5);
    }
    // wrecks worth salvaging (fog-respecting: the renderer only lists ones we've seen)
    mctx.fillStyle = "#ffd66e";
    for (const r of api.wrecks?.() ?? []) mctx.fillRect(r.x * k - 2, r.y * k - 2, 4, 4);
    const enemyBuildings = fogOn
      ? [...w.fog[PLAYER].known.values()]
      : [...w.buildings.values()].filter((b) => b.faction !== PLAYER);
    for (const kb of enemyBuildings) {
      const size = BUILDINGS[kb.kind].size;
      mctx.fillStyle = MINIMAP_SIDE[kb.faction].building;
      mctx.fillRect(kb.tx * k, kb.ty * k, size * k, size * k);
    }
    for (const b of w.buildings.values()) {
      if (b.faction !== PLAYER) continue;
      const size = BUILDINGS[b.kind].size;
      mctx.fillStyle = MINIMAP_SIDE[b.faction].building;
      mctx.fillRect(b.tx * k, b.ty * k, size * k, size * k);
    }
    const goliaths: Unit[] = [];
    for (const u of w.units.values()) {
      // (in sight, and not a Sniper Team hidden in the woods; an enemy Goliath can't hide)
      if (u.faction !== PLAYER && fogOn && !unitSeenBy(w, PLAYER, u)) continue;
      mctx.fillStyle = minimapDot(u.faction, api.ctrl.spectator ? null : PLAYER);
      if (u.goliath) goliaths.push(u);
      else mctx.fillRect(u.x * k - 2, u.y * k - 2, 4, 4);
    }
    // Goliaths on top: a big outlined diamond (anchored ones ringed with their build ring)
    for (const u of goliaths) {
      const side = MINIMAP_SIDE[u.faction];
      const x = u.x * k;
      const y = u.y * k;
      if (isRooted(u)) {
        mctx.strokeStyle = side.ring;
        mctx.lineWidth = 1;
        mctx.beginPath();
        mctx.arc(x, y, Math.max(7, (GOLIATH.buildRing + GOLIATH.footprint / 2) * k), 0, Math.PI * 2);
        mctx.stroke();
      }
      // (the minimap shows at under half its canvas size on a phone: a unit blip is ~2 px there, this ~8)
      const r = 9;
      mctx.beginPath();
      mctx.moveTo(x, y - r);
      mctx.lineTo(x + r, y);
      mctx.lineTo(x, y + r);
      mctx.lineTo(x - r, y);
      mctx.closePath();
      mctx.fillStyle = side.goliath;
      mctx.fill();
      mctx.strokeStyle = side.goliathRim;
      mctx.lineWidth = 2.5;
      mctx.stroke();
    }
    api.minimapOverlay?.(mctx, k); // Uplinks and supply crates (render/objectives.ts)
    // calldown reticles in flight (public: shown through the fog)
    for (const c of api.calldowns?.() ?? []) {
      mctx.strokeStyle = c.enemy ? "#ff3b30" : "#ffd23f";
      mctx.lineWidth = 2;
      mctx.beginPath();
      mctx.arc(c.x * k, c.y * k, Math.max(4, c.r * k), 0, Math.PI * 2);
      mctx.stroke();
    }
    // alert pings
    const now = api.matchSeconds();
    for (let i = pings.length - 1; i >= 0; i--) {
      const p = pings[i]!;
      const age = now - p.t;
      if (age > 3) {
        pings.splice(i, 1);
        continue;
      }
      if (p.kind === "inbound") {
        // a raid on its way: two amber rings, bigger and slower
        for (const off of [0, 0.6]) {
          const a = Math.max(0, age - off);
          mctx.strokeStyle = `rgba(255,190,70,${Math.max(0, 1 - a / 3)})`;
          mctx.lineWidth = 3;
          mctx.beginPath();
          mctx.arc(p.x * k, p.y * k, 6 + a * 14, 0, Math.PI * 2);
          mctx.stroke();
        }
        continue;
      }
      mctx.strokeStyle = `rgba(255,80,60,${1 - age / 3})`;
      mctx.lineWidth = 2;
      mctx.beginPath();
      mctx.arc(p.x * k, p.y * k, 4 + age * 8, 0, Math.PI * 2);
      mctx.stroke();
    }
    surv?.drawMinimap(mctx, k, performance.now());
    const quad = api.viewQuad();
    mctx.strokeStyle = "rgba(255,255,255,0.85)";
    mctx.lineWidth = 1.5;
    mctx.beginPath();
    quad.forEach((p, i) => (i === 0 ? mctx.moveTo(p.x * k, p.y * k) : mctx.lineTo(p.x * k, p.y * k)));
    mctx.closePath();
    mctx.stroke();
  }

  /** Copy replay JSON: the record on the clipboard, and the button says how it went for a moment. */
  function copyReplay(): void {
    const btn = endEl.querySelector<HTMLButtonElement>("#copy-replay");
    const say = (text: string) => {
      if (!btn) return;
      btn.textContent = text;
      setTimeout(() => btn.isConnected && (btn.textContent = COPY_REPLAY), 2500);
    };
    const record = api.battleRecord?.() ?? null;
    if (!record) return say("Nothing to copy");
    try {
      void navigator.clipboard.writeText(JSON.stringify(record)).then(
        () => say("Copied"),
        () => say("Couldn't copy")
      );
    } catch {
      say("Couldn't copy");
    }
  }

  function showEnd(winner: Faction | "draw" | null, opts?: EndOpts): void {
    over = true;
    // (a duel can end while its pause menu is up: the friend left, or the worlds drifted apart)
    if (api.ctrl.paused) {
      api.ctrl.paused = false;
      pauseEl.hidden = true;
      pauseOpener = null;
      offToggles?.();
      offToggles = null;
      duelShown = null;
    }
    const rematch = () => relaunch(rematchToken());
    const duel = api.duel;
    // every end screen: the match as JSON for 🎬 Watch a replay (one played here, a duel, or the replay itself)
    const replay = api.battleRecord ? [{ id: "copy-replay", label: COPY_REPLAY, cls: "alt", on: () => copyReplay() }] : [];
    // (Last Stand only ends one way; a draw anywhere goes to the report, titled DRAW)
    if (surv && !ops && winner !== "draw" && winner !== null) {
      surv.showEnd(endEl, winner, Math.round(api.matchSeconds()), rematch, () => fullscreen.reload());
      if (uncharted) endEl.querySelector(".panel > .time")?.insertAdjacentHTML("afterend", revealHtml(w.mapId));
      for (const a of replay) {
        endEl.querySelector("#menu")?.insertAdjacentHTML("beforebegin", `<button id="${a.id}" class="cta ${a.cls}">${a.label}</button>`);
        endEl.querySelector(`#${a.id}`)?.addEventListener("click", a.on);
      }
      shield(endEl);
      return;
    }
    // Uncharted: the map it was played blind on, revealed under the career block (this report only)
    const offReveal = uncharted ? addReportSection({ id: "reveal", order: 6, col: "left", render: () => revealHtml(w.mapId) }) : null;
    // the after-action report (src/ui/report.ts)
    try {
      showReport(endEl, {
        world: w,
        winner,
        pov: PLAYER,
        spectator: api.ctrl.spectator,
        secs: Math.round(api.matchSeconds()),
        strategies: api.strategies,
        enemy: api.enemy,
        onRematch: rematch,
        onMenu: () => fullscreen.reload(),
        after: [...replay, ...(opts?.actions ?? [])],
        ...(ops?.reportOpts() ?? {}),
        // a sound duel: You and Friend, its own buttons (each leaves the duel before it reloads)
        ...(duel
          ? {
              opponent: duel.opponent,
              via: duel.practice ? "practice link (no sound)" : duel.online ? "online" : "over sound",
              ...(duel.names ? { names: duel.names } : {}),
              onRematch: () => duel.rematch(),
              onMenu: () => duel.menu(),
              after: [...duel.actions(), ...replay, ...(opts?.actions ?? [])]
            }
          : {}),
        ...(opts?.head ? { head: opts.head } : {})
      });
    } finally {
      offReveal?.();
    }
    shield(endEl);
  }

  return {
    update,
    showEnd,
    watchOnly() {
      root.classList.add("spectator");
    },
    alert(msg, x, y) {
      toast(`⚠ ${msg}`, () => api.centerCamera(x, y), "bad");
    },
    radio(msg, tone, x, y) {
      const jump = x !== undefined && y !== undefined ? () => api.centerCamera(x, y) : undefined;
      toast(`${msg}${jump ? " ›" : ""}`, jump, `radio ${tone}`, 2400);
    },
    ping(x, y, kind) {
      if (pings.length < 12 || kind === "inbound") pings.push({ x, y, t: api.matchSeconds(), kind });
    },
    hint(msg, ms = 7000, x, y) {
      toast(msg, x !== undefined && y !== undefined ? () => api.centerCamera(x, y) : undefined, "hint", ms);
    },
    offerHint(h) {
      if (!api.ctrl.spectator) hints.offer(h);
    },
    bannerUp(prefix) {
      return !!bannerCur?.key.startsWith(prefix) || bannerQueue.some((a) => a.key.startsWith(prefix));
    },
    notice(msg, tone, x, y) {
      toast(msg, () => api.centerCamera(x, y), tone === "info" ? "" : tone, 3600);
    },
    notify(msg, tone) {
      toast(msg, undefined, tone ?? "", tone === "bad" ? 2200 : 4200);
    },
    togglePause,
    destroy() {
      offAnnounce();
      offMute();
      layout.destroy();
      offToggles?.();
      window.clearTimeout(bannerTimer);
      root.innerHTML = "";
    }
  };
}

/** A Condor's seats for the selection panel: a portrait (and robots standing) per squad aboard, dashed empty seats. */
function cargoHtml(c: Unit): string {
  const seats = (c.passengers ?? []).map(
    (p) => `<span class="seat" title="${UNITS[p.kind].name}"><img src="${icon(p.kind, c.faction)}" alt=""/><b>${squadAlive(p)}</b></span>`
  );
  for (let i = seats.length; i < (UNITS[c.kind].capacity ?? 0); i++) seats.push(`<span class="seat empty"></span>`);
  return `<div class="cargo">${seats.join("")}</div>`;
}

export const HELP_HTML = `
  <h3>Building</h3><p>Open <b>Base</b> and tap a structure to construct it. When it's ready, tap it again: a ghost appears on a free spot near your base. Tap the map (or drag the ghost) to move it, then tap the ghost or <b>✓ Place</b> to build. With a mouse, just click the spot. Build buttons marked ⚔ counter enemies you've seen; a tab marked <b>idle</b> has a factory doing nothing.</p>
  <h3>Army</h3><p>Tap a unit to select it, drag-hold (long-press) to box-select, double-tap to grab all of that type on screen. With a mouse, Shift+click adds a unit to the selection or takes it out. Tap the ground to attack-move, tap an enemy to attack. <b>Move only</b> retreats without stopping to fight. <b>💤 Idle</b> grabs units with no orders.</p>
  <h3>Camera</h3><p>Map (0) fits the whole battlefield. Base (Home) returns to headquarters. Detail (Z) zooms in on your selected building or the centre of your view. Drag to pan, pinch to zoom or tap the minimap to jump. Pulsing arrows point at fights off screen. Tap one to fly there or tap ⚡ to cycle through them. Watching AI vs AI, the 🎥 cinematic camera (C) follows the action. Pan or zoom to take control for a few seconds.</p>
  <h3>Economy</h3><p>Harvesters mine scrap piles and glowing crystals (worth more) and haul them to your HQ, a Depot or an anchored Goliath. More harvesters, more scrap. Destroyed units leave glinting <b>wrecks</b> worth 30% of their cost (a Last Stand wave's only 5%) for a minute: roll any ground unit over one to salvage it.</p>
  <h3>Squads</h3><p>Hold a squad chip (<b>1</b>, <b>2</b>, <b>3</b>) to save the selected units into it. Tap it to select them again, double-tap to fly the camera there. It flashes red when a member is hit. Keys: 1–3 select, Ctrl+1–3 (or Shift+1–3) save.</p>
  <h3>Skirmish</h3><p>Destroy the enemy HQ and every Goliath it has. Protect yours: while a Goliath stands you aren't beaten, even with your HQ gone.</p>
  <h3>Openers</h3><p>Every skirmish starts with a pick: <b>Blitz</b> (Fab Plant + 3 Stingers), <b>Industry</b> (Fab Plant, a third harvester, +200 scrap) or <b>Air Wing</b> (Airpad + 3 Wasps). The enemy picks one too.</p>
  <h3>Commander powers</h3><p>The ⚡ meter on the right fills slowly, and faster when you lose units. Spend it on <b>Barrage</b> (3 shells), <b>EMP</b> (freezes enemies for 4 s) or <b>Drop Pod</b> (3 units land where you can see): tap the button, then the map. At 6:00 the <b>Sky Hammer</b> comes online for both sides, an orbital strike every ${POWERS.hammer.cooldown / 60} minutes. Every strike shows a warning circle first: red ones are the enemy's, so move out!</p>
  <h3>Objectives</h3><p>📡 <b>Uplinks</b> sit in the contested middle of every map: park units in the ring to fill its bar (aircraft count half, harvesters not at all; with both sides inside it freezes). Holding one pays ${OBJECTIVES.uplink.income} scrap/s, lights up the fog around it and charges your ⚡ meter. 📦 <b>Supply drops</b> land in pairs from 1:30, every 75 s, announced 10 s ahead to both sides: the first unit to reach a crate takes it (scrap, Veterans, Field Repair, ⚡ charge, or a rare free Lancer). Unclaimed crates burn out after 45 s.</p>
  <h3>Archipelago</h3><p>Every 📡 Uplink sits on an island only a <b>Condor</b> can reach, and only robot infantry count there: aircraft, the Condor itself and vehicles neither take nor contest them. An island Uplink pays only while your troops stand on it (a hollow pip means it's held but empty). Tap your Condor, then tap an island to drop the squads aboard. You start with a Condor and a squad aboard; lose your last Condor and a free one flies in ${LIFELINE.delay} s later from the map edge by your HQ, or your Goliath if the HQ is gone (with a free squad if you're short of infantry). The open sea stops everything but aircraft — hover tanks included — so the two bridges are the only way across by land.</p>
  <h3>Last Stand</h3><p>No enemy base: hold out against endless waves. The top bar shows the next wave's theme (four of Air Raid, Armour Column, Artillery, Mixed and Bot Swarm, then a Boss every 5th) and the minimap arrow where it will enter. Clearing a wave pays scrap; with the field clear, <b>Call wave</b> brings the next one early for a bonus.</p>
  <h3>Ops</h3><p>A short campaign of handcrafted missions with a twist — hold a bridge, deliver scrap under air raids, decapitate a base with a strike group, fight with no income. Each has a goal pill under the clock (tap it for the objectives) and three stars: complete it, plus two harder conditions. The first three are open; every op you complete opens the next.</p>
  <h3>Career, Daily Op and mutators</h3><p>Wins, Last Stand waves and medals earn XP toward ten ranks; each map and difficulty has three stars (win, win under 8:00 — 12:00 on the Archipelago — and win without losing a building). The <b>Daily Op</b> is one seeded match a day, the same for everyone, and keeps a win streak. <b>Mutators</b> twist a skirmish's rules for both sides (no stars). Tap your rank on the menu for medals and records.</p>
  <h3>Infantry</h3><p>You start every battle with a <b>Trooper Squad</b> by your HQ. The <b>Assembly Bay</b> trains more: <b>Troopers</b> (cheap rifles that hit air too), <b>Rocket Squads</b> (kill Mastodons and Hornets) and, with a Tech Lab, <b>Sniper Teams</b> (delete other infantry, and stay hidden in woods unless they fire or you come within ${INF.concealRadius} tiles). A squad is one unit of several robots: they fall as it takes damage, and it shoots weaker with each one lost. Squads walk through woods and rough ground at full speed, take half damage in woods and capture Uplinks twice as fast, but Mastodons crush them.</p>
  <h3>Condor</h3><p>The Airpad's dropship carries two squads over water, rock and anything else. Select squads and tap the Condor (or select the Condor and tap a squad) to load them; then <b>long-press</b> the map to fly there and drop them, or tap <b>⇣ Unload</b> (key U) to drop them where it is. Shot down over land, its squads bail out hurt; over water or rock they go down with it.</p>
  <h3>Gantry and Goliath</h3><p>With a Fab Plant, an Airpad, a Tech Lab and an Assembly Bay standing you can build the <b>Gantry</b> (one per side, and the enemy always sees it). It builds the <b>Goliath</b>: a giant walking mech and a base on legs. Each one costs ${Math.round(GOLIATH.costStep * 100)}% more for every Goliath you already have. Select it and tap <b>⚓ Anchor</b> (key G) to dig in where it stands (${GOLIATH.anchorTime} s): anchored, harvesters unload at it, it trains squads (Infantry tab, no Assembly Bay needed; tap the map to set their rally point) and you can build within ${GOLIATH.buildRing} tiles of it, even far from base. Those <b>outposts</b> keep working after it leaves, but never extend your build range. <b>⇡ Pack up</b> (G again, ${GOLIATH.packTime} s) before it can walk. It fires mortars, an eye laser, arm cannons and machine guns, and loses them as it is hurt: mortars below ${Math.round(GOLIATH.weapons.mortars.lostBelow * 100)}%, the laser below ${Math.round(GOLIATH.weapons.laser.lostBelow * 100)}%, the cannons below ${Math.round(GOLIATH.weapons.cannons.lostBelow * 100)}% (the machine guns never). Only <b>Menders</b> repair it, and brought back up its weapons reboot. The enemy can always see it.</p>
  <h3>Lift</h3><p>Two empty Condors can carry a walking Goliath: select both and tap it to hook on, then <b>long-press</b> where to set it down (a tap flies it there and hovers; <b>⇣ Set down</b> or U puts it down where it is). In the air it fires only its machine guns, and if either Condor is shot down it falls: hurt over land, lost over water, sea, lava or rock.</p>
  <h3>Counters</h3><p>Stingers beat Flak · Flak beats aircraft · Wasps beat tanks · Raptors hunt aircraft · Mastodons crush ground armies · Mortars and Hornets smash bases and squads · Rocket Squads beat Mastodons · Snipers beat infantry · Rocket Squads, Wasps, Lancers and Hornets bring down Goliaths. Long-press any build button for details.</p>
  <h3>Terrain</h3><p>Roads are fast, mud and woods are slow, woods give cover. Water blocks tanks — Lancers hover across, aircraft fly over everything; the open sea round the Archipelago's islands stops Lancers too. Infantry walk through woods and mud at full speed but can't cross water or rock.</p>
  <h3>Speed</h3><p>Tap the <b>1×</b> chip by the clock for 1.5× or 2×; hold the clock to fast-forward at 3×.</p>`;

