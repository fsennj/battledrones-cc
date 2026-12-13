import {additionalModels, catalogId} from "./ausbau";
import { englishStudy } from "../../tools/bundesheer-katalog/model-text.en";
import series from "./country-series.json";
import greek from "./griechenland.json";
import albanian from "./albanien.json";
import montenegrin from "./montenegro.json";
import serbian from "./serbien.json";
import bosnian from "./bosnien-herzegowina.json";
import croatian from "./kroatien.json";
import liechtenstein from "./liechtenstein.json";
import slovene from "./slowenien.json";
import hungarian from "./ungarn.json";
import slovak from "./slowakei.json";
import czech from "./tschechien.json";
import swiss from "./schweiz.json";
import usa from "./usa.json";
import poland from "./polen.json";
import britain from "./grossbritannien.json";
import france from "./frankreich.json";
import italien from "./italien.json";
import bundeswehr from "./bundeswehr.json";
import { studies } from "./studies";

import { language as catalogLanguage, t as tr } from "../../tools/bundesheer-katalog/catalog-language";
export { catalogLanguage, tr };
export {categoryName} from "./category-names";

const regions: Record<string, string> = {Alpen:"Alps",Beskiden:"Beskids",Mittelgebirge:"Central Uplands",Pennines:"Pennines",Rockies:"Rockies",Voralpen:"Alpine foothills"};
const types: Record<string, string> = {
  Bahnwerkstatt:"Rail workshop", Bauhof:"Municipal works yard", Einsatzleitung:"Operations centre", Fahrzeughalle:"Vehicle garage",
  Materiallager:"Supply store", Pritschenwagen:"Flatbed truck", Pumpwerk:"Pumping station", Rettungswache:"Ambulance station",
  Unterkunft:"Quarters", Werkstattwagen:"Workshop truck"
};
const finishes: Record<string, string> = {
  Holzlamellen:"Timber slats", Holzschalung:"Timber cladding", Ockerputz:"Ochre render",
  Profilblech:"Profiled sheet metal", Ziegelsockel:"Brick plinth", Zinkblech:"Sheet zinc"
};
const special: Record<string, [string,string]> = {
  "geschuetzter-transporter":["Protected transport vehicle","German vehicle study based on the Dingo silhouette. It delivers emergency lighting in Jenbach."],
  "fahrzeugwartungshalle":["Vehicle maintenance hall","German Kenney study with two tall workshop doors."],
  "krafthaus-jenbach":["Jenbach powerhouse","Stylised powerhouse with ribbon windows, a weathered metal roof and a tower clock for the flood exercise."],
  achenseeschiff:["Lake Achensee passenger ship","Excursion ship with an edelweiss on its bow. In the game, MS Tirol calls at six stops, including Gaisalm on the western shore."],
  achenseebahn:["Achensee Railway","Steam locomotive and two coaches for the climb from Jenbach to Lake Achensee."],
  zillertalbahn:["Zillertal Railway","A red regional train follows the valley floor to Mayrhofen on the Zillertal map."],
  "stadt-innsbruck":["Innsbruck","Architectural miniature for the Tyrol game table."],
  "stadt-hall":["Hall in Tirol","Town miniature for the Inn Valley map."],
  "alpen-jeep":["Alpine jeep","Open 4×4 with a spare wheel and passenger seats for the Tyrol roads."],
  "uebungs-kettenwagen":["Tracked training vehicle","Armoured training vehicle with two tracks and a fixed cab for the Tyrol roads."],
  "xr-wasp":["Wasp · Kenney speeder","Speeder refined in Blender for the VR table."]
};
const seriesById = new Map(series.map(row => [row.id,row]));
const translated = new Map([...additionalModels.map(row => [catalogId(row),row] as const), ...greek.map(row => ["gr-"+row.id,row] as const), ...albanian.map(row => ["al-"+row.id,row] as const), ...montenegrin.map(row => ["me-"+row.id,row] as const), ...serbian.map(row => ["rs-"+row.id,row] as const), ...bosnian.map(row => ["ba-"+row.id,row] as const), ...croatian.map(row => ["hr-"+row.id,row] as const), ...liechtenstein.map(row => ["li-"+row.id,row] as const), ...slovene.map(row => ["si-"+row.id,row] as const), ...hungarian.map(row => ["hu-"+row.id,row] as const), ...slovak.map(row => ["sk-"+row.id,row] as const), ...czech.map(row => ["cz-"+row.id,row] as const), ...swiss.map(row => ["ch-"+row.id,row] as const), ...usa.map(row => ["us-"+row.id,row] as const), ...poland.map(row => ["pl-"+row.id,row] as const), ...britain.map(row => ["gb-"+row.id,row] as const), ...france.map(row => ["fr-"+row.id,row] as const), ...bundeswehr.map(row => ["bw-"+row.id,row] as const), ...italien.map(row => ["it-"+row.id,row] as const)]);
export function displayStudy(id: string) {
  const original = studies[id]!;
  if (catalogLanguage === "de") return original;
  const local = translated.get(id);
  if (local) return { ...original, name: local.nameEn, description: local.descriptionEn };
  if (id.startsWith("heer-") || id === "alpen-transporter" || id === "alpine-logistikhalle") {
    const text = englishStudy({ ...original, id, sourceLabel: original.sourceLabel ?? "" });
    return { ...original, name: text.name, description: text.description, sourceLabel: text.sourceLabel };
  }
  const row = seriesById.get(id);
  if (row) {
    const [region, type] = row.name.split(" · ");
    const name = (regions[region!] ?? region) + " · " + (types[type!] ?? type);
    const dimensions = row.dimensions.map(n => n.toLocaleString("en-GB")).join(" × ");
    return { ...original, name, description: (finishes[row.finish] ?? row.finish) + ". Overall dimensions (width × depth × height) " + dimensions + " m." };
  }
  const text = special[id];
  return text ? { ...original, name: text[0], description: text[1] } : original;
}

