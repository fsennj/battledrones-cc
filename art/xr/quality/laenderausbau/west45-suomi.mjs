import {batteryCart,skipatrol} from "./nordische-bodentechnik.mjs";
import {CylinderGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {gable,opening} from "../tschechien/standort.mjs";
import {hull,rails} from "../kroatien/jadran.mjs";
import {dutchTint} from "./west45-nl-lucht.mjs";
const sides=[-1,1],pine=0x796652,red=0x964d40,stone=0x89877b,iron=0x434b4c,white=0xe4e0d1;
function drum(f,x,z,y0,y1,r0,r1,col,n=32){f.part(new CylinderGeometry(r1,r0,y1-y0,n),col,x,(y0+y1)/2,z);}
function stripedWindow(f,x,y,z,w,h,angle=0){opening(f,x,y,z,w,h,angle);}
function lighthouse(f,{size:[w,l,h]}){
  const x=w*.321,rr=l*.255,e=h*.239;
  f.box(-w*.118,e*.501,0,w*.676,e,l*.737,stone);gable(f,-w*.118,0,w*.681,l*.735,e,h*.077,0x666862,stone);
  for(const s of sides){for(let j=0;j<4;j++)for(const y of [.087,.177])stripedWindow(f,w*(-.365+j*.151),h*y,s*l*.37,1.11,1.62,s<0?0:Math.PI);
    stripedWindow(f,-w*.459,e*.665,s*l*.211,.99,1.54,Math.PI/2);}
  drum(f,x,0,0,h*.837,rr,rr*.64,stone,40);
  for(let i=1;i<29;i++){const y=i*h*.0287,r=rr*(1-.36*y/(h*.837));drum(f,x,0,y-.025,y+.025,r+.013,r+.013,0x71736b,40);}
  for(let j=0;j<9;j++){const a=j*.97,level=.157+j*.071,r=rr*(1-.36*level/.837);
    f.box(x+Math.sin(a)*r,h*level,r*Math.cos(a),.62,.99,.105,iron,0,a);}
  drum(f,x,0,h*.831,h*.851,rr*.73,rr*.80,0x665f57);drum(f,x,0,h*.848,h*.919,rr*.49,rr*.51,0x4c6166);
  for(let j=0;j<12;j++){const a=j*Math.PI/6,b=a+Math.PI/6,pt=(angle,y,rad)=>[x+rad*Math.sin(angle),h*y,rad*Math.cos(angle)];
    f.rod(pt(a,.852,rr*.72),pt(a,.883,rr*.72),.036,iron);f.rod(pt(a,.882,rr*.72),pt(b,.882,rr*.72),.039,iron);
    f.rod(pt(a,.851,rr*.512),pt(a,.920,rr*.512),.054,iron);}
  drum(f,x,0,h*.916,h*.931,rr*.59,rr*.63,0x556460);drum(f,x,0,h*.930,h*.969,rr*.632,rr*.372,0x556460);drum(f,x,0,h*.969,h*.986,rr*.374,.08,0x546360);f.rod([x,h*.985,0],[x,h,0],.062,iron);
}
function timber(f,{id,size:[w,l,h]}){
  const storage=id==="karelischer-getreidespeicher",station=id==="station",boats=id==="scharen",warehouse=id==="halle",raised=storage?h*.135:boats?h*.19:h*.025,e=h*(station?.705:warehouse?.734:.657),cx=0;
  const wood=storage||id==="blocksauna-am-see"?pine:warehouse?0xc8baa5:0xa04e40;
  const side=(s)=>s*w*.494,doorSide=-l*.493;
  if(boats){for(const s of sides){f.box(side(s),e*.60,0,.13,e*.80,l,wood);for(let j=0;j<5;j++)f.box(side(s),raised*.54,l*(j*.205-.407),.19,raised*1.16,.19,pine);}
    f.box(0,e*.64,l*.493,w,e*.724,.17,wood);
    for(const x of [-.42,.0,.42])f.box(x*w,e*.57,doorSide,w*.142,e*.85,.18,wood);
    f.box(0,e*.921,doorSide,w,e*.172,.18,wood);}
  else {f.box(0,(raised+e)*.5,0,w*.96,e-raised,l*.953,wood);
    if(storage){for(const z of [-l*.278,l*.278])f.rod([-w*.414,raised*.63,z],[w*.414,raised*.63,z],raised*.36,0x5c5547);
      for(const s of sides)for(let j=0;j<15;j++){const y=raised+(e-raised)*(j+.4)/15;
        f.box(0,y,s*l*.482,w*(j%2?.959:1.01),(e-raised)*.055,.112,j%3?pine:0x685a4a);
        f.box(side(s)*.976,y,0,.12,(e-raised)*.055,l*(j%2?.988:.955),pine);}}
    else for(const s of sides)for(let j=0;j<13;j++)f.box(0,raised+(e-raised)*(j+.25)/13,s*l*.479,w*.958,.046,.068,wood===pine?0x665946:wood);}
  gable(f,cx,0,w*.994,l*.992,e,h-e,storage||id==="blocksauna-am-see"?0x656158:warehouse?0x606564:0x6d655b,wood);
  if(!boats){if(storage){f.box(0,raised+h*.215,-l*.486,w*.246,h*.43,.133,0x524b40);f.box(0,e*.89,-l*.535,w*.713,.186,l*.104,pine);for(const s of sides)f.rod([s*w*.276,raised+h*.311,-l*.495],[s*w*.277,e*.898,-l*.573],.086,0x554e40);}
    else {for(const s of sides){for(let j=0;j<(warehouse?6:station?4:1);j++)stripedWindow(f,s*w*.49,e*.59,l*(warehouse?-.391+j*.154:station?-.326+j*.217:.07),w*(warehouse?.205:.161),e*.36,-s*Math.PI/2);}
      for(const xx of station?[-.244,.245]:[.192])stripedWindow(f,xx*w,e*.56,-l*.478,w*.158,e*.36);
      if(!station)f.box(-w*.212,e*.332,-l*.482,w*.164,e*.635,.118,0x635443);}
    if(station||warehouse)stripedWindow(f,0,e+(h-e)*.343,-l*.496,w*.105,(h-e)*.36);}
  if(boats)stripedWindow(f,0,e+(h-e)*.323,-l*.497,w*.112,(h-e)*.39);
}
function tent(f,{size:[w,l,h]}){
  const cloth=0x717659,shade=0x666e51,n=8;
  const p=(j,y,rr)=>[w*.5*rr*Math.cos((j+.5)*2*Math.PI/n),h*y,l*.5*rr*Math.sin((j+.5)*2*Math.PI/n)];
  for(let j=0;j<n;j++){panel(f,[p(j,.027,1),p(j+1,.027,1),p(j+1,.550,.94),p(j,.550,.94)],j%2?cloth:shade);
    panel(f,[p(j,.550,.94),p(j+1,.550,.94),p(j+1,.954,.119),p(j,.954,.119)],j%2?shade:cloth);
    seam(f,[p(j,.96,.083),p(j,.550,.94),p(j,.029,1)],.012,0x59644a);f.rod(p(j,.543,.95),p(j,.005,1.215),.008,0x8c886c);}
  drum(f,0,0,h*.94,h*.992,w*.061,w*.038,iron,8);
  const q=j=>p(j,.550,.944);seam(f,[p(1,.05,1.008),q(1),q(2),p(2,.05,1.008)],.022,0x4c5747);
}
function spar(f,{size:[w,l,h]}){drum(f,0,0,0,h,w*.446,w*.365,0xa75241,16);for(const s of sides){const p=[];for(let j=0;j<9;j++){const angle=(j/8*Math.PI-.5*Math.PI)+(s>0?0:Math.PI),r=w*.448;p.push([r*Math.cos(angle),0,r*Math.sin(angle)],[w*.366*Math.cos(angle),h,w*.366*Math.sin(angle)]);}if(s>0)for(let k=2;k<p.length;k+=2)panel(f,[p[k-2],p[k-1],p[k+1],p[k]],white);}}
function joutsen(f,{size:[w,l,h]}){
 const dy=h*.118,body=l*.84,rs=hull(f,w,body,dy);dutchTint(f,{[0x738385]:white,[0x606e70]:0x92836e});
 for(const s of sides)rails(f,rs.map(a=>a[s<0?0:1]),.79,.047);
 f.rod([0,dy*.84,-body*.389],[0,dy+h*.115,-l*.579],.17,white,.08);
 for(const [z,top] of [[-.225,.866],[-.021,.997],[.212,.809]]){const zz=z*l,height=h*top;f.rod([0,dy,zz],[0,height,zz+h*.032],.24,white,.052);
 for(let j=0;j<5;j++){const a=.308+.138*j,span=w*(1.12-.143*j),y=dy+(height-dy)*a,off=zz+h*.032*a;f.rod([-span,y,off],[span,y,off],.098-j*.008,white);
 for(const s of sides)seam(f,[[s*span*.997,y,off],[0,y+(height-dy)*.135,off+.19]],.020,0x777970);}
 for(const s of sides)seam(f,[[s*w*.423,dy,zz+l*.054],[0,height*.885,zz+h*.029],[s*w*.435,dy,zz-l*.064]],.034,0x717977);}
 for(const z of [-.36,.365])f.box(0,dy+.42,z*body,w*.71,.73,body*.098,white);
}
function tarmo(f,{size:[w,l,h]}){
 const free=h*.256,r=hull(f,w,l,free);dutchTint(f,{[0x738385]:0x373c3e,[0x606e70]:0x555a58});
 for(const s of sides)rails(f,r.map(v=>v[s<0?0:1]),.72,.06);
 f.box(0,h*.318,l*.034,w*.737,h*.156,l*.596,0x775747);f.box(0,h*.414,-l*.102,w*.844,h*.074,l*.244,white);f.box(0,h*.475,-l*.105,w*.67,h*.066,l*.089,0x7a5848);
 for(const zz of [-.025,.168]){const z=zz*l,y0=.393*h,y1=(zz<0?.757:.695)*h;drum(f,0,z,y0,y1,w*.104,w*.102,white);drum(f,0,z,y1-h*.081,y1,w*.106,w*.113,0x3e4346);}
 for(const z of [-.242,.272]){const height=z<0?.988:.812;f.rod([0,free,z*l],[0,height*h,l*(z+.018)],.145,0xaf9a76,.045);
   for(const s of sides)seam(f,[[s*w*.379,free,z*l],[0,height*h*.884,(z+.014)*l],[s*w*.371,free,(z+.143)*l]],.027,iron);}
 for(const s of sides)for(let j=0;j<9;j++)f.box(s*w*.37,h*.37,l*(-.213+j*.063),.08,.38,.54,iron);
}
function freightLoco(f,{size:[w,l,h]}){
 const paint=0xa74d42,pale=0xdfd9be;
 f.box(0,h*.247,0,w*.874,h*.178,l*.953,0x515855);
 for(const s of sides)for(const z of [-.358,-.228,.238,.366]){f.wheel(s*w*.338,h*.128,l*z,h*.123,.116);
  f.box(s*w*.357,h*.157,l*(z+(z<0?.018:-.018)),.139,.211,l*.084,0x515853);}
 for(const [z,depth] of [[-.238,.396],[.369,.158]]){f.box(0,h*.50,z*l,w*.546,h*.383,depth*l,paint);f.box(0,h*.704,z*l,w*.56,h*.035,depth*l,0x797c73);
 for(const s of sides){f.box(s*w*.275,h*.598,z*l,.027,h*.062,depth*l,pale);for(let j=0;j<Math.floor(depth*29);j++)f.box(s*w*.292,h*.484,l*(z-depth*.43+j*.031),.026,h*.123,.058,0x824d43);}}
 f.box(0,h*.606,l*.119,w*.822,h*.616,l*.279,paint);f.box(0,h*.916,l*.119,w*.857,h*.036,l*.305,0x73776f);
 for(const s of sides){f.box(s*w*.414,h*.807,l*.116,.055,h*.163,l*.187,0x4b6671);
 for(const zz of [-.023,.26])f.box(s*w*.19,h*.807,l*zz,w*.307,h*.17,.05,0x526b70);
 f.box(s*w*.425,h*.309,0,.139,.12,l*.90,0x666b62);for(const z of [-.439,-.288,-.126,.269,.44])f.rod([s*w*.432,h*.313,z*l],[s*w*.432,h*.557,z*l],.037,pale);
 seam(f,[[s*w*.432,h*.553,-l*.438],[s*w*.432,h*.553,-l*.043]],.035,pale);
 seam(f,[[s*w*.432,h*.553,l*.266],[s*w*.432,h*.553,l*.437]],.035,pale);}
 f.rod([0,h*.69,-l*.083],[0,h*.845,-l*.083],.125,iron);
}
import {granary,warehouse,verla} from "./finnland-hoefe8.mjs";
import {buster,ranger,polar,paljakka} from "./finnland-fahrzeuge8.mjs";
import {vinka,masi} from "./west45-suomi-kalusto.mjs";
export {fieldCrew as finnishFinish} from "./west45-suomi-kalusto.mjs";
const main={lynx:ranger,holztransport:polar,tarmo,bengtskar,"valmet-l-70-vinka":vinka,"sisu-sa-150-masi":masi,boot:buster,"vr-dv12":freightLoco,"blocksauna-am-see":timber,"karelischer-getreidespeicher":granary,scharen:timber,halle:warehouse,station:timber,winterbiwak:tent,"scharen-buoy":spar,"arktischer-lastschlitten":paljakka,rettungspulka:skipatrol,wagen:batteryCart};
import {winterSailor,portablePump} from "./west45-suomi-piha.mjs";
Object.assign(main,{deck:winterSailor,"finnisches-sagewerk":verla,"waldbrand-tragkraftspritze":portablePump,"suomen-joutsen":joutsen});
function bengtskar(f,r){return lighthouse(f,r);}
export function finnishDrawing(f,r){if(!main[r.id])return false;main[r.id](f,r);return true;}
