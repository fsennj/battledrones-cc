import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {sides,glass,dark,light,metal,wheels,tint} from "./europa-klein45-form.mjs";
import {transitBus} from "./europa-klein45-bergbetrieb.mjs";
import {bridge,hull,mast,rails} from "../kroatien/jadran.mjs";
const white=0xe4e4d8,blue=0x2b557e,gold=0xe1ae38;

function gozoFerry(f){
  // Two comparable bows, wheelhouses and masts. Both ends load vehicles.
  const half=[[0,9],[21,9],[31,8.48],[37.7,6.8],[40.5,4.85],[42.7,.31]];
  const stations=[...half.slice(1).reverse().map(([z,b])=>[-z,b]),...half];
  for(const s of sides){
    for(let i=1;i<stations.length;i++){
      const [a,wa]=stations[i-1],[b,wb]=stations[i];
      const pt=(z,w,y)=>[s*w*(.73+.27*Math.min(1,y/4.73)),y,z];
      for(const [lo,hi,ink] of [[0,.68,0x725344],[.68,2.03,blue],[2.03,6.25,white],[6.25,6.82,gold],[6.82,7.43,blue],[7.43,7.77,white]]){
        panel(f,[pt(a,wa,lo),pt(b,wb,lo),pt(b,wb,hi),pt(a,wa,hi)],ink);
      }
      if(s===1)for(const [y,scale,colour] of [[7.77,1,white],[0,.73,dark]]){
        panel(f,[[-wa*scale,y,a],[wa*scale,y,a],[wb*scale,y,b],[-wb*scale,y,b]],colour);
      }
    }
    f.box(0,3.9,s*42.68,.44,7.6,.044,white);
    rails(f,stations.map(([z,b])=>[s*b,7.77,z]),.70,.053);
    f.box(s*8.4,9.57,0,.20,3.65,12.0,white);
    for(let j=0;j<17;j++)f.box(s*8.62,9.56,-27.1+j*3.38,.17,3.62,.23,white);
    f.box(s*8.59,9.04,0,.067,.11,53.9,metal);
    f.box(s*8.08,11.43,0,1.25,.33,55.1,white);
    f.box(s*5.42,9.51,0,.25,3.53,50.32,white);
    for(let j=0;j<13;j++)f.box(s*5.565,9.72,-22.3+j*3.76,.065,1.53,2.63,glass);
    f.box(s*5.89,12.22,-s*14.3,2.14,1.53,5.23,0xcf6b44);
    const x=s*6.22;f.hull([[-3.9,.86,12.0,2.75],[-2.55,1.15,13.45,4.2],[1.98,1.15,13.43,4.19],[3.56,.88,11.90,2.68]],white,4);
    f.parts.at(-1).translate(x,0,0);
    f.box(x,16.63,-.26,1.76,.31,4.7,gold);f.box(x,16.93,-.26,1.71,.33,4.54,blue);
  }
  for(const s of sides){
    const z=s*24.5;
    f.box(0,9.59,z,12.94,3.66,7.60,white);
    f.box(0,11.65,z,16.80,.35,8.66,white);
    f.box(0,12.99,z,11.32,2.49,6.78,white);
    f.box(0,13.28,z+s*3.42,10.56,1.54,.09,glass);
    for(let j=-3;j<=3;j++)f.box(j*1.40,13.28,z+s*3.49,.105,1.59,.10,white);
    for(const e of sides)f.box(e*5.69,13.27,z,.071,1.50,5.49,glass);
    f.box(0,14.30,z,12.23,.27,7.32,white);
    f.rod([0,14.34,z],[0,21.30,z-s*.55],.175,white,.092);
    for(let j=1;j<3;j++)f.rod([-1.32,14.99+j*1.65,z],[1.35,14.99+j*1.65,z],.084,white);
    for(const e of sides)f.rod([e*1.70,14.41,z+s*.74],[0,18.51,z-s*.37],.090,white);
  }
}

