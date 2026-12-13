import {readFileSync,writeFileSync,mkdirSync,readdirSync} from "node:fs";
import {exportModels} from "../katalog-export.mjs";

const root=new URL("../../../../",import.meta.url);
const requested=process.argv.slice(2);
const inventories=new URL("src/catalog/ausbau/",root);
const batches=readdirSync(inventories).filter(name=>name.endsWith(".json")).map(name=>name.slice(0,-5));
for(const batch of requested)if(!batches.includes(batch))throw Error("Unknown batch: "+batch);
const countries=new Map(),selected=new Set();
for(const batch of batches){
  const rows=JSON.parse(readFileSync(new URL(batch+".json",inventories),"utf8"));
  const {build}=await import("./"+batch+".mjs");
  for(const row of rows){
    if(!requested.length||requested.includes(batch))selected.add(row.country);
    if(!countries.has(row.country))countries.set(row.country,new Map());
    const entries=countries.get(row.country);
    if(entries.has(row.id))throw Error("Duplicate model: "+row.country+"-"+row.id);
    entries.set(row.id,{row,build});
  }
}
const output=new URL("src/catalog/ausbau-masse/",root);
mkdirSync(output,{recursive:true});
for(const code of selected){
  const entries=countries.get(code);
  const rows=[...entries.values()].map(entry=>entry.row);
  const measured=await exportModels("laender/"+code.toLowerCase(),rows,(f,row)=>entries.get(row.id).build(f,row));
  writeFileSync(new URL(code+".json",output),JSON.stringify(measured,null,2)+"\n");
  console.log(code,rows.length);
}
