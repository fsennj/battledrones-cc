import dimensions from "../../src/catalog/usa-masse.json";
import photos from "./usa-fotos.json";
import {countryStudies} from "./country-studies";
export {frontPositiveZ,localized} from "./country-studies";

export const photoOwner="Wikimedia Commons";
export const photoInventory=photos;
export const studies=countryStudies("US",dimensions);
