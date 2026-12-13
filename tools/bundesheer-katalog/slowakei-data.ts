import dimensions from "../../src/catalog/slowakei-masse.json";
import photos from "./slowakei-fotos.json";
import {countryStudies,localized as baseCopy} from "./country-studies";
import {t} from "./catalog-language";
import type {CatalogueStudy} from "./catalogue-data";
export {frontPositiveZ} from "./country-studies";

export function localized(model:CatalogueStudy){
  const copy=baseCopy(model);
  const photo=(photos as Record<string,{alt:string;altEn?:string}>)[model.id];
  return photo?.altEn?{...copy,photoAlt:t(photo.alt,photo.altEn)}:copy;
}

export const photoOwner="Wikimedia Commons";
export const photoInventory=photos;
export const studies=countryStudies("SK",dimensions);
