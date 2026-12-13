import {historicHangar,rescueBrage} from "./daenemark-nacharbeit4.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {opening,gable} from "../tschechien/standort.mjs";
import {person as sailor} from "../serbien/ljudi.mjs";
import {person as mechanic} from "../slowakei/standort.mjs";

const sides=[-1,1],black=0x414748,steel=0x8a9290,white=0xe2dfd3;
function sailorDress(f){
  sailor(f,{id:"mornar"});
  for(const s of sides){
    const a=[s*.18,1.371,-.102],b=[s*.04,1.391,-.13],v=[0,1.178,-.167];
    panel(f,[a,b,v],0x304b60);seam(f,[a,v],.008,white);}
  f.rod([0,1.684,0],[0,1.702,.002],.144,black,.146);
}
function apronCrew(f){
  mechanic(f,{id:"mechanik"});
  f.parts=f.parts.filter(p=>{if(p.userData.joint!=="torso")return true;p.computeBoundingBox();return p.boundingBox.min.y>1.50;});
  const torso=(levels,colour)=>{f.hull(levels,colour,14);f.parts.at(-1).rotateX(-Math.PI/2);};
  const high=0xc8d75e;
  torso([[.918,.214,-.012,.165],[1.16,.209,-.005,.185],[1.312,.22,.001,.183],[1.392,.14,.00,.14]],high);
  for(const y of [1.013,1.129])torso([[y,.219,-.007,.19],[y+.038,.218,-.007,.19]],0x9a9c91);
  for(const s of sides){
    seam(f,[[s*.160,1.387,-.091],[s*.085,1.23,-.18],[s*.018,1.177,-.19]],.016,0x596346);
    for(let j=0;j<5;j++){const x=s*(.109+(j%2)*.016),y=.202+j*.137;
      f.egg(x,y,-.068,.103+(j%2)*.03,.065,.061,j%2?0x736e4e:0x575c47);
      f.egg(x,y+.067,.068,.13,.080,.062,j%2?0x575c47:0x7a745a);}}
}
function powerCart(f,{size:[w,l,h]}){
  const tyre=.126*h,deck=.255*h,zBase=.05*l;
  f.box(0,deck,zBase,w*.95,h*.087,l*.69,steel);
  f.box(0,h*.573,zBase,w*.81,h*.548,l*.62,white);
  f.box(0,h*.91,zBase,w*.867,h*.063,l*.642,white);
  for(const s of sides){
    for(const z of [-.19,.286])f.wheel(s*w*.415,tyre,z*l,tyre,w*.116);
    f.box(s*w*.413,h*.784,zBase,.033,h*.106,l*.59,black);
    for(let j=0;j<5;j++)f.box(s*w*.436,h*.786,l*(-.230+j*.143),.032,h*.123,l*.013,white);
    f.box(s*w*.412,h*.558,l*.217,.028,h*.360,l*.148,steel);
    for(let j=0;j<13;j++)f.box(s*w*.432,h*(.399+j*.024),l*.217,.026,h*.012,l*.138,white);
    f.rod([s*w*.34,deck,-l*.264],[s*.047,deck+.045,-l*.492],.039,steel);}
  for(let k=0;k<4;k++){const loop=[];for(let j=0;j<=30;j++){const a=2*Math.PI*j/30;loop.push([w*(.453+k*.014),h*(.57+.211*Math.sin(a)),l*(-.148+.111*Math.cos(a))]);}seam(f,loop,.023,black);}
  f.box(0,h*.572,-l*.270,w*.267,h*.49,.076,steel);
  f.box(0,h*.702,-l*.281,w*.156,h*.117,.044,black);
}
function dragor(f,{size:[w,d,h]}){
  const yellow=0xc8ac74,tiles=0x885647,eave=h*.511,rise=h*.447;
  f.box(0,eave/2,0,w,eave,d,yellow);
  const offset=f.parts.length;gable(f,0,0,d,w,eave,rise,tiles,yellow);
  for(const part of f.parts.slice(offset))part.rotateY(Math.PI/2);
  for(const s of sides){
    for(const pos of [-.37,-.185,.19,.374])opening(f,w*pos,eave*.53,s*d*.502,w*.086,eave*.594,s<0?0:Math.PI);
    for(const t of [-.32,0,.32]){
      const x=w*t,z=s*d*.297,base=eave+rise*.396,rh=h*.104;
      f.box(x,base+rh*.34,z,w*.082,rh*.70,d*.198,yellow);
      gable(f,x,z,w*.091,d*.201,base+rh*.69,rh*.57,tiles,yellow);
      opening(f,x,base+rh*.34,s*d*.401,w*.063,rh*.67,s<0?0:Math.PI);}
    f.box(0,eave*.345,s*d*.508,w*.081,eave*.69,.12,black);
    opening(f,s*w*.503,eave*.53,0,w*.084,eave*.56,-s*Math.PI/2);
    opening(f,s*w*.503,eave+rise*.29,0,w*.072,eave*.35,-s*Math.PI/2);}
  f.box(-w*.282,h*.922,0,.61,h*.154,.67,0x88674f);
}
export function lightTrailer(f,{size:[w,l,h]}){
  const red=0xb74940;
  f.box(0,.49,l*.071,w*.91,.142,l*.74,steel);
  f.box(0,1.065,l*.09,w*.798,1.03,l*.67,red);
  f.box(0,1.613,l*.09,w*.83,.099,l*.69,red);
  for(const s of sides){for(const z of [-.043,.284])f.wheel(s*w*.438,.29,z*l,.288,.169);
    for(const z of [-.129,.105,.317]){
      f.box(s*w*.409,1.07,z*l,.032,.84,l*.16,0x94443e);
      f.box(s*w*.432,1.17,z*l,.033,.43,l*.114,black);}
    for(const z of [-.24,.424])f.rod([s*w*.447,.529,l*z],[s*w*.49,.105,l*z],.03,steel);
    f.rod([s*w*.378,.49,-l*.262],[0,.426,-l*.488],.036,steel);}
  for(const [y1,y2,r] of [[1.53,h*.51,.081],[h*.50,h*.72,.059],[h*.70,h*.933,.042]])f.rod([0,y1,l*.22],[0,y2,l*.22],r,steel);
  for(const s of sides){
    f.rod([0,h*.916,l*.22],[s*w*.41,h*.975,l*.22],.037,black);
    for(const q of [.17,.36]){const x=s*w*q;f.box(x,h*(.926+q*.124),l*.22,w*.197,.276,.204,black,-.46,0,s*.15);
      f.box(x,h*(.932+q*.124),l*.181,w*.171,.215,.068,white,-.46,0,s*.15);}}
}
export function danishLegacy(f,r){
  const draw=({halle:historicHangar,boot:rescueBrage,station:dragor,crew:apronCrew,deck:sailorDress,wagen:powerCart})[r.id];
  if(!draw)return false;
  draw(f,r);return true;
}
