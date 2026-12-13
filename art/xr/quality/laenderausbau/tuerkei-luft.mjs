import {atlas} from "../bundeswehr/luft.mjs";
import {jets} from "../polen/luft.mjs";
import {blades,fin,wheel} from "../bundesheer/luftfahrt.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],red=0xaf3e3e,white=0xe2e0d7,olive=0x74755e;
function roundel(f,x,y,z,r){
  for(const [i,c] of [red,white,red].entries())f.rod([x,y+.009*i,z],[x,y+.009*(i+1),z],r*(1-.3*i),c);
}
function canopy(f,z,y,width,height,length,frame){
  f.egg(0,y,z,width,height,length,"glass");
  for(const t of [-.65,.23,.69]){
    const scale=Math.sqrt(1-t*t);
    seam(f,Array.from({length:13},(_,j)=>{const a=Math.PI*j/12;return [Math.cos(a)*width*.5*scale,y+Math.sin(a)*height*.5*scale,z+t*length*.5];}),.033,frame);
  }
}
function atak(f){
  f.hull([[-4.9,.18,1.38,.20],[-4.38,.42,1.40,.42],[-3.31,.55,1.51,.57],[-1.3,.61,1.64,.76],[.23,.74,1.68,.76],[1.63,.68,1.69,.61],[2.64,.40,1.89,.38],[6.45,.12,2.14,.17]],olive,12);
  canopy(f,-3.20,1.88,1.00,.90,1.98,olive);canopy(f,-1.83,2.31,1.10,.96,2.04,olive);
  for(const s of sides){
    f.egg(s*.63,2.12,.46,.79,.87,2.66,olive);
    f.egg(s*.63,2.20,-.74,.54,.57,.36,"frame");
    f.rod([s*.64,2.20,1.25],[s*.65,2.22,1.85],.249,"metal",.185);
    f.slab([[s*.44,-.83],[s*2.30,-.16],[s*2.28,.37],[s*.48,.58]],1.54,.13,olive);
    f.rod([s*.50,1.07,-2.10],[s*.97,.34,-2.52],.087,"metal");wheel(f,s*.97,.33,-2.54,.33);
    f.slab([[s*.12,4.59],[s*1.43,4.92],[s*1.45,5.24],[s*.12,5.11]],2.19,.075,olive);
  }
  f.egg(0,1.12,-4.66,.61,.57,.51,0x54574c);
  fin(f,0,2.17,5.35,1.6,1.45,olive,.57);
  blades(f,-.26,3.26,6.26,1.03,2,"tail","rubber");
  f.rod([0,2.17,5.88],[0,.23,5.62],.078,"metal");wheel(f,0,.21,5.62,.21);
  f.rod([0,2.30,0],[0,3.60,0],.125,"metal");f.egg(0,3.59,0,.66,.23,.66,"metal");
  blades(f,0,3.63,0,5.95,5,"main","rubber");
}
function trainer(f,row){
  const jet=row.id==="hurjet",[w,l]=row.size,ink=jet?white:0xe8e5db,y=jet?1.68:1.4;
  f.hull([[-.50,.018,0,.04],[-.40,.36,.06,.32],[-.25,.55,.05,.51],[-.12,.64,0,.66],[.05,.64,0,.64],[.26,.49,.15,.45],[.46,jet?.35:.12,.21,jet?.36:.15]].map(([z,b,dy,h])=>[z*l,b,y+dy,h]),ink,16);
  canopy(f,-l*.14,y+.50,jet?1.02:1.01,jet?.92:.85,l*(jet?.255:.284),ink);
  for(const s of sides){
    const shoulder=jet?-.14:-.115,tip=jet?.12:-.027;
    f.slab([[s*.38,l*shoulder],[s*w*.48,l*tip],[s*w*.50,l*(tip+.029)],[s*w*.475,l*(tip+.085)],[s*.43,l*.20]],y-.24,.13,ink);
    f.slab([[s*.40,l*(shoulder+.04)],[s*w*.467,l*(tip+.021)],[s*w*.48,l*(tip+.048)],[s*.43,l*(shoulder+.105)]],y-.107,.016,jet?red:0xbb7760);
    f.slab([[0,l*.273],[s*w*.179,l*.375],[s*w*.183,l*.432],[0,l*.416]],y+.228,.083,ink);
    if(jet){
      f.hull([[-l*.162,.205,y-.04,.35],[-l*.095,.315,y-.06,.37],[l*.19,.22,y-.09,.28]],white,10);f.parts.at(-1).translate(s*.64,0,0);
      f.egg(s*.66,y-.02,-l*.161,.39,.62,.11,"frame");
    }
    wheel(f,s*(jet?1.13:1.18),jet?.29:.24,l*.062,jet?.29:.24);
  }
  fin(f,0,y+.24,l*.20,l*.276,jet?2.51:1.63,ink,jet?.53:.41);
  f.slab([[0,0],[.90,.59],[.90,.94],[0,.34]],0,.023,red);
  f.parts.at(-1).rotateZ(Math.PI/2).translate(.019,y+(jet?1.44:.77),l*.33);
  if(jet)f.rod([0,y+.2,l*.443],[0,y+.2,l*.472],.356,"frame",.30);
  else{blades(f,0,y,-l*.435,1.16,4,"prop","rubber");f.egg(0,y,-l*.46,.52,.52,.70,"metal");}
  wheel(f,0,.197,-l*.29,.197);roundel(f,w*.32,y-.09,l*(jet?.114:.041),.25);
}
export function air(f,row){
  if(row.id==="a400m")return atlas(f,row,roundel);
  if(row.id==="f16c")return jets(f,{...row,id:"f16"},roundel,false);
  if(row.id==="atak")return atak(f);
  trainer(f,row);
}
