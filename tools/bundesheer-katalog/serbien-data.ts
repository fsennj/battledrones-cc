import dimensions from "../../src/catalog/serbien-masse.json";
import photos from "./serbien-fotos.json";
import {countryStudies} from "./country-studies";
export {frontPositiveZ,localized} from "./country-studies";

export const photoOwner="";
export const photoInventory=photos;
export const studies=countryStudies("RS",dimensions);
