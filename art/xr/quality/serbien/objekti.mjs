import {gate,gable,opening,shell} from "../tschechien/standort.mjs";
import {building as shared} from "../bosnien-herzegowina/zgrade.mjs";
import {building as hall} from "../kroatien/zgrade.mjs";
import {toolsModel} from "../bosnien-herzegowina/podrska.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],brick=0xa16e57;
function barracks(f){
  shared(f,{id:"kasarna"});
  for(const s of sides){
    const x=s*9.83,z=-5.49;
    f.box(x,3.26,z,4.12,6.52,.88,0xd5c3a4);
    f.box(x,.44,z-.042,4.19,.88,.91,brick);
    f.box(x,6.60,z,4.40,.19,1.13,"cream");gable(f,x,z,4.16,1.26,6.68,1.05,0x976048,0xd5c3a4);
    for(const y of [2.04,4.88])for(const dx of [-.91,.91])opening(f,x+dx,y,z-.484,1.04,1.44);
  }
}
function boathouse(f){
  shell(f,11.6,14.6,4.50,brick);gable(f,0,0,11.6,14.6,4.51,2.34,0x63736d,brick);
  for(const s of sides){
    gate(f,s*2.78,-7.38,4.68,3.49,true,.26);
    for(const z of [-4.6,0,4.6])opening(f,s*5.83,2.64,z,1.72,1.46,-s*Math.PI/2);
  }
  f.box(7.06,1.74,1.34,2.53,3.48,9.55,0xc8b79b);f.box(7.07,3.63,1.34,2.91,.19,9.95,0x6e7874,0,0,-.10);
  gate(f,7.06,-3.51,1.33,2.50);
  for(let i=0;i<13;i++)f.box(.04,.40,-7.44-i*.194,11.96,.120,.182,"wood");
  for(const x of [-5.82,-2.65,2.65,5.82]){
    f.rod([x,.02,-9.81],[x,.61,-9.81],.126,"wood");
    f.rod([x,.56,-9.81],[x,.63,-9.81],.143,"metal");
  }
}
function guardHouse(f){
  const plaster=0xd9d6cd,cap=0x87877c,red=0x824f46,brass=0x9a956d,z0=-5.5,r=4.6;
  shell(f,22,12,6.35,plaster);
  f.box(0,6.45,0,22.5,.28,12.4,cap);
  for(const s of sides){
    for(const z of [-4.4,-2.2,0,2.2,4.4])for(const y of [1.52,4.65])opening(f,s*11.05,y,z,1.08,1.77,-s*Math.PI/2);
    for(const x of [6.55,9.05])for(const y of [1.52,4.65])opening(f,s*x,y,-6.08,1.18,1.77);
  }
  const at=(t,y,rr=r)=>[rr*Math.cos(t),y,z0-rr*Math.sin(t)];
  const arc=Array.from({length:13},(_,i)=>Math.PI*i/12);
  f.slab(arc.map(t=>[r*Math.cos(t),z0-r*Math.sin(t)]),2.94,.29,plaster);
  f.slab(arc.map(t=>[r*Math.cos(t),z0-r*Math.sin(t)]),5.97,.28,cap);
  for(let i=0;i<12;i++){
    const a=arc[i],b=arc[i+1];panel(f,[at(a,3.23),at(b,3.23),at(b,5.96),at(a,5.96)],"glass");
    for(const y of [3.29,4.91,5.90])f.rod(at(a,y,r+.035),at(b,y,r+.035),.045,red);
  }
  for(let i=0;i<13;i++){
    const t=arc[i];f.rod(at(t,3.23,r+.038),at(t,5.96,r+.038),.056,red);
    if(i%2===0)f.rod(at(t,.08),at(t,2.94),.14,plaster);
  }
  gate(f,0,-6.14,1.51,2.52);
  f.box(0,6.98,-3.9,5.42,1.17,3.75,plaster);
  f.box(0,7.61,-3.9,5.61,.18,3.89,cap);
  f.egg(0,7.62,-3.9,4.89,2.16,3.65,0x828972);
  f.rod([0,8.62,-3.9],[0,9.22,-3.9],.065,brass);
}
export function building(f,row){
  if(row.id==="dom")return guardHouse(f);
  if(row.id==="kasarna")return barracks(f);
  if(row.id==="pristan")return boathouse(f);
  if(row.id==="hangar")return hall(f,row);
  shared(f,row);
}
export function equipment(f,row){
  if(row.id!=="ponton")return toolsModel(f,{...row,id:row.id==="svetlo"?"svjetlo":row.id});
  const w=6.52,l=6.66;
  for(const s of sides){
    const x=s*1.62;
    f.hull([[-l*.5,1.38,.67,.22],[-l*.42,1.51,.57,.49],[l*.41,1.51,.57,.49],[l*.5,1.38,.67,.22]],0x57654f,8);
    f.parts.at(-1).translate(x,0,0);
    f.box(x,1.02,0,w*.485,.12,l,0x78816b);
    for(let i=0;i<25;i++)f.box(x,1.092,-l*.47+i*l*.94/24,w*.451,.034,.047,0x636b59);
    for(const z of [-2.55,0,2.55])seam(f,[[s*3.03,1.09,z-.17],[s*3.03,1.18,z-.17],[s*3.03,1.18,z+.17],[s*3.03,1.09,z+.17]],.031,"metal");
  }
}
