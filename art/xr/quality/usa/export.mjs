import {exportCatalogue} from "../katalog-export.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {tracked,wheeled} from "./land.mjs";
import {aircraft,rotorcraftUS} from "./luft.mjs";
import {person,site} from "./standort.mjs";

const builders={Kettenfahrzeuge:tracked,Radfahrzeuge:wheeled,Flugzeuge:aircraft,Hubschrauber:rotorcraftUS,Kipprotorflugzeuge:rotorcraftUS,Figuren:person,Gebäude:site};
await exportCatalogue("usa",(form,row)=>{
  builders[row.category](form,row);
  if(["infantry","drill","medic"].includes(row.id))threeTone(form,new Set([0x586049]),15);
});
