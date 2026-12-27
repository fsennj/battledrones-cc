import "./preview.css";
import { FEATURED_MAPS } from "../game/featured-maps";
import { mapById } from "../sim/maps";
import { Terrain } from "../sim/types";

/** Compact topographic charts use the same seeded terrain as the match. */
function chart(id: string): HTMLCanvasElement {
  const { size, random, biome } = mapById(id);
  const canvas = make("canvas", "bd-chart");
  canvas.setAttribute("aria-hidden", "true");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx || !random) return canvas;
  const land = biome === "desert" ? "#b78b58" : biome === "tropical" ? "#82985d" : "#949664";
  const colors: Partial<Record<Terrain, string>> = {
    [Terrain.Forest]: "#375b40", [Terrain.Water]: "#29546a", [Terrain.Deep]: "#17344e",
    [Terrain.Shallows]: "#60989b", [Terrain.Bridge]: "#ffdea2", [Terrain.Road]: "#e8c486",
    [Terrain.Crystal]: "#8ce0d4", [Terrain.Rock]: "#61554a", [Terrain.Scrap]: "#f8b444",
    [Terrain.Rough]: "#927357"
  };
  random.terrain.forEach((tile, index) => {
    ctx.fillStyle = colors[tile as Terrain] ?? land;
    ctx.fillRect(index % size, Math.floor(index / size), 1, 1);
  });
  return canvas;
}

function make<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export function installPreview(
  panel: HTMLElement,
  kinds: string[],
  name: (kind: string) => string,
  tr: (de: string, en: string) => string,
  root: string,
): void {
  if (kinds.length === 0) return;
  if (panel.querySelector(":scope > .bd-preview") !== null) return;

  const makeFigure = (
    caption: string,
    hd: boolean,
  ): { figure: HTMLElement; img: HTMLImageElement } => {
    const figure = make("figure", "bd-preview-figure");
    const img = make("img", "bd-preview-img");
    img.width = 256;
    img.height = 256;
    img.decoding = "async";
    const cap = make(
      "figcaption",
      hd ? "bd-preview-caption bd-preview-caption--hd" : "bd-preview-caption",
    );
    cap.textContent = caption;
    figure.append(img, cap);
    return { figure, img };
  };

  const strip = make("section", "bd-preview");
  strip.setAttribute("aria-label", tr("Modellvergleich v1 und v2.5 HD", "Model comparison v1 and v2.5 HD"));

  const controls = make("div", "bd-preview-controls");
  const badge = make("span", "bd-preview-badge");

  const nameEl = make("p", "bd-preview-name");
  nameEl.setAttribute("aria-live", "polite");

  const navRow = make("div", "bd-preview-nav");
  const prevBtn = make("button", "bd-preview-btn");
  prevBtn.type = "button";
  prevBtn.textContent = "‹";
  prevBtn.setAttribute("aria-label", tr("Vorheriges Modell", "Previous model"));
  const nextBtn = make("button", "bd-preview-btn");
  nextBtn.type = "button";
  nextBtn.textContent = "›";
  nextBtn.setAttribute("aria-label", tr("Nächstes Modell", "Next model"));
  const viewLink = make("a", "bd-preview-view");
  viewLink.textContent = tr("In 3D ansehen", "View in 3D");
  navRow.append(prevBtn, nextBtn, viewLink);

  const playLink = make("a", "bd-preview-play");
  playLink.setAttribute("href", root + "?map=archipelago&graphics=hd");
  playLink.textContent = tr("Archipelago in HD spielen", "Play Archipelago in HD");

  controls.append(badge, nameEl, navRow, playLink);

  const original = makeFigure("v1", false);
  const hd = makeFigure("v2.5 HD", true);
  const compare = make("div", "bd-preview-compare");
  compare.append(original.figure, hd.figure);

  let index = 0;
  const show = (next: number): void => {
    index = ((next % kinds.length) + kinds.length) % kinds.length;
    const kind = kinds[index];
    if (kind === undefined) return;
    badge.textContent = `v2.5 HD · ${index + 1} / ${kinds.length}`;
    nameEl.textContent = name(kind);
    original.img.src = `${root}assets/v1/${kind}.webp`;
    hd.img.src = `${root}assets/icons/${kind}.webp`;
    original.img.alt = `${name(kind)} · v1`;
    hd.img.alt = `${name(kind)} · v2.5 HD`;
    viewLink.setAttribute("href", `#${kind}`);
  };

  prevBtn.addEventListener("click", () => show(index - 1));
  nextBtn.addEventListener("click", () => show(index + 1));
  show(0);

  strip.append(controls, compare);
  const fields = make("div", "bd-fields");
  for (const map of FEATURED_MAPS) {
    const link = make("a", "bd-field");
    link.href = `${root}?map=${map.id}&graphics=hd`;
    const label = make("span", "bd-field-label");
    const name = make("strong", "bd-field-name");
    name.textContent = map.name;
    const description = make("small", "bd-field-note");
    description.textContent = tr(map.de, map.en);
    label.append(name, description);
    link.append(chart(map.id), label);
    fields.append(link);
  }
  strip.append(fields);
  const nav = panel.querySelector("nav");
  if (nav !== null) {
    panel.insertBefore(strip, nav);
  } else {
    panel.prepend(strip);
  }
}
