import {exportCatalogue} from "../katalog-export.mjs";
import {vessel} from "./schiffe.mjs";
import {vehicle} from "./land.mjs";
import {air} from "./luft.mjs";
import {person,equipment} from "./personal.mjs";
import {building} from "./bauten.mjs";

const builders={Wasserfahrzeuge:vessel,Radfahrzeuge:vehicle,Hubschrauber:air,Flugzeuge:air,Drohnen:air,
  Figuren:person,"Geräte und Systeme":equipment,Gebäude:building};
await exportCatalogue("albanien",(form,row)=>builders[row.category](form,row));
