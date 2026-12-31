import { mapThumbUrl } from "../game/assets";
import { THEMES, WORLDS, currentWorldTheme, worldMaps, type WorldChoice, type WorldTheme } from "../game/world-themes";
import { mapById, mapPickerName, type MapDef } from "../sim/maps";
import { CAMPAIGNS, type OpDef } from "../sim/ops";
import type { MenuOps } from "./ops";
import "./world-picker.css";

const hex = (color: number) => "#" + color.toString(16).padStart(6, "0");

const emblems = {
  original: '<circle cx="16" cy="16" r="13"/><ellipse cx="16" cy="16" rx="6" ry="13"/><path d="M4 11h24M4 21h24"/>',
  tiberium: '<path d="m16 2 5 7-5 20-5-20zM16 3v26M12 27l-7-6L3 10l6 5zm8 0 7-6 2-11-6 5z"/>',
  alert: '<path d="M16 3v26M7 29l9-19 9 19M11 22h10M10 6q-7 6 0 12M22 6q7 6 0 12M6 3q-9 9 0 18M26 3q9 9 0 18"/>',
  generals: '<path d="M2 7l14 7L30 7l-4 9-10 5-10-5zM7 22l9 5 9-5M16 3l3 4-3 3-3-3z"/>'
};
const emblem = (world: keyof typeof emblems) =>
  `<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">${emblems[world]}</svg>`;

/** The HUD and menu share an accent. Faction colours stay fixed for unit recognition. */
export function applyWorldPalette(theme?: WorldTheme): void {
  const app = document.getElementById("app")!;
  if (theme) {
    app.dataset.world = theme.world;
    app.style.setProperty("--world-accent", hex(theme.accent));
    app.style.setProperty("--world-haze", hex(theme.haze));
  } else {
    delete app.dataset.world;
    app.style.removeProperty("--world-accent");
    app.style.removeProperty("--world-haze");
  }
}

const worlds = {
  original: { name: "Original", accent: "#ffda88", art: "keyart-landscape" },
  ...WORLDS
};

const missionArt: Record<string, string> = {
  greenline: "harvester", "cinder-flight": "hornet", "cold-relay": "tech-lab",
  whiteout: "mastodon", "dust-watch": "turret", "night-freight": "stinger"
};

interface PickerOptions {
  maps: readonly MapDef[];
  currentMap: string;
  inMission: boolean;
  ops: MenuOps;
  brief: (op: OpDef, themeId: string) => void;
  apply: (themeId: string, mapId?: string) => void;
}

/** The front page exposes each world directly, including the original palette. */
export function mountWorldButtons(host: HTMLElement, missions: HTMLButtonElement, options: () => PickerOptions) {
  host.innerHTML = `
    <div class="wp-heading"><h3>Choose a world</h3><span></span></div>
    <div class="wp-worlds" role="group" aria-label="World"></div>`;
  const group = host.querySelector<HTMLElement>(".wp-worlds")!;
  missions.onclick = () => openMaps(host, missions, currentWorldTheme()?.world ?? "original", options(), true);
  for (const id of Object.keys(worlds) as WorldChoice[]) {
    const world = worlds[id];
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.world = id;
    button.setAttribute("aria-haspopup", "dialog");
    button.style.setProperty("--ink", world.accent);
    button.style.backgroundImage = `url(assets/ui/${world.art}.webp)`;
    button.innerHTML = `${emblem(id)}<span>${world.name}</span><b aria-hidden="true">›</b>`;
    button.onclick = () => openMaps(host, button, id, options());
    group.append(button);
  }
  return (theme: WorldTheme | undefined) => {
    const id = theme?.id ?? "";
    if (host.dataset.themeId === id) return;
    host.dataset.themeId = id;
    applyWorldPalette(theme);
    host.querySelector(".wp-heading span")!.textContent = theme?.title ?? "Battle Drones";
    for (const button of group.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.world === (theme?.world ?? "original")));
    }
  };
}

