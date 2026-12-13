import {exportCatalogue} from "../katalog-export.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {tracked,utility,carrier,green} from "./land.mjs";
import {aircraft,helicopter} from "./luft.mjs";
import {person,building} from "./standort.mjs";

const builders={Kettenfahrzeuge:tracked,Flugzeuge:aircraft,Hubschrauber:helicopter,Figuren:person,Gebäude:building};
const rosomakFamily=new Set(["rosomak","rak","wem"]);
await exportCatalogue("polen",(form,row)=>{
  const build=row.category==="Radfahrzeuge"?(rosomakFamily.has(row.id)?carrier:utility):builders[row.category];
  build(form,row);
  if(["leopard","rosomak","borsuk","krab","rak"].includes(row.id))threeTone(form,new Set([green,0x708064]));
  if(["wot","podhale","infantry","medic"].includes(row.id))threeTone(form,new Set([0x586049]),14);
});
