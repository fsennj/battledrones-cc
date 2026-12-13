import {expect,it} from "vitest";
import rows from "../src/catalog/bundeswehr.json";
import measured from "../src/catalog/bundeswehr-masse.json";
import gr from "../src/catalog/griechenland.json";
import grDimensions from "../src/catalog/griechenland-masse.json";
import al from "../src/catalog/albanien.json";
import alDimensions from "../src/catalog/albanien-masse.json";
import me from "../src/catalog/montenegro.json";
import meDimensions from "../src/catalog/montenegro-masse.json";
import rs from "../src/catalog/serbien.json";
import rsDimensions from "../src/catalog/serbien-masse.json";
import ba from "../src/catalog/bosnien-herzegowina.json";
import baDimensions from "../src/catalog/bosnien-herzegowina-masse.json";
import hr from "../src/catalog/kroatien.json";
import hrDimensions from "../src/catalog/kroatien-masse.json";
import li from "../src/catalog/liechtenstein.json";
import liDimensions from "../src/catalog/liechtenstein-masse.json";
import slovene from "../src/catalog/slowenien.json";
import sloveneDimensions from "../src/catalog/slowenien-masse.json";
import hungarian from "../src/catalog/ungarn.json";
import hungarianDimensions from "../src/catalog/ungarn-masse.json";
import slovak from "../src/catalog/slowakei.json";
import slovakDimensions from "../src/catalog/slowakei-masse.json";
import czech from "../src/catalog/tschechien.json";
import czechDimensions from "../src/catalog/tschechien-masse.json";
import swiss from "../src/catalog/schweiz.json";
import swissDimensions from "../src/catalog/schweiz-masse.json";
import usa from "../src/catalog/usa.json";
import usDimensions from "../src/catalog/usa-masse.json";
import poland from "../src/catalog/polen.json";
import polishDimensions from "../src/catalog/polen-masse.json";
import britain from "../src/catalog/grossbritannien.json";
import britishDimensions from "../src/catalog/grossbritannien-masse.json";
import france from "../src/catalog/frankreich.json";
import frenchDimensions from "../src/catalog/frankreich-masse.json";
import italy from "../src/catalog/italien.json";
import italianDimensions from "../src/catalog/italien-masse.json";
import {studies} from "../src/catalog/studies";

const fs:{readFileSync(path:URL):Uint8Array}=await import(/* @vite-ignore */ ["node","fs"].join(":"));

it("preserves the surveyed arch opening of Stari Most in the exported GLB",()=>{
  const file=fs.readFileSync(new URL("../public/assets/xr/bosnien-herzegowina/starimost.glb",import.meta.url));
  const view=new DataView(file.buffer,file.byteOffset,file.byteLength);
  const jsonSize=view.getUint32(12,true);
  const json=JSON.parse(new TextDecoder().decode(file.subarray(20,20+jsonSize)));
  const position=json.accessors[json.meshes[0].primitives[0].attributes.POSITION];
  const bufferView=json.bufferViews[position.bufferView];
  const start=28+jsonSize+(bufferView.byteOffset??0)+(position.byteOffset??0);
  const stride=bufferView.byteStride??12;
  let crown=Infinity,springing=Infinity;
  for(let i=0;i<position.count;i++){
    const at=start+i*stride,z=Math.abs(view.getFloat32(at+8,true)),y=view.getFloat32(at+4,true);
    if(z<.001)crown=Math.min(crown,y);
    if(y<.001)springing=Math.min(springing,z);
  }
  expect(crown).toBeCloseTo(12.06,2);
  expect(2*springing).toBeCloseTo(28.71,2);
});

it.each([[rows,measured,"DE","bw-"],[italy,italianDimensions,"IT","it-"],[france,frenchDimensions,"FR","fr-"],[britain,britishDimensions,"GB","gb-"],[poland,polishDimensions,"PL","pl-"],[usa,usDimensions,"US","us-"],[gr,grDimensions,"GR","gr-"],[al,alDimensions,"AL","al-"],[me,meDimensions,"ME","me-"],[rs,rsDimensions,"RS","rs-"],[ba,baDimensions,"BA","ba-"],[hr,hrDimensions,"HR","hr-"],[li,liDimensions,"LI","li-"],[slovene,sloveneDimensions,"SI","si-"],[hungarian,hungarianDimensions,"HU","hu-"],[slovak,slovakDimensions,"SK","sk-"],[czech,czechDimensions,"CZ","cz-"],[swiss,swissDimensions,"CH","ch-"]] as const)("keeps catalog cards, metre dimensions and downloadable meshes in agreement", (rows,measured,country,prefix)=>{
  const sizes:Record<string,number[]>=measured;
  expect(Object.keys(sizes).sort()).toEqual(rows.map(row=>row.id).sort());
  for(const row of rows){
    const model=studies[prefix+row.id]!;
    expect(model.country).toBe(country);
    const file=fs.readFileSync(new URL("../public/assets/xr/"+model.file,import.meta.url));
    const view=new DataView(file.buffer,file.byteOffset,file.byteLength);
    expect(view.getUint32(8,true)).toBe(file.length);
    const json=JSON.parse(new TextDecoder().decode(file.subarray(20,20+view.getUint32(12,true))));
    const primitive=json.meshes[0].primitives[0];
    const bounds=json.accessors[primitive.attributes.POSITION];
    expect(bounds.min[1],row.name).toBeCloseTo(0,5);
    for(const [i,axis] of [0,2,1].entries()){
      const span=bounds.max[axis!]-bounds.min[axis!];
      expect(Math.abs(span-sizes[row.id]![i]!),row.name).toBeLessThan(.00051);
    }
    expect(json.nodes[0].extras.source).toBe(model.source);
    expect(json.buffers[0].uri).toBeUndefined();
  }
});
