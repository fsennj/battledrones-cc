import { describe, expect, it } from "vitest";
import { Box3, Vector3 } from "three";
import { createReferences } from "../src/catalog/scale-reference";

describe("Modellkatalog im Größenvergleich",()=>{
  it.each([1,4,10])("hält für %s m pro Quelleinheit Metermaße und Bodenpunkte ein",unit=>{
    const exhibit=new Box3(new Vector3(-12/unit,0,-7/unit),new Vector3(12/unit,7/unit,7/unit));
    const refs=createReferences(exhibit,unit);
    expect(refs.children.map(m=>m.name)).toEqual(["Person","Pkw","Wohnhaus"]);
    const occupied=[exhibit];
    for(const ref of refs.children){
      const box=new Box3().setFromObject(ref,true);
      const size=box.getSize(new Vector3()).multiplyScalar(unit);
      expect(box.min.y).toBeCloseTo(0,5);
      if(ref.name==="Person")expect(size.y).toBeCloseTo(1.75,5);
      if(ref.name==="Pkw")expect(size.x).toBeCloseTo(4.5,5);
      if(ref.name==="Wohnhaus"){
        expect(size.x).toBeCloseTo(10,5);expect(size.y).toBeCloseTo(7.2,5);expect(size.z).toBeCloseTo(8,5);
      }
      for(const neighbor of occupied)expect(box.intersectsBox(neighbor)).toBe(false);
      occupied.push(box);
    }
  });
});
