import {additionalModels, catalogId} from "./ausbau";
import greek from "./griechenland.json";
import albanian from "./albanien.json";
import montenegrin from "./montenegro.json";
import serbian from "./serbien.json";
import bosnian from "./bosnien-herzegowina.json";
import croatian from "./kroatien.json";
import liechtenstein from "./liechtenstein.json";
import bundeswehr from "../../RECHERCHE-BUNDESWEHR-KATALOG.md?raw";
import alpenraum from "../../RECHERCHE-ALPENRAUM.md?raw";
import nato from "../../RECHERCHE-NATO.md?raw";

export interface CountryReference {
  modelId?: string;
  country: string;
  name: string;
  category: string;
  detail: string;
  sources: { label: string; url: string }[];
}

type Source = CountryReference["sources"][number];

function links(text: string): Source[] {
  return [...text.matchAll(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g)].map(([, label, url]) =>
    ({ label: label!, url: url! }));
}

function columns(line: string): string[] {
  return line.startsWith("|") ? line.split("|").slice(1, -1).map(cell => cell.trim()) : [];
}

function section(text: string, heading: string): string {
  return text.split(/^## /m).find(part => part.startsWith(heading)) ?? "";
}

function paragraph(text: string, title: string): string {
  return text.split(/\r?\n/).find(line => line.includes(`**${title}.**`)) ?? "";
}

function plain(text: string): string {
  return text.replace(/\[[^\]]+\]\(https:\/\/[^)]+\)/g, "").replace(/[*_\x60]/g, "")
    .replace(/(?:\s*[·,]\s*)+$/, "").trim();
}

function topic(country: string, category: string, title: string, text: string): CountryReference {
  const body = text.slice(text.indexOf(`**${title}.**`) + title.length + 5);
  return { country, name: title, category, detail: plain(body), sources: links(text) };
}

function germanEquipment(): CountryReference[] {
  const result: CountryReference[] = [];
  let category = "";
  for (const line of bundeswehr.split(/\r?\n/)) {
    const heading = /^## (.+) \(\d+\)$/.exec(line);
    if (heading) category = heading[1]!;
    if (!category) continue;
    const [entry, division, filter, note] = columns(line);
    const [source] = links(entry ?? "");
    if (!source || !division || !filter || !note) continue;
    const detail = [division, filter, note].filter(value => value !== "—");
    result.push({ country: "DE", name: source.label, category, detail: detail.join(" · "),
      sources: [{ ...source, label: "Bundeswehr" }] });
  }
  return result;
}

type AlpineEquipment = readonly [
  name: string, category: string, detail: string, ...sourceLabels: string[]
];

function alpineEquipment(country: string, text: string, rows: readonly AlpineEquipment[]): CountryReference[] {
  const byLabel = new Map(links(text).map(source => [source.label, source]));
  return rows.map(([name, category, detail, ...labels]) => ({
    country, name, category, detail,
    sources: labels.map(label => {
      const source = byLabel.get(label);
      if (!source) throw new Error(`Fehlende Recherchequelle für ${name}: ${label}`);
      return source;
    }),
  }));
}

const austrianGround = "Bundesheer, Waffen und Gerät mit Typenfotos";
const austrianAircraft = "Bundesheer, Waffen und Gerät";
const slovakBlackHawk = "F-16- und UH-60M-Verträge";
const czechAircraft = "Luftwaffenjahresrückblick 2025";
const hungarianGround = "Verteidigungsministerium zur Modernisierung 2025";
const hungarianAircraft = "Amtliche Flugzeugauswahl August 2026";
const sloveneAircraft = "Luftfahrzeuge";
const italianGround = "Heeresgerät";
const italianAircraft = "Luftfahrzeuge";
const swissGround = "Schweizer Armee, Landsysteme";
const swissAircraft = "Militärpilotenausbildung 2026";

