import {CylinderGeometry,TorusGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1], charcoal=0x3e4141, steel=0x9a9f9d, silver=0xc3c7be;
function disc(f,x,z,y0,y1,r0,r1,col,n=36){f.part(new CylinderGeometry(r1,r0,y1-y0,n),col,x,(y0+y1)/2,z);}
function loop(f,x,y,z,r,t,col){f.part(new TorusGeometry(r,t,8,48),col,x,y,z,Math.PI/2);}
export function quayCapstan(f,{size:[w,l,h]}){
  const r=Math.min(w,l)*.431;
  f.box(0,h*.014,0,w,h*.028,l,0x77726c);
  for(let j=0;j<13;j++)for(const side of sides){
    f.box(w*(-.47+j*.077),h*.031,side*l*.391,.034,.008,l*.084,0x625f59);}
  const profile=[[.027,.99],[.05,1],[.105,.98],[.244,.86],[.274,.855],[.287,.792],
    [.407,.708],[.565,.659],[.748,.67],[.824,.712],[.844,.779],[.90,.804],[.954,.761],[.98,.578],[.994,.290],[.997,.05]];
  for(let j=1;j<profile.length;j++){
    const [y0,r0]=profile[j-1],[y1,r1]=profile[j];disc(f,0,0,h*y0,h*y1,r*r0,r*r1,j<5?0x5b5752:0x514e49);}
  loop(f,0,h*.292,0,r*.792,.009,charcoal);
  for(const sx of sides)for(const sz of sides)disc(f,sx*w*.42,sz*l*.43,h*.026,h*.038,.021,.021,0x5a5751,8);
}
export function flemishPilot(f){
  const blue=0x313d51,dark=0x283441,fabric=0x3c4755;
  figure(f,{family:"pilot",headwear:"bare",fieldEquipment:false,suitColour:blue});
  for(const side of sides){
    f.joint=side<0?"armL":"armR";
    f.rod([side*.229,1.32,0],[side*.256,1.105,-.013],.092,blue,.080);
    f.joint="torso";
    const collar=[[side*.035,1.407,.117],[side*.160,1.378,.108],[side*.188,1.33,-.067],[side*.126,1.215,-.155],[side*.109,1.096,-.159]];
    seam(f,collar,.053,dark);
    f.box(side*.127,1.282,-.174,.056,.034,.012,0x9ea7a6);
    seam(f,[[side*.182,1.387,.089],[side*.115,1.276,.174],[side*.057,1.163,.173]],.024,fabric);}
  f.box(0,1.12,.174,.226,.050,.022,dark);f.box(.014,1.092,-.175,.063,.044,.033,steel);
  for(const s of sides){seam(f,[[s*.171,1.373,.105],[s*.133,1.351,.143],[s*.093,1.322,.167]],.012,0xb6bab4);}
  // The MDK reference shows an asymmetric climbing step, viewed from the ladder foot.
  f.joint="armL";f.egg(-.267,.984,-.121,.111,.133,.120,dark);
  f.joint="torso";for(const s of sides)f.box(s*.15,1.12,-.149,.143,.21,.106,blue);
  for(const g of f.parts){const joint=g.userData.joint;
    if(joint==="armL"||joint==="armR"){const x=joint==="armL"?-.219:.219,angle=joint==="armL"?2.35:1.65;
      g.translate(-x,-1.35,-.006).rotateX(angle).translate(x,1.35,.006);}
    if(joint==="thighR"||joint==="shinR"){
      if(joint==="shinR")g.translate(-.112,-.54,-.027).rotateX(-1.04).translate(.112,.54,.027);
      g.translate(-.102,-.91,-.047).rotateX(.99).translate(.102,.91,.047);}}
  f.joint="torso";
  for(const s of sides)f.rod([s*.33,.006,-.213],[s*.33,1.742,-.325],.012,0xb9a073);
  for(let j=0;j<6;j++){const y=.053+j*.31,z=-.215-y*.065;f.box(0,y,z,.691,.040,.134,0x94764f);}
}
export function scheldtBuoy(f,{size:[w,l,h]}){
  const red=0xc34537,r=Math.min(w,l)*.5;
  const profile=[[0,.66],[.09,.87],[.134,.95],[.20,.974],[.26,.88],[.293,.65],[.709,.60],[.726,.626]];
  for(let j=1;j<profile.length;j++){const [a,p]=profile[j-1],[b,q]=profile[j];disc(f,0,0,h*a,h*b,r*p,r*q,red);}
  for(let j=0;j<4;j++){const a=j*Math.PI/2,p=(rad,y)=>[Math.sin(a)*r*rad,h*y,Math.cos(a)*r*rad];
    panel(f,[p(.62,.70),p(.813,.705),p(.95,.239),p(.65,.24)],red);}
  loop(f,0,h*.736,0,r*.775,.019,silver);loop(f,0,h*.413,0,r*.661,.026,charcoal);
  for(let i=0;i<4;i++){const a=i*Math.PI/2+.38,x=Math.sin(a),z=Math.cos(a);
    f.rod([x*r*.605,h*.685,z*r*.605],[x*r*.768,h*.734,z*r*.768],.018,red);}
  for(const s of sides){const x=s*r*.633;seam(f,[[x,h*.405,-r*.129],[x,h*.377,-r*.108],[x,h*.373,r*.103],[x,h*.409,r*.122]],.017,charcoal);}
  disc(f,0,0,h*.728,h*.835,r*.267,r*.192,red);
  const pane=[[ -r*.177,h*.754,-r*.235],[r*.177,h*.754,-r*.235],[r*.148,h*.827,-r*.174],[-r*.148,h*.827,-r*.174]];
  panel(f,pane,0x3d4d60);seam(f,[...pane,pane[0]],.013,steel);
  disc(f,0,0,h*.835,h*.871,r*.122,r*.115,0xc5bfac);disc(f,0,0,h*.87,h*.884,r*.144,r*.143,charcoal);
  for(const side of sides)seam(f,[[side*r*.46,h*.73,0],[side*r*.258,h*.901,0],[0,h*.949,0]],.025,silver);
  f.rod([0,h*.945,0],[0,h*.999,0],.020,silver);
  // Painted SG 2 on opposite faces of the red can.
  const marks=[[[.71,.865],[.25,.938],[-.28,.86],[-.39,.578],[.34,.39],[.425,.18],[-.04,.08],[-.48,.148]],
    [[.48,.815],[.08,.941],[-.40,.79],[-.48,.36],[-.33,.106],[.23,.082],[.42,.241],[.42,.452],[.062,.452]],
    [[-.43,.747],[-.235,.945],[.29,.918],[.43,.719],[.329,.527],[-.41,.086],[.445,.086]]];
  for(const s of sides)for(let j=0;j<3;j++){
    const vertices=marks[j].map(([x,y])=>{const xx=s*r*((j-1)*.253+x*.211),yy=h*(.538+.124*y),radius=r*.624;
      return [xx,yy,s*(Math.sqrt(radius*radius-xx*xx)+.012)];});seam(f,vertices,.015,silver);}
}
export function portablePump(f,{size:[w,l,h]}){
  const red=0xb74134,ink=0x303837;const x=w*.473,z=l*.466,near=-z,far=z;
  for(const s of sides){
    const side=s*x;seam(f,[[side,.016,near+.055],[side,.016,far-.061],[side,.048,far],[side,h*.925,far],[side,h*.988,far-.040],[side,h*.988,near+.054],[side,h*.923,near],[side,.052,near],[side,.016,near+.055]],.012,ink);
    for(const dz of [-.345,.337]){f.box(side,h*.23,dz*l,.022,h*.304,.039,0x81877e);}
    f.rod([side,h*.10,near+.074],[side,h*.10,near+.216],.018,ink);}
  for(const y of [.03,.968])for(const t of sides)f.rod([-x,h*y,t*(z-.048)],[x,h*y,t*(z-.048)],.014,ink);
  f.box(w*.072,h*.219,l*.056,w*.372,h*.229,l*.354,0x6d7067);
  for(const s of sides){
    f.rod([w*.04,h*.344,l*.033],[s*w*.306,h*.473,l*.044],.044,0x8f9288);
    for(let j=0;j<5;j++)f.box(s*w*(.127+j*.030),h*(.357+j*.02),l*.048,.021,.097,l*.183,0x6b7067);}
  f.box(-w*.177,h*.196,-l*.195,w*.268,h*.224,l*.153,ink);
  f.egg(-w*.192,h*.373,-l*.038,w*.445,h*.36,l*.425,red);
  f.box(w*.05,h*.681,l*.056,w*.616,h*.247,l*.488,ink);
  f.box(w*.217,h*.552,-l*.097,w*.242,h*.168,l*.193,0x747867);
  f.box(w*.063,h*.813,l*.132,w*.587,.044,l*.239,0x494b43);
  for(let i=0;i<9;i++)f.box(w*.267,h*(.238+i*.028),-l*.065,.071,.008,l*.158,steel);
  f.rod([-w*.184,h*.413,-l*.141],[-w*.184,h*.413,-l*.383],.098,red);
  f.rod([-w*.184,h*.413,-l*.381],[-w*.184,h*.413,-l*.417],.101,steel);
  f.rod([-w*.184,h*.413,-l*.418],[-w*.184,h*.413,-l*.425],.069,ink);
  f.rod([-w*.199,h*.45,-l*.011],[-w*.427,h*.493,-l*.016],.065,red);
  f.rod([-w*.402,h*.489,-l*.016],[-w*.458,h*.5,-l*.016],.066,steel);
  f.box(-w*.231,h*.693,-l*.266,w*.269,h*.19,.051,0xa4a79e);
  f.box(-w*.231,h*.697,-l*.305,w*.225,h*.14,.012,0xd6d6b8);
}