function openMaps(
  host: HTMLElement, trigger: HTMLButtonElement, world: WorldChoice,
  options: PickerOptions, missions = options.inMission
): void {
  const { maps, currentMap, apply, inMission, ops, brief } = options;
  const { name, accent, art } = worlds[world];
  const active = currentWorldTheme();
  const themes = THEMES.filter(t => t.world === world);
  const dialog = document.createElement("dialog");
  dialog.className = "world-dialog";
  dialog.style.setProperty("--ink", accent);
  dialog.setAttribute("aria-label", `${name} maps and missions`);
  dialog.innerHTML = `
    <header style="background-image:url(assets/ui/${art}.webp)">
      ${emblem(world)}
      <select class="wp-switch" aria-label="World">
        ${Object.entries(worlds).map(([id, entry]) =>
          `<option value="${id}" ${world === id ? "selected" : ""}>${entry.name}</option>`).join("")}
      </select>
      <button class="wp-close" aria-label="Back to worlds">×</button>
    </header>
    <div class="wp-tabs" role="group" aria-label="Play mode">
      <button class="wp-maps">Maps · ${maps.length}</button>
      <button class="wp-ops">Missions · ${CAMPAIGNS[world].length}</button>
    </div>
    <div class="wp-tools">
      ${themes.length ? '<label>Theme <select></select></label>' : '<strong>Battle Drones · Original</strong>'}
      <button class="wp-keep">${inMission ? "Use theme" : "Keep current map"}</button>
    </div>
    <div class="wp-list"></div>`;
  const finish = (themeId: string, mapId?: string) => {
    dialog.close();
    apply(themeId, mapId);
  };
  const switcher = dialog.querySelector<HTMLSelectElement>(".wp-switch")!;
  switcher.onchange = () => {
    dialog.close();
    openMaps(host, trigger, switcher.value as WorldChoice, options, missions);
  };
  const select = dialog.querySelector<HTMLSelectElement>(".wp-tools select");
  if (select) {
    select.add(new Option("Match the map", ""));
    for (const t of themes) {
      const source = t.edition === "Concept" ? " · Concept" : "";
      select.add(new Option(`${t.title} · ${t.scene}${source}`, t.id));
    }
    // Keep an explicit override. A matched map should still offer automatic pairing on the next visit.
    const paired = worldMaps(world, maps).find(c => c.map.id === currentMap)?.theme;
    if (active?.world === world && active !== paired) select.value = active.id;
  }

  const mapTab = dialog.querySelector<HTMLButtonElement>(".wp-maps")!;
  const opTab = dialog.querySelector<HTMLButtonElement>(".wp-ops")!;
  const list = dialog.querySelector<HTMLElement>(".wp-list")!;
  const keepButton = dialog.querySelector<HTMLButtonElement>(".wp-keep")!;
  function render(): void {
    const preset = select?.value || "";
    const choices = worldMaps(world, maps, preset);
    const themeFor = (id: string) => preset || themes.find(t => t.mapId === id)?.id || themes[0]?.id || "";
    mapTab.setAttribute("aria-pressed", String(!missions));
    opTab.setAttribute("aria-pressed", String(missions));
    keepButton.hidden = missions && !inMission;
    keepButton.onclick = () => finish(themeFor(currentMap));
    list.replaceChildren();
    list.scrollTop = 0;
    if (missions) {
      const section = document.createElement("section");
      section.className = "wp-missions";
      const campaign: readonly OpDef[] = CAMPAIGNS[world];
      for (const [index, op] of campaign.entries()) {
        const card = document.createElement("button");
        const stars = ops.stars(op);
        const themeId = themeFor(op.map);
        const theme = themes.find(t => t.id === themeId);
        card.type = "button";
        card.dataset.mission = op.id;
        card.disabled = ops.locked(op);
        if (inMission && ops.selected().id === op.id) card.setAttribute("aria-current", "true");
        card.innerHTML = `
          <span class="wp-mission-art">
            <img alt="" draggable="false" src="${mapThumbUrl(op.map)}">
            ${missionArt[op.id] ? `<img alt="" draggable="false" src="assets/icons/${missionArt[op.id]}.webp">` : ""}
          </span>
          <span>
            <small>${String(index + 1).padStart(2, "0")} · ${mapById(op.map).name}</small>
            <strong>${op.title}</strong>
            <span>${op.tagline}</span>
            <em>${card.disabled ? "Locked · Complete earlier missions" : (theme?.title ?? "Battle Drones") + " · Briefing ›"}</em>
          </span>`;
        if (stars) card.querySelector("strong")!.append(" " + "★".repeat(stars));
        card.onclick = () => {
          dialog.close();
          brief(op, themeId);
        };
        section.append(card);
      }
      list.append(section);
      return;
    }
    for (const featured of [true, false]) {
      const entries = choices.filter(c => c.recommended === featured);
      if (!entries.length) continue;
      const section = document.createElement("section");
      const heading = document.createElement("h3");
      heading.textContent = featured ? `${name} maps` : world === "original" ? "All maps" : "More maps";
      if (!featured && !preset && entries[0]?.theme) heading.textContent += ` · ${entries[0].theme.title}`;
      section.append(heading);
      for (const { map, theme } of entries) {
        const card = document.createElement("button");
        card.type = "button";
        card.dataset.mapId = map.id;
        card.dataset.theme = theme?.id ?? "";
        if (map.id === currentMap) card.setAttribute("aria-current", "true");
        card.innerHTML = `
          <img alt="" draggable="false" src="${mapThumbUrl(map.id)}">
          <span>
            <strong>${mapPickerName(map)}</strong>
            <small>${map.biome} · ${map.size}×${map.size} · ${map.players ?? 2} players</small>
            ${featured && theme && !preset ? `<em>${theme.title}</em>` : ""}
          </span>`;
        card.onclick = () => finish(theme?.id ?? "", map.id);
        section.append(card);
      }
      list.append(section);
    }
  }
  mapTab.onclick = () => { missions = false; render(); };
  opTab.onclick = () => { missions = true; render(); };
  if (select) select.onchange = render;
  render();
  dialog.querySelector<HTMLButtonElement>(".wp-close")!.onclick = () => dialog.close();
  dialog.onclose = () => {
    dialog.remove();
    if (trigger.isConnected && !document.querySelector(".sheet-wrap, dialog[open]")) trigger.focus({ preventScroll: true });
  };
  host.after(dialog);
  dialog.showModal();
}
