import * as T from "three";
import { railModel } from "../xr/tirol-rail";
import { visibleModelBounds } from "./model-bounds";

type Region = "achensee" | "zillertal";
type Vehicle = { length: number; width: number; height: number; clearance: number; bodyLength: number };

// Achenseebahn gives 10.30 m over buffers and a 2.50 m coach body. The federal investigation
// (GZ BMVIT-795.258) gives 5.65 m for the locomotive. The historical roof heights are estimates.
// TU Wien, Zillertalbahn-Dekarbonisierung, pp. 46–47: Gmeinder D75 BB-SE and ŽOS Vrútky coaches.
const steam: Vehicle[] = [
  {length:5.65,width:2.30,height:3.55,clearance:.55,bodyLength:5.27},
  {length:10.3,width:2.50,height:3.02,clearance:.58,bodyLength:9.90},
  {length:10.3,width:2.50,height:3.02,clearance:.58,bodyLength:9.90}
];
const diesel: Vehicle[] = [
  {length:14.64,width:2.45,height:3.65,clearance:.64,bodyLength:14.13},
  {length:17.5,width:2.65,height:3.75,clearance:.65,bodyLength:16.70},
  {length:18.5,width:2.65,height:3.75,clearance:.65,bodyLength:18.00}
];
const cube = new T.BoxGeometry(1,1,1);
const disc = new T.CylinderGeometry(1,1,1,20).rotateZ(Math.PI/2);
const material = (color:number) => new T.MeshLambertMaterial({color});
const iron=material(0x354044), steel=material(0x677470), oxide=material(0xa34339);
const glass=material(0x324b57), frame=material(0x303a40), red=material(0xbd3140);
const yellow=material(0xd6a84c), ivory=material(0xe8e1cc), roof=material(0x676f70);

function block(group:T.Group, mat:T.Material, x:number,y:number,z:number,w:number,h:number,d:number) {
  const mesh = new T.Mesh(cube,mat);
  mesh.position.set(x,y,z); mesh.scale.set(w,h,d); group.add(mesh);
  return mesh;
}

function axle(group:T.Group, z:number, gauge:number, radius:number, steamWheel:boolean) {
  const width=.108;
  for(const side of [-1,1]) {
    const x=side*(gauge/2+width/2);
    const wheel=new T.Mesh(disc,steamWheel?oxide:iron);
    wheel.name="Laufrad";
    wheel.position.set(x,radius,z); wheel.scale.set(width,radius,radius); group.add(wheel);
    const hub=new T.Mesh(disc,steel);
    hub.position.set(x+side*width*.58,radius,z); hub.scale.set(.025,radius*.35,radius*.35); group.add(hub);
  }
}

function runningGear(car:T.Group, v:Vehicle, steamTrain:boolean, loco:boolean) {
  const gauge=steamTrain?1:.76;
  const radius=steamTrain?(loco?.49:.36):.38;
  if(steamTrain){
    const spacing=loco?2.55:4;
    for(const z of [-spacing*.5,spacing*.5]) {
      axle(car,z,gauge,radius,loco);
      block(car,iron,0,radius+.15,z,gauge+.29,.29,.34);
    }
    if(loco)for(const side of [-1,1])block(car,steel,side*(gauge*.5+.16),radius+.06,0,.045,.065,spacing+.13);
  }else{
    const centers=loco?4.80:v.bodyLength*.332, wheelbase=loco?2:1.75;
    for(const z of [-centers,centers]){
      block(car,iron,0,.53,z,gauge+.44,.34,wheelbase+.58);
      for(const d of [-wheelbase/2,wheelbase/2])axle(car,z+d,gauge,radius,false);
    }
  }
  for(const end of [-1,1]) {
    const gap=(v.length-v.bodyLength)/2;
    block(car,iron,0,.79,end*(v.bodyLength/2+gap*.47),.23,.17,gap);
    block(car,steel,0,.79,end*(v.length*.5-.036),.36,.24,.072);
  }
}

