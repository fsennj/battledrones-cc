type Language = "de" | "en";
const key = "battledrones.language";

function initialLanguage(): Language {
  const requested = new URLSearchParams(location.search).get("lang");
  if (requested === "de" || requested === "en") return requested;
  try { return localStorage.getItem(key) === "en" ? "en" : "de"; }
  catch { return "de"; }
}

export let language = initialLanguage();
export const t = (de: string, en: string) => language === "en" ? en : de;

export function setupCatalogLanguage(onChange: () => void) {
  const picker = document.querySelector<HTMLSelectElement>("#language")!;
  const bindings: (() => void)[] = [];
  for (const [data, attribute] of [["data-en", ""], ["data-en-title", "title"], ["data-en-aria", "aria-label"]] as const) {
    for (const el of document.querySelectorAll<HTMLElement>("[" + data + "]")) {
      const de = (attribute ? el.getAttribute(attribute) : el.textContent) ?? "";
      const en = el.getAttribute(data)!;
      bindings.push(() => {
        if (attribute) el.setAttribute(attribute, t(de, en));
        else el.textContent = t(de, en);
      });
    }
  }
  function refresh() {
    picker.value = language;
    document.documentElement.lang = t("de-AT", "en");
    for (const apply of bindings) apply();
  }
  picker.onchange = () => {
    language = picker.value === "en" ? "en" : "de";
    try { localStorage.setItem(key, language); } catch { /* Offline file without persistent storage. */ }
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    try { history.replaceState(null, "", url); } catch { /* Some browsers restrict local file URLs. */ }
    refresh();
    onChange();
  };
  refresh();
}
