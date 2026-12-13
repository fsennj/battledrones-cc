// Run from any working directory with node art/xr/quality/bundesheer/export.mjs.
import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {GLTFExporter} from "three/addons/exporters/GLTFExporter.js";
import {Vector3} from "three";
import {Form} from "./formen.mjs";
import {road,tracked} from "./fahrzeuge.mjs";
import {man14280} from "./man-14280.mjs";
import {boat} from "./boote.mjs";
import {drone,plane,helicopter} from "./luftfahrt.mjs";
import {building,figure} from "./gebaeude-figuren.mjs";
const root=new URL("../../../../",import.meta.url);
const output=new URL("public/assets/xr/bundesheer/",root);
mkdirSync(output,{recursive:true});
class BlobReader {
  async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend?.();}
}
globalThis.FileReader=BlobReader;
const rows=JSON.parse(readFileSync(new URL("typen.json",import.meta.url),"utf8"));
const builders={"Unbemannte Luftfahrzeuge":drone,Wasserfahrzeuge:boat,Radfahrzeuge:road,Kettenfahrzeuge:tracked,Flugzeuge:plane,Hubschrauber:helicopter,Figuren:figure,Gebäude:building};
const catalogue=[];
const selected=process.argv[2];
if(selected && !rows.some(row=>row.id===selected)) throw Error("Unbekanntes Modell: "+selected);
for(const row of rows){
  if(selected && row.id!==selected) continue;
  const form=new Form();
  const build = row.id === "man" ? man14280 : builders[row.category];
  build(form,{...row,country:"AT"});
  const mesh=form.finish(row),bounds=mesh.geometry.boundingBox.getSize(new Vector3());
  const dimensions=[bounds.x,bounds.z,bounds.y].map(n=>Number(n.toFixed(3)));
  mesh.userData={unit:"m",source:row.source,scaleNote:row.note};
  if(["gebirgsjaeger","pandur","ulan","s70"].includes(row.id)){
    const ranges=[];
    for(const part of form.parts){
      const last=ranges.at(-1),length=part.attributes.position.count;
      if(last?.joint===part.userData.joint)last.count+=length;
      else ranges.push({joint:part.userData.joint,count:length});
    }
    mesh.userData.rigRanges=ranges;
  }
  const bytes=await new GLTFExporter().parseAsync(mesh,{binary:true,onlyVisible:true});
  writeFileSync(new URL(row.id+".glb",output),new Uint8Array(bytes));
  catalogue.push({id:"heer-"+row.id,name:row.name,category:row.category,file:"bundesheer/"+row.id+".glb",
    dimensions,description:row.note,source:row.source,triangles:mesh.geometry.index.count/3,bytes:bytes.byteLength});
}
const index=new URL("src/catalog/bundesheer.json",root);
const updated=selected ? JSON.parse(readFileSync(index,"utf8")).map(entry=>
  entry.id===catalogue[0].id ? catalogue[0] : entry) : catalogue;
writeFileSync(index,JSON.stringify(updated,null,2)+"\n");
console.log(catalogue.length+" Modelle exportiert.");
