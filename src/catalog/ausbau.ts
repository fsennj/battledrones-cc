import norwegianExpansion from "./ausbau/norwegen-plus.json";
import turkishExpansion from "./ausbau/tuerkei-plus.json";
import chineseExpansion from "./ausbau/china-plus.json";
import norwegian from "./ausbau/norwegen.json";
import northwest from "./ausbau/nordwest.json";
import east from "./ausbau/ost.json";
import south from "./ausbau/sued.json";
import caucasus from "./ausbau/kaukasus.json";
import easternEurope from "./ausbau/osteuropa.json";
import balkans from "./ausbau/balkan.json";
import smallerStates from "./ausbau/nordatlantik-kleinstaaten.json";
import westernCollections from "./ausbau/europa-west45.json";
import easternCollections from "./ausbau/europa-ost45.json";
import smallerCollections from "./ausbau/europa-klein45.json";

export const additionalModels = [...northwest, ...east, ...south, ...caucasus, ...easternEurope, ...balkans, ...smallerStates, ...norwegian,
  ...norwegianExpansion, ...turkishExpansion, ...chineseExpansion, ...westernCollections, ...easternCollections, ...smallerCollections];
export const additionalCountries = [...new Set(additionalModels.map(row => row.country))].sort();
export function catalogId(row: {country: string; id: string}) {
  return row.country.toLowerCase() + "-" + row.id;
}
export function assetPath(row: {country: string; id: string}) {
  return "laender/" + row.country.toLowerCase() + "/" + row.id + ".glb";
}
