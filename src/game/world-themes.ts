import type { MapDef } from "../sim/maps";

/** Local art direction. World choices never enter the simulation or a network message. */
export const WORLDS = {
  tiberium: { name: "Tiberium", accent: "#8ef4ab", art: "covers/river-valley" },
  alert: { name: "Red Alert", accent: "#ff9083", art: "tirol-keyart-wide" },
  generals: { name: "Generals", accent: "#ffcf84", art: "covers/dune-sea" }
} as const;

export type WorldId = keyof typeof WORLDS;
type Edition = "PC" | "Spin-off" | "Console" | "Mobile" | "Remaster" | "Concept";

export interface WorldTheme {
  id: string;
  world: WorldId;
  edition: Edition;
  /** Reference title and the name of the Battle Drones lighting preset. */
  title: string;
  scene: string;
  mapId: string;
  accent: number;
  sky: number;
  sun: number;
  haze: number;
  stars: number;
}

function theme(
  world: WorldId, edition: Edition, id: string, title: string, scene: string, mapId: string,
  accent: number, sky: number, sun: number, haze: number, stars: number
): WorldTheme {
  return { world, edition, id, title, scene, mapId, accent, sky, sun, haze, stars };
}

export const THEMES: readonly WorldTheme[] = [
  theme("tiberium", "PC", "dawn", "Tiberian Dawn", "Emerald sunrise", "riverlands-expanded", 0x9dfa90, 0x8befbb, 0xffe6a3, 0x275443, 0.22),
  theme("tiberium", "PC", "covert", "The Covert Operations", "Black pine", "inn-bend-expanded", 0x75eddb, 0x83a6f4, 0xcdfbf2, 0x152f41, 0.96),
  theme("tiberium", "PC", "sun", "Tiberian Sun", "Ion dusk", "ashlands-expanded", 0xc3fa6b, 0x99db89, 0xe6fab3, 0x405829, 0.88),
  theme("tiberium", "PC", "firestorm", "Firestorm", "Burning horizon", "ashlands", 0xffae72, 0xa999ec, 0xffb277, 0x74332a, 0.73),
  theme("tiberium", "PC", "renegade", "Renegade", "Quarry lights", "iron-junction-expanded", 0x7de2ff, 0x85d4ff, 0xffdba8, 0x254967, 0.78),
  theme("tiberium", "PC", "wars", "C&C 3 · Tiberium Wars", "Glass delta", "crosswind-basin-expanded", 0x52ffc4, 0x77eddb, 0xc8ffca, 0x176255, 0.33),
  theme("tiberium", "PC", "wrath", "Kane’s Wrath", "Copper eclipse", "dune-sea-expanded", 0xff946d, 0xac9ada, 0xffb598, 0x602332, 0.93),
  theme("tiberium", "PC", "twilight", "C&C 4 · Tiberian Twilight", "Glacial violet", "frostbite-expanded", 0xc8acff, 0xa096fc, 0xffd6f7, 0x453769, 0.98),
  theme("tiberium", "Spin-off", "survivor", "Sole Survivor", "Last beacon", "compass-rose", 0xb9ed77, 0xb7e6a1, 0xffdf8d, 0x494e23, 0.65),
  theme("tiberium", "Spin-off", "alliances", "Tiberium Alliances", "Green frontier", "compass-rose-expanded", 0x9deea7, 0xa0eff8, 0xf0fdaa, 0x356042, 0.12),
  theme("tiberium", "Mobile", "rivals", "Rivals", "Neon flats", "proving-grounds", 0x60edff, 0x72affb, 0xffcee2, 0x284577, 0.65),
  theme("tiberium", "Mobile", "wars-mobile", "Tiberium Wars · J2ME", "Lime circuit", "riverlands", 0xd4f575, 0xc5e682, 0xffeba1, 0x596138, 0.38),
  theme("tiberium", "Mobile", "twilight-mobile", "Tiberian Twilight · J2ME", "Ultraviolet", "frostbite", 0xe8a3ff, 0xc58cfb, 0xe9dcff, 0x582e75, 0.95),
  theme("tiberium", "Remaster", "dawn-hd", "Tiberian Dawn Remastered", "Verdant highlands", "woergl-sidings-expanded", 0xa3ffcc, 0x88e2d6, 0xfff1bc, 0x317568, 0.16),
  theme("tiberium", "Concept", "legions", "Legions", "Prism storm", "archipelago-expanded", 0x87f6d0, 0x8cb1fd, 0xd0ffc7, 0x1d5265, 0.8),

  theme("alert", "PC", "red-alert", "Red Alert", "Winter front", "frostbite-expanded", 0xff958b, 0x97beff, 0xffd3bf, 0x3c5573, 0.32),
  theme("alert", "PC", "counterstrike", "Counterstrike", "Polar watch", "inn-bend-expanded", 0x92d8ff, 0x739efb, 0xffebeb, 0x1a3358, 0.82),
  theme("alert", "PC", "aftermath", "The Aftermath", "Ember snow", "frostbite", 0xffac79, 0xafc2ff, 0xffb487, 0x73433c, 0.64),
  theme("alert", "PC", "ra2", "Red Alert 2", "Scarlet skyline", "woergl-sidings-expanded", 0xff8784, 0x94a9fd, 0xffb5a3, 0x702d41, 0.44),
  theme("alert", "PC", "revenge", "Yuri’s Revenge", "Violet static", "crosswind-basin-expanded", 0xe9a1ff, 0xbd86f4, 0xffcbec, 0x572a65, 0.9),
  theme("alert", "PC", "ra3", "Red Alert 3", "Coral fleet", "archipelago-expanded", 0xff9781, 0x74d9fa, 0xffe4ce, 0x226681, 0.15),
  theme("alert", "PC", "uprising", "Uprising", "Pacific flare", "archipelago", 0xffb975, 0x85d7fc, 0xffc190, 0x704444, 0.54),
  theme("alert", "Console", "retaliation", "Retaliation", "Iron frost", "proving-grounds-expanded", 0xffa4a8, 0x9bb7df, 0xffc7cf, 0x573e56, 0.65),
  theme("alert", "Console", "challenge", "Commander’s Challenge", "Crimson arena", "compass-rose", 0xff9580, 0xd698b7, 0xffd094, 0x682e2e, 0.52),
  theme("alert", "Mobile", "ra-mobile", "Red Alert · J2ME", "Blue steel", "riverlands", 0x8dd3ff, 0x759ee5, 0xe5faff, 0x294a7a, 0.55),
  theme("alert", "Mobile", "ra-ios", "Red Alert · iOS", "Saffron coast", "archipelago", 0xffcf7f, 0xaed1f4, 0xffd876, 0x74512d, 0.24),
  theme("alert", "Remaster", "ra-hd", "Red Alert Remastered", "Alpine signal", "inn-bend-expanded", 0xff9b8a, 0x98cafa, 0xffe1db, 0x4c6986, 0.2),

  theme("generals", "PC", "generals", "Generals", "Amber dunes", "dune-sea-expanded", 0xffd284, 0x9bc7e6, 0xffd28a, 0x84602c, 0.12),
  theme("generals", "PC", "zero-hour", "Zero Hour", "Midnight convoy", "iron-junction-expanded", 0x86daff, 0x75a3f7, 0xc4e6ff, 0x1b3555, 0.99),
  theme("generals", "Concept", "aurora", "C&C 2013 · Aurora", "Dust squall", "dune-sea", 0xffaa78, 0xdcb5ad, 0xffad74, 0x823f23, 0.4)
];

