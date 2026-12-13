import {CylinderGeometry} from "three";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
const sandstone=0xb2a088,trim=0xc4b398,dark=0x554c42,sides=[-1,1];
function cylinder(f,x,y,z,r1,r0,h,ink,n=16){f.part(new CylinderGeometry(r1,r0,h,n),ink,x,y,z);}
function arch(f,x,y,z,w,h,ink,pointed=true){
  const pts=pointed?[[-.5,0],[-.5,.58],[-.43,.716],[-.28,.832],[0,1],[.28,.832],[.43,.716],[.5,.58],[.5,0]]:
    [[-.5,0],...Array.from({length:13},(_,j)=>[-.5*Math.cos(j*Math.PI/12),.63+.37*Math.sin(j*Math.PI/12)]),[.5,0]];
  panel(f,pts.map(([a,b])=>[x+a*w,y+b*h,z]),ink);
}
export function shirvan(f,{size:[w,l,h]}){
  const e=h*.499,z=-l*.397;f.box(0,e*.5,l*.032,w*.91,e,l*.793,sandstone);
  f.box(0,h*.377,z,w*.566,h*.75,l*.137,sandstone);
  for(const s of sides){f.box(s*w*.250,h*.377,z-l*.070,w*.035,h*.706,.12,trim);
    for(const p of [-.19,.042,.274])f.box(s*w*.458,e*.543,p*l,.093,e*.308,.78,dark);}
  f.box(0,h*.726,z-l*.074,w*.508,.23,.191,trim);
  arch(f,0,.075,z-l*.070,w*.367,h*.601,dark);arch(f,0,.10,z-l*.071,w*.297,h*.49,sandstone);
  arch(f,0,.08,z-l*.072,w*.121,h*.173,0x393b36);
  cylinder(f,0,h*.548,l*.132,w*.324,w*.327,h*.096,sandstone,12);
  cylinder(f,0,h*.746,l*.132,.21,w*.346,h*.304,trim,12);
}
export function gurgan(f,{size:[w,l,h]}){
  const r=Math.min(w,l)*.463,stone=0x9a896c;
  cylinder(f,0,h*.04,0,r,r*1.034,h*.08,stone);cylinder(f,0,h*.465,0,r*.715,r,h*.77,stone,18);
  for(let j=1;j<9;j++){const y=h*(.08+.081*j),rr=r*(1-.285*.081*j/.77);cylinder(f,0,y,0,rr*1.01,rr*1.012,.073,0x938168,18);}
  cylinder(f,0,h*.859,0,r*.841,r*.792,h*.034,0x736958,18);cylinder(f,0,h*.916,0,r*.476,r*.496,h*.103,0x596367,12);
  cylinder(f,0,h*.977,0,.08,r*.55,h*.047,0x655d51,12);
  for(let j=0;j<6;j++){const y=h*(.14+j*.121),a=j*.27;f.box(Math.sin(a)*r*.805,y,-Math.cos(a)*r*(.987-.046*j),.37,.77,.084,dark,0,-a,0);}
  for(let j=0;j<14;j++){const a=j*Math.PI/7;f.rod([Math.sin(a)*r*.80,h*.877,Math.cos(a)*r*.80],[Math.sin(a)*r*.80,h*.903,Math.cos(a)*r*.80],.035,dark);}
}
export function sheki(f,{size:[w,l,h]}){
  const z=-l*.421,stone=0x9b8876,earth=0x818261;
  f.box(0,h*.394,l*.051,w*.665,h*.768,l*.745,stone);
  for(const s of sides){const x=s*w*.325;
    panel(f,[[x,h*.776,z],[s*w*.496,.08,z-.31],[s*w*.495,.08,l*.468],[x,h*.776,l*.469]],earth);
    panel(f,[[x,h*.777,z],[s*w*.493,.08,z-.31],[x,.07,z-.31]],stone);}
  f.box(0,h*.781,l*.032,w*.666,.125,l*.879,earth);
  f.box(0,h*.462,z,w*.671,h*.913,l*.112,stone);
  const face=z-l*.058;
  arch(f,0,.015,face,w*.391,h*.782,0x685a4d,false);
  arch(f,0,.017,face-.017,w*.319,h*.675,0x393734,false);
  f.box(0,h*.258,face-.042,w*.249,h*.50,.044,0x705643);
  for(const s of sides)f.box(s*w*.295,h*.456,face-.015,.195,h*.868,.159,trim);
}
export function bakuStation(f,{size:[w,l,h]}){
  const wall=0xbba98e,e=h*.637;
  f.box(0,e*.482,0,w*.861,e*.96,l*.969,wall);f.box(0,e*.979,0,w*.892,.216,l*.975,trim);
  f.box(0,h*.388,0,w*.953,h*.768,l*.264,wall);
  const start=f.parts.length;for(const s of sides){
    for(let j=-5;j<=5;j++){const x=l*j*.082,front=-s*w*.438;
      if(Math.abs(j)>1){arch(f,x,e*.333,front,l*.056,e*.482,"glass");arch(f,x,.089,front,l*.044,e*.309,dark);}
      const rr=.22;cylinder(f,x,e*1.058,front,rr*.76,rr,e*.142,trim,9);
    }
    arch(f,0,.067,-s*w*.479,l*.134,h*.622,dark);arch(f,0,.073,-s*w*.481,l*.105,h*.541,"glass");
    for(const x of [-l*.109,l*.109]){cylinder(f,x,h*.871,-s*w*.445,.27,.37,h*.223,trim,10);}
  }
  for(const g of f.parts.slice(start))g.rotateY(Math.PI/2);
}
