import dimensions from "../../src/catalog/griechenland-masse.json";
import photos from "./griechenland-fotos.json";
import {countryStudies} from "./country-studies";
export {frontPositiveZ,localized} from "./country-studies";

export const photoOwner="";
export const photoInventory=photos;
export const studies=countryStudies("GR",dimensions);
