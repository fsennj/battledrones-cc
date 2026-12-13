import {TorusGeometry} from "three";
import {gable,gate,shell,opening} from "../tschechien/standort.mjs";
import {building as adriatic} from "../kroatien/zgrade.mjs";
import {toolsModel,parade,person as specialist} from "../bosnien-herzegowina/podrska.mjs";
import {person as sailor} from "../serbien/ljudi.mjs";
import {person as diver} from "../slowenien/figure.mjs";
import {person as field} from "../slowakei/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],stone=0xc5bcaa,iron=0x526160,brick=0xad7052,orange=0xc86936;
function workshop(f){
  shell(f,21,13.2,5.63,stone);gable(f,0,0,21,13.2,5.63,2.72,0x707d7b,stone);
  for(const s of sides){
    for(let j=-3;j<=3;j++){
      const x=j*2.93;
      if(s>0||Math.abs(j)>1)opening(f,x,3.05,s*6.67,1.48,2.85,s<0?0:Math.PI,true);
      f.box(x+1.41,2.76,s*6.68,.32,5.55,.30,0xc2a389);
    }
    for(const z of [-4.52,-1.51,1.51,4.52])opening(f,s*10.59,3.04,z,1.55,2.89,-s*Math.PI/2,true);
  }
  gate(f,0,-6.72,6.19,4.27,true);
  for(const s of sides){
    f.rod([s*10.56,5.71,-6.85],[0,8.39,-6.85],.112,iron);
    f.rod([s*5.24,5.72,-6.85],[s*2.63,7.72,-6.85],.075,iron);
  }
  f.box(0,5.70,-6.87,21.25,.20,.21,iron);
}
function rescue(f){
  shell(f,8,6.7,3.21,stone);gable(f,0,0,8.1,6.8,3.21,1.64,brick,stone);
  gate(f,-1.3,-3.42,1.32,2.29);opening(f,1.67,1.79,-3.43,1.45,1.29);
  for(const z of [-1.71,1.71])opening(f,-4.09,1.72,z,1.35,1.27,Math.PI/2);
  f.box(5.58,1.18,.38,3.09,2.36,5.95,0xa39a81);
  f.box(5.58,2.51,.37,3.35,.20,6.24,iron,0,0,-.12);
  gate(f,5.57,-2.64,2.47,1.99,true);
  for(const x of [-3.2,.84])f.rod([x,0,-4.74],[x,2.22,-4.74],.069,iron);
  f.rod([-3.24,2.15,-4.74],[.89,2.15,-4.74],.047,iron);
  for(let j=0;j<5;j++)f.part(new TorusGeometry(.39,.035,6,24).scale(.46,1.44,1),0xab9464,-2.7+j*.63,1.63,-4.74);
}
export function building(f,row){
  if(row.id==="hangar"){
    const wall=0x69705a,gateGreen=0x5d6550;
    shell(f,27,21,6.4,wall);gable(f,0,0,27,21,6.4,2.0,0x656d59,wall);
    for(let j=0;j<6;j++){
      const x=(j-2.5)*4.18;f.box(x,2.92,-10.68,4.14,5.85,.13,gateGreen);
      for(let n=0;n<5;n++)f.box(x+(n-2)*.78,2.94,-10.76,.043,5.76,.038,0x555e4c);
    }
    f.box(0,5.94,-10.78,25.5,.19,.23,0x4e574b);
    return;
  }
  if(row.id==="arsenal")return workshop(f);
  if(row.id==="spasilacka")return rescue(f);
  adriatic(f,{...row,id:({kasarna:"vojarna",komanda:"luka"})[row.id]??row.id});
}
export function person(f,{id}){
  if(id==="ronilac")return diver(f,{id:"potapljac"});
  if(id==="mornar")return sailor(f,{id});
  if(id==="garda"){
    parade(f,false,0xb8372f,0x34588a,0x34393b);
    for(const s of sides)for(let j=0;j<4;j++){
      const y=1.16+j*.047;
      seam(f,[[s*.018,y-.019,-.16],[s*.077,y,-.15],[s*.123,y+.011,-.138]],.007,0xbba069);
    }
  }else if(id==="pilot")specialist(f,{id});
  else field(f,{id:({pjesadija:"strelec",mehanicar:"mechanik",sanitet:"zdravotnik"})[id]});
  f.box(.26,1.30,-.008,.025,.061,.084,0xc4a263);
  f.box(.275,1.30,-.008,.008,.045,.068,0x9e413b);
}
function raft(f){
  const ring=Array.from({length:9},(_,i)=>[1.16*Math.cos(i*Math.PI/4),.36,1.30*Math.sin(i*Math.PI/4)]);
  f.slab(ring.slice(0,8).map(([x,,z])=>[x,z]),.12,.14,0x63594b);
  for(let j=1;j<ring.length;j++){
    const a=ring[j-1],b=ring[j];
    for(const dy of [0,.25])f.rod([a[0],a[1]+dy,a[2]],[b[0],b[1]+dy,b[2]],.184,"rubber");
    const apex=[0,1.53,0],pa=[a[0],.68,a[2]],pb=[b[0],.68,b[2]];
    if(j!==6&&j!==7)panel(f,[pa,pb,apex],j%2?orange:0xd97a40);
    f.rod(pa,apex,.023,iron);
  }
}
function lifebelt(f){
  f.box(0,.046,0,.78,.093,.43,iron);
  for(const x of [-.24,.24])f.rod([x,.063,.06],[x,1.08,.06],.035,iron);
  f.part(new TorusGeometry(.31,.084,9,32),orange,0,.89,-.04);
  for(let i=0;i<4;i++){
    f.part(new TorusGeometry(.31,.087,9,6,.41),0xe5dfce,0,.89,-.04,0,0,i*Math.PI/2+.10);
  }
  const loop=Array.from({length:33},(_,i)=>{const a=i*Math.PI/16,r=.385+.027*Math.sin(2*a)**2;return [r*Math.cos(a),.89+r*Math.sin(a),-.041]});
  seam(f,loop,.012,"canvas");
}
function bridgeSpan(f){
  f.box(0,.36,0,4.12,.22,6.1,iron);
  for(let j=0;j<26;j++)f.box(0,.507,-2.92+j*.23,3.98,.09,.214,"wood");
  for(const s of sides){
    const x=s*2.08;
    for(const y of [.44,1.65])f.box(x,y,0,.15,.14,6.1,iron);
    for(let j=0;j<4;j++){const z=-3.01+j*1.50;
      f.rod([x,.48,z],[x,1.62,z+1.50],.073,iron);f.rod([x,1.62,z],[x,.48,z+1.50],.073,iron);
      f.box(x,1.03,z,.13,1.33,.13,iron);}
    f.box(x,1.03,3.01,.13,1.33,.13,iron);
  }
}
export function equipment(f,row){
  if(row.id==="bejli")return bridgeSpan(f);
  if(row.id==="splav")return raft(f);
  if(row.id==="kolut")return lifebelt(f);
  toolsModel(f,row);
}