function dieselBody(car:T.Group, v:Vehicle) {
  block(car,iron,0,.82,0,2.14,.36,v.bodyLength);
  block(car,red,0,1.71,0,2.35,1.48,v.bodyLength-.14);
  block(car,red,0,2.69,0,2.28,.57,v.bodyLength-.34);
  block(car,roof,0,3.43,0,2.39,.34,v.bodyLength-.46);
  block(car,red,0,3.11,0,2.28,.36,v.bodyLength-.34);
  block(car,roof,0,3.59,0,1.77,.12,7.8);
  for(const side of [-1,1]) {
    for(const end of [-1,1]){
      const z=end*(v.bodyLength*.5-.84);
      block(car,frame,side*1.151,2.75,z,.048,.85,1.22);
      block(car,glass,side*1.18,2.75,z,.017,.70,.99);
      block(car,ivory,side*1.185,1.61,z,.022,.085,1.41);
      block(car,iron,side*1.195,.91,z,.060,.115,1.34);
    }
    for(const z of [-3.1,-.88,1.34,3.56]) {
      block(car,frame,side*1.151,2.47,z,.05,1.15,1.89);
      for(let j=0;j<5;j++)block(car,steel,side*1.18,2.06+j*.195,z,.025,.034,1.78);
    }
  }
  for(const end of [-1,1]){
    const z=end*(v.bodyLength*.5-.15);
    for(const s of [-1,1]){
      block(car,frame,s*.55,2.77,z,1.04,.79,.18);
      block(car,glass,s*.55,2.77,z+end*.1,.95,.68,.03);
      block(car,ivory,s*.84,1.63,end*(v.bodyLength*.5-.035),.25,.13,.07);
      for(const dx of [-.21,.21])block(car,yellow,s*.58+dx,1.14,end*(v.bodyLength*.5-.035),.105,.30,.074).rotation.z=-.48;
    }
  }
  // A pair of grab rails define the widest point of the locomotive.
  for(const s of [-1,1])block(car,steel,s*(v.width/2-.018),1.74,-v.bodyLength*.4,.036,.63,.04);
}

function coachWindows(car:T.Group, v:Vehicle, historisch:boolean, endCab:boolean) {
  const x=v.width*(historisch?.445:.455),y=historisch?1.99:2.65;
  const doorZ=v.bodyLength*(historisch?.425:.405);
  for(const side of [-1,1]){
    for(let i=-3;i<=3;i++){
      const z=i*v.bodyLength*.106;
      block(car,frame,side*x,y,z,.065,historisch?.80:1.03,v.bodyLength*.088);
      block(car,glass,side*(x+.037),y+.025,z,.025,historisch?.66:.88,v.bodyLength*.078);
    }
    for(const z of [-doorZ,doorZ]){
      block(car,historisch?frame:red,side*x,y-.34,z,.083,1.82,v.bodyLength*.07);
      block(car,glass,side*(x+.049),y+.04,z,.019,historisch?.63:.80,v.bodyLength*.048);
    }
  }
  if(endCab){
    const z=v.bodyLength*.480;
    block(car,frame,0,2.63,z,v.width*.74,.96,.11);
    block(car,glass,0,2.64,z+.061,v.width*.68,.82,.026);
    block(car,frame,0,2.64,z+.077,.05,.86,.016);
  }
}

/** The table deliberately compresses the rolling stock. Assemble its catalog equivalent in metres. */
export function catalogRailModel(region:Region):T.Group {
  const prototype=railModel(region);
  const original=prototype.children[0]!.children;
  const result=new T.Group();
  const historical=region==="achensee";
  const consist=historical?steam:diesel;
  const fullLength=consist.reduce((sum,v)=>sum+v.length,0);
  let front=-fullLength/2;
  consist.forEach((v,index)=>{
    const carriage=new T.Group();
    const old=original[index]! as T.Group;
    carriage.name=!historical&&index===0?"LUPO":old.name;
    if(!historical&&index===0){
      dieselBody(carriage,v);
    }else{
      const body=new T.Group();
      for(const part of [...old.children]){
        if(!part.visible)continue;
        if(part instanceof T.InstancedMesh && part.geometry.type==="CylinderGeometry")continue;
        if(part instanceof T.InstancedMesh && part.material instanceof T.MeshLambertMaterial
          && part.material.color.getHex()===0x263c46 && index!==0 && !(historical&&index===2))continue;
        body.add(part);
      }
      const bounds=visibleModelBounds(body), size=bounds.getSize(new T.Vector3()),mid=bounds.getCenter(new T.Vector3());
      body.scale.set(v.width/size.x,(v.height-v.clearance)/size.y,v.bodyLength/size.z);
      body.position.set(-mid.x*body.scale.x,v.clearance-bounds.min.y*body.scale.y,-mid.z*body.scale.z);
      carriage.add(body);
      if(index!==0&&!(historical&&index===2))coachWindows(carriage,v,historical,!historical&&index===2);
    }
    runningGear(carriage,v,historical,index===0);
    carriage.position.z=front+v.length/2;
    front+=v.length;
    result.add(carriage);
  });
  return result;
}
