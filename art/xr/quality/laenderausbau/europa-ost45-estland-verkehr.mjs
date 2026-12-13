import {panel,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";
import {carbody} from "./europa-ost45-nahverkehr.mjs";
import {TorusGeometry} from "three";
const sides=[-1,1],blue=0x346998,pale=0xe0ded3,dark=0x384045,orange=0xd15c37;
function wheelset(f,w,z,r,spacing){
  f.box(0,r+.1,z,w*.67,.38,spacing+.48,dark);
  for(const t of sides)for(const s of sides)f.wheel(s*w*.327,r,z+t*spacing*.5,r,.158);
}
export function kt4(f,{size:[w,l,h]}){
  const top=h*.853,half=l*.495;
  for(const end of sides){
    const first=f.parts.length;
    carbody(f,w,half,[[.59,.42,-.479,.475,blue],[.99,.493,-.49,.493,blue],[1.461,.497,-.476,.489,pale],[2.59,.474,-.439,.48,blue],[top,.423,-.423,.465,blue]]);
    for(const s of sides){for(let i=0;i<5;i++){const z=half*(-.342+i*.17);f.box(s*w*.492,2.04,z,.038,.748,half*.15,"glass");}
      if((s===1)===(end===-1))for(const pos of [-.360,.319])for(const sign of sides){f.box(s*w*.508,1.49,half*pos+sign*.214,.034,1.55,.394,dark);f.box(s*w*.520,1.93,half*pos+sign*.214,.024,.68,.283,"glass");}
      const face=y=>half*(-.476+(y-1.461)*.037/(2.59-1.461))-.026;
      panel(f,[[s*.017,1.65,face(1.65)],[s*w*.383,1.65,face(1.65)],[s*w*.361,2.48,face(2.48)],[s*.017,2.48,face(2.48)]],"glass");
      if(end<0)parkedWiper(f,s*w*.17,w*.32,1.665,face);
      f.egg(s*w*.339,1.24,-half*.489,.16,.146,.06,pale);
    }
    for(const g of f.parts.slice(first)){if(end>0)g.rotateY(Math.PI);g.translate(0,0,end*l*.252);}
    wheelset(f,w,end*l*.235,.341,1.92);
  }
  for(let i=-3;i<=3;i++){f.box(0,1.69,i*.091,w*(.823-(i%2===0?.049:0)),1.97,.094,i%2===0?dark:0x73787a);}
  const z=-l*.272;for(const s of sides)for(const t of sides){
    const x=s*.285;f.rod([x,top+.034,z+t*.32],[x,h*.936,z+t*.68],.033,dark);
    f.rod([x,h*.936,z+t*.68],[x,h-.03,z],.032,dark);}
  f.box(0,h-.02,z,w*.607,.04,.069,dark);
}
export function flirt(f,{size:[w,l,h]}){
  const top=h*.897;
  wheelset(f,w,-l*.283,.431,2.43);wheelset(f,w,l*.394,.431,2.43);
  carbody(f,w,l,[[.64,.434,-.469,.485,dark],[1.13,.483,-.493,.489,dark],[1.38,.493,-.49,.489,orange],[1.61,.497,-.475,.489,orange],[3.07,.495,-.416,.484,0xaaaead],[3.54,.471,-.397,.48,orange],[top,.403,-.376,.468,0x777e7e]]);
  const face=y=>-l*(.475-(y-1.61)*.059/1.46)-.054;
  panel(f,[[-w*.383,1.61,face(1.61)],[w*.383,1.61,face(1.61)],[w*.391,3.04,face(3.04)],[w*.324,3.41,face(3.41)],[-w*.324,3.41,face(3.41)],[-w*.391,3.04,face(3.04)]],0x252c31);
  panel(f,[[-w*.35,1.97,face(1.97)-.034],[w*.35,1.97,face(1.97)-.034],[w*.291,3.15,face(3.15)-.034],[-w*.291,3.15,face(3.15)-.034]],"glass");
  for(const s of sides){parkedWiper(f,s*w*.157,w*.314,2.00,y=>face(y)-.05);
    for(let i=0;i<10;i++){const z=l*(-.302+i*.078);f.box(s*w*.496,2.49,z,.045,.87,l*.069,"glass");}
    const dz=l*.064;for(const t of sides){f.box(s*w*.503,1.978,dz+t*.344,.041,2.047,.661,orange);f.box(s*w*.516,2.46,dz+t*.344,.035,.77,.489,"glass");}
    f.egg(s*w*.36,1.48,face(1.48),.21,.21,.094,pale);}
  f.box(0,2.27,l*.490,w*.372,2.451,.21,dark);f.box(0,2.4,l*.5,.8,1.22,.12,0x6c7174);
  f.box(0,top+.10,l*.179,w*.668,.23,l*.272,0x858a8a);f.box(0,top+.24,l*.196,w*.533,.096,l*.18,dark);
}
export function fordson(f,{size:[w,l,h]}){
  const steel=0x36578a,gold=0xc39b45,r=h*.425;
  for(const s of sides)for(const [z,rad] of [[l*.268,r],[-l*.324,r*.606]]){
    const x=s*w*(z<0?.369:.398),t=rad*.093;
    f.part(new TorusGeometry(rad-t,t,6,26),dark,x,rad,z,0,Math.PI/2,0);
    f.rod([x-s*.046,rad,z],[x+s*.053,rad,z],rad*.205,gold);
    for(let i=0;i<(z<0?5:10);i++){let a=i*2*Math.PI/(z<0?5:10);
      f.rod([x,rad,z],[x,rad+Math.cos(a)*(rad-.044),z+Math.sin(a)*(rad-.044)],rad*(z<0?.074:.035),gold);}
    if(z>0)for(let j=0;j<14;j++){const a=j*Math.PI/7;f.box(x,rad+Math.cos(a)*rad,z+Math.sin(a)*rad,.227,.047,.136,dark,a);}
  }
  f.rod([-w*.407,r,l*.268],[w*.407,r,l*.268],.121,steel);f.rod([-w*.371,r*.605,-l*.324],[w*.371,r*.605,-l*.324],.078,steel);
  f.box(0,r*.87,-l*.025,w*.31,r*.48,l*.699,steel);
  f.egg(0,h*.672,-l*.172,w*.379,h*.339,l*.532,steel);f.box(0,h*.58,-l*.410,w*.332,h*.409,.149,steel);
  f.box(0,h*.576,-l*.438,w*.266,h*.323,.048,dark);
  for(let i=-3;i<=3;i++)f.box(i*w*.035,h*.58,-l*.450,.020,h*.304,.025,steel);
  for(const s of sides){f.box(s*w*.191,h*.495,-l*.161,.077,.179,l*.305,steel);f.box(s*w*.251,h*.34,l*.203,w*.181,.08,l*.272,steel);}
  f.rod([0,h*.396,l*.245],[0,h*.679,l*.254],.047,dark);f.egg(0,h*.68,l*.255,.42,.078,.305,dark);
  f.rod([0,h*.444,l*.068],[0,h*.826,l*.149],.038,dark);f.part(new TorusGeometry(.157,.016,6,20),dark,0,h*.838,l*.147,1.08);
  f.rod([w*.099,h*.745,-l*.227],[w*.099,h*.984,-l*.227],.037,steel);
}
