import {crossSection, gable, opening} from "../tschechien/standort.mjs";
const roof=0x5e6362, wood=0x685344, concrete=0xa79c88, sides=[-1,1];

function flatWing(f,x,z,w,d,h,colour){
  f.box(x,h/2,z,w,h,d,colour);
  f.box(x,h+.07,z,w+.32,.14,d+.32,roof);
}
function barracks(f) {
  for(const [x,z,w,d,h] of [[-8.3,1,13.4,11.8,11],[1.3,-1.7,5.8,9.3,10.8],[9.4,.85,10.6,12.4,11.45]]){
    flatWing(f,x,z,w,d,h,0xc0a052);
    f.box(x,.39,z,w+.12,.78,d+.12,concrete);
    for(const s of sides)for(let y=1.55;y<h-.78;y+=2.92){
      const windows=Math.floor(w/2.5);
      for(let j=0;j<windows;j++)opening(f,x+w*((j+.5)/windows-.5),y,z+s*d/2,1.30,1.49,s<0?0:Math.PI);
      if(Math.abs(x)>8)for(const dz of [-3.6,.1,3.8])opening(f,x+Math.sign(x)*w/2,y,z+dz,1.34,1.42,-Math.sign(x)*Math.PI/2);
    }
  }
}
function vehicleShelter(f) {
  const d=24,w=14,eave=4.7,ridge=6.75;
  f.box(0,.08,0,w+.65,.16,d+.8,concrete);
  for(const s of sides){
    const a=Math.atan2(ridge-eave,w*.5);
    f.box(s*w*.25,(ridge+eave)/2,0,Math.hypot(w/2,ridge-eave)+.36,.15,d+.56,0x64645b,0,0,-s*a);
    f.box(s*w*.46,eave-.27,0,.15,.35,d,0x56574c);
  }
  for(const z of [-11.6,-7.7,-3.85,0,3.85,7.7,11.6]){
    f.box(0,eave-.14,z,w*.94,.13,.16,0x676758);
    for(const s of sides){
      const x=s*w*.465;
      f.box(x,eave/2,z,.17,eave,.21,0x4c514a);
      for(const y of [.44,1.19,1.94])f.box(x,y,z,.184,.34,.23,0xb3a357);
      f.rod([x,eave-.78,z],[x-s*.68,eave+.09,z],.081,0x54574f);
      f.rod([x,eave-.18,z],[0,ridge-.13,z],.074,0x5c6058);
      for(let j=1;j<=3;j++)f.rod([x*j/4,eave-.12,z],[x*(j-1)/4,ridge-.18-(ridge-eave)*(j-1)/4,z],.054,0x4f534c);
    }
  }
}
function warehouse(f) {
  const w=30,d=11;
  flatWing(f,0,0,w,d,7.75,0xc57844);
  f.box(0,6.69,-5.57,w,2.1,.20,0x9ea148);
  f.box(0,5.52,-5.68,w,.19,.28,0x4f5447);
  f.box(0,.58,-6.11,w,1.16,1.78,concrete);
  for(const x of [-11.4,-5.8,0,5.8,11.4]){
    opening(f,x,6.72,-5.7,1.07,.75);
    f.box(x,2.35,-5.55,2.64,2.39,.14,0x715743);
    f.box(x,2.36,-5.65,2.31,2.10,.08,0x54554b);
    for(let i=0;i<6;i++)f.box(x,1.53+i*.32,-5.71,2.26,.041,.03,0x707165);
    f.box(x,4.71,-5.61,.62,.20,.14,0xae9e87);
  }
  for(const s of sides)for(const z of [-3,2.9])opening(f,s*15.05,3.13,z,.88,1.17,-s*Math.PI/2);
}
function chalet(f) {
  const w=23,d=10,eave=5.65;
  f.box(0,.70,0,w,1.4,d,concrete);f.box(0,3.46,0,w,eave-1.4,d,0xc6b59b);
  const a=Math.atan2(4.6,d*.5);
  for(const s of sides)f.box(0,eave+2.30,s*d*.25,w+.84,.16,Math.hypot(d/2,4.6)+.54,0x68665f,s*a);
  for(const s of sides){
    const idx=f.parts.length;crossSection(f,[[-d/2,eave],[0,eave+4.6],[d/2,eave]],0,0,.15,wood);
    for(const g of f.parts.slice(idx))g.rotateY(Math.PI/2).translate(s*w/2,0,0);
    for(const z of [-2.7,.45,3.35])opening(f,s*(w/2+.03),3.7,z,1.3,1.48,-s*Math.PI/2);
  }
  for(let j=0;j<5;j++){
    const x=-9.2+j*3.55;
    f.box(x,6.27,-3.87,1.63,1.36,1.55,wood);gable(f,x,-3.87,1.78,1.74,6.95,.76,roof,wood);
    opening(f,x,6.29,-4.67,.88,.84);
  }
  f.box(5.52,6.67,-1.44,6.96,2.11,7.42,wood);gable(f,5.52,-1.44,6.98,7.5,7.72,3.33,roof,wood);
  opening(f,5.52,8.48,-5.25,2.84,1.28);
  for(const x of [-9,-6,-3,0,3,6,9]){opening(f,x,3.77,-5.03,1.46,1.61);opening(f,x,3.77,5.03,1.28,1.38,Math.PI); }
  f.box(0,2.34,-5.55,w,.22,1.44,wood);
  for(let j=0;j<=42;j++)f.box(-11.35+j*.54,2.88,-6.22,.075,1.03,.095,wood);
  f.box(0,3.44,-6.22,w,.09,.13,wood);
  for(const x of [-9,-4.5,0,4.5,9])f.box(x,1.15,-6.14,.20,2.2,.22,wood);
}
function gatehouse(f) {
  flatWing(f,0,.3,12,6.9,3.18,0xc6c0b1);
  flatWing(f,1.75,.65,6.46,5.14,6.35,0xcec7b9);
  for(const [x,y,z] of [[-4.25,1.86,-3.19],[-2.15,1.86,-3.19],[.04,4.92,-1.96],[2.25,4.92,-1.96],[4.12,4.92,-1.96]])opening(f,x,y,z,1.36,1.43);
  f.box(2.07,1.50,-3.21,6.88,2.9,.13,0x465457);
  for(const x of [-.8,.82,2.45,4.08,5.45])f.box(x,1.48,-3.31,.10,2.92,.1,roof);
  f.box(1.75,3.18,-3.80,8.17,.23,1.39,0x5b5751);
  for(const s of sides){opening(f,s*6.04,1.83,.21,1.4,1.38,-s*Math.PI/2);opening(f,1.75+s*3.25,4.92,1.65,1.25,1.38,-s*Math.PI/2);}
  for(const x of [-1.97,5.38])f.box(x,1.57,-4.39,.15,3.07,.16,0x65594f);
}
export const revisedBuildings={kasaren:barracks,remiza:vehicleShelter,sklad:warehouse,chata:chalet,straznica:gatehouse};
