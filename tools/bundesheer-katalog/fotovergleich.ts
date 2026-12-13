import { t } from "./catalog-language";

interface Photo {
  url: string;
  alt: string;
  page?: string;
  credit?: string;
  owner?: string;
}

export function setupPhotoComparison(onLayoutChange: () => void, photos:Record<string,Photo>, owner:string) {
  const get = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
  const stage = get("stage");
  const layout = get<HTMLSelectElement>("layout");
  const pane = get("photo-pane");
  const state = get("photo-state");
  const seam = get("seam");
  const slider = get<HTMLInputElement>("split");
  const source = get<HTMLAnchorElement>("photo-source");
  let img = get<HTMLImageElement>("original");
  let photo: Photo | undefined;
  let sourcePage = "";
  let photoAlt: string | undefined;
  const deepLink = new URLSearchParams(location.search).get("view");
  let preferred = deepLink === "pair" || deepLink === "wipe" ? deepLink : "solo";

  function setPosition() {
    stage.style.setProperty("--split", slider.value + "%");
    slider.setAttribute("aria-valuetext", slider.value + t(" Prozent Modell", " percent model"));
  }

  function refresh() {
    const mode = photo ? preferred : "solo";
    const visible = mode !== "solo";
    stage.dataset.layout = layout.value = mode;
    layout.disabled = !photo;
    pane.hidden = get("photo-meta").hidden = !visible;
    seam.hidden = get("slider-label").hidden = mode !== "wipe";
    get("photo-help").textContent = photo
      ? (visible ? "" : t("Das Originalfoto wird beim Vergleichen online geladen.", "The original photo loads online when you select a comparison view."))
      : t("Für diese Studie ist kein passendes Originalfoto hinterlegt.", "This study has no matching reference photo.");
    if (!visible || !photo) return;

    source.href = photo.page ?? sourcePage;
    const ownerLabel=photo.owner??owner;
    source.textContent = photo.credit ? t("Foto · ", "Photo · ") + photo.credit + (ownerLabel ? " · " + ownerLabel : "") : t("Fotoquelle · ", "Photo source · ") + ownerLabel;
    img.alt = photoAlt ?? photo.alt;
    if (img.getAttribute("src") === photo.url && img.dataset.failed !== "true") return;
    // A replaced image cannot deliver a late event to the next model's status.
    const next = new Image();
    next.id = "original";
    next.alt = photoAlt ?? photo.alt;
    next.referrerPolicy = "no-referrer";
    img.replaceWith(next);
    img = next;
    state.hidden = false;
    state.textContent = t("Originalfoto wird geladen …", "Loading original photo …");
    next.onload = () => {
      if (next === img) state.hidden = true;
    };
    next.onerror = () => {
      if (next !== img) return;
      next.dataset.failed = "true";
      state.hidden = false;
      state.textContent = t("Foto nicht erreichbar. Online über die Fotoquelle öffnen.", "Photo unavailable. Open the original source online.");
    };
    next.src = photo.url;
  }

  slider.oninput = setPosition;
  function drag(event: PointerEvent) {
    const bounds = stage.getBoundingClientRect();
    const percent = 100 * (event.clientX - bounds.left) / bounds.width;
    slider.value = String(Math.round(Math.max(0, Math.min(100, percent))));
    setPosition();
  }
  seam.onpointerdown = event => {
    if (event.button !== 0) return;
    seam.setPointerCapture(event.pointerId);
    drag(event);
  };
  seam.onpointermove = event => {
    if (seam.hasPointerCapture(event.pointerId)) drag(event);
  };
  layout.onchange = () => {
    preferred = layout.value;
    refresh();
    onLayoutChange();
  };
  setPosition();
  return (id: string, page: string, alt?: string) => {
    photoAlt = alt;
    setPosition();
    photo = photos[id];
    sourcePage = page;
    refresh();
  };
}
