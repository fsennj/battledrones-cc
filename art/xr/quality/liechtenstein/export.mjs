import {exportCatalogue} from "../katalog-export.mjs";
import {vehicle} from "./fahrzeuge.mjs";
import {person} from "./figuren.mjs";
import {equipment} from "./geraete.mjs";
import {building} from "./gebaeude.mjs";
import {ec135} from "./luftrettung.mjs";

const builders={Radfahrzeuge:vehicle,Figuren:person,"Geräte und Systeme":equipment,Gebäude:building,Hubschrauber:ec135};
await exportCatalogue("liechtenstein",(f,row)=>builders[row.category](f,row));