const animations: Record<string,string> = {
  Walk:"Gehen", Stand:"Stand", Drive:"Fahren", Idle:"Leerlauf", Haul:"Transport", Aim:"Zielen", Fire:"Feuern",
  Wreck:"Wrack", Hover:"Schweben", Fly:"Fliegen", Bank:"Kurvenflug", Repair:"Reparieren", Drop:"Absetzen",
  March:"Marschieren", Fall:"Fallen", Anchor:"Verankern", Damaged:"Beschädigt", Reboot:"Neustart", Love:"Herzen",
  Sweep:"Schwenken", "Build Goliath":"Goliath bauen", Construct:"Aufbau", Rubble:"Trümmer", Held:"Besetzt",
  Capturing:"Einnehmen", Neutral:"Neutral", Landed:"Gelandet"
};
export const animationName = (id: string) => tr(animations[id] ?? id, id === "Stand" ? "Stationary" : id);
const groupNames: Record<string,string> = {
  "Built at the HQ":"Produktion im Hauptquartier", "Fab Plant — ground vehicles":"Fahrzeugfabrik · Bodenfahrzeuge",
  "Assembly Bay — robot infantry":"Montagehalle · Roboterinfanterie", "Airpad — flying drones":"Flugfeld · Drohnen",
  "Gantry — Goliath":"Montageportal · Goliath", "Command and economy":"Führung und Wirtschaft", Production:"Produktion",
  Defences:"Verteidigung", "Map objectives":"Kartenziele"
};
export const groupName = (title:string) => tr(groupNames[title] ?? title, title);

export function installCatalogLanguage() {
  document.documentElement.lang = catalogLanguage;
  document.title = tr("Battle Drones – 3D-Modelle", "Battle Drones – 3D Models");
  for (const item of document.querySelectorAll<HTMLElement>("[data-de][data-en]")) {
    item.textContent = item.dataset[catalogLanguage]!;
  }
  const select = document.querySelector<HTMLSelectElement>("#catalog-language")!;
  select.value = catalogLanguage;
  select.onchange = () => {
    const url = new URL(location.href);
    url.searchParams.set("lang",select.value);
    if (/^#land-[a-z]{2}$/i.test(url.hash)) {
      const category = document.querySelector<HTMLSelectElement>("#catalog-category")!.value;
      const query = document.querySelector<HTMLInputElement>("#catalog-search")!.value;
      if (category) url.searchParams.set("category",category); else url.searchParams.delete("category");
      if (query) url.searchParams.set("q",query); else url.searchParams.delete("q");
    }
    try { localStorage.setItem("battledrones.language",select.value); } catch { /* The URL carries the choice. */ }
    location.replace(url.href);
  };
}
