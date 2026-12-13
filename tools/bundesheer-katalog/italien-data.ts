import type {CatalogueStudy} from "./catalogue-data";
import {studies as catalogue} from "../../src/catalog/studies";
import measured from "../../src/catalog/italien-masse.json";
import {categoryName,displayStudy,tr} from "../../src/catalog/catalog-language";
import photos from "./italien-fotos.json";

export const photoInventory=photos;
export const photoOwner="Wikimedia Commons";
export const frontPositiveZ=(_model:CatalogueStudy)=>false;
export const studies:CatalogueStudy[]=Object.entries(measured).map(([key,dimensions])=>{
  const id="it-"+key,model=catalogue[id]!;
  return {...model,id,file:model.file!,dimensions,fit:false,source:model.source!,
    sourceLabel:model.category==="Gebäude"?"Architektonischer Kontext":"Gestaltungsreferenz"};
});
export function localized(model:CatalogueStudy){
  const copy=displayStudy(model.id);
  return {name:copy.name,description:copy.description,category:categoryName(model.category),photoAlt:copy.name,
    sourceLabel:tr(model.sourceLabel,model.category==="Gebäude"?"Architectural context":"Visual reference")};
}
