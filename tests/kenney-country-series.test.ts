const fs: {readFileSync(path:URL): Uint8Array} = await import(/* @vite-ignore */ ["node","fs"].join(":"));
import { expect, test } from "vitest";
import { studies } from "../src/catalog/studies";
import series from "../src/catalog/country-series.json";

test("all six sets have ten distinct catalogued, self-contained metre-scale GLBs",()=>{
  expect(new Set(series.map(row=>row.id)).size).toBe(60);
  for(const code of ["AT","DE","FR","GB","PL","US"]) {
    const set=series.filter(row=>row.country===code);
    expect(set).toHaveLength(10);
    expect(set.filter(row=>row.category==="Fahrzeuge")).toHaveLength(2);
    for(const row of set) {
      expect(studies[row.id]?.file).toBe(row.file);
      expect(row.sources.length).toBeGreaterThan(0);
      expect(row.dimensions.every(n=>n>1 && n<60)).toBe(true);
      const file=fs.readFileSync(new URL("../public/assets/xr/"+row.file,import.meta.url));
      const bytes=new DataView(file.buffer,file.byteOffset,file.byteLength);
      const decoder=new TextDecoder();
      expect(decoder.decode(file.subarray(0,4))).toBe("glTF");
      expect(bytes.getUint32(8,true)).toBe(file.length);
      const asset=JSON.parse(decoder.decode(file.subarray(20,20+bytes.getUint32(12,true))));
      expect(asset.buffers[0].uri).toBeUndefined();
      expect(asset.meshes.length).toBeGreaterThan(3);
      expect(asset.materials.some((material:{name:string;pbrMetallicRoughness?:{baseColorFactor?:number[]}})=>
        material.name===row.finish && material.pbrMetallicRoughness?.baseColorFactor?.[0]!==undefined)).toBe(true);
    }
  }
});

test("the exported fleet vehicles rest on four separate tread contact patches", () => {
  for (const row of series.filter(model => model.category === "Fahrzeuge")) {
    const file = fs.readFileSync(new URL("../public/assets/xr/" + row.file, import.meta.url));
    const view = new DataView(file.buffer, file.byteOffset, file.byteLength);
    const jsonLength = view.getUint32(12, true);
    const asset = JSON.parse(new TextDecoder().decode(file.subarray(20, 20 + jsonLength)));
    const node = asset.nodes.find((part: {name: string}) => part.name === "Fahrzeugdetails · Profilgummi");
    expect(node, row.id).toBeDefined();
    const primitive = asset.meshes[node.mesh].primitives[0];
    const position = asset.accessors[primitive.attributes.POSITION];
    const bufferView = asset.bufferViews[position.bufferView];
    const first = 28 + jsonLength + (position.byteOffset ?? 0) + (bufferView.byteOffset ?? 0);
    const stride = bufferView.byteStride ?? 12;
    const footprints = new Set<string>();
    for (let i = 0; i < position.count; i++) {
      const p = first + i * stride;
      if (view.getFloat32(p + 4, true) > .015) continue;
      const x = view.getFloat32(p, true), z = view.getFloat32(p + 8, true);
      expect(Math.abs(x)).toBeGreaterThan(.65);
      expect(Math.abs(z)).toBeGreaterThan(1.3);
      footprints.add(Math.sign(x) + "/" + Math.sign(z));
    }
    expect(position.min[1], row.id).toBeCloseTo(0, 2);
    expect(footprints.size, row.id).toBe(4);
  }
});

test.each(["rettungswache", "einsatzleitung", "unterkunft"])(
  "FR %s has a grounded, recessed link sealed into both wings below the eaves", key => {
    const file = fs.readFileSync(new URL(`../public/assets/xr/country-series/fr/${key}.glb`, import.meta.url));
    const bytes = new DataView(file.buffer, file.byteOffset, file.byteLength);
    const asset = JSON.parse(new TextDecoder().decode(file.subarray(20, 20 + bytes.getUint32(12, true))));
    type Position = [number, number, number];
    function bounds(name: string): {min: Position, max: Position} {
      const node = asset.nodes.find((part: {name: string}) => part.name === name);
      expect(node).toBeDefined();
      // These architectural meshes are batched in model space (glTF Y is up).
      expect([node.matrix, node.translation, node.rotation, node.scale]).toEqual(Array(4).fill(undefined));
      const primitive = asset.meshes[node.mesh].primitives[0];
      return asset.accessors[primitive.attributes.POSITION];
    }
    const main = bounds("Hauptbau"), wing = bounds("Anbau"), link = bounds("Verbindung");
    const plinth = bounds("Verbindungssockel"), cap = bounds("Anschlussblech");
    const roof = bounds("Anbaudach"), mainRoof = bounds("Hauptdach");
    for (const component of [link, plinth, cap]) {
      expect(component.min[0]).toBeLessThan(main.max[0] - .10);
      expect(component.max[0]).toBeGreaterThan(wing.min[0] + .10);
      expect(component.min[2]).toBeGreaterThan(wing.min[2] + .70);
      expect(component.max[2]).toBeLessThan(wing.max[2] - .70);
    }
    for (const base of [plinth, wing, main]) expect(base.min[1]).toBeCloseTo(0);
    expect(plinth.max[1]).toBeGreaterThan(link.min[1]);
    expect(cap.min[1]).toBeCloseTo(link.max[1]);
    expect(cap.max[1]).toBeLessThan(roof.min[1] - .15);
    expect(roof.min[0]).toBeGreaterThan(main.max[0] + 1);
    expect(roof.max[1]).toBeLessThan(mainRoof.max[1] - .65);
    for (const surface of [roof, mainRoof]) {
      const rise = surface.max[1] - surface.min[1];
      if (key === "unterkunft") {
        const halfSpan = (surface.max[0] - surface.min[0]) / 2;
        expect((rise - .14) / halfSpan).toBeCloseTo(Math.tan(21*Math.PI/180), 3);
      } else {
        expect(rise).toBeCloseTo(.06);
      }
    }
  }
);
