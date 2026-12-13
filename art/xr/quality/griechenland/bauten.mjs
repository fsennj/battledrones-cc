import {gable,gate,shell,opening} from "../tschechien/standort.mjs";
import {building as adriatic} from "../kroatien/zgrade.mjs";
import {site as alpine} from "../slowakei/standort.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],lime=0xe2decc,ochre=0xd5bb91,stone=0xb0aa97,iron=0x43555b,blue=0x466a7f,tile=0xa56449;
function shutters(f,x,y,z,w,h){
  opening(f,x,y,z,w,h);
  for(const s of sides){
    const xx=x+s*w*.79;f.box(xx,y,z-.135,w*.47,h,.083,blue);
    for(let j=0;j<6;j++)f.box(xx,y-h*.39+j*h*.153,z-.182,w*.40,.043,.036,0x638194,.12);
  }
}
function lighthouse(f,stoneGallery){
  shell(f,11.7,6.83,3.67,stone);
  if(stoneGallery){
    f.box(0,3.72,0,11.99,.19,7.07,lime);
    for(const s of sides){
      f.box(s*5.78,3.96,0,.23,.41,6.83,stone);f.box(0,3.96,s*3.36,11.64,.41,.20,stone);
    }
  }else gable(f,0,0,11.7,6.83,3.67,1.21,tile,lime);
  for(const s of sides){
    shutters(f,s*4.29,2.03,-3.47,1.09,1.47);
    for(const z of [-1.71,1.71])opening(f,s*5.92,1.96,z,1.06,1.47,-s*Math.PI/2);
    opening(f,s*3.67,1.91,3.48,1.32,1.42,Math.PI);
  }
  const z=-2.89;
  f.box(0,4.91,z,2.81,9.82,2.78,lime);
  for(const s of sides){
    f.box(s*1.33,5.26,z-1.405,.17,9.05,.11,stone);
    f.box(s*1.33,5.26,z+1.405,.17,9.05,.11,stone);
  }
  gate(f,0,z-1.42,1.16,2.29);
  for(const y of [4.49,7.48])opening(f,0,y,z-1.42,.61,.93);
  f.box(0,9.78,z,3.32,.29,3.32,stone);
  if(stoneGallery)for(const s of sides){
    for(let j=-2;j<=2;j++){
      f.box(j*.59,9.56,z+s*1.46,.19,.28,.35,stone);
      f.box(s*1.46,9.56,z+j*.59,.35,.28,.19,stone);
    }
    for(const j of [-1.60,1.60])f.box(s*1.25,10.55,z+j,.065,.56,.09,0x62796c);
  }
  for(const y of [10.32,10.63]){
    const half=1.57;seam(f,[[-half,y,z-half],[half,y,z-half],[half,y,z+half],[-half,y,z+half],[-half,y,z-half]],.041,iron);
  }
  for(const s of sides)for(const t of [-1.57,0,1.57]){
    f.rod([s*1.57,9.9,z+t],[s*1.57,10.65,z+t],.043,iron);
    if(!t)f.rod([0,9.9,z+s*1.57],[0,10.65,z+s*1.57],.043,iron);
  }
  f.rod([0,9.92,z],[0,10.44,z],1.19,iron);
  f.rod([0,10.44,z],[0,11.71,z],1.08,0x85a6ad);
  for(let j=0;j<10;j++){const a=j*Math.PI/5,x=Math.sin(a)*1.09,zz=z+Math.cos(a)*1.09;f.rod([x,10.42,zz],[x,11.71,zz],.042,iron);}
  f.rod([0,11.73,z],[0,12.42,z],1.32,0x536a6b,.12);
  f.rod([0,12.33,z],[0,12.71,z],.074,iron,.028);
}
function academy(f){
  shell(f,26,10,7.64,ochre);gable(f,0,0,26.1,10.2,7.64,1.89,tile,lime);
  for(let j=-4;j<=4;j++){
    const x=j*2.82;
    if(Math.abs(j)>1)for(const y of [1.95,5.53])shutters(f,x,y,-5.07,1.05,1.68);
    for(const y of [1.95,5.53])opening(f,x,y,5.05,1.20,1.63,Math.PI);
  }
  for(const s of sides)for(const z of [-3.1,.04,3.1])for(const y of [1.95,5.53])opening(f,s*13.06,y,z,1.21,1.68,-s*Math.PI/2);
  f.box(0,3.89,-5.10,26.2,.21,.19,lime);
  gate(f,0,-5.18,2.01,2.92,false,.40);opening(f,0,5.52,-5.14,1.56,1.71);
  for(let i=0;i<4;i++)f.box(0,.07+i*.068,-7.55+i*.31,8.94- i*.10,.14+i*.136,2.90-i*.30,stone);
  for(const x of [-3.54,-1.22,1.22,3.54]){
    f.box(x,.66,-7.53,.72,.19,.72,lime);f.rod([x,.74,-7.53],[x,6.81,-7.53],.29,lime,.225);
    f.box(x,6.90,-7.53,.66,.23,.66,lime);
  }
  f.box(0,7.13,-6.23,8.91,.25,3.40,lime);gable(f,0,-6.16,8.85,3.55,7.26,1.62,tile,lime);
}
function hangar(f){
  const w=29,d=18,h=6.31; shell(f,w,d,h,0xb5bab4);gable(f,0,0,w,d,h,2.92,0x788789,0xa8b4b0);
  for(const s of sides){
    for(let j=0;j<6;j++)opening(f,s*(w/2+.07),4.89,-7.13+j*2.85,2.05,.88,-s*Math.PI/2);
    f.rod([s*w*.5,h,-9.26],[0,h+2.93,-9.26],.085,iron);
    for(let j=1;j<4;j++){
      const x=s*j*w/8,y=h+2.93*(1-j/4);
      f.rod([x,h,-9.26],[x,y,-9.26],.061,iron);
      f.rod([x,h,-9.26],[x-s*w/8,y+.73,-9.26],.059,iron);
    }
  }
  for(let j=0;j<8;j++){
    const x=(j-3.5)*3.32;f.box(x,2.95,-9.11,3.22,5.84,.12,blue);
    for(const y of [3.68,4.55])f.box(x,y,-9.185,2.95,.75,.055,"glass");
    f.box(x+1.52,2.95,-9.19,.076,5.82,.08,iron);
  }
  f.box(0,h,-9.26,w,.16,.19,iron);
  f.box(-6.92,1.65,9.78,8.94,3.3,3.51,lime);f.box(-6.92,3.38,9.79,9.27,.19,3.76,iron);
  for(const x of [-9.97,-7.22,-4.48])opening(f,x,1.73,11.59,1.28,1.24,Math.PI);
}
function boathouse(f){
  shell(f,10.6,13.2,4.46,lime);gable(f,0,0,10.7,13.34,4.46,1.92,tile,lime);
  for(const s of sides){
    const x=s*1.74;f.box(x,1.98,-6.71,3.43,3.84,.12,blue);
    for(let j=0;j<9;j++)f.box(x+(j-4)*.38,2,-6.79,.028,3.76,.03,0x668294);
    f.box(x,3.06,-6.80,2.91,.55,.04,"glass");
    for(const z of [-4.45,-1.46,1.57,4.54])opening(f,s*5.37,2.44,z,1.47,1.19,-s*Math.PI/2);
    f.box(s*1.13,.238,-9.16,.113,.127,5.34,iron,.053);
  }
  f.box(0,.109,-9.16,7.22,.14,5.39,stone,.053);
  f.rod([2.91,0,-7.67],[2.91,4.87,-7.67],.142,blue);
  f.rod([2.91,4.81,-7.67],[.45,4.81,-8.88],.113,blue);
  f.rod([2.91,3.58,-7.67],[.89,4.78,-8.67],.074,blue);
  f.rod([.53,4.78,-8.83],[.53,4.16,-8.83],.027,iron);
}
export function building(f,{id,stoneGallery}){
  switch(id){
    case "lighthouse":return lighthouse(f,stoneGallery);
    case "academy":return academy(f);
    case "hangar":return hangar(f);
    case "boathouse":return boathouse(f);
    case "workshop":return adriatic(f,{id:"radionica"});
    case "barracks":return adriatic(f,{id:"vojarna"});
    case "clinic":return adriatic(f,{id:"ambulanta"});
    case "depot":return alpine(f,{id:"sklad"});
  }
}
