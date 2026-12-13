import {Color} from "three";
import {carbody,bogies,maz203} from "./europa-ost45-nahverkehr.mjs";
import {yerevanMetro} from "./europa-ost45-armenien-verkehr.mjs";
import {aircraft} from "./europa-ost45-verkehr.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {parkedWiper,panel} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],navy=0x285391,sky=0x51abc1,white=0xe6e3d8,iron=0x41494d;
export function bakuBus(f,row){
  maz203(f,row);paint(f,{[0xe4b83d]:0xbc3d39});
  const [w,l,h]=row.size;
  f.box(0,h*.976,-l*.015,w*.72,.112,l*.357,0xddd9cc);
  for(const s of sides)f.box(s*w*.503,h*.264,l*.10,.046,.065,l*.704,0xd26b55);
}
export function bakuMetro(f,row){
  yerevanMetro(f,row);paint(f,{[0x71914e]:0x75477f,[0x35454b]:0x554158,[0x99a6a0]:0xc4b9c9});
  const [w,l,h]=row.size;f.box(0,h*.45,-l*.504,w*.381,.163,.057,iron);
  for(const s of sides){const z=-l*.505;
    f.box(s*w*.192,h*.652,z,w*.342,h*.208,.044,"glass");
    parkedWiper(f,s*w*.191,w*.309,h*.551,()=>z-.044);}
}
export function az8a(f,{size:[w,l,h],country}){
  const az=country==="AZ",base=az?white:0x4d87af,band=az?0xc2a251:0xddb44f;
  bogies(f,w,l,2,.592);
  carbody(f,w,l,[[1.02,.396,-.473,.482,iron],[1.44,.477,-.494,.492,navy],[2.06,.496,-.494,.493,navy],
    [2.32,.496,-.49,.493,band],[2.54,.494,-.484,.493,base],[3.59,.486,-.460,.491,base],[3.97,.433,-.449,.485,base],[4.10,.376,-.440,.478,iron]]);
  for(const s of sides){
    const face=(x,y)=>[s*x*w,y,l*(-.484+.024*(y-2.54)/1.05)-.032];
    panel(f,[face(.013,2.72),face(.388,2.77),face(.357,3.57),face(.013,3.60)],"glass");
    parkedWiper(f,s*w*.213,w*.333,2.76,y=>l*(-.484+.024*(y-2.54)/1.05)-.069);
    f.egg(s*w*.371,2.29,-l*.495,.183,.148,.081,white);
    f.box(s*w*.496,3.13,-l*.365,.07,.62,.95,"glass");
    for(let j=0;j<5;j++){
      const z=l*(-.174+j*.127);f.box(s*w*.494,3.141,z,.064,.648,l*.104,iron);
      for(let i=0;i<5;i++)f.box(s*w*.511,2.886+i*.123,z,.035,.040,l*.096,0x84929a);
    }
    const x=s*w*.157,z=l*.212;
    f.rod([x,4.124,z+.7],[x,h*.898,z-.65],.055,iron);f.rod([x,h*.898,z-.65],[x,h-.075,z+.12],.05,iron);
  }
  f.box(0,h-.045,l*.212+.12,w*.682,.09,.124,iron);f.box(0,2.39,l*.491,w*.358,2.23,.169,iron);
}
export function kamazCanvas(f,{size:[w,l,h]}){
  const olive=0x697a62,r=w*.218;chassis(f,w,l,r,[-.311,.126,.326]);cab(f,w*.92,-l*.476,-l*.208,h*.299,h*.877,.091,olive);
  f.box(0,h*.414,-l*.474,w*.577,.39,.111,iron);
  for(let j=0;j<4;j++)f.box(0,h*.355+j*.084,-l*.484,w*.562,.024,.038,olive);
  f.box(0,h*.28,-l*.469,w*.944,.163,.188,iron);lamps(f,w*.923,h*.305,-l*.489);
  const z=l*.164;f.box(0,h*.531,z,w*.934,h*.293,l*.639,olive);
  f.hull([[-.152,.402,.788,.181],[-.139,.452,.774,.217],[.463,.451,.773,.218],[.481,.416,.766,.188]].map(([zz,x,y,rh])=>[zz*l,x*w,y*h,rh*h]),0x788371,8);
  for(const s of sides){f.box(s*w*.449,h*.710,z,.061,h*.228,l*.623,0x79816f);
    for(let j=0;j<7;j++)f.box(s*w*.471,h*.587,l*(-.121+j*.094),.038,h*.208,.035,olive);}
}
export function azal(f,row,k){
  aircraft(f,row,k);const [w,l,h]=row.size;
  if(k==="heavyjet"){
    for(const g of f.parts){
      const c=g.getAttribute("color"),p=g.getAttribute("position");
      g.computeBoundingBox();const bb=g.boundingBox,front=bb.max.z<-l*.11;
      if((bb.min.y>h*.52&&bb.min.z>l*.16)||((bb.min.x>w*.135||bb.max.x<-w*.135)&&bb.max.y<h*.50&&!front))paint({parts:[g]},{[new Color().fromBufferAttribute(c,0).getHex()]:navy});
      else if(p.count>100&&bb.min.z<-.3*l&&bb.max.z>.2*l)paint({parts:[g]},{[new Color().fromBufferAttribute(c,0).getHex()]:white});
    }
    return;
  }
  const p=f.parts[0].getAttribute("position"),c=f.parts[0].getAttribute("color"),t=new Color();
  for(let i=0;i<p.count;i++){
    const y=p.getY(i);t.setHex(y<h*.39-w*.052*.46?white:y<h*.39-w*.052*.22?sky:navy);c.setXYZ(i,t.r,t.g,t.b);
  }
  paint(f,{[0x707c80]:navy});
  for(const s of sides){
    const y=h*.39-w*.052*.47;
    if(k==="regional")panel(f,[[s*w*.490,y,l*.151],[s*w*.50,y,l*.184],[s*w*.515,y+h*.102,l*.194],[s*w*.512,y+h*.114,l*.174]],navy);
    else panel(f,[[s*w*.487,y,l*.150],[s*w*.499,y,l*.183],[s*w*.526,y+.44,l*.212],[s*w*.527,y+.48,l*.206]],0xbbc4c6);
  }
}
