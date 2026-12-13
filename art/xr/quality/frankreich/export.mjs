import {exportCatalogue} from "../katalog-export.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {fighting,carrier,utility,coatings} from "./land.mjs";
import {aircraft,helicopter} from "./luft.mjs";
import {person,site} from "./standort.mjs";

const buildByCategory={Flugzeuge:aircraft,Hubschrauber:helicopter,Figuren:person,Gebäude:site,
  Kettenfahrzeuge:fighting,Radfahrzeuge:(f,row)=>{
    if(["jaguar","vbci"].includes(row.id))return fighting(f,row);
    if(["caesar","gbc"].includes(row.id))return utility(f,row);
    carrier(f,row);
  }};
await exportCatalogue("frankreich",(f,row)=>{
  buildByCategory[row.category](f,row);
  if(row.id==="nh90")threeTone(f,new Set([0x626851]),.62);
  if(row.id==="fennec")threeTone(f,new Set([0x546646]),.85);
  if(["leclerc","vbci","vbl","vab"].includes(row.id))threeTone(f,coatings);
  if(["fantassin","alpin","parachute","medical"].includes(row.id))threeTone(f,new Set([0x586049]),15);
});
