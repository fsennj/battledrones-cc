import { describe, expect, it } from "vitest";
import { Box3, BoxGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, Vector3 } from "three";
import { visibleModelBounds } from "../src/catalog/model-bounds";
import { catalogRailModel } from "../src/catalog/rail-models";

describe("metric train studies", () => {
  it.each([
    ["achensee", [5.65,10.30,10.30], 2.50, 3.55, 1.00],
    ["zillertal", [14.64,17.50,18.50], 2.65, 3.75, .76],
  ] as const)("keeps the %s consist coupled on circular wheels, with its measured track gauge", (region,lengths,width,height,gauge)=>{
    const train=catalogRailModel(region), bounds=visibleModelBounds(train), size=bounds.getSize(new Vector3());
    expect(size.z).toBeCloseTo(lengths.reduce((a,b)=>a+b,0),4);
    expect(size.x).toBeCloseTo(width,4);
    expect(size.y).toBeCloseTo(height,4);
    expect(bounds.min.y).toBeCloseTo(0,5);
    let last:Box3|undefined;
    train.children.forEach((car,i)=>{
      const box=visibleModelBounds(car);
      expect(box.max.z-box.min.z).toBeCloseTo(lengths[i]!,4);
      if(last)expect(box.min.z).toBeCloseTo(last.max.z,4);
      last=box;
      const wheels=car.children.filter(c=>c.name==="Laufrad");
      expect(wheels).toHaveLength(region==="achensee"?4:8);
      const left=visibleModelBounds(wheels[0]!), right=visibleModelBounds(wheels[1]!);
      expect(right.min.x-left.max.x).toBeCloseTo(gauge,4);
      for(const wheel of wheels){
        const b=visibleModelBounds(wheel);
        expect(b.min.y).toBeCloseTo(0,5);
        expect(b.max.y-b.min.y).toBeCloseTo(b.max.z-b.min.z,4);
      }
    });
  });

  it("excludes hidden effects under an otherwise visible mesh from the catalog floor",()=>{
    const root=new Group(), hull=new Mesh(new BoxGeometry(1,1,1)), smoke=new InstancedMesh(new BoxGeometry(1,1,1),new MeshBasicMaterial(),1);
    hull.position.y=.5;
    root.add(hull);
    hull.add(smoke);
    smoke.setMatrixAt(0,new Matrix4().makeTranslation(0,-6,0));
    smoke.visible=false;
    expect(visibleModelBounds(root).min.y).toBeCloseTo(0,6);
    expect(new Box3().setFromObject(root).min.y).toBeLessThan(-5);
  });
});
