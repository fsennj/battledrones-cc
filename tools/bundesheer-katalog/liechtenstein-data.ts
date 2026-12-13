import dimensions from "../../src/catalog/liechtenstein-masse.json";
import photos from "./liechtenstein-fotos.json";
import {countryStudies} from "./country-studies";
export {frontPositiveZ,localized} from "./country-studies";

export const photoOwner="";
export const photoInventory=photos;
export const studies=countryStudies("LI",dimensions);
