import { Box3, Vector3, type Object3D } from "three";
import type { TableVehicle } from "./table";

// Physical design dimensions of the fictional models, in metres (width, height, length).
const metres: Readonly<Record<string, readonly [number, number, number]>> = {
  "Alpen-Jeep": [1.78, 1.74, 4.2],
  "Übungs-Kettenwagen": [2.45, 2.20, 6.4],
  "Alpen-Transporter": [2.32, 2.65, 6.2],
  "Geschützter Transporter": [2.44, 2.80, 6.8],
};

export function fitMetricObject(object:Object3D,label:string,metresPerTile:number) {
  const size=metres[label];
  if(!size) return;
  const extent=new Box3().setFromObject(object).getSize(new Vector3());
  object.scale.multiply(new Vector3(size[0]/extent.x,size[1]/extent.y,size[2]/extent.z).multiplyScalar(1/metresPerTile));
  return size;
}

export function fitMetricVehicles(vehicles: ReadonlyMap<number, TableVehicle>, metresPerTile: number) {
  for (const vehicle of vehicles.values()) {
    const size = fitMetricObject(vehicle.object,vehicle.label,metresPerTile);
    if (!size) continue;
    vehicle.radius = size[2] * .68 / metresPerTile;
    vehicle.selectionRadius = size[2] * .63 / metresPerTile;
  }
}
