import {readFileSync,mkdirSync,writeFileSync} from "node:fs";
import {Vector3} from "three";
import {threeTone} from "./flecktarn.mjs";
import {GLTFExporter} from "three/addons/exporters/GLTFExporter.js";
import {Form} from "../bundesheer/formen.mjs";
import {tracked} from "../bundesheer/fahrzeuge.mjs";
import {plane} from "../bundesheer/luftfahrt.mjs";
import {boxer,fireTruck,kat,wolf} from "./land.mjs";
import {atlas,sar,stallion,wingCross} from "./luft.mjs";
import {boat,crew,station} from "./standort.mjs";
import {buildExhibit} from "../laenderausbau/europa-sammlung.mjs";

const root=new URL("../../../../",import.meta.url);
const rows=JSON.parse(readFileSync(new URL("src/catalog/bundeswehr.json",root),"utf8"));
const out=new URL("public/assets/xr/bundeswehr/",root);
mkdirSync(out,{recursive:true});
globalThis.FileReader=class {
  async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend?.();}
};
function tracks(f,row){
  tracked(f,row);
  const [w,l,h]=row.size;
  if(row.family==="tandem"){
    f.box(0,h*.88,l*.243,w*.59,.13,l*.19,"dark");
    for(const s of [-1,1]) f.box(s*w*.18,h*.924,l*.243,w*.31,.069,l*.17,"olive");
  }else{
    for(const s of [-1,1])for(let i=0;i<3;i++)f.box(s*w*.514,h*.493,l*(-.13+i*.17),.043,.27,.52,i===1?0x47473c:0x6c6355);
  }
}
const build={exhibit:buildExhibit,boxer,fire:fireTruck,kat,wolf,tank:tracks,tandem:tracks,atlas,sar,stallion,delta:(f,row)=>plane(f,row,wingCross),
  fourprop:(f,row)=>plane(f,row,wingCross,6,0x81898a),boat,medic:crew,pilot:crew,engineer:crew,
  militia:crew,alpine:crew,tent:station,hangar:station,barracks:station};
const metrics={};
for(const row of rows){
  const f=new Form();
  build[row.family](f,row);
  if(["boxer","tank","tandem","boat"].includes(row.family))threeTone(f);
  const mesh=f.finish(row);
  const size=mesh.geometry.boundingBox.getSize(new Vector3());
  const dims=[size.x,size.z,size.y].map(v=>Number(v.toFixed(3)));
  mesh.userData={unit:"m",source:row.source,dimensions:dims};
  const bytes=new Uint8Array(await new GLTFExporter().parseAsync(mesh,{binary:true}));
  writeFileSync(new URL(row.id+".glb",out),bytes);
  metrics[row.id]=dims;
}
writeFileSync(new URL("src/catalog/bundeswehr-masse.json",root),JSON.stringify(metrics,null,2)+"\n");
console.log(rows.length+" GLBs exported.");
