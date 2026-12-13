import dimensions from "../../src/catalog/polen-masse.json";
import photos from "./polen-fotos.json";
import {countryStudies,localized as baseCopy} from "./country-studies";
import {t} from "./catalog-language";
import type {CatalogueStudy} from "./catalogue-data";
export {frontPositiveZ} from "./country-studies";

export function localized(model:CatalogueStudy){
  const copy=baseCopy(model);
  const photo=(photos as Record<string,{alt:string;altEn?:string}>)[model.id];
  if(!photo?.altEn)return copy;
  const photoAlt=t(photo.alt,photo.altEn);
  if(!model.file.startsWith("country-series/"))return {...copy,photoAlt};
  const scope=t("Fiktiver Entwurf mit eigenen Maßen. Das Bild belegt den regionalen Bautyp.",
    "Fictional design with its own dimensions. The photograph documents the regional building type.");
  return {...copy,description:copy.description+" "+scope,photoAlt};
}

export const photoOwner="Wikimedia Commons";
export const photoInventory=photos;
export const studies=countryStudies("PL",dimensions);
