import dimensions from "../../src/catalog/kroatien-masse.json";
import photos from "./kroatien-fotos.json";
import {countryStudies} from "./country-studies";
export {frontPositiveZ,localized} from "./country-studies";

export const photoOwner="";
export const photoInventory=photos;
export const studies=countryStudies("HR",dimensions);
