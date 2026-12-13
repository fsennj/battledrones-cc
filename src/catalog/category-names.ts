import {t as tr} from "../../tools/bundesheer-katalog/catalog-language";

const categories: Record<string, string> = {
  Radfahrzeuge:"Wheeled vehicles", Kettenfahrzeuge:"Tracked vehicles", Figuren:"Figures", Gebäude:"Buildings",
  Flugzeuge:"Aircraft", Hubschrauber:"Helicopters", Kipprotorflugzeuge:"Tiltrotor aircraft", Wasserfahrzeuge:"Watercraft", "Unbemannte Luftfahrzeuge":"Uncrewed aircraft",
  Radfahrzeug:"Wheeled vehicle", Kettenfahrzeug:"Tracked vehicle", Kampfpanzer:"Main battle tank", Flugzeug:"Aircraft type",
  Dienstgrade:"Ranks", Uniformen:"Uniforms", "Dienstgrade und Uniformen":"Ranks and uniforms", "Zivile Organisation":"Civil organisation",
  Landfahrzeuge:"Ground vehicles", Drohnen:"Drones", "Schiffe, Boote und U-Boote":"Ships, boats and submarines",
  "Geräte und Systeme":"Equipment and systems", "Ausrüstung und Bewaffnung":"Equipment and armament",
  Einheiten:"Units", Fahrzeuge:"Vehicles", Luftfahrzeuge:"Aircraft", Schiffe:"Ships", Bahnen:"Railways", Ortsmodelle:"Town models"
};
export const categoryName = (id: string) => tr(id, categories[id] ?? id);
