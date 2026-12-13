import {hull,bridge,mast,rails} from "../kroatien/jadran.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
import {gable,opening} from "../tschechien/standort.mjs";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {parkedWiper,panel} from "../bundesheer/modelloberflaechen.mjs";
import {haghpat} from "./europa-ost45-armenien-bauten.mjs";
import {bakuMetro} from "./europa-ost45-kaspi-verkehr.mjs";
import {carbody} from "./europa-ost45-nahverkehr.mjs";
import {landVehicle,aircraft} from "./europa-ost45-verkehr.mjs";
import {foros} from "./europa-ost45-lettland-wasser.mjs";
import {CylinderGeometry} from "three";
const sides=[-1,1],light=0xdfdccb,steel=0x646e70,brick=0x9e6552,brown=0x8a715b,stone=0x968578;
export function greifswald(f,{size:[w,l,h]}){
  const d=h*.317,r=hull(f,w,l,d);
  paint(f,{[0x738385]:light,[0x606e70]:0x99978c});
  f.box(0,h*.462,l*.064,w*.899,h*.306,l*.711,light);
  for(const s of sides){
    const x=s*w*.452;
    for(let j=0;j<18;j++)f.box(x,h*.539,l*(-.253+.037*j),.08,.69,.96,"glass");
    f.box(s*w*.382,h*.690,l*.264,w*.148,h*.194,l*.074,0x33599a);
    for(const xrel of [.125,.30])f.box(s*w*xrel,h*.62,l*.045,.12,.136,l*.662,steel);
    rails(f,r.map(q=>q[s<0?0:1]),.81,.09);
  }
  const first=f.parts.length;
  bridge(f,0,h*.468,-l*.260,w*.845,l*.311,h*.167);bridge(f,0,h*.636,-l*.291,w*.954,l*.215,h*.144);
  paint({parts:f.parts.slice(first)},{[0x738385]:light,[0x606e70]:0xd8d6c9});
  mast(f,0,h*.779,-l*.226,h*.219);
}
export function akhtiar(f,row){
  foros(f,row);paint(f,{[0x344a48]:0x9d453c,[0xc9b77e]:0xbfbcaa});
  const [w,l,h]=row.size;
  f.box(0,h*.252,l*.335,w*.67,.155,l*.218,0xb54d3c);
  for(const s of sides)f.rod([s*w*.425,h*.243,l*.406],[s*w*.305,h*.475,l*.293],.095,steel);
}
export function touristLaunch(f,{size:[w,l,h]}){
  const d=h*.213,r=hull(f,w,l,d);paint(f,{[0x738385]:0xb7bcc0,[0x606e70]:0x637270});
  for(const s of sides){
    rails(f,r.map(q=>q[s<0?0:1]),.40,.032);
    for(const z of [-.278,.014,.321])f.rod([s*w*.36,d,l*z],[s*w*.36,h*.942,l*z],.037,steel);
  }
  f.box(0,h*.952,l*.036,w*.866,.086,l*.683,0x49698a);
  for(const z of [-.21,-.032,.146,.299])f.box(0,d+.16,l*z,w*.671,.098,.34,brown);
  f.box(0,d+.248,l*.468,.223,.562,.288,steel);
}
export function tmetro(f,row){bakuMetro(f,row);paint(f,{[0x75477f]:0xd6d2cf,[0x554158]:0x424b51,[0xc4b9c9]:0x485359});
  const [w,l,h]=row.size;for(const s of sides)for(const z of [-.27,-.004,.254])f.box(s*w*.522,h*.472,l*z,.032,.098,l*.146,0xb54e51);}
