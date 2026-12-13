import {tracked as yugoslav,green} from "../slowenien/land.mjs";
import {tracked as soviet} from "../slowakei/land.mjs";
import {wheeled as humvee} from "../usa/land.mjs";
import {wheeled as ambulance} from "../bosnien-herzegowina/land.mjs";
import {panelBody,canvasBody} from "../bundesheer/land-aussendetails.mjs";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {panel,seam,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";

const sides=[-1,1],olive=0x686e52,dark=0x46503f,edge=0x788063;
export function tracked(f,row){
  if(row.id!=="t72"){
    yugoslav(f,row);threeTone(f,new Set([green]),.68);return;
  }
  soviet(f,{...row,size:[row.size[0],row.size[1],2.33]});
  for(const s of sides){
    for(let i=0;i<5;i++){
      const a=.20+i*.26,x=s*1.25*Math.sin(a),z=-.32-1.24*Math.cos(a);
      f.box(x,1.89,z,.38,.32,.28,olive,-.25,-s*a);
    }
    for(let j=0;j<3;j++)f.box(s*1.63,1.19,-1.71+j*.74,.15,.49,.66,olive);
  }
  f.rod([.48,2.12,-.21],[.48,2.39,-.21],.14,dark);
  f.box(.48,2.51,-.21,.36,.30,.38,olive);f.box(.48,2.53,-.415,.23,.15,.034,"glass");
}
function roof(f,y,z){
  f.rod([0,y,z],[0,y+.12,z],.36,dark);
  f.box(0,y+.31,z,.48,.43,.53,olive);
  f.box(.26,y+.43,z-.045,.25,.30,.36,dark);f.box(.26,y+.45,z-.239,.17,.125,.03,"glass");
  f.rod([-.13,y+.39,z-.25],[-.13,y+.39,z-.92],.048,dark);
}
function protectedVehicle(f,{id,size:[w,l]}){
  const eight=id==="lazar",front=-l*.485,rear=l*.478,wind=front+(eight?.62:1.20);
  const base=eight?.89:.91,top=eight?2.44:2.30,rake=eight?.88:.45,r=eight?.55:.51;
  chassis(f,w,l,r,eight?[-.329,-.13,.13,.326]:[-.31,.31]);
  panelBody(f,w*.91,front,rear,base,1.31,1.45,.37,.15,dark);
  if(!eight)panelBody(f,w*.79,front,wind+.25,1.05,1.43,1.59,.18,.08,olive);
  panelBody(f,w*.89,wind,rear,1.17,top,top+.03,rake,.18,olive);
  const slope=rake/(top-1.17),angle=Math.atan(slope),face=y=>wind+(y-1.17)*slope;
  const cy=top-.37;
  for(const s of sides){
    const x=s*w*.207;
    f.box(x,cy,face(cy)-.035,w*.375,.49,.065,"frame",angle);
    f.box(x,cy,face(cy)-.080,w*.337,.40,.032,"glass",angle);
    parkedWiper(f,x,w*.31,cy-.20*Math.cos(angle),y=>face(y)-.098);
    const first=wind+rake+.40,last=rear-.66,n=eight?6:3,step=(last-first)/(n-1);
    for(let j=0;j<n;j++){
      const z=first+j*step,x=s*w*.446;
      const paneWidth=step*(eight?.72:.56);
      f.box(x,cy,z,.073,.46,paneWidth+.065,"frame");f.box(x+s*.046,cy,z,.033,.355,paneWidth,"glass");
      if(!eight||j===0){
        const xx=x+s*.026,dz=step*.47;
        seam(f,[[xx,1.25,z-dz],[xx,2.19,z-dz],[xx,2.19,z+dz],[xx,1.25,z+dz],[xx,1.25,z-dz]],.022,dark);
        f.box(xx+s*.034,cy-.36,z+dz*.66,.04,.055,.15,dark);
      }
    }
    for(const az of (eight?[-.329,-.13,.13,.326]:[-.31,.31])){
      const z=az*l,x=s*w*.433;
      f.slab([[x-s*.17,z-r*.90],[x+s*.16,z-r*.75],[x+s*.16,z+r*.75],[x-s*.17,z+r*.90]],r*2+.07,.09,olive);
    }
    if(!eight){
      for(const az of [-.31,.31]){
        const z=az*l,xx=s*w*.474;
        // Three folded plates follow the arch while the tread face stays exposed.
        const profile=[[-.71,.83],[-.53,1.28],[.48,1.28],[.70,.85]];
        for(let j=1;j<profile.length;j++){
          const [za,ya]=profile[j-1],[zb,yb]=profile[j];
          panel(f,[[xx,ya,z+za],[xx,yb,z+zb],[xx-s*.35,yb,z+zb],[xx-s*.35,ya,z+za]],olive);
          panel(f,[[xx,ya,z+za],[xx,yb,z+zb],[xx,yb-.104,z+zb],[xx,ya-.104,z+za]],dark);
        }
      }
      for(let j=0;j<2;j++)f.box(s*w*.453,1.04,wind+.66+j*.82,.14,.10,.69,dark);
    }
    const end=rear-.06;
    f.box(s*w*.369,1.42,end,.13,.14,.12,"red");
    f.rod([s*w*.414,1.99,first-.35],[s*w*.52,2.12,first-.39],.027,"metal");
    f.box(s*w*.52,2.17,first-.4,.11,.21,.07,"frame");
  }
  f.box(0,1.58,rear-.014,w*.70,1.12,.095,dark);
  f.box(0,1.58,rear+.051,w*.655,1.02,.046,olive);
  if(!eight)f.box(0,1.59,rear+.083,.035,1.02,.025,dark);
  roof(f,top+.04,eight?-.63:.31);
  const lampZ=front+(eight?.34:.17);
  for(const s of sides)f.box(s*w*.36,1.23,lampZ,.37,.26,.27,olive);
  lamps(f,w,1.23,lampZ-.14);
  if(!eight){
    f.box(0,1.20,front+.10,w*.53,.26,.11,dark);
    for(let i=-4;i<=4;i++)f.box(i*.127,1.21,front+.033,.038,.19,.042,edge);
  }
  threeTone(f,new Set([olive,edge]),eight?.89:.99);
}
function cargo(f,{id,size:[w,l,h]}){
  const ntv=id==="ntv",long=id==="fap2228",front=-l*.48,rear=l*.48;
  const near=ntv?-.19:front+2.06,top=ntv?1.94:2.71,deck=ntv?1.05:1.32;
  chassis(f,w,l,ntv?.39:.51,long?[-.31,.14,.34]:[-.31,.31]);
  const nose=front+(ntv?.90:0);
  if(ntv)panelBody(f,w*.85,front,nose+.21,.71,1.07,1.20,.08,.03,olive);
  cab(f,w*.88,nose,near-.07,ntv?.85:1.08,top,ntv?.36:.19,olive);lamps(f,w,ntv?.97:1.18,front);
  f.box(0,ntv?.73:.89,front-.02,w*.94,.18,.17,dark);
  const z=(near+rear)/2,d=rear-near;
  f.box(0,deck,z,w*.92,.15,d,olive);
  for(const s of sides){
    f.box(s*w*.448,deck+.28,z,.085,.48,d,olive);
    for(let j=0;j<5;j++)f.box(s*w*.47,deck+.28,near+d*(j+.36)/5,.06,.46,.075,dark);
    f.box(0,deck+.28,s===1?rear:near,w*.90,.47,.07,olive);
  }
  
  if(!ntv){
    const first=f.parts.length;
    canvasBody(f,w,l,h,deck);
    const factor=(rear-near-.06)/(.61*l);
    for(const part of f.parts.slice(first))part.scale(1,1,factor).translate(0,0,near+.03+.14*l*factor);
    for(let j=0;j<4;j++)f.box(0,1.29+j*.085,front-.035+j*.007,w*.49,.04,.04,dark);
    threeTone(f,new Set([olive]),.76);
  }
}
function nora(f,[w]){
  const front=-4.62,deck=1.43;
  chassis(f,w,10.34,.58,[-.344,-.159,.192,.365]);
  cab(f,w*.90,front,-2.22,1.15,2.82,.233,olive);
  f.box(0,.92,front-.066,w*.93,.22,.21,dark);
  f.box(0,1.42,front-.022,w*.55,.49,.10,dark);
  for(let j=0;j<7;j++)f.box(0,1.20+j*.070,front-.084,w*.49,.031,.027,edge);
  lamps(f,w,1.53,front-.083);
  f.box(0,deck,1.26,w*.92,.27,7.20,olive);
  panelBody(f,w*.81,-2.09,.33,deck+.12,2.32,2.36,.20,.081,olive);
  panelBody(f,w*.90,.41,4.89,deck+.15,2.82,3.47,.28,.14,olive);
  for(const side of sides){
    const x=side*w*.459;
    f.box(x,2.16,3.40,.08,.93,2.39,olive);
    for(let j=0;j<4;j++)f.box(x+side*.05,2.15,2.45+j*.60,.035,.79,.042,dark);
    for(const z of [.47,4.28]){
      f.box(side*w*.441,1.44,z,.245,.98,.39,dark,0,0,side*.10);
      f.box(side*w*.46,.97,z,.37,.095,.49,olive);
    }
  }
  f.egg(0,2.99,1.58,1.06,.91,1.32,dark);
  f.rod([0,3.08,1.34],[0,3.08,-5.88],.172,olive,.092);
  f.rod([0,3.08,-5.78],[0,3.08,-6.16],.156,"metal",.131);
  f.rod([-.51,2.82,-3.42],[-.51,2.93,-3.42],.285,olive);
  threeTone(f,new Set([olive,edge]),.62);
}
export function wheeled(f,row){
  switch(row.id){
    case "lazar":case "milos":return protectedVehicle(f,row);
    case "nora":return nora(f,row.size);
    case "sanvoz":return ambulance(f,{...row,id:"rettung"});
    case "humvee":return humvee(f,row);
    default:return cargo(f,row);
  }
}
