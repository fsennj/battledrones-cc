import {ship} from "./europa-schiffbau.mjs";
import {riverDesigns} from "./europa-binnenfahrt.mjs";
import {transportDesigns} from "./europa-transport.mjs";
import {buildingDesigns} from "./europa-baukultur.mjs";
import {workshopDesigns} from "./europa-werkstatt.mjs";

const designs={...riverDesigns,...transportDesigns,...buildingDesigns,...workshopDesigns};
export function buildExhibit(form,row){
  const id=row.exhibit;
  if(Object.hasOwn(designs,id))return designs[id](form,id);
  if(row.category==="Wasserfahrzeuge")return ship(form,id);
  throw Error("Unknown exhibit: "+id);
}

