import {bridge,hull,mast,rails} from "../kroatien/jadran.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
const sides=[-1,1], iron=0x494b48, canvas=0xddd9c7,wood=0x775b43,red=0xb84442;
export function kaliakra(f,{size:[w,l,h]}){
  const deck=w*.341,depth=l*.805,shift=l*.078;
  const rings=hull(f,w,depth,deck);
  for(const g of f.parts)g.translate(0,0,shift);
  paint(f,{[0x738385]:0x343f41,[0x606e70]:0xa08b6e});
  for(const s of sides)rails(f,rings.map(r=>{const [x,y,z]=r[s<0?0:1];return [x,y,z+shift];}),.78,.048);
  const sprit=[0,deck*2.05,-l*.50];f.rod([0,deck*1.15,-l*.255],sprit,.143,wood,.087);
  const zs=[-.193,.036,.275],tops=[.899,.995,.812];
  for(let i=0;i<3;i++){
    const z=zs[i]*l,hh=h*tops[i];f.rod([0,deck,z],[0,hh,z+.36],.14,wood,.055);
    for(const s of sides)f.rod([s*w*.431,deck+.45,z+l*.041],[0,hh*.92,z+.30],.027,iron);
    if(i===0){
      for(const [height,span,dip] of [[.84,.461,.126],[.689,.554,.121],[.526,.627,.147],[.336,.705,.129]]){
        const y=hh*height,x=w*span;f.rod([-x,y,z],[x,y,z],.095,wood);
        panel(f,[[-x,y,z],[x,y,z],[x*1.055,y-hh*dip,z-.35],[0,y-hh*dip-.2,z-1],[-x*1.055,y-hh*dip,z-.35]],canvas);}
      for(let j=0;j<2;j++){const top=hh*(.92-.17*j),bow=-l*(.497-.064*j);
        f.rod([0,top,z],[0,sprit[1],bow],.026,iron);
        panel(f,[[.02,top-.3,z-.37],[.11,sprit[1]+.3,bow+.48],[.32,deck*1.82,z-l*.035]],canvas);}
    }else{
      const end=z+l*(i===1?.162:.159),y=hh*(i===1?.789:.725);
      f.rod([0,hh*.63,z],[0,y,end],.095,wood);
      f.rod([0,deck*1.52,z],[0,deck*1.62,end+.30],.097,wood);
      panel(f,[[0,hh*.628,z+.13],[0,y-.14,end],[.44,deck*1.68,end+.15],[.19,deck*1.55,z+.2]],canvas);
    }
  }
  f.box(0,deck*1.15,l*.206,w*.60,deck*.39,l*.12,canvas);
}
export function kiril(f,{size:[w,l,h]}){
  const d=h*.21,r=hull(f,w,l,d);paint(f,{[0x738385]:red,[0x606e70]:0x8a7d73});
  for(const s of sides){
    rails(f,r.map(q=>q[s<0?0:1]),.86,.055);
    const z=-l*.193;f.box(s*w*.303,d*1.59,z,.1,d*.298,l*.42,red);
  }
  f.box(0,d*1.36,-l*.144,w*.758,d*.83,l*.418,red);
  const level=d*1.76,step=h*.119;
  for(const [wid,len,z,y] of [[.802,.379,-.145,level],[.791,.280,-.170,level+step],[.86,.193,-.195,level+2*step]]){
    const first=f.parts.length;bridge(f,0,y,l*z,w*wid,l*len,step);
    // The bridge shares geometry with other civilian ships, its white finish belongs to RSV 421.
    const parts=f.parts.slice(first);paint({parts},{[0x738385]:0xe2ded5,[0x606e70]:0xc5c1b6});
  }
  const y=level+3*step;
  mast(f,0,y,-l*.128,h-y);f.egg(w*.206,y+.59,-l*.171,1.34,1.42,1.34,canvas);
  f.box(-w*.19,d*1.44,l*.105,w*.19,.59,l*.10,ochre);
  f.rod([-w*.19,d,l*.109],[-w*.19,d*2.3,l*.109],.25,ochre);
  f.rod([-w*.19,d*2.3,l*.109],[-w*.248,d*2.81,l*.295],.226,ochre);
}
const ochre=0xc59a4d;
export function balchik(f,{size:[w,l,h]}){
  f.hull([[-.50,.012,.761,.118],[-.31,.385,.515,.362],[-.04,.487,.431,.407],[.19,.461,.429,.391],[.43,.342,.481,.351],[.49,.289,.526,.288]].map(([z,x,y,d])=>[z*l,x*w,y*h,d*h]),0x5588a6,12);
  f.egg(0,h*.777,0,w*.79,h*.055,l*.77,0x6e8e8c);
  for(const z of [-.264,-.019,.216])f.box(0,h*.829,z*l,w*(.72-Math.abs(z)*.48),.063,l*.055,wood);
  for(const s of sides)for(const [a,b,xa,xb] of [[-.484,-.31,.039,.358],[-.31,-.04,.358,.463],[-.04,.23,.463,.442],[.23,.468,.442,.299]]){
    f.rod([s*w*xa,h*(a<-.40?.891:.805),l*a],[s*w*xb,h*.805,l*b],.045,0x948775);}
}
