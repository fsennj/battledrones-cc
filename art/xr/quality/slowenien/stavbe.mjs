import {shell,opening,gate,gable,crossSection} from "../tschechien/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const limestone=0xc2baa7,render=0xdcd4bb,tile=0x986247,wood=0x76614a,pine=0x998065,slate=0x575e5a,sides=[-1,1];
function place(f,x,z,angle,build){
  const start=f.parts.length;build();
  for(const p of f.parts.slice(start))p.rotateY(angle).translate(x,0,z);
}
function wing(f,w,d,h,rise,stone=render){
  shell(f,w,d,h,stone);gable(f,0,0,w,d,h,rise,tile,stone);
}
function courtyard(f){
  // The front range has a true gap under a shared eave.
  for(const s of sides){
    place(f,s*8.23,-5.72,Math.PI/2,()=>wing(f,6.63,13.38,7.23,2.05));
    place(f,s*12.20,3.38,0,()=>wing(f,5.40,11.62,6.48,1.89,limestone));
    for(let i=0;i<5;i++)for(const y of [1.89,5.12])opening(f,s*(3.06+i*2.54),y,-9.07,1.09,1.54);
    for(const z of [-.41,3.40,7.21])for(const y of [1.67,4.66]){
      opening(f,s*14.94,y,z,1.04,1.23,-s*Math.PI/2);
      opening(f,s*9.47,y,z,.93,1.18,s*Math.PI/2);
    }
    f.box(s*8.23,3.62,-9.12,13.37,.16,.26,limestone);
    f.box(s*9.36,8.79,-4.99,.75,2.60,.80,limestone);
  }
  f.box(0,5.81,-5.72,3.31,3.05,6.61,render);
  gable(f,0,-5.72,3.77,7.07,7.30,3.30,tile,render);
  opening(f,0,5.91,-9.07,1.09,1.50,0,true);
  crossSection(f,[[-1.64,4.33],[1.64,4.33],[1.64,2.95],[1.33,3.35],[.90,3.65],[.48,3.81],[0,3.88],[-.48,3.81],[-.90,3.65],[-1.33,3.35],[-1.64,2.95]],0,-5.72,6.66,limestone);
}
function hayrack(f){
  const w=8.0,d=16.72,eave=5.19,peak=8.01;
  for(const z of [-8,-4,0,4,8]){
    for(const s of sides){
      const x=s*w/2;
      f.box(x,.23,z,.64,.46,.65,limestone);f.box(x,2.79,z,.30,4.98,.33,wood);
      f.rod([x,4.02,z],[x-s*1.10,5.10,z],.118,wood);
      for(const t of sides)if(Math.abs(z+t*1.15)<=8.1)f.rod([x,3.82,z],[x,5.09,z+t*1.15],.122,wood);
      f.rod([x,5.09,z],[0,peak,z],.136,wood);
    }
    f.box(0,5.07,z,w+.39,.24,.26,wood);
  }
  for(const s of sides){
    for(let i=0;i<10;i++)f.box(s*4,1.05+i*.378,0,.122,.097,d,pine);
    f.box(s*2.14,(peak+eave)/2,0,5.30,.145,17.64,slate,0,0,-s*.612);
    for(let j=0;j<9;j++)f.box(s*2.14,(peak+eave)/2+.095,-8.28+j*2.07,5.30,.048,.043,0x727671,0,0,-s*.612);
  }
  f.box(0,4.85,0,7.93,.15,d,wood);
  for(const end of sides)for(let j=-7;j<=7;j++){
    const x=j*.47,h=2.50*(1-Math.abs(x)/4);
    f.box(x,5.17+h/2,end*8.07,.21,h,.11,pine);
  }
}
function alpine(f){
  const w=8.93,d=10.88,base=2.41,eave=5.52;
  shell(f,w,d,base,limestone);f.box(0,(base+eave)/2,0,w,eave-base,d,wood);
  for(const s of sides){
    for(let i=0;i<13;i++)f.box(s*w/2,base+.11+i*.24,0,.073,.054,d+.16,pine);
    for(const z of [-3.22,.02,3.33])for(const y of [1.45,4.06])opening(f,s*(w/2+.05),y,z,1.16,1.21,-s*Math.PI/2);
    opening(f,s*2.58,4.09,-d/2-.03,1.18,1.34);
    opening(f,s*2.63,1.46,-d/2-.03,.93,1.06);
  }
  gable(f,0,0,w,d,eave,2.53,slate,wood);gate(f,0,-d/2-.04,1.25,2.07);
  f.box(0,2.81,-5.99,8.57,.19,1.46,wood);
  for(let j=0;j<19;j++)f.box((j-9)*.43,3.32,-6.69,.20,.94,.09,pine);
  f.box(0,3.83,-6.69,8.52,.12,.16,wood);
  for(const x of [-3.72,-1.16,1.16,3.72])f.rod([x,1.78,-5.47],[x,2.76,-6.58],.11,wood);
}
function hangar(f){
  const w=24.1,d=24.01,eave=6.34;
  shell(f,w,d,eave,0x9da9a7);
  const arc=Array.from({length:21},(_,j)=>{const x=w*(j/20-.5);return [x,eave+3.89*(1-(x/(w/2))**2)];});
  crossSection(f,arc,0,0,d,0x72807e);
  for(let j=-4;j<=4;j++)seam(f,arc.map(([x,y])=>[x,y+.048,j*2.89]),.075,slate);
  for(let j=0;j<7;j++){
    const x=(j-3)*3.27;
    f.box(x,3.13,-12.08,3.24,6.05,.13,0x717f7a);
    f.box(x,4.49,-12.18,3.04,1.07,.061,"glass");
    f.box(x,4.49,-12.24,.063,1.07,.042,slate);
  }
  place(f,14.72,1.49,0,()=>wing(f,5.16,17.59,3.42,.84,render));
  for(const z of [-4.56,-.26,4.04,8.32])opening(f,17.32,2.11,z,2.27,1.08,-Math.PI/2);
}
function fireStation(f){
  shell(f,17.4,14.7,5.46,render);f.box(0,5.61,0,17.80,.22,15.10,slate);
  for(const x of [-5.62,0,5.62])gate(f,x,-7.40,4.64,4.43,true);
  for(const z of [-4.43,0,4.43])opening(f,-8.76,3.54,z,2.44,1.06,Math.PI/2);
  place(f,11.16,3.94,0,()=>wing(f,4.76,6.63,10.39,1.32,limestone));
  for(const y of [3.75,6.13,8.47])for(const x of [10.35,11.97])opening(f,x,y,.58,.64,1.31);
  for(const s of sides)for(let j=0;j<4;j++)f.box(11.16+s*2.39,9.38+j*.24,3.93,.10,.092,4.07,slate);
}
function workshop(f){
  const w=18.27,d=14.21;
  shell(f,w,d,4.44,limestone);
  for(const x of [-w*.25,w*.25]){
    crossSection(f,[[-w*.25,4.43],[-w*.25,4.65],[w*.20,6.87],[w*.25,6.87],[w*.25,4.43]],x,0,d,render);
    f.box(x-.20,5.77,0,8.95,.16,d+.43,slate,0,0,.264);
    f.box(x+w*.215,6.94,0,.91,.13,d+.43,slate);
    for(let j=-2;j<=2;j++)opening(f,x+w*.25+.025,5.75,j*2.69,2.31,1.18,-Math.PI/2);
    gate(f,x,-d*.5-.065,6.15,3.74,true);
  }
}
function boathouse(f){
  const w=12.12,d=15.10,eave=4.91;
  for(const s of sides){
    f.box(s*w*.49,eave/2,1.81,.41,eave,d,limestone);
    for(let j=0;j<4;j++)opening(f,s*w*.509,3.25,-3.69+j*3.54,1.56,1.17,-s*Math.PI/2,true);
  }
  f.box(0,eave/2,9.34,w,eave,.32,limestone);
  gable(f,0,1.81,w,d,eave,2.14,tile,render);
  for(const z of [-5.79,-.83,4.13,8.98]){
    f.box(0,eave-.27,z,w,.20,.23,wood);
    for(const s of sides)f.rod([s*w*.48,3.35,z],[s*w*.31,eave-.25,z],.105,wood);
  }
  f.box(0,.35,-1.34,7.27,.24,18.87,"stone",-.043);
  for(const s of sides)f.box(s*2.23,.51,-1.34,.13,.17,18.87,"metal",-.043);
}
function sentry(f){
  shell(f,8.97,5.21,3.12,render);
  for(const s of sides){opening(f,s*2.84,1.62,-2.65,1.20,1.19);opening(f,s*4.52,1.73,0,.94,1.07,-s*Math.PI/2);}
  gate(f,0,-2.64,1.23,2.42);f.box(0,.16,-3.59,8.89,.32,2.11,limestone);
  for(const x of [-3.90,0,3.90])f.box(x,1.61,-4.45,.27,2.96,.30,limestone);
  const a=[-4.74,3.19,-4.78],b=[4.74,3.19,-4.78],c=[4.74,3.19,2.93],d=[-4.74,3.19,2.93],e=[-1.84,5.59,-.92],g=[1.84,5.59,-.92];
  for(const face of [[a,b,g,e],[b,c,g],[c,d,e,g],[d,a,e]])panel(f,face,tile);
  seam(f,[e,g],.090,tile);
}
export function building(f,{id}){
  ({kasarna:courtyard,kozolec:hayrack,koca:alpine,hangar,gasilski:fireStation,delavnica:workshop,colnarna:boathouse,strasnica:sentry})[id](f);
}
