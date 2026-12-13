import {exportCatalogue} from "../katalog-export.mjs";
import {tracked,wheeled} from "./land.mjs";
import {aircraft,rotary} from "./luft.mjs";
import {person,vessel,toolsModel} from "./podrska.mjs";
import {building} from "./zgrade.mjs";
const builders={Kettenfahrzeuge:tracked,Radfahrzeuge:wheeled,Flugzeuge:aircraft,Hubschrauber:rotary,
  Wasserfahrzeuge:vessel,Figuren:person,"Geräte und Systeme":toolsModel,Gebäude:building};
await exportCatalogue("bosnien-herzegowina",(f,row)=>builders[row.category](f,row));
