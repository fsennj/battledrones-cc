import dimensions from "../../src/catalog/slowenien-masse.json";
import photos from "./slowenien-fotos.json";
import {countryStudies} from "./country-studies";
export {frontPositiveZ,localized} from "./country-studies";

export const photoOwner="Slovenska vojska";
export const photoInventory=photos;
export const studies=countryStudies("SI",dimensions);
