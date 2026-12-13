import dimensions from "../../src/catalog/albanien-masse.json";
import photos from "./albanien-fotos.json";
import {countryStudies} from "./country-studies";
export {frontPositiveZ,localized} from "./country-studies";

export const photoOwner="";
export const photoInventory=photos;
export const studies=countryStudies("AL",dimensions);
