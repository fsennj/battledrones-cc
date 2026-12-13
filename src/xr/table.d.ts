import type { Object3D } from "three";

export interface TableVehicle {
  object: Object3D;
  label: string;
  radius: number;
  selectionRadius: number;
}
