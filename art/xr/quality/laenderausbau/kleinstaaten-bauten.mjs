import {gable,opening,gate,shell} from "../tschechien/standort.mjs";
import {building as rescue} from "../liechtenstein/gebaeude.mjs";
import {building as coast} from "../griechenland/bauten.mjs";
import {building as adriatic} from "../kroatien/zgrade.mjs";

const slate=0x515b60, pale=0xd9cab2, tuff=0xb39c78, timber=0x695344;
const sides=[-1,1];
function fishingCabin(f,boat){
  const w=7.5,d=11.9,eave=3.65,ink=boat?0x827f73:0x9d4034,base=boat?.15:1.16;
  for(const s of sides)for(const z of [-5.3,-2.65,0,2.65,5.3])f.box(s*3.18,base*.5,z,.33,base,.36,timber);
  f.box(0,base-.04,0,w+.23,.27,d+.22,timber);
  f.box(0,base+eave*.5,0,w,eave,d,ink);
  gable(f,0,0,w,d,base+eave,boat?2.9:2,boat?0x797970:slate,ink);
  if(boat){
    for(const side of sides){
      for(let j=0;j<32;j++){
        const z=d*((j+.5)/32-.5);
        f.box(side*(w*.5+.015),base+eave*.5,z,.046,eave,.33,j%3===0?0x908d82:ink);
      }
      for(const z of [-4.7,-2.35,0,2.35,4.7])f.rod([side*(w*.5+.63),base,z-.42],[side*(w*.5+.04),base+eave-.18,z+.42],.105,timber);
      for(const x of [.24,.68,1.13,1.60,2.06,2.53,3.00,3.47]){
        const height=2.88*(1-x/(w*.5));
        f.box(side*x,base+eave+height*.5,-d*.5-.037,.39,height,.064,0x969488);
      }
      f.box(side*1.67,base+1.52,-d*.5-.096,3.29,3.04,.13,0x817f73);
      for(let j=0;j<11;j++)f.box(side*(.14+j*.30),base+1.52,-d*.5-.173,.025,3.02,.019,0x67675f);
    }
    return;
  }
  for(const s of sides){
    for(let i=0;i<12;i++)f.box(s*(w/2+.014),base+.2+i*.294,0,.048,.043,d,ink===timber?slate:timber);
    for(const z of [-3.9,0,3.9])opening(f,s*(w/2+.056),base+2,z,1.18,1.36,-s*Math.PI/2);
    f.box(s*(w/2-.08),base+eave/2,-d/2,.15,eave,.16,pale);
  }
  gate(f,0,-d/2,boat?5.25:1.22,boat?3.07:2.27,false,base);
  if(!boat)for(const s of sides)opening(f,s*2.18,base+2.1,-d/2,1,1.2);
}
function turfFarm(f){
  for(let i=-1;i<=1;i++){
    const x=i*4.2,z=Math.abs(i)*.55,w=4.11,d=8.4;
    f.box(x,1,z,w,2,d,0x655443);
    gable(f,x,z,w,d,2.03,1.9,0x66704b,0x514b40);
    for(let j=-6;j<=6;j++)f.box(x+j*.291,1,z-d/2-.044,.045,1.96,.054,0x392f28);
    opening(f,x,2.34,z-d/2-.043,.63,.69);
    if(i===0)gate(f,x,z-d/2-.074,1.01,1.95);
    else opening(f,x,1.09,z-d/2-.084,.99,1.03);
    for(const s of sides)f.box(x+s*w*.48,.58,z,.40,1.16,d,0x686347);
  }
}
function stoneTower(f){
  shell(f,8,8.5,14.8,tuff);
  for(let j=0;j<5;j++)for(const s of sides){
    f.box(-3.45+j*1.725,15.43,s*4.12,.86,1.2,.51,tuff);
    f.box(s*3.85,15.43,-3.27+j*1.63,.52,1.2,.80,tuff);
  }
  for(const y of [4.8,9.1,12.55])for(const s of sides){
    opening(f,s*1.42,y,-4.29,.42,1.06,0,true);
    opening(f,s*4.04,y,.37,.41,1.08,-s*Math.PI/2,true);
  }
  for(let i=0;i<12;i++)for(const s of sides)f.box(s*3.77,.69+i*1.14,-4.29,.56,.39,.18,0xc4b396);
  gate(f,0,-4.28,1.67,2.42);
}
function chapel(f){
  shell(f,6.05,12.1,3.7,0x9d927e);gable(f,0,0,6.05,12.1,3.7,1.91,slate,0xa19580);
  gate(f,-.62,-6.08,1.32,2.38);
  for(const s of sides)for(const z of [-3.95,-.4,3.69])opening(f,s*3.07,2.02,z,.69,1.32,-s*Math.PI/2,true);
  const x=3.75,z=-2.84;
  f.box(x,4.62,z,2.64,9.24,2.68,tuff);
  for(const y of [5.21,7.53])for(const dx of [-.51,.51])opening(f,x+dx,y,z-1.35,.58,1.01,0,true);
  for(const h of [4.33,6.62,9.12])f.box(x,h,z,2.83,.19,2.87,pale);
  f.rod([x,9.24,z],[x,11.39,z],1.98,slate,.06);
}
function historicHall(f,row){
  const arcade=row.id==="arcade", railway=row.country==="SM";
  const w=railway?15:22,d=railway?7.5:9.8,y=arcade?5.7:7.3,wall=row.country==="MC"?0xd8c7ac:0xd5bc98;
  shell(f,w,d,y,wall);gable(f,0,0,w,d,y,1.72,0x9b6249,wall);
  if(railway)f.box(0,.17,-d*.5-.98,w+1.05,.34,2.65,tuff);
  for(const s of sides)for(const z of [-d*.27,d*.26])opening(f,s*(w/2+.05),y*.54,z,1.17,2.2,-s*Math.PI/2,true);
  for(let j=-3;j<=3;j++){
    const x=j*w*.136;
    if(j===0)gate(f,x,-d/2-.05,1.85,y*.47,false,railway?.33:0);
    else opening(f,x,y*.30,-d/2-.05,1.3,1.8,0,true);
    opening(f,x,y*.73,-d/2-.075,1.17,1.52,0,true);
    opening(f,x,y*.54,d/2+.05,1.24,1.92,Math.PI,true);
  }
  if(arcade){
    f.box(0,y*.61,-d/2-1.15,w+.28,.23,2.62,pale);
    for(let j=-3;j<=3;j++)f.rod([j*w*.149,0,-d/2-2.28],[j*w*.149,y*.61,-d/2-2.28],.24,tuff,.21);
  }else if(!railway){
    f.box(0,y*.50,-d/2-.57,5.6,y,1.22,wall);gate(f,0,-d/2-1.23,2.2,3.52);
    opening(f,0,y*.73,-d/2-1.23,1.82,2.18,0,true);gable(f,0,-d/2-.6,5.8,1.65,y,1.58,0xa0664e,pale);
  }
}
function shelter(f){
  for(const s of sides)for(const z of [-3.5,0,3.5])f.box(s*1.54,1.31,z,.18,2.62,.22,timber);
  f.box(0,.08,0,3.9,.16,8,tuff);gable(f,0,0,3.8,8.0,2.61,1.06,0xaa6951,pale);
  f.box(1.33,.66,0,.48,.14,6.6,timber);
}
export function building(f,row){
  switch(row.id){
    case "naust":case "rorbu":return fishingCabin(f,row.id==="naust");
    case "turf":return turfFarm(f);
    case "chapel":return chapel(f);
    case "tower":return stoneTower(f);
    case "pavilion":case "arcade":case "museum":return historicHall(f,row);
    case "shelter":return shelter(f);
    case "depot":return row.country==="AD"?rescue(f,{id:"bergdepot"}):adriatic(f,{id:"radionica"});
    case "station":return row.country==="SM"?historicHall(f,row):rescue(f,{id:"depot"});
    default:return coast(f,row);
  }
}
