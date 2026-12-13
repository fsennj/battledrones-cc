import type {CatalogueStudy} from "./catalogue-data";
import {studies as catalogue} from "../../src/catalog/studies";
import series from "../../src/catalog/country-series.json";
import measured from "../../src/catalog/bundeswehr-masse.json";
import {categoryName,displayStudy,tr} from "../../src/catalog/catalog-language";
import photos from "./deutschland-fotos.json";

export const photoInventory=photos;
export const photoOwner="Bundeswehr";
export const frontPositiveZ=(model:CatalogueStudy)=>!model.id.startsWith("bw-");
const dimensions=new Map(Object.entries(measured).map(([key,size])=>["bw-"+key,size]));
for(const row of series.filter(row=>row.country==="DE"))dimensions.set(row.id,row.dimensions);
dimensions.set("geschuetzter-transporter",[2.44,6.8,2.80]);
dimensions.set("fahrzeugwartungshalle",[14,24,7.5]);

export const studies:CatalogueStudy[]=Object.entries(catalogue).filter(([,model])=>model.country==="DE").map(([id,model])=>({
  ...model,id,file:model.file!,dimensions:dimensions.get(id)!,fit:id==="fahrzeugwartungshalle"||id==="geschuetzter-transporter",
  source:model.source ?? (id==="geschuetzter-transporter"?"https://www.bundeswehr.de/de/ausruestung-technik-bundeswehr/landsysteme-bundeswehr/atf-dingo":"https://kenney.nl/assets"),
  sourceLabel:model.source||id==="geschuetzter-transporter"?"Gestaltungsreferenz":"Bauteile · Kenney"
}));
export function localized(model:CatalogueStudy){
  const copy=displayStudy(model.id);
  return {name:copy.name,description:copy.description,category:categoryName(model.category),photoAlt:copy.name,
    sourceLabel:tr(model.sourceLabel,model.sourceLabel.includes("Kenney")?"Kit parts · Kenney":"Visual reference")};
}
