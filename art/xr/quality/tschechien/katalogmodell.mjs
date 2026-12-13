import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {buildExhibit} from "../laenderausbau/europa-sammlung.mjs";
import {tracked,wheeled,green} from "./land.mjs";
import {aircraft,rotor} from "./luft.mjs";
import {person,building} from "./standort.mjs";
import {siteModel} from "./standort-vorbilder.mjs";
import {catalogueFigure} from "./figuren-vorbilder.mjs";
import {railModel} from "./bruenner-bahnen.mjs";
import {airModel} from "./luftfahrt-vorbilder.mjs";
import {landModel} from "./fahrzeug-vorbilder.mjs";

const standard={Kettenfahrzeuge:tracked,Radfahrzeuge:wheeled,Flugzeuge:aircraft,Hubschrauber:rotor,Figuren:person,Gebäude:building};
const catalogue=new Map();
for(const [builder,ids] of [
  [landModel,["t72","leo","bvp","pandur","kovs","dana","t815","cisterna","praga","hilux","iveco"]],
  [airModel,["alca","alcat","albatros","c295","venom","viper","mi171","sokol"]],
  [catalogueFigure,["pesak","vysadkar","zdrav","pilot","technik"]],
  [siteModel,["kasarna","jizdarna","hangar","garaz","dilna","osetrovna","sklad"]],
  [railModel,["caroline","t3"]]
])for(const id of ids)catalogue.set(id,builder);
const painted=new Set(["t72","leo","bvp","pandur","kovs","dana"]);
export function buildCzech(form,row){
  const builder=catalogue.get(row.id)??(row.exhibit?buildExhibit:standard[row.category]);
  builder(form,row);
  if(painted.has(row.id))threeTone(form,new Set([green]));
}

