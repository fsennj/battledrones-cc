export const QUALITY = { auto: "Auto", hd: "HD", ultra: "Ultra" };
export type Quality = keyof typeof QUALITY;

const key = typeof location !== "undefined" && location.pathname.startsWith("/v2.5/")
  ? "battledrones.v2.5.graphics" : "battledrones.graphics";
let override: Quality | undefined;
const parse = (s: string | null) => s === "hd" || s === "ultra" || s === "auto" ? s : undefined;

export function graphicsQuality(): Quality {
  if (override) return override;
  const linked = parse(new URLSearchParams(location.search).get("graphics"));
  if (linked) return linked;
  try {
    return parse(localStorage.getItem(key)) ?? "auto";
  } catch {
    return "auto";
  }
}

export function selectGraphics(value: Quality): void {
  override = value;
  try {
    localStorage.setItem(key, value);
  } catch {
    // The in-memory choice still applies on browsers with storage disabled.
  }
  const url = new URL(location.href);
  if (url.searchParams.has("graphics")) {
    url.searchParams.delete("graphics");
    history.replaceState(history.state, "", url);
  }
}

/** Supersample standard displays, with a 4K pixel budget for high-density screens. */
export function hdPixelRatio(width: number, height: number, dpr: number): number {
  return Math.min(2, Math.max(1.5, dpr), Math.sqrt((3840 * 2160) / (width * height)));
}

/** Upper limits for the 3D canvas only. The HUD stays at the screen's native density. */
export function graphicsLimits(
  quality: Quality, width: number, height: number, dpr: number,
  software: boolean, coarse: boolean, maxSize: number
) {
  const high = quality !== "auto";
  const ultra = quality === "ultra";
  const desired = high ? hdPixelRatio(width, height, ultra ? 2 : dpr) : dpr;
  const pixels = software ? 1920 * 1080 : coarse ? 2560 * 1440 : 3840 * 2160;
  return {
    ratio: Math.min(software ? 1 : 2, desired, Math.sqrt(pixels / (width * height)), maxSize / Math.max(width, height)),
    shadowSize: Math.min(maxSize, coarse && !high ? 1024 : ultra && !coarse ? 4096 : 2048),
    shadows: !software,
    sky: !software
  };
}