const alpine: readonly (readonly [country: string, heading: string, rows: readonly AlpineEquipment[]])[] = [
  ["AT", "Österreich", [
    ["Husar", "Radfahrzeug", "Geschütztes Radfahrzeug.", austrianGround],
    ["Dingo 2", "Radfahrzeug", "Geschütztes Radfahrzeug.", austrianGround],
    ["Pandur Evolution", "Radfahrzeug", "Kompakter 6×6 mit geschlossenem Aufbau.", austrianGround],
    ["Ulan", "Kettenfahrzeug", "Kettenschützenpanzer.", austrianGround],
    ["Leopard 2A4", "Kampfpanzer", "Schweres Kettenfahrzeug.", austrianGround],
    ["BvS10 Hägglunds", "Kettenfahrzeug", "Zweiteilige Silhouette.", austrianGround],
    ["Unimog U4000-ÖBH", "Radfahrzeug", "Hohe Kabine.", austrianGround],
    ["Steyr 12M18", "Radfahrzeug", "Lkw mit Ladefläche.", austrianGround],
    ["Eurofighter EF 2000", "Flugzeug", "Deltaflügel und Entenflügel.", austrianAircraft],
    ["C-130 Hercules", "Flugzeug", "Hochdecker mit vier Turboprops.", austrianAircraft],
    ["Pilatus PC-7 Turbo Trainer", "Flugzeug", "Kompaktes Propeller-Schulflugzeug.", austrianAircraft],
    ["M-346 FA", "Flugzeug", "Bestellt. Einführung laut Bericht ab 2028 angekündigt.", "Ankauf M-346 FA"],
    ["C-390", "Flugzeug", "Erste österreichische Maschine laut Lieferplanung für Mai 2028 vorgesehen.", "C-390-Ausbildung und Lieferplanung"],
    ["S-70 Black Hawk", "Hubschrauber", "Breite Transportkabine mit seitlichen Schiebetüren.", austrianAircraft],
    ["AW169 Lion", "Hubschrauber", "Kompakte Kabine, breite Cockpitverglasung und runde Nase.", austrianAircraft],
    ["AB 212", "Hubschrauber", "Amtlich dokumentierte Referenz, unter anderem bei den Waldbrandeinsätzen 2026.", austrianAircraft, "Bundesheer, Waldbrandeinsätze 2026"],
    ["OH-58 Kiowa", "Hubschrauber", "In der Geräteliste des Bundesheeres geführt.", austrianAircraft],
  ]],
  ["CZ", "Tschechien", [
    ["KBVP Pandur II", "Radfahrzeug", "8×8-Radfahrzeug.", "Pandur bei der tschechischen Armee"],
    ["JAS 39 Gripen", "Flugzeug", "Einstrahliger Deltaflügler mit Entenflügeln.", czechAircraft],
    ["UH-1Y Venom", "Hubschrauber", "Kompakter Mehrzweckhubschrauber mit seitlichen Kabinentüren.", czechAircraft],
    ["AH-1Z Viper", "Hubschrauber", "Vertreter der H-1-Familie in der amtlichen Luftwaffenübersicht.", czechAircraft],
  ]],
  ["SK", "Slowakei", [
    ["Leopard 2A4", "Kampfpanzer", "Schweres Kettenfahrzeug. Lieferung amtlich dokumentiert.", "Leopard 2A4"],
    ["Patria AMV XP", "Radfahrzeug", "8×8-Aufbau. Eingang des ersten Fahrzeugs amtlich dokumentiert.", "Patria-Typenwahl", "Erstes 8×8-Fahrzeug"],
    ["F-16 Block 70", "Flugzeug", "Einstrahliger Jet mit Lufteinlauf unter dem Rumpf. Erste Übergabe amtlich dokumentiert.", "F-16-Übergabe"],
    ["UH-60M Black Hawk", "Hubschrauber", "Mehrzweckhubschrauber, amtlich im Beschaffungsvertrag dokumentiert.", slovakBlackHawk],
  ]],
  ["HU", "Ungarn", [
    ["Leopard 2A7HU", "Kampfpanzer", "Breites Kettenfahrzeug.", hungarianGround],
    ["KF41 Lynx", "Kettenfahrzeug", "Breites Kettenfahrzeug mit eigenständigen Rumpf- und Turmproportionen.", hungarianGround],
    ["JAS 39 Gripen", "Flugzeug", "Vorbild aus der amtlichen Flugzeugauswahl.", hungarianAircraft],
    ["L-39NG Skyfox", "Flugzeug", "Zweisitziger Trainer.", hungarianAircraft],
    ["KC-390 Millennium", "Flugzeug", "Zweistrahliger Hochdecker.", hungarianAircraft],
    ["H145M", "Hubschrauber", "Kompakter Mehrzweckhubschrauber.", hungarianAircraft],
    ["H225M", "Hubschrauber", "Größerer Mehrzweckhubschrauber.", hungarianAircraft],
  ]],
  ["SI", "Slowenien", [
    ["Valuk", "Radfahrzeug", "Kompakterer 6×6.", "Valuk und Cougar 2025"],
    ["Svarun", "Radfahrzeug", "Größerer 8×8.", "Svarun 2025"],
    ["PC-9M", "Flugzeug", "Schlankes Trainingsflugzeug.", sloveneAircraft],
    ["C-27J Spartan", "Flugzeug", "Zweimotoriger Transport-Hochdecker. Zweite Lieferung im Dezember 2024 amtlich dokumentiert.", sloveneAircraft, "Zweiter C-27J im Dezember 2024"],
    ["Bell 412", "Hubschrauber", "Kompakter Mehrzweckhubschrauber.", sloveneAircraft],
    ["AS532 Cougar", "Hubschrauber", "Größerer Transporthubschrauber.", sloveneAircraft, "Valuk und Cougar 2025"],
  ]],
  ["IT", "Italien", [
    ["Ariete", "Kampfpanzer", "Schweres Kettenfahrzeug.", italianGround],
    ["Freccia", "Radfahrzeug", "8×8-Radfahrzeug.", italianGround],
    ["Lince", "Radfahrzeug", "Hochbeiniger geschützter 4×4.", italianGround],
    ["Eurofighter", "Flugzeug", "Ein Jetprofil aus der amtlichen Luftwaffenübersicht.", italianAircraft],
    ["F-35A", "Flugzeug", "Ein Jetprofil aus der amtlichen Luftwaffenübersicht.", italianAircraft],
    ["NH90", "Hubschrauber", "Transporthubschrauber des Heeres.", italianGround],
    ["HH-139A/B", "Hubschrauber", "Mehrzweckhubschrauber mit runder Nase und großen Fenstern als Luftrettungsvorlage.", italianAircraft],
  ]],
  ["CH", "Schweiz", [
    ["Panzer 87 Leopard WE", "Kampfpanzer", "Kettenfahrzeug aus der amtlichen Landsystemübersicht.", swissGround],
    ["Piranha IIIC", "Radfahrzeug", "8×8-Variante aus der Piranha-Familie.", swissGround],
    ["Piranha IV", "Radfahrzeug", "8×8-Variante aus der Piranha-Familie.", swissGround, "Neue Beschaffung auf Piranha-Plattform"],
    ["PC-7", "Flugzeug", "Propellertrainer.", swissAircraft],
    ["PC-21", "Flugzeug", "Propellertrainer.", swissAircraft],
    ["F/A-18", "Flugzeug", "Zweistrahliger Jet mit zwei Seitenleitwerken.", swissAircraft],
    ["Cougar", "Hubschrauber", "Größere Transporthubschrauberfamilie.", swissAircraft],
    ["Super Puma", "Hubschrauber", "Größere Transporthubschrauberfamilie.", swissAircraft],
  ]],
];

