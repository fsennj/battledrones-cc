import dimensions from "../../src/catalog/grossbritannien-masse.json";
import photos from "./grossbritannien-fotos.json";
import {countryStudies} from "./country-studies";
export {frontPositiveZ,localized} from "./country-studies";

export const photoOwner="Wikimedia Commons";
export const photoInventory=photos;
export const studies=countryStudies("GB",dimensions);
