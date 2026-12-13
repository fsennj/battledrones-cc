import {CylinderGeometry} from "three";
import {gable,opening} from "../tschechien/standort.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],slate=0x615e56,tuff=0x8e8072, ochre=0xa48262;
function polygon(f,z,base,top,r0,r1,ink,n){
  f.part(new CylinderGeometry(r1,r0,top-base,n),ink,0,(base+top)/2,z);
}
function tower(f,z,base,top,r,ink){
  const eave=base+(top-base)*.575;
  polygon(f,z,base,eave,r,r,ink,12);
  for(let j=0;j<8;j++){const a=j*Math.PI/4,x=Math.sin(a)*r,zz=z+Math.cos(a)*r;
    f.box(x,(base+eave)*.514,zz,r*.134,(eave-base)*.495,.051,0x4e4a43,0,a,0);}
  polygon(f,z,eave-.081,eave+.15,r*1.057,r*1.065,slate,12);polygon(f,z,eave+.15,top,r*1.07,.055,slate,12);
  f.rod([0,top,z],[0,top+.40,z],.041,slate);f.rod([-.13,top+.26,z],[.13,top+.26,z],.032,slate);
}
function apse(f,x,z,r,h,ink){f.part(new CylinderGeometry(r,r,h,10),ink,x,h/2,z);f.part(new CylinderGeometry(.03,r*1.07,h*.265,10),slate,x,h*1.132,z);}
export function haghpat(f,{size:[w,l,h]}){
  const e=h*.413;
  f.box(0,e*.506,0,w*.718,e,l*.895,tuff);
  gable(f,0,0,w*.746,l*.90,e,h*.157,slate,tuff);
  const z=-l*.057,start=f.parts.length;
  f.box(0,e*.508,0,l*.323,e,w*.948,tuff);gable(f,0,0,l*.339,w*.94,e,h*.173,slate,tuff);
  for(const g of f.parts.slice(start))g.rotateY(Math.PI/2).translate(0,0,z);
  tower(f,z,h*.519,h*.977,w*.283,tuff);
  for(const s of sides){opening(f,s*w*.475,e*.576,z,w*.094,e*.344,s<0?Math.PI/2:-Math.PI/2,true);
    for(const pos of [-.338,.303])opening(f,s*w*.36,e*.586,l*pos,w*.077,e*.315,s<0?Math.PI/2:-Math.PI/2,true);}
}
export function hayravank(f,{size:[w,l,h]}){
  const e=h*.394,z=-l*.216,w1=w*.49;
  f.box(0,e*.496,z,w1,e,l*.428,ochre);gable(f,0,z,w1,l*.422,e,h*.154,slate,ochre);
  for(const s of sides)apse(f,s*w*.154,z,w*.179,e*.91,ochre);
  apse(f,0,-l*.369,w*.168,e*.921,ochre);tower(f,z,h*.486,h*.978,w*.191,ochre);
  const z2=l*.183,body=w*.788;
  f.box(0,e*.508,z2,body,e,l*.441,tuff);gable(f,0,z2,body,l*.441,e,h*.112,slate,tuff);
  tower(f,z2,h*.477,h*.827,w*.184,tuff);
  for(const s of sides){for(const a of [.101,.273])opening(f,s*w*.399,e*.569,l*a,w*.072,e*.325,s<0?Math.PI/2:-Math.PI/2,true);}
  opening(f,0,e*.448,l*.407,w*.118,e*.58,Math.PI,true);
}
export function sanahin(f,{size:[w,l,h]}){
  const stone=0x7b7870,arch=9.3,n=24,deck=z=>h*(.541+.341*Math.cos(z*Math.PI/l)),soffit=z=>Math.abs(z)<arch?Math.sqrt(1-(z/arch)**2)*h*.752:0;
  for(let i=0;i<n;i++){
    const a=-l*.5+l*i/n,b=-l*.5+l*(i+1)/n;
    for(const s of sides){const x=s*w*.478;
      panel(f,[[x,soffit(a),a],[x,soffit(b),b],[x,deck(b),b],[x,deck(a),a]],i%4?stone:0x817c73);
      f.rod([x,deck(a)-.038,a],[x,deck(b)-.038,b],.16,stone);
      f.box(x,deck((a+b)/2)+.28,(a+b)/2,.247,.56,(b-a)*.941,0x827e76);}
    panel(f,[[-w*.477,soffit(a),a],[w*.477,soffit(a),a],[w*.477,soffit(b),b],[-w*.477,soffit(b),b]],0x675f56);
    panel(f,[[-w*.48,deck(a),a],[w*.48,deck(a),a],[w*.48,deck(b),b],[-w*.48,deck(b),b]],0x989185);
  }
}
export function hrazdan(f,{size:[w,l,h]}){
  const e=h*.658,pink=0xb39887;
  f.box(0,.16,0,w*.902,.32,l*.944,0xa99f92);f.box(0,e*.508,0,w*.867,e,l*.929,pink);
  gable(f,0,0,w*.887,l*.917,e,h*.126,0x8a8580,pink);
  f.box(0,h*.445,0,w*.958,h*.880,l*.356,pink);
  for(const s of sides){const x=s*w*.483;
    f.box(x,h*.429,0,.09,h*.734,l*.184,"glass");
    for(const t of sides){f.box(x+s*.072,h*.426,t*l*.089,.101,h*.763,.162,0xc8b5a1);
      for(const a of [.243,.342,.424])opening(f,s*w*.438,e*.492,t*l*a,1.04,e*.53,s<0?Math.PI/2:-Math.PI/2,true);}
    f.box(x+s*.058,h*.472,0,.105,.120,l*.185,0xb7b1a2);
    f.box(x+s*.091,h*.815,0,.137,.276,l*.27,0xbca995);
  }
  f.box(0,h*.89,0,w*.984,.28,l*.367,0xafa18f);f.box(0,h*.934,0,w*.950,.21,l*.359,pink);
}
export function aragats(f,{size:[w,l,h]}){
  // Individual polygonal pavilion seen near the middle of the station panorama.
  const r=Math.min(w,l)*.471,e=h*.271;
  polygon(f,0,0,e,r,r,0xb4aea0,16);polygon(f,0,e,h,r,.15,0xadb2b1,16);
  for(let j=0;j<16;j++){const a=j*Math.PI/8;
    f.rod([Math.sin(a)*r,e,Math.cos(a)*r],[Math.sin(a)*.11,h-.04,Math.cos(a)*.11],.046,0x909b9b);
    if(j%2===0)f.box(Math.sin(a)*r,e*.53,Math.cos(a)*r,.75,e*.503,.064,"glass",0,a,0);}
}