function alpineReferences(): CountryReference[] {
  const entries: CountryReference[] = [];
  for (const [country, title, equipment] of alpine) {
    const text = section(alpenraum, title);
    entries.push(...alpineEquipment(country, text, equipment));
    if (country === "AT") {
      entries.push(topic(country, "Dienstgrade", "Dienstgrade", paragraph(text, "Dienstgrade")));
      entries.push(topic(country, "Uniformen", "Uniformen und Abzeichen", paragraph(text, "Uniformen und Abzeichen")));
    } else {
      entries.push(topic(country, "Dienstgrade und Uniformen", "Dienstgrade und Uniform", paragraph(text, "Dienstgrade und Uniform")));
    }
  }
  const german = section(alpenraum, "Deutschlands Bundeswehr");
  entries.push(topic("DE", "Dienstgrade und Uniformen", "Dienstgrade und Uniform", paragraph(german, "Dienstgrade und Uniform")));
  entries.push(...alpineEquipment("LI", section(alpenraum, "Liechtenstein"), [
    ["Landespolizei", "Zivile Organisation", "Dunkle Dienstbekleidung und Stoffabzeichen in den amtlichen Fotos.", "Landespolizei, Verhaltenskodex mit Fotos"],
    ["Bevölkerungsschutz", "Zivile Organisation", "Zivile Leitstellen-, Rettungs- und Logistikrollen als Formenreferenz. Liechtenstein hat keine Armee.", "Bevölkerungsschutz", "Stellungnahme der Regierung vom November 2026"],
  ]));
  return entries;
}

