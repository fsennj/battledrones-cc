import {exportCatalogue} from "../katalog-export.mjs";
import {tracked,wheeled} from "./land.mjs";
import {aircraft,rotary,drone} from "./luft.mjs";
import {vessel} from "./jadran.mjs";
import {person} from "./ljudi.mjs";
import {building} from "./zgrade.mjs";
import {hangar} from "./obalni-hangar.mjs";

const builders={Kettenfahrzeuge:tracked,Radfahrzeuge:wheeled,Flugzeuge:aircraft,Hubschrauber:rotary,
  "Unbemannte Luftfahrzeuge":drone,Wasserfahrzeuge:vessel,Figuren:person,Gebäude:building};
await exportCatalogue("kroatien",(f,row)=>(row.id==="hangar"?hangar:builders[row.category])(f,row));
