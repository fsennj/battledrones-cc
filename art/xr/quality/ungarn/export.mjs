import {exportCatalogue} from "../katalog-export.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {field,tracked,wheeled} from "./land.mjs";
import {aircraft,rotary} from "./luft.mjs";
import {person,site,vessel} from "./standort.mjs";

const builders={Kettenfahrzeuge:tracked,Radfahrzeuge:wheeled,Wasserfahrzeuge:vessel,Flugzeuge:aircraft,Hubschrauber:rotary,Figuren:person,Gebäude:site};
const camouflage=new Set(["lynx","leo7","pzh","gidran"]);
await exportCatalogue("ungarn",(form,row)=>{
  builders[row.category](form,row);
  if(camouflage.has(row.id))threeTone(form,new Set([field,0x616e52,0x59664e]));
});
