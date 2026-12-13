import {readFileSync,writeFileSync} from "node:fs";
import {exportModels} from "../katalog-export.mjs";
import {buildExhibit} from "../laenderausbau/europa-sammlung.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {field,tracked,wheeled} from "./land.mjs";
import {aircraft,rotary} from "./luft.mjs";
import {person,catalogueSite} from "./standort.mjs";
import {revisedFigures} from "./figurenvorbilder.mjs";
import {revisedAircraft} from "./luftprofile.mjs";
import {revisedBuildings} from "./hochbauten.mjs";
import {revisedVehicle} from "./fahrzeugsilhouetten.mjs";

const builders={Kettenfahrzeuge:tracked,Radfahrzeuge:wheeled,Flugzeuge:aircraft,Hubschrauber:rotary,Figuren:person,Gebäude:catalogueSite};
const vehicles=new Set(["leo","t72","bvp1","bvp2","bozena","zuzana","patriabvp","tatrapan","tatrapanamb","aligator","aktis","skot","praga"]);
const painted=new Set(["leo","bvp2","aligator","zuzana"]);
function draw(form,row){
  const build=revisedBuildings[row.id]??revisedFigures[row.id]??revisedAircraft[row.id]??(vehicles.has(row.id)?revisedVehicle:row.exhibit?buildExhibit:builders[row.category]);
  build(form,row);
  if(painted.has(row.id))threeTone(form,new Set([field,0x616e52]));
}
const base=new URL("../../../../src/catalog/",import.meta.url),file=new URL("slowakei-masse.json",base);
const entries=JSON.parse(readFileSync(new URL("slowakei.json",base),"utf8")),ids=new Set(process.argv.slice(2));
const rows=ids.size?entries.filter(r=>ids.has(r.id)):entries;
if(ids.size&&ids.size!==rows.length)throw Error("Unknown Slovak catalogue ID");
const bounds=ids.size?JSON.parse(readFileSync(file,"utf8")):{};
Object.assign(bounds,await exportModels("slowakei",rows,draw));
writeFileSync(file,JSON.stringify(bounds,null,2)+"\n");
console.log(rows.length+" GLBs · slowakei");
