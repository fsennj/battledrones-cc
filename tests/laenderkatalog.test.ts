import {expect,it} from "vitest";
const fs:{readFileSync(path:URL):Uint8Array}=await import(/* @vite-ignore */ ["node","fs"].join(":"));
const decoder=new TextDecoder();
import {additionalCountries,additionalModels,assetPath,catalogId} from "../src/catalog/ausbau";
import greek from "../src/catalog/griechenland.json";
import {studies} from "../src/catalog/studies";

it("registers the remaining European country collections plus China without duplicate model IDs",()=>{
  const expected="AD AM AZ BE BG BY CN CY DK EE ES FI GE IE IS KZ LT LU LV MC MD MK MT NL NO PT RO RU SE SM TR UA VA XK".split(" ");
  expect(additionalCountries).toEqual(expected);
  expect(new Set(additionalModels.map(catalogId)).size).toBe(additionalModels.length);
});

function countGroups(rows:{category:string}[]){
  const counts=new Map<string,number>();
  for(const {category} of rows){
    let group=category;
    if(["Radfahrzeuge","Kettenfahrzeuge"].includes(category))group="Landfahrzeuge";
    if(["Flugzeuge","Hubschrauber","Drohnen"].includes(category))group="Luftfahrzeuge";
    counts.set(group,(counts.get(group)??0)+1);
  }
  return counts;
}

it.each(["NO","TR","CN"])("covers every Greek catalogue group at comparable breadth in %s",country=>{
  const actual=countGroups(additionalModels.filter(row=>row.country===country));
  for(const [group,count] of countGroups(greek))expect(actual.get(group),group).toBeGreaterThanOrEqual(count);
});

it("has at least the Greek catalogue size for every European country",()=>{
  const countries=new Set(Object.values(studies).map(row=>row.country));
  for(const country of ["BD","CN","US"])countries.delete(country);
  expect(countries.size).toBe(51);
  for(const country of countries){
    const models=Object.values(studies).filter(row=>row.country===country);
    expect(models.length,country).toBeGreaterThanOrEqual(greek.length);
  }
});

it.each(additionalCountries)("keeps every %s model, source and measured export in agreement",country=>{
  const rows=additionalModels.filter(row=>row.country===country);
  const sizes=JSON.parse(decoder.decode(fs.readFileSync(new URL("../src/catalog/ausbau-masse/"+country+".json",import.meta.url))));
  expect(Object.keys(sizes).sort()).toEqual(rows.map(row=>row.id).sort());
  for(const row of rows){
    const id=catalogId(row),path=assetPath(row);
    expect(studies[id],id).toMatchObject({country,file:path,source:row.source});
    expect(row.nameEn.trim().length).toBeGreaterThan(0);
    expect(row.descriptionEn.trim().length).toBeGreaterThan(0);
    const bytes=fs.readFileSync(new URL("../public/assets/xr/"+path,import.meta.url));
    expect(bytes.length,id).toBeLessThanOrEqual(4*1024*1024);
    const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    const gltf=JSON.parse(decoder.decode(bytes.subarray(20,20+view.getUint32(12,true))));
    const node=gltf.nodes.find((node:{mesh?:number})=>node.mesh!==undefined);
    expect(node.extras.dimensions,id).toEqual(sizes[row.id]);
    const primitive=gltf.meshes[node.mesh].primitives[0];
    const bounds=gltf.accessors[primitive.attributes.POSITION];
    expect(bounds.min[1],id).toBeCloseTo(0,5);
    for(const [i,axis] of [0,2,1].entries())
      expect(Math.abs(bounds.max[axis!]-bounds.min[axis!]-sizes[row.id][i]),id).toBeLessThan(.00051);
  }
});
