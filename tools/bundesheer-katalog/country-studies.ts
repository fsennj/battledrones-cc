import type {CatalogueStudy} from "./catalogue-data";
import {studies as catalogue} from "../../src/catalog/studies";
import series from "../../src/catalog/country-series.json";
import {categoryName,displayStudy,tr} from "../../src/catalog/catalog-language";

export const frontPositiveZ=(model:CatalogueStudy)=>model.file.startsWith("country-series/");
export function countryStudies(country:string,measured:Record<string,number[]>):CatalogueStudy[]{
  const dimensions=new Map(Object.entries(measured).map(([key,size])=>[country.toLowerCase()+"-"+key,size]));
  for(const row of series.filter(row=>row.country===country))dimensions.set(row.id,row.dimensions);
  return Object.entries(catalogue).filter(([,model])=>model.country===country).map(([id,model])=>{
    const size=dimensions.get(id);
    if(!size||!model.file)throw Error("Missing model dimensions or file: "+id);
    return {...model,id,file:model.file,dimensions:size,fit:false,source:model.source??"https://kenney.nl/assets",
      sourceLabel:model.source?(model.category==="Gebäude"?"Architektonischer Kontext":"Vorbild"):"Bauteile · Kenney"};
  });
}
export function localized(model:CatalogueStudy){
  const copy=displayStudy(model.id);
  return {name:copy.name,description:copy.description,category:categoryName(model.category),photoAlt:copy.name,
    sourceLabel:tr(model.sourceLabel,frontPositiveZ(model)?"Kit parts · Kenney":model.category==="Gebäude"?"Architectural context":"Visual reference")};
}
