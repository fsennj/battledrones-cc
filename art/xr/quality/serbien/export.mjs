import {exportCatalogue} from "../katalog-export.mjs";
import {tracked,wheeled} from "./vozila.mjs";
import {aircraft,rotary} from "./letelice.mjs";
import {vessel} from "./flotila.mjs";
import {person} from "./ljudi.mjs";
import {building,equipment} from "./objekti.mjs";
const builders={Kettenfahrzeuge:tracked,Radfahrzeuge:wheeled,Flugzeuge:aircraft,Hubschrauber:rotary,
  Wasserfahrzeuge:vessel,Figuren:person,"Geräte und Systeme":equipment,Gebäude:building};
await exportCatalogue("serbien",(f,row)=>builders[row.category](f,row));
