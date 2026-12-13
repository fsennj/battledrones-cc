import {readFileSync,writeFileSync} from "node:fs";
import {exportModels} from "../katalog-export.mjs";
import {buildExhibit} from "../laenderausbau/europa-sammlung.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {tracked,wheeled,green} from "./land.mjs";
import {aircraft,helicopter} from "./luft.mjs";
import {boat,person,site} from "./standort.mjs";
import {vehicleFinish} from "./fahrzeugkonturen.mjs";
import {aircraftFinish,porter,challenger} from "./luftkonturen.mjs";
import {patrolRoof,buergenstock,shoreCrew} from "./see-und-personal.mjs";

const builders={Kettenfahrzeuge:tracked,Radfahrzeuge:wheeled,Flugzeuge:aircraft,Hubschrauber:helicopter,Wasserfahrzeuge:boat,Figuren:person,Gebäude:site};
const camouflaged=new Set(["leo","cv90","piranha","sappeur","fuehrung"]);
function build(form,row){
  if(row.id==="regajet")return challenger(form);
  if(row.id==="buergenstock")return buergenstock(form);
  if(row.exhibit)return buildExhibit(form,row);
  if(row.id==="porter")return porter(form);
  if(["infanterie","medic","train"].includes(row.id))shoreCrew(form,row);
  else builders[row.category](form,row);
  if(row.category==="Kettenfahrzeuge"||row.category==="Radfahrzeuge")vehicleFinish(form,row);
  if(row.category==="Flugzeuge"||row.category==="Hubschrauber")aircraftFinish(form,row);
  if(row.id==="patr16")patrolRoof(form);
  if(camouflaged.has(row.id))threeTone(form,new Set([green,0x788268]));
  if(["gebirge","infanterie","medic","train"].includes(row.id))threeTone(form,new Set([0x586049]),15);
}
const catalogue=new URL("../../../../src/catalog/schweiz.json",import.meta.url);
const bounds=new URL("../../../../src/catalog/schweiz-masse.json",import.meta.url);
const all=JSON.parse(readFileSync(catalogue,"utf8")), ids=new Set(process.argv.slice(2));
const rows=ids.size?all.filter(row=>ids.has(row.id)):all;
if(ids.size&&rows.length!==ids.size)throw Error("Unknown Swiss model ID");
const measured=await exportModels("schweiz",rows,build);
const previous=ids.size?JSON.parse(readFileSync(bounds,"utf8")):{};
writeFileSync(bounds,JSON.stringify({...previous,...measured},null,2)+"\n");
console.log(rows.length+" GLBs · Schweiz");
