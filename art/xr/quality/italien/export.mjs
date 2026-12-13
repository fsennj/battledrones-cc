import {exportCatalogue} from "../katalog-export.mjs";
import {armour,truck} from "./land.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {aircraft,rotorcraft} from "./luft.mjs";
import {person,site} from "./standort.mjs";

const build={Kettenfahrzeuge:armour, Radfahrzeuge:(f,row)=>["centauro","freccia"].includes(row.id)?armour(f,row):truck(f,row),
  Flugzeuge:aircraft, Hubschrauber:rotorcraft, Figuren:person, Gebäude:site};
await exportCatalogue("italien",(f,row)=>{
  build[row.category](f,row);
  if(["freccia","dardo"].includes(row.id))threeTone(f,new Set([0x59634a,0x454f40,0x626b51]));
});
