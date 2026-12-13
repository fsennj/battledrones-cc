import {readFileSync,writeFileSync} from "node:fs";
import {exportModels} from "../katalog-export.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {tracked,wheeled} from "./land.mjs";
import {aircraft,helicopter} from "./luft.mjs";
import {boat,person,site} from "./standort.mjs";
import {fleet} from "./flotte.mjs";
import {vehicleFinish} from "./fahrzeugkonturen.mjs";
import {aircraftFinish,rotorFinish} from "./flugzeugkonturen.mjs";
import {buildExhibit} from "../laenderausbau/europa-sammlung.mjs";

const builders={Kettenfahrzeuge:tracked,Radfahrzeuge:wheeled,Flugzeuge:aircraft,Hubschrauber:helicopter,Wasserfahrzeuge:boat,Figuren:person,Gebäude:site};
const uniform=new Set([0x586049]),paint=new Set([0x596651,0x475449,0x63705a]);
function build(f,row){
  if(Object.hasOwn(fleet,row.id))return fleet[row.id](f);
  if(row.exhibit)return buildExhibit(f,row);
  builders[row.category](f,row);
  if(row.category==="Kettenfahrzeuge"||row.category==="Radfahrzeuge")vehicleFinish(f,row);
  if(row.category==="Flugzeuge")aircraftFinish(f,row);
  if(row.category==="Hubschrauber")rotorFinish(f,row);
  if(["warrior","challenger"].includes(row.id))threeTone(f,paint);
  if(["infantry","para","marine","medic"].includes(row.id))threeTone(f,uniform,15);
}
const catalogue=new URL("../../../../src/catalog/grossbritannien.json",import.meta.url);
const dimensionsFile=new URL("../../../../src/catalog/grossbritannien-masse.json",import.meta.url);
const ids=new Set(process.argv.slice(2)),all=JSON.parse(readFileSync(catalogue));
const rows=ids.size ? all.filter(r=>ids.has(r.id)) : all;
if(ids.size&&ids.size!==rows.length)throw Error("Unknown UK catalogue model");
const measured=await exportModels("grossbritannien",rows,build);
const dimensions=ids.size ? {...JSON.parse(readFileSync(dimensionsFile)),...measured} : measured;
writeFileSync(dimensionsFile,JSON.stringify(dimensions,null,2)+"\n");
console.log(rows.length+" UK models exported");
