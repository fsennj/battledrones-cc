import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Geometry is authored in metres, including the roof, tyres and soles.
export const referenceLabels = "Wohnhaus 10 × 8 × 7,2 m · Pkw 4,5 m lang · Person 1,75 m groß";
const finish = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .83 });
const cream=0xe3d6af, timber=0x695043, roof=0xa95e40, glass=0x426375;

function referenceMesh(name:string, build:(part:(g:THREE.BufferGeometry,color:number,x:number,y:number,z:number,rotZ?:number)=>void,
  box:(w:number,h:number,d:number,color:number,x:number,y:number,z:number)=>void)=>void) {
  const pieces:THREE.BufferGeometry[]=[];
  function part(source:THREE.BufferGeometry,color:number,x:number,y:number,z:number,rotZ=0) {
    const g=source.index?source.toNonIndexed():source;
    if(g!==source)source.dispose();
    g.deleteAttribute("uv");
    const rgb=new THREE.Color(color),colors=new Float32Array(g.attributes.position!.count*3);
    for(let i=0;i<colors.length;i+=3)rgb.toArray(colors,i);
    g.setAttribute("color",new THREE.BufferAttribute(colors,3));
    g.rotateZ(rotZ);g.translate(x,y,z);pieces.push(g);
  }
  function box(w:number,h:number,d:number,color:number,x:number,y:number,z:number) {
    part(new THREE.BoxGeometry(w,h,d),color,x,y,z);
  }
  build(part,box);
  const merged=mergeGeometries(pieces)!;
  for(const p of pieces)p.dispose();
  const mesh=new THREE.Mesh(merged,finish);mesh.name=name;mesh.castShadow=mesh.receiveShadow=true;
  return mesh;
}

let templates:THREE.Mesh[]|undefined;
function models() {
  if(templates)return templates;
  const house=referenceMesh("Wohnhaus",(part,box)=>{
    box(9.5,4.8,7.5,cream,0,2.4,0);
    const gable=new THREE.Shape();
    gable.moveTo(-5,0);gable.lineTo(5,0);gable.lineTo(0,2.4);gable.closePath();
    part(new THREE.ExtrudeGeometry(gable,{depth:8,bevelEnabled:false}),roof,0,4.8,-4);
    for(const z of [-3.77,3.77]){
      for(const x of [-3.35,0,3.35]){
        box(1.32,1.03,.10,timber,x,3.55,z);
        box(.98,.81,.13,glass,x,3.55,z);
        if(x!==0)box(1.23,1,.11,glass,x,1.45,z);
      }
      box(.97,2.08,.12,timber,0,1.04,z);
    }
    for(const x of [-4.77,4.77])for(const z of [-2,1.8])for(const y of [1.4,3.55])
      box(.09,.97,1.22,glass,x,y,z);
  });
  const car=referenceMesh("Pkw",(part,box)=>{
    box(4.5,.63,1.67,0xc98544,0,.77,0);
    box(2.36,.52,1.47,glass,-.16,1.25,0);
    box(2.22,.10,1.48,0xe3b473,-.16,1.51,0);
    for(const x of [-1.45,1.45])for(const z of [-.80,.80]){
      const wheel=new THREE.CylinderGeometry(.34,.34,.20,14).rotateX(Math.PI/2);
      part(wheel,0x292e32,x,.34,z);
    }
    for(const side of [-1,1])box(.05,.14,.31,0xffe2a3,2.225,.79,side*.56);
  });
  const person=referenceMesh("Person",(part,box)=>{
    for(const x of [-.102,.102]){
      box(.15,.10,.26,0x4b413c,x,.05,-.035);
      box(.155,.76,.16,0x395064,x,.46,0);
    }
    box(.38,.53,.215,0xe4b240,0,1.08,0);
    for(const x of [-.236,.236]){
      box(.11,.39,.15,0xe4b240,x,1.105,0);
      box(.10,.20,.12,0xc99372,x,.86,0);
    }
    part(new THREE.CylinderGeometry(.070,.074,.1,8),0xc99372,0,1.39,0);
    part(new THREE.SphereGeometry(.155,12,8),0xe2b18a,0,1.595,0);
  });
  templates=[person,car,house];
  return templates;
}

/** Camera looks from +X,−Z. Place the smaller references nearest the exhibit along the screen horizon. */
export function createReferences(bounds:THREE.Box3, metresPerUnit:number) {
  const group=new THREE.Group();
  const center=bounds.getCenter(new THREE.Vector3());
  const span=bounds.getSize(new THREE.Vector3());
  const axis=new THREE.Vector3(-.92,0,-.39).normalize();
  let offset=(Math.abs(axis.x)*span.x+Math.abs(axis.z)*span.z)*.5*metresPerUnit;
  for(const model of models()) {
    const ref=model.clone();
    const size=new THREE.Box3().setFromObject(ref).getSize(new THREE.Vector3());
    const half=(Math.abs(axis.x)*size.x+Math.abs(axis.z)*size.z)*.5;
    offset+=1.15+half;
    ref.position.set(center.x+axis.x*offset/metresPerUnit,0,center.z+axis.z*offset/metresPerUnit);
    ref.scale.setScalar(1/metresPerUnit);
    group.add(ref);offset+=half;
  }
  return group;
}

