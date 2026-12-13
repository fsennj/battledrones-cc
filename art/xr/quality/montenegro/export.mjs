import {exportCatalogue} from "../katalog-export.mjs";
import {vessel} from "./plovila.mjs";
import {wheeled} from "./vozila.mjs";
import {rotary,aircraft} from "./vazduh.mjs";
import {building,person,equipment} from "./obala.mjs";

const builders={Wasserfahrzeuge:vessel,Radfahrzeuge:wheeled,Hubschrauber:rotary,Flugzeuge:aircraft,
  Figuren:person,"Geräte und Systeme":equipment,Gebäude:building};
await exportCatalogue("montenegro",(f,row)=>builders[row.category](f,row));
