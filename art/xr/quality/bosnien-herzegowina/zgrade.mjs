import {building as coastal} from "../kroatien/zgrade.mjs";
import {site} from "../slowakei/standort.mjs";
import {shell,gate,opening} from "../tschechien/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1];
function hip(f,w,d,y,rise,tile){
  const a=w/2,b=d/2,left=[-a+b,y+rise,0],right=[a-b,y+rise,0];
  for(const s of sides){
    panel(f,[[-a,y,s*b],[a,y,s*b],right,left],tile);
    panel(f,[[s*a,y,-b],[s*a,y,b],s===1?right:left],tile);
    for(const z of [-b,b])seam(f,[[s*a,y,z],s===1?right:left],.091,tile);
  }
  f.rod(left,right,.10,tile);
}
function civic(f,hall){
  const w=hall?23:25,d=hall?12.1:10.7,y=hall?6.46:6.83,paint=hall?0xcab698:0xd7c9a9;
  shell(f,w,d,y,paint);hip(f,w+.68,d+.64,y+.03,hall?2.31:3.0,hall?0x715f56:0x9f6048);
  for(const s of sides){
    for(let i=0;i<(hall?3:4);i++){
      const x=s*(2.80+i*(hall?3.23:2.51));
      for(const yy of hall?[3.27]:[2.0,4.87])opening(f,x,yy,-d*.5-.042,hall?1.62:1.19,hall?2.34:1.53,0,hall);
      opening(f,x,3.25,d*.5+.042,1.32,1.87,Math.PI,hall);
    }
    for(const z of [-d*.27,0,d*.27])opening(f,s*(w*.5+.033),3.14,z,1.37,1.86,-s*Math.PI/2,hall);
    f.box(s*1.83,1.89,-d*.5-1.41,.25,3.07,.25,hall?"stone":"wood");
  }
  gate(f,0,-d*.5-.067,2.42,2.73,false,.45);
  for(let j=0;j<4;j++)f.box(0,.072*(j+1),-d*.5-1.27+j*.26,4.68,.144*(j+1),2.68-j*.52,"stone");
  f.box(0,3.48,-d*.5-.77,4.29,.23,2.03,hall?"stone":0x865c4b,-.073);
  if(!hall)f.box(w*.31,y+2.13,d*.18,.76,1.96,.66,0x92634f);
}
export function building(f,row){
  switch(row.id){
    case "kasarna":case "dom":return civic(f,row.id==="dom");
    case "remiza":return site(f,row);
    case "sklad":{
      site(f,row);
      for(const part of f.parts)part.rotateY(Math.PI/2);
      return;
    }
    case "stanica":return site(f,{id:"chata"});
    case "hangar":{
      coastal(f,row);
      f.box(20.22,1.93,4.02,4.45,3.86,13.08,0xabb0a2);f.box(20.24,4.01,4.02,4.72,.18,13.48,0x65746e,0,0,-.09);
      for(const z of [-.73,2.49,5.71,8.93])opening(f,22.47,2.11,z,1.81,1.22,-Math.PI/2);
      gate(f,20.20,-2.55,2.88,3.04,true);return;
    }
    default:return coastal(f,row);
  }
}
