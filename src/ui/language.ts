export type Language = "de" | "en";
const key = "battledrones.language";

function readLanguage(): Language {
  try {
    const requested = new URLSearchParams(location.search).get("lang") ?? localStorage.getItem(key);
    if (requested === "en") return "en";
  } catch { /* The German defaults also work without browser storage. */ }
  return "de";
}

export let language = readLanguage();
export const tr = (de: string, en: string) => language === "de" ? de : en;
export const getLanguage = (): Language => language;
const listeners = new Set<() => void>();

export function onLanguageChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** Change the active mission's presentation without navigating or touching the world state. */
export function setLanguage(next: Language): void {
  if (next === language) return;
  language = next;
  document.documentElement.lang = next;
  try { localStorage.setItem(key, next); } catch { /* Storage is optional. */ }
  const url = new URL(location.href);
  url.searchParams.set("lang", next);
  history.replaceState(history.state, "", url);
  for (const update of listeners) update();
}

export function bindLanguagePicker(select: HTMLSelectElement) {
  select.value = language;
  select.onchange = () => {
    const next = select.value === "en" ? "en" : "de";
    const url = new URL(location.href);
    try {
      localStorage.setItem(key, next);
      url.searchParams.delete("lang");
    } catch { url.searchParams.set("lang", next); }
    location.replace(url.href);
  };
}
