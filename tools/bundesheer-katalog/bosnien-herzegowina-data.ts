import dimensions from "../../src/catalog/bosnien-herzegowina-masse.json";
import photos from "./bosnien-herzegowina-fotos.json";
import {countryStudies} from "./country-studies";
export {frontPositiveZ,localized} from "./country-studies";

export const photoOwner="";
export const photoInventory=photos;
export const studies=countryStudies("BA",dimensions);
