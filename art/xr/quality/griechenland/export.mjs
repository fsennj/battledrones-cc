import {exportCatalogue} from "../katalog-export.mjs";
import {vessel} from "./marine.mjs";
import {vehicle} from "./land.mjs";
import {air} from "./luft.mjs";
import {person} from "./personal.mjs";
import {equipment} from "./ausruestung.mjs";
import {building} from "./bauten.mjs";

const builders={
  Wasserfahrzeuge:vessel, Kettenfahrzeuge:vehicle, Radfahrzeuge:vehicle,
  Flugzeuge:air, Hubschrauber:air, Figuren:person, "Geräte und Systeme":equipment, Gebäude:building
};
await exportCatalogue("griechenland",(form,row)=>builders[row.category](form,row));
