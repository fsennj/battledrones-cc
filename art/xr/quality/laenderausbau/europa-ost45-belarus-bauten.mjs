import {CylinderGeometry} from "three";
import {gable,opening} from "../tschechien/standort.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1], wood=0x80674d,grey=0x7a7b78, beam=0x69523d;
export function zelenets(f,{size:[w,l,h]}){
  const base=w*.246,top=w*.142, z=l*.076,cap=h*.739,hub=h*.655,front=z-top*1.18;
  f.part(new CylinderGeometry(top,base,cap*.90,8),wood,0,cap*.48,z);
  f.box(0,cap*.955,z,top*1.92,cap*.16,top*1.77,wood);gable(f,0,z,top*1.97,top*1.80,cap*1.024,h*.099,grey,beam);
  for(let i=0;i<8;i++){const angle=Math.PI*(i+.5)/4;f.rod([Math.sin(angle)*base*.937,h*.029,z+Math.cos(angle)*base*.937],[Math.sin(angle)*top*.947,cap*.913,z+Math.cos(angle)*top*.947],.041,beam);}
  const r=h*.427;
  f.rod([0,hub,front+.37],[0,hub,front-.179],.17,beam);
  for(let i=0;i<4;i++){const a=(i+.46)*Math.PI/2,p=(t,o)=>[Math.sin(a)*t*r+Math.cos(a)*o,hub+Math.cos(a)*t*r-Math.sin(a)*o,front-.214];
    for(const shift of [0,.48,.96])f.rod(p(shift===0?0:.365,shift),p(.977,shift),shift===0?.109:.035,beam);
    for(let j=0;j<10;j++)f.rod(p(.36+j*.068,0),p(.36+j*.068,.97),.041,wood);}
}
export function iserna(f,{size:[w,l,h]}){
  const e=h*.53;f.box(0,e*.506,0,w*.865,e,l*.929,wood);
  for(const s of sides){for(let j=0;j<12;j++){
    const y=e*(j+.55)/12;f.rod([s*w*.434,y,-l*.475],[s*w*.434,y,l*.475],e*.052,j%3?wood:beam);
    f.rod([-w*.448,y,s*l*.463],[w*.448,y,s*l*.463],e*.0505,wood);}
    for(const pos of [-.29,-.105,.25])opening(f,s*w*.448,e*.53,l*pos,.89,e*.44,s<0?Math.PI/2:-Math.PI/2);}
  gable(f,0,0,w*.905,l*.961,e,h*.442,0xa49675,wood);
  f.box(0,e*.435,-l*.476,w*.188,e*.814,.088,beam);f.box(0,e*.843,-l*.479,w*.283,.118,.191,0xad9978);
}
export function relayCabin(f,{size:[w,l,h]}){
  const e=h*.727,wall=0xd2b5a8;
  f.box(0,e*.504,0,w*.914,e,l*.88,wall);gable(f,0,0,w*.926,l*.904,e,h*.249,grey,wall);
  f.box(0,e*.409,-l*.448,w*.249,e*.72,.073,0xcccac1);
  for(const s of sides){opening(f,s*w*.457,e*.525,0,.72,e*.44,s<0?Math.PI/2:-Math.PI/2);
    f.box(s*w*.449,e*.498,-l*.447,.114,e,.115,0xdcd8ca);}
  f.box(0,e*1.12,-l*.455,.319,.350,.062,0x555852);
}
export function zhlobinSpan(f,{size:[w,l,h]}){
  const deck=h*.183,top=h*.97,rail=0x52635f;
  f.box(0,deck-.16,0,w*.97,.322,l*.99,0x777e7a);
  for(const s of sides){const x=s*w*.443;
    f.box(x,top,0,.211,.22,l*.981,rail);f.box(x,deck,0,.273,.245,l*.985,rail);
    for(let j=0;j<=7;j++){const z=l*(-.485+j*.97/7);f.rod([x,deck,z],[x,top,z],.095,rail);
      if(j===7)break;const mid=z+l*.97/14,end=z+l*.97/7;
      f.rod([x,top,z],[x,deck,mid],.137,rail);f.rod([x,deck,mid],[x,top,end],.139,rail);f.rod([x,top,z],[-x,top,end],.079,rail);}
    f.box(s*.765,deck+.11,0,.089,.19,l*.995,0x614f44);
    for(const t of sides)f.box(s*w*.236,deck*.469,t*l*.46,w*.48,deck*.931,l*.069,0x999889);}
}
export function pinskStation(f,{size:[w,l,h]}){
  const blue=0x5587a4,wall=0x7595a1,trim=0xd7dcd4,e=h*.487;
  f.box(0,.358,0,w*.988,.716,l*.978,0x514e48);f.box(-w*.013,e*.56,0,w*.756,e*.88,l*.944,wall);
  gable(f,0,0,w*.921,l*.922,e,h*.111,blue,wall);
  f.box(0,h*.695,0,w*.713,h*.466,l*.464,wall);
  gable(f,0,0,w*.775,l*.480,h*.913,h*.067,blue,wall);
  for(const s of sides){
    for(let i=-5;i<=5;i++){
      const z=l*i*.086;f.rod([s*w*.463,.64,z],[s*w*.463,e,z],.066,trim);opening(f,s*w*.389,e*.62,z,.89,e*.496,s<0?Math.PI/2:-Math.PI/2);
      if(Math.abs(i)>2)continue;opening(f,s*w*.362,h*.742,z,.93,h*.197,s<0?Math.PI/2:-Math.PI/2);
      f.rod([s*w*.45,e+.079,z],[s*w*.45,h*.921,z],.067,trim);}
    f.box(s*w*.419,e+.01,0,w*.164,.16,l*.50,grey);f.rod([s*w*.45,h*.605,-l*.235],[s*w*.45,h*.605,l*.235],.033,trim);}
}
export function sheetDam(f,{size:[w,l,h]}){
  const z0=-l*.50,z1=l*.50;
  panel(f,[[-w*.42,.012,z0],[-w*.42,.012,z1],[w*.24,h*.986,z1],[w*.24,h*.986,z0]],0xd5d6c8);
  for(const z of [z0*.982,0,z1*.982]){f.rod([-w*.42,0,z],[w*.24,h*.986,z],.027,grey);f.rod([w*.24,h*.978,z],[w*.461,0,z],.028,grey);}
}
