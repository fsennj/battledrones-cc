import {readFile,readdir,writeFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {catalogueOutput,writeCatalogue} from "./standalone.mjs";

const root=new URL("../../",import.meta.url);
const inventories=new URL("src/catalog/ausbau/",root);
const rows=(await Promise.all((await readdir(inventories)).filter(n=>n.endsWith(".json")).map(async n=>
  JSON.parse(await readFile(new URL(n,inventories),"utf8"))))).flat();
const template=await readFile(new URL("./index.html",import.meta.url),"utf8");
const photoFiles=["ausbau-fotos.json","norwegen-plus-fotos.json","tuerkei-plus-fotos.json","china-plus-fotos.json",
  ...(await readdir(new URL("./",import.meta.url))).filter(name=>/^europa-.*-fotos\.json$/.test(name)).sort()];
const photos={};
for(const name of photoFiles){
  const inventory=JSON.parse(await readFile(new URL(name,import.meta.url),"utf8"));
  for(const [id,photo] of Object.entries(inventory)){
    if(Object.hasOwn(photos,id))throw Error("Duplicate photo entry: "+id);
    photos[id]=photo;
  }
}
const labels=lang=>new Intl.DisplayNames([lang],{type:"region"});
const de=labels("de-AT"),en=labels("en-GB");
const codes=process.argv.slice(2).map(arg=>arg.toUpperCase());
for(const code of codes.length?codes:[...new Set(rows.map(r=>r.country))].sort()){
  const entries=rows.filter(r=>r.country===code);
  if(!entries.length)throw Error("Unknown catalogue: "+code);
  const sizes=JSON.parse(await readFile(new URL("src/catalog/ausbau-masse/"+code+".json",root),"utf8"));
  const models=entries.map(row=>{
    const dimensions=sizes[row.id];
    if(!dimensions)throw Error("Missing dimensions for "+code+"-"+row.id);
    return {...row,id:code.toLowerCase()+"-"+row.id,file:"laender/"+code.toLowerCase()+"/"+row.id+".glb",dimensions,fit:false};
  });
  const imageEntries=Object.fromEntries(models.filter(r=>photos[r.id]).map(r=>[r.id,photos[r.id]]));
  const plugin={name:"country-inventory",setup(builder){
    builder.onResolve({filter:/^\.\/catalogue-data$/},()=>({path:"country-inventory",namespace:"catalogue"}));
    builder.onLoad({filter:/.*/,namespace:"catalogue"},()=>({
      resolveDir:fileURLToPath(new URL("./",import.meta.url)),
      contents:`
        import {t} from "./catalog-language";
        import {categoryName} from "../../src/catalog/category-names";
        export const studies=${JSON.stringify(models)};
        export const photoInventory=${JSON.stringify(imageEntries)},photoOwner="";
        export const frontPositiveZ=()=>false;
        export function localized(r){
          const name=t(r.name,r.nameEn),photo=photoInventory[r.id];
          return {name,description:t(r.description,r.descriptionEn),category:categoryName(r.category),photoAlt:photo?t(photo.alt,photo.altEn??r.nameEn):name,
            sourceLabel:r.category==="Gebäude"?t("Architektonischer Kontext","Architectural context"):t("Vorbild","Visual reference")};
        }`
    }));
  }};
  const page=template.replace('<header class="catalog-header">','<a href="Laenderkatalog.html" data-en="← Country catalogues">← Länderkataloge</a><header class="catalog-header">').replaceAll("Bundesheer-Designstudien",de.of(code)+" · Designstudien")
    .replaceAll("Bundesheer",de.of(code)).replaceAll("Austrian Armed Forces",en.of(code))
    .replace(/<footer .*?<\/footer>/,'<footer data-en="Exterior models in metres. Design studies use approximate dimensions.">Außenmodelle im Metermaßstab. Die Entwurfsmaße sind gerundet.</footer>');
  await writeCatalogue(code+"-Designstudien.html",models.map(row=>row.file),page,[plugin]);
}

const previous={AT:"Bundesheer",DE:"Bundeswehr",GB:"Grossbritannien",BA:"Bosnien-Herzegowina",US:"USA",AL:"Albanien",CH:"Schweiz",CZ:"Tschechien",FR:"Frankreich",GR:"Griechenland",HR:"Kroatien",HU:"Ungarn",IT:"Italien",LI:"Liechtenstein",ME:"Montenegro",PL:"Polen",RS:"Serbien",SI:"Slowenien",SK:"Slowakei"};
const countries=[...new Set([...Object.keys(previous),...rows.map(row=>row.country)])];
const eu=new Set("AT BE BG CY CZ DE DK EE ES FI FR GR HR HU IE IT LT LU LV MT NL PL PT RO SE SI SK".split(" "));
const links=countries.sort((a,b)=>de.of(a).localeCompare(de.of(b),"de")).map(code=>{
  const name=de.of(code),nameEn=en.of(code),filename=(previous[code]??code)+"-Designstudien.html";
  const region=eu.has(code)?"eu":code==="CN"||code==="US"?"world":"other";
  return `<li data-de="${name}" data-en="${nameEn}" data-code="${code}" data-region="${region}"><a href="${filename}" data-file="${filename}"><small>${code}</small><span data-en="${nameEn}">${name}</span></a></li>`;
});
const index=await readFile(new URL("./laender-index.html",import.meta.url),"utf8");
await writeFile(catalogueOutput("Laenderkatalog.html"),index.replace("<!--COUNTRY_LINKS-->",links.join("\n")));
