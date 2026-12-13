import { bundesheerStudies } from "../../src/catalog/bundesheer-studien";
import { englishStudy } from "./model-text.en";
import { language } from "./catalog-language";
import photos from "./fotos.json";

export interface CatalogueStudy {
  id:string; name:string; description:string; category:string; file:string; dimensions:number[];
  source:string; sourceLabel:string; fit:boolean;
}
export const studies: CatalogueStudy[] = bundesheerStudies;
export const photoInventory = photos;
export const photoOwner = "Bundesheer";
export const frontPositiveZ = (model:CatalogueStudy) => model.fit;
export function localized(model:CatalogueStudy){
  const copy=language === "en" ? englishStudy(model) : {...model,photoAlt:undefined};
  const photo=(photos as Record<string,{alt:string;altEn?:string}>)[model.id];
  return photo?.altEn?{...copy,photoAlt:language==="en"?photo.altEn:photo.alt}:copy;
}
