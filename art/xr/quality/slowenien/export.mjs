import {exportCatalogue} from "../katalog-export.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {green,tracked,wheeled} from "./land.mjs";
import {aircraft,rotary,drone} from "./luft.mjs";
import {vessel} from "./pomorstvo.mjs";
import {person} from "./figure.mjs";
import {building} from "./stavbe.mjs";

const builders={Kettenfahrzeuge:tracked,Radfahrzeuge:wheeled,Flugzeuge:aircraft,Hubschrauber:rotary,"Unbemannte Luftfahrzeuge":drone,Wasserfahrzeuge:vessel,Figuren:person,Gebäude:building};
const patterned=new Set(["valuk","svarun","jerry","m80","m84","perun"]);
await exportCatalogue("slowenien",(f,row)=>{
  builders[row.category](f,row);
  if(patterned.has(row.id))threeTone(f,new Set([green,0x62664c]));
});
