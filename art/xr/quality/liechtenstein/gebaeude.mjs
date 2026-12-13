import {gable,opening,gate,shell,crossSection} from "../tschechien/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],silver=0x959f9d,steel=0x59666a,glass=0x6b8991,wood=0x987c60,darkWood=0x735e4e,concrete=0xbdb9ae,plaster=0xdfd9c8,slate=0x636b6d,red=0xaf4741;
function placed(f,x,z,angle,fn){
  const first=f.parts.length;fn();
  for(const p of f.parts.slice(first))p.rotateY(angle).translate(x,0,z);
}
function block(f,x,z,w,d,h,ink){
  f.box(x,h/2,z,w,h,d,ink);f.box(x,.18,z,w+.12,.36,d+.12,concrete);
  f.box(x,h+.08,z,w+.34,.19,d+.34,steel);f.box(x,h+.195,z,w+.06,.066,d+.06,slate);
}
function glassWall(f,x,y,z,w,h,bays,rows=1){
  f.box(x,y,z,w,h,.14,steel);
  const dx=w/bays,dy=h/rows;
  for(let i=0;i<bays;i++)for(let j=0;j<rows;j++)f.box(x-w/2+(i+.5)*dx,y-h/2+(j+.5)*dy,z-.092,dx-.105,dy-.10,.058,glass);
}
function entrance(f,x,z,w,h){
  glassWall(f,x,h*.52,z,w,h,2,1);
  for(const s of sides)f.box(x+s*.14,h*.46,z-.16,.038,.28,.046,silver);
}
function fireStation(f){
  block(f,-3.78,0,24.57,15.38,5.81,steel);
  for(let i=0;i<5;i++){
    const x=-13.61+4.92*i;
    glassWall(f,x,2.50,-7.75,4.40,4.76,4,5);
    f.box(x,4.98,-7.79,4.43,.14,.28,silver);
  }
  block(f,12.25,1.31,7.40,12.73,7.97,concrete);
  for(let j=0;j<22;j++)f.box(8.74+j*.335,5.52,-5.11,.078,4.84,.092,wood);
  glassWall(f,12.24,6.12,-5.17,6.55,1.42,5);
  entrance(f,11.44,-5.16,2.34,2.58);f.box(11.49,2.89,-5.90,3.50,.18,1.83,steel);
  for(const s of sides)for(const z of [-2.91,1.02,4.94]){
    const x=s<0?-16.105:15.98;
    placed(f,x,z,-s*Math.PI/2,()=>glassWall(f,0,s<0?4.58:5.91,0,2.93,1.10,3));
  }
}
function tower(f){
  block(f,-.74,0,4.71,6.84,15.15,concrete);
  for(let level=0;level<4;level++){
    const y=1.77+level*3.27;
    f.box(-.75,y,-3.45,2.25,2.16,.09,steel);
    f.box(-.76,y+.01,-3.518,1.91,1.85,.043,0x414a4a);
    f.box(-.75,y-.93,-3.67,2.34,.15,.43,silver);
    const s=level%2===0?1:-1,z0=-s*2.5,z1=s*2.5,x=2.34;
    for(let j=0;j<15;j++){
      const t=j/15;f.box(x,level*3.27+.16+j*.218,z0+(z1-z0)*t,1.29,.121,.378,steel);
      if(j%4===0)f.rod([x+.67,level*3.27+.17+j*.218,z0+(z1-z0)*t],[x+.67,level*3.27+1.20+j*.218,z0+(z1-z0)*t],.040,silver);
    }
    for(const xx of [x-.59,x+.59])f.rod([xx,.07+level*3.27,z0],[xx,3.31+level*3.27,z1],.092,steel);
    f.rod([x+.67,1.17+level*3.27,z0],[x+.67,4.42+level*3.27,z1],.044,silver);
    f.box(x,3.31+level*3.27,z1,1.49,.16,1.22,steel);
  }
  f.box(-.74,15.61,0,5.15,.21,7.28,slate);
}
function valley(f){
  block(f,-2.51,0,10.61,10.38,5.44,darkWood);
  for(let j=0;j<27;j++)f.box(-7.53+j*.389,3.79,-5.23,.078,3.39,.084,wood);
  glassWall(f,-2.48,2.07,-5.32,5.31,3.90,5,4);
  block(f,5.09,2.31,4.42,5.63,5.94,plaster);
  f.box(5.12,4.42,-2.41,5.21,.21,5.20,slate,0,0,.035);
  for(const x of [2.87,7.34])f.box(x,2.12,-4.72,.18,4.23,.18,steel);
  f.box(5.10,.25,-2.27,4.92,.50,4.92,concrete);entrance(f,5.02,-.57,2.15,2.89);
  for(const z of [-3.18,.13,3.44])opening(f,-7.85,3.33,z,2.19,1.19,Math.PI/2);
}
function winter(f){
  const w=9.12,d=10.48;
  shell(f,w,d,2.48,concrete);f.box(0,3.74,0,w,2.61,d,wood);
  for(const s of sides){
    for(let j=0;j<11;j++)f.box(s*w/2,2.64+j*.218,0,.079,.062,d+.11,darkWood);
    for(const z of [-3.24,0,3.24])opening(f,s*(w/2+.043),3.72,z,1.08,1.18,-s*Math.PI/2);
    opening(f,s*2.53,3.83,-d/2-.03,1.12,1.34);
  }
  gable(f,0,0,w,d+.72,5.04,3.09,slate,wood);
  gate(f,-1.43,-d*.5-.04,3.16,2.18);entrance(f,2.13,-d*.5-.08,1.36,2.16);
  f.box(3.17,6.28,1.36,.75,2.90,.79,concrete);
  for(const z of [-3.16,-1.71])f.box(4.91,.42,z,.61,.11,.12,darkWood);
  for(let j=0;j<6;j++)f.box(4.91,1.13,-3.14+j*.29,.086,2.02,.145,[red,slate,wood][j%3],.072,0,-.094);
}
function school(f){
  block(f,-2.69,0,11.97,11.15,5.90,plaster);block(f,5.83,1.03,4.77,9.05,4.18,wood);
  for(const y of [1.67,4.42])glassWall(f,-2.64,y,-5.63,10.40,1.44,7);
  entrance(f,5.9,-3.55,2.31,2.55);
  f.box(5.87,2.83,-4.29,4.76,.16,1.88,steel);
  for(const y of [1.67,4.42])for(const z of [-3.46,0,3.46])opening(f,-8.72,y,z,2.07,1.18,Math.PI/2);
  placed(f,8.26,1.53,-Math.PI/2,()=>gate(f,0,0,2.85,2.77,true));
}
function warehouse(f){
  block(f,0,1.12,20.22,11.98,6.32,0x82928c);
  for(let j=0;j<45;j++)f.box(-9.91+j*.45,3.37,-4.91,.058,5.82,.064,0x9ca79f);
  gate(f,-4.70,-5.00,5.13,4.67,true);
  gate(f,4.87,-5.00,4.42,3.40,true,1.02);
  f.box(4.78,.52,-6.17,6.51,1.04,2.54,concrete);
  for(const x of [2.30,7.32])f.box(x,.79,-7.47,.34,.42,.140,graphite);
  f.box(4.67,5.33,-6.01,8.35,.18,2.83,slate,-.055);
  for(const x of [1.31,8.04])f.rod([x,4.44,-4.94],[x,5.36,-7.31],.089,steel);
  for(const s of sides)for(const z of [-2.31,1.14,4.58])opening(f,s*10.16,4.61,z,2.41,.85,-s*Math.PI/2);
}
const graphite=0x414948;
function meetingHall(f){
  const w=16.85,d=10.15;
  shell(f,w,d,4.97,plaster);gable(f,0,0,w,d,4.97,3.02,slate,plaster);
  entrance(f,.11,-5.15,2.95,2.84);
  for(const s of sides)for(const x of [3.69,6.71])opening(f,s*x,2.41,-5.15,1.51,1.91);
  f.box(0,3.31,-6.01,8.50,.20,2.80,wood,-.08);
  for(const x of [-3.77,3.77])f.box(x,1.58,-7.09,.20,3.16,.20,wood);
  f.box(0,.11,-5.90,8.67,.22,3.01,concrete);
  // A miniature meeting-point sign, set back from the entrance.
  f.box(6.30,1.09,-6.55,.104,2.18,.110,steel);
  f.box(6.30,1.73,-6.54,.96,1.40,.092,silver);
  f.box(6.30,1.73,-6.55,.91,1.34,.097,"white");
  const orange=0xe37c25,z=-6.604;
  const rim = angle => [6.30+.31*Math.cos(angle),1.86+.31*Math.sin(angle),z];
  for(let i=0;i<18;i++)f.rod(rim(.37+i*.31),rim(.37+(i+1)*.31),.031,orange);
  for(const dx of [-.14,0,.14]){
    const head=dx===0?1.99:1.93;
    f.rod([6.30+dx,head-.09,z],[6.30+dx,1.69,z],.048,orange);
    f.rod([6.30+dx,head,z],[6.30+dx,head,z-.018],.049,orange);
  }
  panel(f,[[6.48,1.86,z-.03],[6.64,1.97,z-.03],[6.64,1.75,z-.03]],0x2d5480);
  for(const y of [1.43,1.35])f.box(6.30,y,z-.015,.52,.029,.020,0x286d91);
}
function hangar(f,flat=false){
  const w=17.13,d=19.13,base=5.18;
  block(f,-2.58,0,w,d,flat?6.43:base,flat?0xb3bab6:0x95a2a1);
  if(flat){
    f.box(-2.58,6.72,0,w+.42,.15,d+.42,0xc3c7c0);
    glassWall(f,-2.58,5.70,-9.64,16.6,.64,15);
  }else{
    const arc=Array.from({length:19},(_,j)=>{const x=w*(j/18-.5);return [x,base+2.70*(1-(2*x/w)**2)];});
    crossSection(f,arc,-2.58,0,d,steel);
    for(let j=-3;j<=3;j++)seam(f,arc.map(([x,y])=>[x-2.58,y+.042,j*2.94]),.053,silver);
  }
  for(let j=0;j<6;j++){
    const x=-9.22+j*2.65,z=-9.66-(j%2)*.086;
    f.box(x,2.49,z,2.70,4.92,.14,slate);glassWall(f,x,3.50,z-.092,2.40,1.05,2);
  }
  block(f,8.42,1.63,4.53,14.42,3.53,plaster);entrance(f,8.46,-5.65,1.51,2.45);
  for(const z of [-3.61,.02,3.65,7.28])opening(f,10.72,1.96,z,2.19,1.10,-Math.PI/2);
}
export function building(f,{id,variant}){
  if(variant==="balzers")return hangar(f,true);
  ({depot:fireStation,turm:tower,bergdepot:valley,winterdepot:winter,samariterhaus:school,logistikhalle:warehouse,treffpunkt:meetingHall,rettungshangar:hangar})[id](f);
}
