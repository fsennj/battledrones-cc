import {aircraft} from "./europa-klein45-luft.mjs";
import {vehicles} from "./europa-klein45-land.mjs";
import {watercraft} from "./europa-klein45-wasser.mjs";
import {building} from "./europa-klein45-bauten.mjs";
import {equipment} from "./europa-klein45-geraete.mjs";
import {personnel} from "./europa-klein45-personal.mjs";
import {palette} from "./europa-klein45-form.mjs";
import {mountainStudies} from "./europa-klein45-bergbetrieb.mjs";
import {islandShips} from "./europa-klein45-island-schiffe.mjs";
import {islandBuildings} from "./europa-klein45-island-bauten.mjs";
import {islandEquipment} from "./europa-klein45-island-betrieb.mjs";
import {malteseBuildings} from "./europa-klein45-malta-bauten.mjs";
import {malteseTransport} from "./europa-klein45-malta-verkehr.mjs";
import {malteseWorkshop} from "./europa-klein45-malta-werkstatt.mjs";
import {cypriotStudies} from "./europa-klein45-zypern.mjs";
import {monacoStudies} from "./europa-klein45-monaco.mjs";

import {titanoStudies} from "./europa-klein45-titano.mjs";

import {vaticanStudies} from "./europa-klein45-vatikan.mjs";

import {ohridStudies} from "./europa-klein45-ohrid.mjs";

import {prizrenStudies} from "./europa-klein45-prizren.mjs";

const builders={Wasserfahrzeuge:watercraft,Radfahrzeuge:vehicles,Kettenfahrzeuge:vehicles,Flugzeuge:aircraft,Hubschrauber:aircraft,Drohnen:aircraft,Gebäude:building,Figuren:personnel,"Geräte und Systeme":equipment};
const local={AD:mountainStudies,IS:{...islandShips,...islandBuildings,...islandEquipment},MT:{...malteseBuildings,...malteseTransport,...malteseWorkshop},CY:cypriotStudies,MC:monacoStudies,SM:titanoStudies,VA:vaticanStudies,MK:ohridStudies,XK:prizrenStudies};
export function build(f,row){
  if(!Object.hasOwn(palette,row.paint))throw Error("Unknown palette entry "+row.paint);
  const before=f.parts.length;
  const shape=local[row.country]?.[row.id]||builders[row.category];
  shape(f,row,palette[row.paint]);
  if(f.parts.length===before)throw Error("Missing geometry for "+row.country+"-"+row.id);
}