export const themeById = (id: unknown): WorldTheme | undefined => THEMES.find((entry) => entry.id === id);

export type WorldChoice = WorldId | "original";

/** Promote the world's suggested fields without duplicating maps or adding maps excluded by the mode. */
export function worldMaps(world: WorldChoice, available: readonly MapDef[], presetId = "") {
  const themes = THEMES.filter(t => t.world === world);
  const preset = themes.find(t => t.id === presetId);
  const priority = [...new Set([...(preset ? [preset.mapId] : []), ...themes.map(t => t.mapId)])];
  return available.map(map => {
    const rank = priority.indexOf(map.id);
    const theme = preset ?? themes.find(t => t.mapId === map.id) ?? themes[0];
    return { map, theme, recommended: rank >= 0, order: rank < 0 ? priority.length : rank };
  }).sort((a, b) => a.order - b.order);
}

/** One preference for the model gallery and the game. Keep preview builds isolated. */
const preferenceKey = typeof location !== "undefined" && location.pathname.startsWith("/v2.5/")
  ? "battledrones.v2.5.world-theme" : "battledrones.world-theme";
let temporary: WorldTheme | null | undefined;

export function currentWorldTheme(): WorldTheme | undefined {
  if (temporary !== undefined) return temporary ?? undefined;
  try {
    return themeById(localStorage.getItem(preferenceKey));
  } catch {
    return undefined;
  }
}

export function selectWorldTheme(id: string): void {
  const theme = themeById(id);
  try {
    localStorage.setItem(preferenceKey, theme?.id ?? "");
    temporary = undefined;
  } catch {
    // When storage is blocked, even restoring the original look must stick in this tab.
    temporary = theme ?? null;
  }
}

export const themeSunScale = (theme: WorldTheme): number => 1.07 - theme.stars * 0.26;

/** Refresh an open menu or gallery when another tab changes its preference. */
export function watchWorldTheme(refresh: () => void): () => void {
  const restored = (event: PageTransitionEvent) => { if (event.persisted) refresh(); };
  const changed = (event: StorageEvent) => {
    if (event.key === preferenceKey || event.key === null) refresh();
  };
  window.addEventListener("pageshow", restored);
  window.addEventListener("storage", changed);
  return () => {
    window.removeEventListener("pageshow", restored);
    window.removeEventListener("storage", changed);
  };
}
