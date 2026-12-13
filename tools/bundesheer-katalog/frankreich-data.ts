import dimensions from "../../src/catalog/frankreich-masse.json";
import photos from "./frankreich-fotos.json";
import {countryStudies, localized as localizeStudy} from "./country-studies";
import {t} from "./catalog-language";
import type {CatalogueStudy} from "./catalogue-data";
export {frontPositiveZ} from "./country-studies";

export const photoOwner="Wikimedia Commons";
export const photoInventory=photos;
export const studies=countryStudies("FR",dimensions);

export function localized(model: CatalogueStudy) {
  const copy = localizeStudy(model);
  const photo = (photoInventory as Record<string, {alt?: string; altEn?: string}>)[model.id];
  return {...copy, photoAlt: t(photo?.alt ?? copy.name, photo?.altEn ?? copy.name)};
}