export function kolchida(f,{size:[w,l,h]}){
  const blue=0x357aa3;chassis(f,w,l,w*.200,[-.341,.30]);cab(f,w*.936,-l*.476,-l*.031,h*.29,h*.960,.108,blue);
  f.box(0,h*.405,-l*.478,w*.715,.318,.081,steel);lamps(f,w*.87,h*.357,-l*.492);
  f.box(0,h*.287,-l*.46,w*.94,.139,.261,steel);
  f.egg(0,h*.40,l*.26,w*.532,.137,l*.217,steel);
  for(const s of sides)f.box(s*w*.404,h*.40,l*.298,w*.175,.1,l*.283,steel);
}
export function delica(f,{size:[w,l,h]}){
  const navy=0x3c535a,r=w*.195;chassis(f,w,l,r,[-.319,.298]);
  carbody(f,w,l,[[h*.275,.412,-.462,.46,navy],[h*.409,.476,-.479,.473,navy],
    [h*.556,.483,-.449,.475,navy],[h*.886,.458,-.255,.471,navy],[h*.969,.390,-.211,.442,navy]]);
  for(const s of sides){
    for(const [z,len] of [[-.181,.128],[-.02,.151],[.159,.154],[.331,.14]])f.box(s*w*.467,h*.706,z*l,.040,h*.242,l*len,"glass");
    f.box(s*w*.44,h*.398,0,.10,.107,l*.78,0x9c9e97);
    f.box(s*w*.353,h*.435,-l*.475,w*.189,.112,.077,light);
  }
  panel(f,[[-w*.389,h*.577,-l*.446],[w*.389,h*.577,-l*.446],[w*.370,h*.875,-l*.278],[-w*.370,h*.875,-l*.278]],"glass");
  for(const s of sides)parkedWiper(f,s*w*.177,w*.308,h*.588,y=>-l*.445+(y-h*.577)*l*.168/(h*.298)-.013);
  f.box(0,h*.986,l*.08,w*.679,.072,l*.547,steel);
}
export function groomer(f,row,k){
  landVehicle(f,row,k);paint(f,{[0xb64b3e]:0xd4ae45,[0x8d7350]:steel});
  const [w,l,h]=row.size;
  for(const s of sides){f.box(s*w*.315,h*.289,l*.33,w*.274,.203,l*.23,steel);f.rod([s*w*.307,h*.311,l*.406],[s*w*.364,h*.178,l*.501],.067,steel);}
  f.box(0,h*.161,l*.49,w*.862,.197,.158,iron);
}
const iron=0x434947;
export function georgianAir(f,row,k){
  aircraft(f,row,k);const [w,l,h]=row.size,red=0xb24549;
  if(k==="airliner"){for(const s of sides){const y=h*.39-w*.052*.47;
    panel(f,[[s*w*.49,y,l*.151],[s*w*.50,y,l*.183],[s*w*.506,y+.68,l*.193],[s*w*.503,y+.82,l*.175]],red);}
    paint(f,{[0x707c80]:0xbac2c2});
  }
}
export function oda(f,{size:[w,l,h]}){
  const e=h*.779,z=l*.017;
  f.box(0,h*.160,l*.050,w*.749,h*.32,l*.792,stone);
  f.box(0,h*.552,l*.103,w*.816,h*.449,l*.689,brown);
  for(const s of sides){for(const t of [-.266,.016,.303])opening(f,s*w*.411,h*.565,l*t,.80,1.12,s<0?Math.PI/2:-Math.PI/2,true);}
  f.box(0,h*.33,-l*.319,w*.87,.22,l*.201,brown);
  for(const x of [-.39,-.129,.128,.39]){
    f.box(x*w,h*.179,-l*.396,.21,h*.32,.21,stone);f.box(x*w,h*.562,-l*.396,.126,h*.428,.126,light);
  }
  f.box(0,h*.465,-l*.398,w*.834,.091,.088,light);
  for(const x of [-.257,0,.257])f.box(w*x,h*.551,-l*.243,w*.161,h*.266,.079,"glass");
  for(let j=1;j<9;j++)for(const s of sides)f.box(s*w*.411,h*(.335+j*.044),l*.103,.039,.026,l*.683,0xa18a70);
  for(let i=-8;i<=8;i++)f.box(i*w*.047,h*.406,-l*.397,.043,h*.104,.045,light);
  const corner=(sx,sz)=>[sx*w*.486,e,sz*l*.472+z],p=[0,h,z-l*.212],q=[0,h,z+l*.212];
  for(const pts of [[corner(-1,-1),corner(1,-1),p],[corner(1,-1),corner(1,1),q,p],[corner(1,1),corner(-1,1),q],[corner(-1,1),corner(-1,-1),p,q]])panel(f,pts,brick);
}
export function gergeti(f,row){
  const [w,l,h]=row.size;
  haghpat(f,{size:[w*.66,l*.89,h]});for(const g of f.parts)g.translate(w*.148,0,l*.037);
  const x=-w*.329,z=-l*.309,r=w*.10;
  f.box(x,h*.167,z,r*1.93,h*.334,r*1.93,stone);
  for(const s of sides)for(const t of sides)f.box(x+s*r*.731,h*.447,z+t*r*.731,.32,h*.231,.32,stone);
  f.part(new CylinderGeometry(r*.82,r*1.32,h*.068,8),stone,x,h*.585,z);
  f.part(new CylinderGeometry(.07,r*1.218,h*.151,8),0x777264,x,h*.694,z);
}
export function altihut(f,{size:[w,l,h]}){
  const e=h*.62,wood=0xa28a73;
  f.box(0,e*.522,0,w*.910,e*.94,l*.935,wood);
  gable(f,0,0,w*.988,l*.967,e,h*.367,steel,wood);
  for(const s of sides){
    for(let j=0;j<7;j++)f.box(s*w*.459,e*.576,l*(-.373+j*.123),.08,e*.327,l*.055,"glass");
    f.box(0,h*.675,s*l*.471,w*.223,h*.201,.075,"glass");
    for(const t of sides)f.box(t*w*.140,h*.675,s*l*.472,w*.048,h*.201,.084,brick);
    for(const x of [-.27,0,.27])f.box(x*w,e*.553,s*l*.471,w*.135,e*.333,.090,"glass");}
}
export function mtkvari(f,{size:[w,l,h]}){
  f.box(0,h*.10,0,w*.939,h*.20,l*.979,0x6b665a);
  f.box(-w*.104,h*.429,0,w*.591,h*.479,l*.805,brown);
  gable(f,-w*.104,0,w*.657,l*.829,h*.667,h*.254,0x736959,brown);
  const r=h*.33;f.rod([w*.187,h*.386,0],[w*.472,h*.386,0],.119,iron);
  for(let j=0;j<12;j++){const a=j*Math.PI/6;
    f.box(w*.331,h*.393+Math.cos(a)*r,Math.sin(a)*r,w*.271,.118,h*.089,0x786a57,-a);
    f.rod([w*.435,h*.386,0],[w*.435,h*.393+Math.cos(a)*r,Math.sin(a)*r],.041,brown);}
}