function heritageBus(f){
  const yellow=0xe9a630,orange=0xb95135,roof=0xd3e0d7;
  for(const z of [-2.43,2.27])wheels(f,1.018,.48,z,.48,.24);
  f.box(0,.87,0,2.17,.44,8.11,yellow);
  f.box(0,1.46,.11,2.18,.85,7.91,yellow);
  const perimeter=[[0,-4.22],[.73,-4.18],[1.02,-3.96],[1.10,-3.68],[1.10,3.57],[1.01,3.94],[.73,4.12],[-.73,4.12],[-1.01,3.94],[-1.10,3.57],[-1.10,-3.68],[-1.02,-3.96],[-.73,-4.18]];
  f.slab(perimeter,1.76,.14,orange);f.slab(perimeter,2.71,.14,roof);
  for(let i=0;i<perimeter.length;i++){
    const j=(i+1)%perimeter.length,[x,z]=perimeter[i],[u,v]=perimeter[j];
    if(Math.abs(z-v)>3)continue;
    panel(f,[[x,1.92,z],[u,1.92,v],[u*.98,2.72,v*.98],[x*.98,2.72,z*.98]],glass);
    f.rod([x,1.91,z],[x*.98,2.72,z*.98],.031,metal);
  }
  for(const s of sides)for(let j=0;j<8;j++){
    const z=-3.45+j*.88;
    f.box(s*1.095,2.32,z,.055,.76,.805,glass);f.box(s*1.12,2.32,z+.422,.053,.82,.059,roof);
  }
  f.hull([[-4.15,.18,2.72,.052],[-3.94,.94,2.73,.12],[-3.56,1.10,2.74,.21],[3.48,1.10,2.74,.21],[3.94,.94,2.73,.12],[4.08,.35,2.72,.065]],roof,18);
  f.box(0,1.22,-4.18,.85,1.04,.14,metal);f.box(0,1.23,-4.26,.73,.86,.035,dark);
  for(let i=0;i<7;i++)f.box(0,.92+i*.103,-4.29,.69,.031,.033,light);
  for(const s of sides){
    f.egg(s*.79,1.10,-3.99,.53,.44,.29,yellow);
    for(const off of [-.118,.118])f.rod([s*.79+off,1.12,-4.113],[s*.79+off,1.12,-4.18],.094,light);
  }
  f.box(0,.66,-4.17,1.93,.12,.14,metal);
}
function tallinja(f){
  transitBus(f,{id:"tallinja"});
  tint(f,[0xeab630],white);const lime=0x86ad52;
  for(const s of sides){
    f.box(s*1.244,.85,-.25,.049,.50,10.58,lime);
    f.box(s*1.20,2.65,0,.10,.14,11.68,lime);
  }
  f.box(0,.70,-5.91,2.30,.33,.085,lime);
  for(const x of [-.57,.57])f.box(x,2.97,.61,.83,.35,4.13,0xc8cbbd);
}
function patrolHull(f,row){
  const [beam,length]=row.size,small=row.id==="p51",deck=small?2.04:3.45;
  const rings=hull(f,beam,length,deck),houseZ=(small?-.095:-.055)*length,baseY=deck*1.02;
  tint(f,[0x738385],0x969e9f);
  for(const s of sides)rails(f,rings.map(r=>r[s<0?0:1]),small?.66:.82,small?.040:.054);
  f.box(0,baseY+(small?.64:.87),houseZ,beam*.66,small?1.47:1.98,length*(small?.34:.255),0xa5aaaa);
  const roof=baseY+(small?1.30:1.78);
  bridge(f,0,roof,houseZ-length*.022,beam*(small?.70:.80),length*(small?.245:.164),small?1.30:2.03);
  const z=houseZ+length*(small?.103:.055),mastBase=roof+(small?1.21:1.88);
  mast(f,0,mastBase,z,small?6.53:6.28);
  if(small){
    for(let j=0;j<2;j++){
      const from=rings[3+j],to=rings[4+j],fraction=j===0?.57:0;
      const lerp=(a,b)=>a.map((v,i)=>v+(b[i]-v)*fraction);
      for(const s of sides){
        const top=s===1?1:0,lower=s===1?2:5;
        const offset=v=>[v[0]+s*.021,v[1],v[2]];
        panel(f,[lerp(from[top],to[top]),to[top],to[lower],lerp(from[lower],to[lower])].map(offset),0x384044);
      }
    }
  }else{
    for(const s of sides){
      const x=s*beam*.27;f.box(x,roof+.42,length*.052,.73,1.22,1.99,metal);
      for(let j=0;j<8;j++)f.rod([s*beam*.424,deck*.93,length*(.16+j*.044)],[s*beam*.424,deck*1.25,length*(.16+j*.044)],.058,light);
    }
  }
  for(const s of sides)f.rod([s*beam*.335,baseY+.71,houseZ],[s*beam*.347,baseY+.71,houseZ],small?.178:.249,orangeRescue);
}
const orangeRescue=0xbd573c;
export const malteseTransport={"ta-pinu":gozoFerry,xarabank:heritageBus,tallinja,p51:patrolHull,p61:patrolHull};

