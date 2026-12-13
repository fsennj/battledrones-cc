import {createHash} from "node:crypto";
import {readFile,readdir,mkdir,writeFile} from "node:fs/promises";
import {olderCatalogue,legacyCountries} from "./qs-inventar.mjs";

const root=new URL("../../",import.meta.url);
const cache=new URL("node_modules/.cache/laender-qs/",root);
const json=async url=>JSON.parse(await readFile(url,"utf8"));
const register=await json(new URL("art/xr/quality/katalog-sichtbefunde.json",root));
const findings=new Map();
for(const group of register){
  await readFile(new URL(group.report,root));
  if(!["compared","rework","accepted"].includes(group.result))throw Error("Unknown review result: "+group.result);
  for(const [id,sha256] of Object.entries(group.exports)){
    if(findings.has(id)||!/^([0-9a-f]{64})$/.test(sha256))throw Error("Invalid visual record: "+id);
    findings.set(id,{sha256,report:group.report,result:group.result});
  }
}

const inventory=new Map();
const source=new URL("src/catalog/ausbau/",root);
for(const file of (await readdir(source)).filter(name=>name.endsWith(".json"))){
  for(const row of await json(new URL(file,source))){
    const prefix=row.country.toLowerCase();
    if(!inventory.has(row.country))inventory.set(row.country,[]);
    inventory.get(row.country).push({id:prefix+"-"+row.id,file:"laender/"+prefix+"/"+row.id+".glb"});
  }
}
for(const code of legacyCountries)inventory.set(code,(await olderCatalogue(code)).rows);
const allIds=new Set([...inventory.values()].flat().map(row=>row.id));
for(const id of findings.keys())if(!allIds.has(id))throw Error("Visual record with unknown model ID: "+id);
const strict=process.argv.includes("--abnahme");
const wanted=process.argv.slice(2).filter(a=>a!=="--abnahme").map(a=>a.toUpperCase());
const countries=(wanted.length?[...new Set(wanted)]:[...inventory.keys()]).sort();
await mkdir(cache,{recursive:true});
const report=[],summary=[];
for(const country of countries){
  if(!inventory.has(country))throw Error("Unknown country: "+country);
  let receipt;
  try{receipt=await json(new URL(country+"-pruefung.json",cache));}catch(e){if(e.code!=="ENOENT")throw e;}
  const pageMatches=receipt?.page && receipt.pageSha256===createHash("sha256").update(await readFile(new URL(receipt.page,root))).digest("hex");
  const entries=inventory.get(country);
  let technical=0,compared=0,accepted=0;
  for(const {id,file} of entries){
    const bytes=await readFile(new URL("public/assets/xr/"+file,root));
    const sha256=createHash("sha256").update(bytes).digest("hex");
    const ok=pageMatches&&receipt.viewsPerModel===6&&receipt.exports[id]?.sha256===sha256;
    const finding=findings.get(id);
    const visual=finding?(finding.sha256===sha256?finding.result:"earlier-export"):"unrecorded";
    if(ok)technical++;
    if(["compared","accepted","rework"].includes(visual))compared++;
    if(ok&&visual==="accepted")accepted++;
    report.push({country,id,file,sha256,technical:ok?"passed":"open",visual,record:finding?.report??null});
  }
  summary.push({country,models:entries.length,technical,compared,accepted});
}
const slug=wanted.length?"-"+countries.join("-"):"";
await writeFile(new URL("qualitaetsstand"+slug+".json",cache),JSON.stringify({summary,models:report},null,2)+"\n");
for(const row of summary)console.log(row.country+"  "+row.models+" Modelle · "+row.technical+" technisch · "+row.compared+" mit dokumentiertem Sichtbefund · "+row.accepted+" nach neuem Standard freigegeben");
if(strict&&summary.some(s=>s.accepted!==s.models))process.exitCode=1;
