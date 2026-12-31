import { graphicsQuality, QUALITY, selectGraphics, type Quality } from "../game/graphics";

export interface GraphicsControl {
  readonly quality: Quality;
  readonly software: boolean;
  setQuality(quality: Quality): void;
}

export function mountGraphics(group: HTMLElement, stage?: GraphicsControl): void {
  group.className = "graphics";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", "Graphics quality");
  group.innerHTML = "<span>Graphics</span>";
  const sync = () => {
    for (const button of group.querySelectorAll("button"))
      button.setAttribute("aria-pressed", String(button.dataset.quality === (stage?.quality ?? graphicsQuality())));
  };
  for (const value of Object.keys(QUALITY) as Quality[]) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.quality = value;
    button.textContent = QUALITY[value];
    button.title = {
      auto: "Adapt to frame rate",
      hd: "Sharper edges and detailed shadows",
      ultra: "Up to 4K, fine shadows and atmospheric effects"
    }[value];
    button.onclick = () => {
      selectGraphics(value);
      stage?.setQuality(value);
      sync();
    };
    group.append(button);
  }
  sync();
  if (stage?.software) {
    const note = document.createElement("small");
    note.textContent = "Software rendering limits resolution and disables shadows.";
    group.append(note);
  }
}
