import {bridge,hull,mast,rails} from "../kroatien/jadran.mjs";
import {Color} from "three";
import {paint,watercraft} from "./europa-ost45-wasser.mjs";
const sides=[-1,1],blue=0x286795,white=0xe4dfcd,coal=0x3e4140,orange=0xd27a3e,red=0x954e40;
function deckhouse(f,y,z,w,l,h) {
  const start=f.parts.length;bridge(f,0,y,z,w,l,h);
  paint({parts:f.parts.slice(start)},{[0x738385]:white,[0x606e70]:0xc8c4b6});
}
export function zarifa(f,{size:[w,l,h]}) {
  const d=h*.33;hull(f,w,l,d);paint(f,{[0x738385]:blue,[0x606e70]:0x878780});
  const roof=h*.588;
  for(const s of sides) {
    // The railway deck is open through the row of deep triangular side frames.
    const x=s*w*.454;
    f.box(x,roof,l*.034,.29,.81,l*.744,white);
    for(let i=0;i<10;i++){
      const z=l*(-.311+i*.076);f.rod([x,d*.993,z-l*.034],[x,roof,z],.318,white);
      f.rod([x,roof,z],[x,d*.993,z+l*.034],.318,white);
    }
    for(const xTrack of [.13,.31])f.box(s*w*xTrack,d+.073,l*.049,.090,.122,l*.747,coal);
  }
  f.box(0,roof,l*.049,w*.928,.49,l*.741,white);
  deckhouse(f,h*.443,-l*.303,w*.866,l*.183,h*.212);
  deckhouse(f,h*.648,-l*.219,w*.833,l*.357,h*.127);
  deckhouse(f,h*.766,-l*.237,w*.949,l*.248,h*.112);
  mast(f,0,h*.879,-l*.187,h*.116);
  for(const s of sides){
    f.egg(s*w*.414,h*.714,l*.034,w*.117,h*.098,l*.067,orange);
    f.box(s*w*.314,h*.691,l*.151,w*.126,h*.20,l*.058,white);
    f.box(s*w*.314,h*.798,l*.151,w*.124,h*.041,l*.058,coal);
  }
}
export function socar(f,{size:[w,l,h]}) {
  const d=h*.24,r=hull(f,w,l,d);
  paint(f,{[0x738385]:blue,[0x606e70]:0x718984});
  for(const s of sides){
    const edge=r.map(q=>q[s<0?0:1]);
    for(let i=1;i<edge.length;i++)f.rod(edge[i-1],edge[i],.254,coal);
    for(const z of [-.25,-.085,.09,.265])f.egg(s*w*.464,d*.91,l*z,.33,.96,.79,coal);
    rails(f,edge,.70,.05);
  }
  deckhouse(f,d,-l*.088,w*.657,l*.529,h*.165);
  deckhouse(f,h*.410,-l*.113,w*.591,l*.280,h*.162);
  mast(f,0,h*.576,-l*.104,h*.420);
  for(const s of sides){f.rod([s*w*.28,d,l*.053],[s*w*.27,h*.61,l*.065],.20,white);
    f.rod([s*w*.27,h*.61,l*.065],[s*w*.27,h*.63,l*.078],.20,coal);}
  f.box(0,d+.37,l*.313,w*.37,.74,l*.13,0x587c83);
}
export function gilavar(f,{size:[w,l,h]}) {
  const d=h*.302,r=hull(f,w,l,d);paint(f,{[0x738385]:blue,[0x606e70]:0x8e9390});
  for(const s of sides){rails(f,r.map(q=>q[s<0?0:1]),.82,.055);
    const x=s*w*.439;f.box(x,h*.424,l*.177,.25,h*.24,l*.553,white);
    for(let j=0;j<6;j++)f.box(x+s*.144,h*.425,l*(-.026+j*.078),.085,.95,1.47,"glass");
    for(const z of [-.053,.096,.248,.389])f.rod([x,h*.539,l*z],[x,h*.619,l*z],.092,white);
  }
  f.box(0,h*.540,l*.189,w*.91,.32,l*.534,white);
  f.box(0,h*.618,l*.162,w*.925,.23,l*.495,white);
  deckhouse(f,d,-l*.205,w*.811,l*.371,h*.237);deckhouse(f,h*.543,-l*.209,w*.762,l*.256,h*.128);
  mast(f,0,h*.670,-l*.248,h*.319);
  f.box(-w*.232,h*.698,l*.026,w*.148,h*.245,l*.054,coal);
  f.rod([-w*.232,h*.802,l*.027],[-w*.21,h*.84,l*.041],.322,orange);
}
export function caspianTanker(f,row,k) {
  watercraft(f,row,k);const [w,l,h]=row.size;
  // Paint only the lower hull surface, preserving its continuous chines.
  const d=Math.min(h*.36,w*.31),shade=new Color(red);
  for(const g of f.parts){
    const p=g.getAttribute("position"),c=g.getAttribute("color");
    if(new Color().fromBufferAttribute(c,0).getHex()!==0x414a4f)continue;
    for(let i=0;i<p.count;i++)if(p.getY(i)<d*.4)c.setXYZ(i,shade.r,shade.g,shade.b);
  }
  const z=-l*.075;f.rod([0,d,z],[0,h*.605,z],.186,coal);
  f.rod([0,h*.59,z],[w*.32,h*.676,z-l*.108],.126,white);
}
