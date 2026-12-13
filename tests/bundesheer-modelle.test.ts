import { expect, it } from "vitest";
import models from "../src/catalog/bundesheer.json";
import { studies } from "../src/catalog/studies";

const fs:{readFileSync(path:URL):Uint8Array}=await import(/* @vite-ignore */ ["node","fs"].join(":"));
it("liefert jede Bundesheer-Karte mit einem geerdeten, eigenständigen Meter-Modell aus",()=>{
  expect(new Set(models.map(m=>m.id)).size).toBe(models.length);
  for(const m of models){
    expect(studies[m.id]?.file).toBe(m.file);
    const bytes=fs.readFileSync(new URL("../public/assets/xr/"+m.file,import.meta.url));
    const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    expect(view.getUint32(8,true)).toBe(m.bytes);
    const asset=JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+view.getUint32(12,true))));
    expect(asset.buffers[0].uri).toBeUndefined();
    expect(asset.meshes).toHaveLength(1);
    const primitive=asset.meshes[0].primitives[0], bounds=asset.accessors[primitive.attributes.POSITION];
    expect(asset.accessors[primitive.indices].count/3).toBe(m.triangles);
    expect(bounds.min[1]).toBeCloseTo(0,5);
    for(const [i,axis] of [0,2,1].entries())expect(bounds.max[axis!]-bounds.min[axis!]).toBeCloseTo(m.dimensions[i]!,3);
    if(m.category==="Figuren")expect(bounds.max[1]/1.75).toBeCloseTo(1.04,4);
  }
  expect(models.find(m=>m.id==="heer-ulan")?.dimensions).toEqual([3.15,7,2.65]);
  expect(models.find(m=>m.id==="heer-ef2000")?.dimensions).toEqual([10.95,15.96,5.28]);
});
