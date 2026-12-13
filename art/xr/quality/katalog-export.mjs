import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {Vector3} from "three";
import {GLTFExporter} from "three/addons/exporters/GLTFExporter.js";
import {Form} from "./bundesheer/formen.mjs";
import {buildExhibit} from "./laenderausbau/europa-sammlung.mjs";

const root=new URL("../../../",import.meta.url);
export async function exportCatalogue(country,build){
  const entries=JSON.parse(readFileSync(new URL("src/catalog/"+country+".json",root),"utf8"));
  const measured=await exportModels(country,entries,(form,row)=>(row.exhibit?buildExhibit:build)(form,row));
  writeFileSync(new URL("src/catalog/"+country+"-masse.json",root),JSON.stringify(measured,null,2)+"\n");
  console.log(entries.length+" GLBs · "+country);
}

export async function exportModels(directory,entries,build){
  const out=new URL("public/assets/xr/"+directory+"/",root);
  mkdirSync(out,{recursive:true});
  globalThis.FileReader=class {
    async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend?.();}
  };
  const measured={};
  for(const row of entries){
    const f=new Form();
    build(f,row);
    const mesh=f.finish(row),size=mesh.geometry.boundingBox.getSize(new Vector3());
    const dimensions=[size.x,size.z,size.y].map(n=>Number(n.toFixed(3)));
    if(!dimensions.every(n=>Number.isFinite(n)&&n>0))throw Error("Invalid bounds: "+row.id);
    mesh.userData={unit:"m",source:row.source,dimensions};
    measured[row.id]=dimensions;
    const bytes=await new GLTFExporter().parseAsync(mesh,{binary:true});
    writeFileSync(new URL(row.id+".glb",out),new Uint8Array(bytes));
  }
  return measured;
}
