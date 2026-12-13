import {irishParade6} from "./irland-parade6.mjs";
import {irishShips6} from "./irland-schiffe6.mjs";
import {irishBoats6} from "./irland-boote6.mjs";
import {irishBuildings6} from "./irland-haeuser6.mjs";
import {irishRoad6} from "./irland-verkehr6.mjs";
import {irishPeople6} from "./irland-personen6.mjs";
import {irishAir6} from "./irland-flugzeuge6.mjs";
import {irishUniforms} from "./west45-irland-dienstkleidung.mjs";
import {irishHarbour} from "./west45-irland-hafen.mjs";
import {CylinderGeometry} from "three";
import {gable,opening} from "../tschechien/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {dutchTint} from "./west45-nl-lucht.mjs";

const sides=[-1,1],grey=0x858781,cream=0xe1dfd0,wood=0x9b724e,iron=0x525a59;
export function slipWinch(f,{size:[w,l,h]},colour=0x88634d){
  for(const s of sides){
    f.box(s*w*.373,h*.037,0,w*.177,h*.074,l*.94,colour);
    for(const end of sides)f.rod([s*w*.37,h*.077,end*l*.42],[s*w*.37,h*.828,end*l*.177],w*.042,colour);
    f.box(s*w*.37,h*.826,0,w*.097,h*.103,l*.55,colour);
  }
  for(const [y,z,r] of [[.61,-.051,.161],[.853,.143,.066]]){
    f.rod([-.43*w,h*y,z*l],[.43*w,h*y,z*l],h*r,colour);
    for(const s of sides)f.rod([s*.257*w,h*y,z*l],[s*.312*w,h*y,z*l],h*r*1.36,iron);
  }
  const x=w*.437,y=h*.864,z=l*.159;
  f.rod([x,y,z],[x,h*.967,-l*.07],.029,colour);
  f.rod([x,h*.967,-l*.07],[w*.51,h*.967,-l*.07],.026,wood);
}
function fishingBoat(f,{size:[w,l,h]}){
  const shape=[[-.5,.007,1],[-.437,.217,.915],[-.31,.381,.822],[-.15,.472,.756],[.08,.494,.74],[.32,.457,.752],[.499,.354,.81]];
  const sections=shape.map(([z,r,y])=>({z:z*l,r:r*w,y:y*h}));
  for(const s of sides){
    const outer=({z,r,y})=>[[s*r,y,z],[s*r*.82,y*.472,z],[s*r*.41,.115*h,z],[0,0,z]];
    for(let j=1;j<sections.length;j++){
      const a=outer(sections[j-1]),b=outer(sections[j]);
      for(let k=0;k<3;k++)panel(f,[a[k],b[k],b[k+1],a[k+1]],0xe5e3d9);
      seam(f,[a[0],b[0]],.043,wood);
      panel(f,[[a[0][0]*.973,a[0][1]-.047,a[0][2]],[b[0][0]*.973,b[0][1]-.047,b[0][2]],[b[1][0]*.94,b[1][1],b[1][2]],[a[1][0]*.94,a[1][1],a[1][2]]],cream);
    }
  }
  const rear=sections.at(-1);panel(f,[[-rear.r,rear.y,rear.z],[rear.r,rear.y,rear.z],[rear.r*.51,.16*h,rear.z],[-rear.r*.51,.16*h,rear.z]],cream);
  f.slab([[0,-l*.496],[-w*.295,-l*.378],[-w*.424,-l*.255],[w*.424,-l*.255],[w*.295,-l*.378]],h*.793,.039,cream);
  f.box(0,h*.36,l*.12,w*.65,.048,l*.666,0xc8cac1);
  for(const [z,r] of [[-.16,.886],[.157,.918],[.40,.776]])f.box(0,h*.694,l*z,w*r,.051,l*.049,wood);
}
function roundTower(f,{size:[w,l,h]}){
  const r=w*.495,top=h*.812,colours=[0x98958a,0x8e8c81,0xa39e90,0x949384,0xa5a192];
  const rings=43,rb=y=>r*(1-.198*y/top);
  for(let k=0;k<rings;k++){
    const y=k*top/rings,dy=top/rings,r1=rb(y),r2=rb(y+dy);
    for(let j=0;j<13;j++){
      const a=(j+(k%2)*.49)*2*Math.PI/13;
      f.part(new CylinderGeometry(r2,r1,dy,3,1,true,a,2*Math.PI/13),colours[(j*3+k*7+j*k)%5],0,y+dy/2,0);
    }
  }
  for(let k=0;k<8;k++){const a=rb(top)*(1-k/8),b=rb(top)*(1-(k+1)/8);f.part(new CylinderGeometry(b,a,h*.188/8,24),colours[(k*2)%5],0,top+h*.188*(k+.5)/8,0);}
  for(const [a,v] of [[0,.18],[1.64,.349],[3.0,.475],[4.75,.61],[0,.746],[1.57,.746],[3.14,.746],[4.71,.746]]){
    const y=h*v,rad=rb(y);f.box(Math.sin(a)*rad,y,Math.cos(a)*rad,w*(v>.7?.098:.127),h*(v>.7?.037:.053),.082,0x484c48,0,a);
  }
}
function irishStation(f,{size:[w,l,h]}){
  const e=h*.828;f.box(0,e/2,0,w,e,l,0xaeaa9b);gable(f,0,0,w,l,e,h*.13,0x626962,grey);
  const z=-l*.505;f.box(0,h*.463,z,w*1.021,.107,.164,cream);
  for(const side of sides){for(const k of [-.319,0,.319])opening(f,w*k,h*.646,side*l*.505,w*.126,h*.227,side===-1?0:Math.PI,false);
    for(const k of [-.317,.317])opening(f,w*k,h*.257,side*l*.506,w*.135,h*.227,side===-1?0:Math.PI,false);}
  f.box(0,h*.193,z-.36,w*.255,h*.386,.79,cream);f.box(0,h*.14,z-.78,w*.092,h*.277,.04,0xa85846);
  gable(f,0,z-.36,w*.272,.91,h*.387,h*.084,grey,cream);
  for(const s of sides)f.box(s*w*.311,h*.944,l*.132,.59,h*.121,.72,grey);
}
export function irishDrawing(f,row){
  const draw={...irishUniforms,...irishHarbour,...irishBoats6,...irishShips6,...irishParade6,...irishBuildings6,...irishRoad6,...irishPeople6,...irishAir6,boot:fishingBoat,station:irishStation,glendalough:roundTower,"manuelles-bootsspil":slipWinch}[row.id];
  if(!draw)return false;draw(f,row);return true;
}
export function irishFinish(f,{id,size:[w,l,h]}){
  const tint=p=>dutchTint(f,p);
  if(id==="bergrettung"){tint({[0xdfdbc8]:0x407d6d});f.box(0,1.439,-1.954,1.13,.298,.019,cream);}
  if(id==="galway-hooker"||id==="currach")tint({[0x5b4b3e]:0x343c3b,[0x9e523c]:0xa34538,[0x8e6e4e]:id==="currach"?0x464644:wood});
  if(id==="atlantikkuste"){tint({[0xc1baa9]:cream,[0x66828a]:0x506d64});for(const side of sides)for(let j=0;j<68;j++){
    const z=l*(-.49+j*.01463),rr=.014;f.rod([side*w*.49,h*.62,z],[side*w*.024,h*.969,z],rr,j%3?0x9c8c68:0x81785d);}}
  if(id==="massey-ferguson-135"){for(const side of sides){f.box(side*w*.338,h*.596,l*.257,w*.222,h*.044,l*.339,0xa94f42);f.box(side*w*.079,h*.73,-l*.261,w*.167,h*.198,.021,iron);}
    f.box(0,h*.675,l*.181,w*.247,.078,l*.114,0x3d4240);}
  if(id==="seenotrettungsinsel-mit-verdeck")tint({[0xbc6b3d]:0x434747,[0xc97b41]:0xd76e37,[0xe28d47]:0xe89041});
  if(id==="mountain-rescue"){f.egg(0,1.683,.004,.304,.182,.298,0xaaa052);f.box(.095,1.264,-.15,.084,.076,.018,0x52758b);}
  if(id==="scania"){f.box(0,h*.788,l*.178,w*.898,h*.338,l*.508,0x777866);for(let j=0;j<6;j++)for(const s of sides)f.box(s*w*.452,h*.774,l*(-.047+j*.084),.024,h*.303,.036,iron);}
  if(id==="dublin"){for(const s of sides)f.box(s*w*.501,h*.305,0,.019,h*.236,l*.932,0x587652);f.box(0,h*.49,-l*.494,w*.911,h*.094,.058,0x477153);}
  if(id==="hook-lighthouse"){const radius=w*.256;for(let j=0;j<16;j++){const a=j*Math.PI/8;f.box(radius*Math.sin(a),h*.906,radius*Math.cos(a),.075,h*.095,.087,0xa55950,0,a);}}
}

