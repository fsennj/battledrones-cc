import { Box3, InstancedMesh, Mesh, SkinnedMesh, type Object3D } from "three";

/** Renderable mesh bounds only. A hidden effect anywhere in the tree must never move the floor. */
export function visibleModelBounds(root: Object3D, target = new Box3()): Box3 {
  const part = new Box3();
  target.makeEmpty();
  root.updateWorldMatrix(true, true);
  root.traverseVisible(node => {
    if (!(node instanceof Mesh)) return;
    if (node instanceof InstancedMesh || node instanceof SkinnedMesh) {
      if (!node.boundingBox || node instanceof SkinnedMesh) node.computeBoundingBox();
      part.copy(node.boundingBox!);
    } else {
      if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
      part.copy(node.geometry.boundingBox!);
    }
    target.union(part.applyMatrix4(node.matrixWorld));
  });
  return target;
}
