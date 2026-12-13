import {gable,opening} from "../tschechien/standort.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],grey=0xa19785,wood=0x877b65,trim=0xe1cbb4;

function hippedRoof(f,w,l,e,h,ridge,c){
  const p=[[-w/2,e,-l/2],[w/2,e,-l/2],[w/2,e,l/2],[-w/2,e,l/2]],a=[0,h,-l*ridge/2],b=[0,h,l*ridge/2];
  for(const q of [[p[0],p[1],a],[p[1],p[2],b,a],[p[2],p[3],b],[p[3],p[0],a,b]])panel(f,q,c);
  f.box(0,e,0,w,.11,l,c);
}
export function margaret(f,{size:[w,,h]}){
  const n=48,r=w/2,roof=0x955b4c;
  // A broad flat return closes the rear where the tower meets the gate complex.
  const p=(i,y,radius)=>[Math.sin(i*Math.PI*1.5/n+Math.PI*.25)*radius,y,Math.cos(i*Math.PI*1.5/n+Math.PI*.25)*radius];
  for(const [y0,y1,r0,r1,ink] of [[0,h*.055,r*.974,r*.98,grey],[h*.055,h*.809,r*.98,r*.996,0xa79f90],[h*.809,h*.830,r*.996,r,0x928977],[h*.830,h*.854,r,r*.984,0x948570],[h*.854,h,r*.984,r*.762,roof]]){
    for(let i=1;i<=n;i++)panel(f,[p(i-1,y0,r0),p(i,y0,r0),p(i,y1,r1),p(i-1,y1,r1)],ink);
    panel(f,[p(n,y0,r0),p(0,y0,r0),p(0,y1,r1),p(n,y1,r1)],ink);
  }
  const deck=Array.from({length:n+1},(_,i)=>p(i,h,r*.762));deck.push(deck[0]);for(let i=1;i<deck.length;i++)panel(f,[[0,h,0],deck[i-1],deck[i]],0x776b5e);
  for(const [y,items] of [[.07,4],[.29,7],[.52,10],[.72,5]])for(let j=0;j<items;j++){
    const a=(j+.64)*n/items,r0=r*(.983+y*.019);const base=p(a,h*y,r0);
    const start=f.parts.length;f.box(0,0,0,w*.059,h*.033,.16,0x4b4945);f.egg(0,h*.015,0,w*.059,h*.033,.16,0x4b4945);
    const t=a*Math.PI*1.5/n+Math.PI*.25;for(const g of f.parts.slice(start))g.rotateY(t).translate(...base);
  }
}
export function angLa(f,{size:[w,l,h]}){
  const hub=h*.625,z=-l*.203;
  f.rod([0,.015,l*.04],[0,h*.171,l*.04],w*.242,0x958a78,w*.189);
  f.box(0,h*.393,l*.043,w*.347,h*.447,l*.40,0x878478);
  gable(f,0,l*.043,w*.374,l*.45,h*.615,h*.105,0x777367,0x918c7d);
  for(const s of sides)for(let i=-4;i<=4;i++)f.box(s*w*.175,h*.40,l*(.043+i*.043),.038,h*.419,.025,0x69675c);
  for(let j=0;j<4;j++){const a=.325+j*Math.PI/2,pt=(t,off)=>[Math.sin(a)*h*.383*t+Math.cos(a)*off,hub+Math.cos(a)*h*.383*t-Math.sin(a)*off,z];
    f.rod(pt(.02,0),pt(1,0),.082,wood);f.rod(pt(.30,.62),pt(1,.62),.048,wood);
    for(let i=3;i<=12;i++)f.rod(pt(i/12,0),pt(i/12,.63),.039,wood);}
  f.rod([0,h*.32,l*.24],[0,.22,l*.49],.106,wood);
}
export function mihkli(f,{size:[w,l,h]}){
  const e=h*.475,c=0x958571;
  f.box(0,.19,0,w*.75,.38,l*.738,grey);f.box(0,e*.53,0,w*.779,e*.93,l*.763,c);
  for(const s of sides)for(let j=1;j<10;j++){f.box(s*w*.393,e*j/10,0,.062,.029,l*.778,wood);f.box(0,e*j/10,s*l*.386,w*.789,.029,.057,wood);}
  hippedRoof(f,w*.99,l*.987,e,h,.288,0x847f61);
  f.box(0,e*.422,-l*.389,w*.231,e*.76,.093,0x514b40);
  for(const s of sides)f.box(s*w*.124,e*.46,-l*.396,.115,e*.86,.12,trim);
  f.box(0,e*.894,-l*.397,w*.31,.128,.124,trim);f.box(0,.15,-l*.417,w*.31,.18,.55,grey);
}
export function kura(f,{size:[w,l,h]}){
  const e=h*.497,wall=0xb48658;f.box(0,.145,0,w*.817,.29,l*.921,grey);f.box(0,e*.52,0,w*.826,e*.967,l*.921,wall);
  gable(f,0,0,w*.887,l*.96,e,h*.480,0xb29470,wall);
  for(const s of sides){for(let i=0;i<4;i++)opening(f,s*w*.419,e*.53,l*(-.34+i*.224),1.03,1.29,s<0?Math.PI/2:-Math.PI/2);
    for(const x of [-.207,.207])opening(f,w*x,e*.52,s*l*.465,1.11,1.31,s<0?0:Math.PI);}
  opening(f,0,h*.719,-l*.466,.89,.82);
  const z=-l*.196;f.box(-w*.435,e*.426,z,w*.164,e*.84,l*.180,0xbd9d6b);
  for(const s of sides)f.box(-w*.523,e*.385,z+s*l*.035,.055,e*.70,.73,0x625d4d);
  const first=f.parts.length;gable(f,0,0,l*.201,w*.184,e*.818,h*.147,0xab6252,wall);for(const g of f.parts.slice(first))g.rotateY(Math.PI/2).translate(-w*.448,0,z);
}
export function taebla(f,{size:[w,l,h]}){
  const e=h*.494,wall=0xae9359;f.box(0,h*.057,0,w*.88,h*.113,l*.89,grey);
  f.box(0,h*.30,0,w*.872,h*.398,l*.884,wall);hippedRoof(f,w*.976,l*.969,e,h*.866,.32,0x817b70);
  for(const s of sides){for(let i=-2;i<=2;i++){const z=i*l*.142;if(s<0&&i===0){f.box(-w*.441,h*.255,0,.09,h*.296,1.12,0x746653);continue;}opening(f,s*w*.441,h*.310,z,1.04,h*.24,s<0?Math.PI/2:-Math.PI/2);}
    for(const x of [-.236,0,.236])opening(f,x*w,h*.306,s*l*.447,.88,h*.24,s<0?0:Math.PI);}
  for(let i=0;i<3;i++)f.box(-w*(.455+i*.023),h*(.095-i*.025),0,w*.061,h*.034,1.75,grey);
  f.box(-w*.220,h*.709,0,w*.124,h*.145,l*.155,wall);f.box(-w*.243,h*.782,0,w*.196,.118,l*.198,0x78675b,0,0,.14);
  for(const a of [-.046,.046])opening(f,-w*.287,h*.719,l*a,.49,.51,Math.PI/2);
  for(const z of [-.094,.219]){f.box(w*.035,h*.85,z*l,.62,h*.274,.79,0x8d6955);f.box(w*.035,h*.986,z*l,.72,.15,.90,0xa68870);}
}