function natoReferences(country: string, heading: string): CountryReference[] {
  const text = section(nato, heading);
  const result: CountryReference[] = [];
  for (const line of text.split(/\r?\n/)) {
    const [category, model, silhouette, citations] = columns(line);
    const match = /^\*\*(.+?)\*\*\s*·\s*(.+)$/.exec(model ?? "");
    if (!category || !silhouette || !citations || !match) continue;
    const [, name, reportedStatus] = match;
    const [status, variant] = reportedStatus!.split(" **K2PL** ");
    const sources = links(citations);
    result.push({ country, name: name!, category, detail: `${status} ${silhouette}`, sources });
    if (variant) result.push({
      country, name: "K2PL", category,
      detail: "Gesondert bestellt. Lieferungen laut Recherche für 2028–2030 angekündigt.", sources,
    });
  }
  result.push(topic(country, "Dienstgrade", "Rangstruktur", paragraph(text, "Rangstruktur")));
  result.push(topic(country, "Uniformen", "Uniformgestaltung", paragraph(text, "Uniformgestaltung")));
  return result;
}

export const countryReferences: CountryReference[] = [
  ...additionalModels.map(row => ({ country:row.country, modelId:catalogId(row), name:row.name, category:row.category, detail:row.description,
    sources:[{label:new URL(row.source).hostname, url:row.source}] })),
  ...greek.filter(row => ["hydra","kimon","papanikolis","leo2hel","rafale","cl415","evzone"].includes(row.id)).map(row => ({
    country: "GR", modelId: "gr-" + row.id, name: row.name, category: row.category, detail: row.description,
    sources: [{label: new URL(row.source).hostname, url: row.source}]
  })),
  ...albanian.filter(row => ["iliria","libra","blackhawk","cougar","lince","maxxpro","garda"].includes(row.id)).map(row => ({
    country: "AL", modelId: "al-" + row.id, name: row.name, category: row.category, detail: row.description,
    sources: [{label: new URL(row.source).hostname === "www.muzeu-fa.gov.al" ? "Muzeu i Forcave të Armatosura" : "Ministria e Mbrojtjes", url: row.source}]
  })),
  ...montenegrin.filter(row => ["jadran","durmitor","petar","cfrb","jltv","bell505","bell412epi"].includes(row.id)).map(row => ({
    country: "ME", modelId: "me-" + row.id, name: row.name, category: row.category, detail: row.description,
    sources: [{label: new URL(row.source).hostname === "news.bellflight.com" ? "Bell" : "Vlada Crne Gore", url: row.source}]
  })),
  ...serbian.filter(row => ["lazar","milos","g4","lasta","rvb","dj","garda"].includes(row.id)).map(row => ({
    country: "RS", modelId: "rs-" + row.id, name: row.name, category: row.category, detail: row.description,
    sources: [{label: new URL(row.source).hostname === "www.vs.rs" ? "Vojska Srbije" : "Ministarstvo odbrane Republike Srbije", url: row.source}]
  })),
  ...bosnian.filter(row => ["m60","hmmwv","vp","deminbus","hueyii","galeb","jastreb"].includes(row.id)).map(row => ({
    country: "BA", modelId: "ba-" + row.id, name: row.name, category: row.category, detail: row.description,
    sources: [{label: new URL(row.source).hostname.replace(/^www\./, ""), url: row.source}]
  })),
  ...croatian.filter(row => ["m84","bradley","patria30","pc9","cl415","omis","wache"].includes(row.id)).map(row => ({
    country: "HR", modelId: "hr-" + row.id, name: row.name, category: row.category, detail: row.description,
    sources: [{label: "Ministarstvo obrane Republike Hrvatske", url: row.source}]
  })),
  ...liechtenstein.filter(row => ["tlf","bergtlf","ec135","bergretter","sanbus","treffpunkt"].includes(row.id)).map(row => ({
    country: "LI", modelId: "li-" + row.id, name: row.name, category: row.category, detail: row.description,
    sources: [{label: new URL(row.source).hostname.replace(/^www\./, ""), url: row.source}]
  })),
  ...germanEquipment(),
  ...alpineReferences(),
  ...natoReferences("FR", "Frankreich"),
  ...natoReferences("GB", "Vereinigtes Königreich"),
  ...natoReferences("PL", "Polen"),
  ...natoReferences("US", "USA"),
];
