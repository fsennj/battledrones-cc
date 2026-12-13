import {mig} from "../slowakei/luft.mjs";
import {rotor} from "../tschechien/luft.mjs";
import {rotary as airbus} from "../ungarn/luft.mjs";
import {rotary as gazelle} from "../bosnien-herzegowina/luft.mjs";
import {blades,fin,plane,wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";

const sides=[-1,1],olive=0x758473,grey=0xaab3b6;
function roundel(f,x,y,z,r){
  for(const [i,[ratio,ink]] of [[1,0x9e4946],[.74,0x394d60],[.46,0xdcded4]].entries()){
    f.rod([x,y+i*.009,z],[x,y+(i+1)*.009,z],r*ratio,ink);
  }
}
function canopy(f,y,z,w,h,d,bars,ink){
  f.egg(0,y,z,w,h,d,"glass");canopyFrame(f,{y,z,width:w,height:h,depth:d},bars,ink);
}
function soko(f,{id,size:[w,l,h]}){
  const twin=id==="orao",ink=twin?0x879199:olive,y=twin?1.61:1.48,b=twin?.82:.65;
  f.hull([[-l*.5,.031,y-.09,.04],[-l*.394,b*.53,y,.43],[-l*.225,b*.89,y+.06,.63],[-l*.07,b,y+.07,.72],[l*.17,b*1.01,y+.07,.66],[l*.406,b*(twin?.94:.51),y+.16,twin?.43:.34]],ink,18);
  canopy(f,y+.63,-l*(twin?.23:.195),twin?1.02:.98,twin?.94:.87,l*(twin?.164:.27),twin?[.61]:[-.10,.62],ink);
  const wy=y+(twin?.40:-.22);
  for(const s of sides){
    const x=s*b*.96,zz=-l*.107;
    f.hull([[zz,.225,y,.37],[zz+.45,.32,y,.45],[l*.15,.27,y+.02,.41],[l*.29,.12,y+.06,.24]],ink,10);
    f.parts.at(-1).translate(x,0,0);
    f.box(x,y,zz-.016,.37,.53,.034,"frame",0,s*.09);
    const tip=l*(twin?.169:.097),root=-l*(twin?.125:.09);
    f.slab([[s*b*.56,root],[s*w*.493,tip],[s*w*.487,tip+l*.075],[s*b*.62,l*.181]],wy,.127,ink);
    f.slab([[0,l*.253],[s*w*.202,l*.387],[s*w*.19,l*.459],[0,l*.399]],y+.18,.083,ink);
    seam(f,[[s*w*.225,wy+.139,l*.173],[s*w*.454,wy+.139,tip+l*.052]],.014,"metal");
    f.rod([s*.65,y-.15,.67],[s*1.34,.267,.84],.075,"metal");wheel(f,s*1.34,.263,.84,.263);
    if(twin){
      f.rod([s*.42,y+.086,l*.28],[s*.42,y+.132,l*.431],.436,"metal",.35);
      f.rod([s*.42,y+.132,l*.431],[s*.42,y+.132,l*.435],.296,"rubber");
    }
  }
  if(!twin){
    f.rod([0,y+.17,l*.37],[0,y+.21,l*.446],.355,"metal",.288);
    f.rod([0,y+.21,l*.446],[0,y+.21,l*.45],.245,"rubber");
    threeTone(f,new Set([ink]),.50);
  }
  if(twin)fin(f,0,y+.30,l*.13,l*.30,h-y-.30,ink,.46);
  else{
    const fy=y+.27,fh=h-fy,z=l*.13;
    f.slab([[0,0],[fh,l*.133],[fh,l*.184],[0,l*.30]],0,.088,ink);
    f.parts.at(-1).rotateZ(Math.PI/2).translate(0,fy,z);
    for(const s of sides){
      for(const [j,colour] of [0x9e5146,0x4d627c,0xddd8cb].entries()){
        const yy=h-.62-j*.10,zz=z+l*.147;
        f.box(s*.057-.044,yy,zz,.030,.098,.45,colour);
      }
      f.box(s*w*.275,wy+.21,l*.107,.025,.16,.88,ink);
    }
  }
  wheel(f,0,.188,-l*.25,.188);
  roundel(f,w*.32,wy+.145,l*(twin?.134:.104),.25);
}
function lasta(f,{size:[w,l]}){
  const y=1.18;
  f.hull([[-l*.47,.26,y,.29],[-l*.38,.42,y,.42],[-l*.225,.46,y,.47],[l*.07,.46,y+.04,.45],[l*.27,.24,y+.15,.27],[l*.47,.08,y+.20,.13]],grey,14);
  f.hull([[-l*.471,.253,y,.28],[-l*.424,.36,y,.37]],0xb44746,14);
  canopy(f,y+.389,-.47,.86,.82,2.44,[-.11,.62],grey);
  for(const s of sides){
    f.slab([[0,-1.05],[s*w*.474,-.43],[s*w*.5,-.16],[s*w*.49,.34],[0,.82]],y-.265,.096,grey);
    f.slab([[0,2.09],[s*1.61,2.71],[s*1.56,3.17],[0,3.17]],y+.18,.076,grey);
    wheel(f,s*1.03,.207,.31,.207);
    f.box(s*.435,y-.028,-l*.32,.023,.13,.36,"frame");
  }
  fin(f,0,y+.19,1.87,1.57,1.38,grey,.55);
  blades(f,0,y,-l*.479,1.04,2,"prop","rubber");f.egg(0,y,-l*.486,.46,.46,.41,0xb44746);
  wheel(f,0,.145,-1.99,.145);roundel(f,w*.31,y-.159,-.011,.182);
}
export function aircraft(f,row){
  if(row.id==="mig29")return mig(f,row,roundel,false);
  if(row.id==="lasta")return lasta(f,row);
  if(row.id!=="c295")return soko(f,row);
  const [w,l,h]=row.size,wy=h*(.42+.205*.72);
  plane(f,{...row,family:"fourprop"},roundel,6,grey,[.202]);
  for(const s of sides){
    panel(f,[[s*w*.494,wy+.12,l*.084],[s*w*.518,wy+.98,l*.113],[s*w*.516,wy+.99,l*.139],[s*w*.491,wy+.12,l*.151]],grey);
    f.egg(s*w*.068,h*.283,.24,w*.063,h*.14,l*.28,grey);
  }
}
export function rotary(f,row){
  switch(row.id){
    case "h145":return airbus(f,row,roundel);
    case "gazela":return gazelle(f,row);
    default:return rotor(f,{...row,id:row.id==="mi35"?"mi35m":"mi17v5"},roundel);
  }
}
