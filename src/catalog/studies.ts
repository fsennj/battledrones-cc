import {additionalModels, assetPath, catalogId} from "./ausbau";
import { bundesheerStudies } from "./bundesheer-studien";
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

export interface ModelStudy {
  name: string;
  country: string;
  category: string;
  description: string;
  file?: string;
  source?: string;
  sourceLabel?: string;
}

export const studies: Record<string, ModelStudy> = {
  ...Object.fromEntries(additionalModels.map(row => [catalogId(row), {country:row.country, name:row.name, category:row.category, description:row.description, source:row.source, file:assetPath(row)}])),
  ...Object.fromEntries(greek.map(row => ["gr-" + row.id, {
    country: "GR", name: row.name, category: row.category, description: row.description,
    file: "griechenland/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(albanian.map(row => ["al-" + row.id, {
    country: "AL", name: row.name, category: row.category, description: row.description,
    file: "albanien/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(montenegrin.map(row => ["me-" + row.id, {
    country: "ME", name: row.name, category: row.category, description: row.description,
    file: "montenegro/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(serbian.map(row => ["rs-" + row.id, {
    country: "RS", name: row.name, category: row.category, description: row.description,
    file: "serbien/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(bosnian.map(row => ["ba-" + row.id, {
    country: "BA", name: row.name, category: row.category, description: row.description,
    file: "bosnien-herzegowina/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(croatian.map(row => ["hr-" + row.id, {
    country: "HR", name: row.name, category: row.category, description: row.description,
    file: "kroatien/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(liechtenstein.map(row => ["li-" + row.id, {
    country: "LI", name: row.name, category: row.category, description: row.description,
    file: "liechtenstein/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(slovene.map(row => ["si-" + row.id, {
    country: "SI", name: row.name, category: row.category, description: row.description,
    file: "slowenien/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(hungarian.map(row => ["hu-" + row.id, {
    country: "HU", name: row.name, category: row.category, description: row.description,
    file: "ungarn/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(slovak.map(row => ["sk-" + row.id, {
    country: "SK", name: row.name, category: row.category, description: row.description,
    file: "slowakei/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(czech.map(row => ["cz-" + row.id, {
    country: "CZ", name: row.name, category: row.category, description: row.description,
    file: "tschechien/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(swiss.map(row => ["ch-" + row.id, {
    country: "CH", name: row.name, category: row.category, description: row.description,
    file: "schweiz/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(usa.map(row => ["us-" + row.id, {
    country: "US", name: row.name, category: row.category, description: row.description,
    file: "usa/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(poland.map(row => ["pl-" + row.id, {
    country: "PL", name: row.name, category: row.category, description: row.description,
    file: "polen/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(britain.map(row => ["gb-" + row.id, {
    country: "GB", name: row.name, category: row.category, description: row.description,
    file: "grossbritannien/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(france.map(row => ["fr-" + row.id, {
    country: "FR", name: row.name, category: row.category, description: row.description,
    file: "frankreich/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(italien.map(row => ["it-" + row.id, {
    country: "IT", name: row.name, category: row.category, description: row.description,
    file: "italien/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(bundeswehr.map(row => ["bw-" + row.id, {
    country: "DE", name: row.name, category: row.category, description: row.description,
    file: "bundeswehr/" + row.id + ".glb", source: row.source
  }])),
  ...Object.fromEntries(bundesheerStudies.map(model => [model.id, { ...model, country: "AT" }])),
  ...Object.fromEntries(series.map(model => [model.id, { ...model,
    description: `${model.finish}. Außenmaße in Metern (Breite × Tiefe × Höhe) ${model.dimensions.map(n=>n.toLocaleString("de-AT")).join(" × ")}.`,
  }])),
  "geschuetzter-transporter": { name: "Geschützter Transporter", country: "DE", category: "Fahrzeuge",
    description: "Deutsche Fahrzeugstudie nach der Silhouette des Dingo. In Jenbach bringt sie das Notlicht.",
    file: "faction-studies/deu/geschuetzter-transport.glb" },
  "fahrzeugwartungshalle": { name: "Fahrzeugwartungshalle", country: "DE", category: "Gebäude",
    description: "Deutsche Kenney-Studie mit zwei hohen Werkstatttoren.",
    file: "faction-studies/deu/fahrzeugwartungshalle.glb" },
  "krafthaus-jenbach": { name: "Krafthaus Jenbach", country: "AT", category: "Gebäude",
    description: "Stilisiertes Krafthaus mit Fensterband, patiniertem Blechdach und Turmuhr für die Hochwasserübung.",
    file: "jenbach-krafthaus.glb" },
  achenseeschiff: { name: "Achensee-Fahrgastschiff", country: "AT", category: "Schiffe",
    description: "Ausflugsschiff mit Edelweiß am Bug. Die MS Tirol bedient im Spiel sechs Anleger, darunter die Gaisalm am Westufer." },
  achenseebahn: { name: "Achenseebahn", country: "AT", category: "Bahnen",
    source: "https://www.achenseebahn.at/sehenswuerdigkeit-tirol",
    description: "Dampflok und zwei Personenwagen für die Bergfahrt von Jenbach zum Achensee." },
  zillertalbahn: { name: "Zillertalbahn", country: "AT", category: "Bahnen",
    source: "https://www.tirol.gv.at/fileadmin/buergerservice/Beauftragte_Gutachten_Studien_Umfragen/TUW_Zillertalbahn-Dekarbonisierung_.pdf#page=47",
    description: "Der rote Regionalzug folgt auf der Zillertal-Karte dem Talboden bis Mayrhofen." },
  "stadt-innsbruck": { name: "Innsbruck", country: "AT", category: "Ortsmodelle",
    description: "Architekturminiatur für den Tiroler Spieltisch.", file: "innsbruck.glb" },
  "stadt-hall": { name: "Hall in Tirol", country: "AT", category: "Ortsmodelle",
    description: "Stadtminiatur für die Inntalkarte.", file: "hall.glb" },
  "alpen-jeep": { name: "Alpen-Jeep", country: "BD", category: "Fahrzeuge",
    description: "Offener 4×4 mit Ersatzrad und freien Sitzen für die Tiroler Spielstraßen." },
  "uebungs-kettenwagen": { name: "Übungs-Kettenwagen", country: "BD", category: "Fahrzeuge",
    description: "Gepanzertes Übungsfahrzeug mit zwei Ketten und fester Kabine für die Tiroler Spielstraßen." },
  "xr-wasp": { name: "Wasp · Kenney-Speeder", country: "BD", category: "Luftfahrzeuge",
    description: "Der für den VR-Tisch in Blender überarbeitete Speeder.", file: "wasp.glb" }
};
