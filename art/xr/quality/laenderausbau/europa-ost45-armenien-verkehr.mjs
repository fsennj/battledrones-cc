import {paint,watercraft} from "./europa-ost45-wasser.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {metro717,vl80} from "./europa-ost45-belarussischer-verkehr.mjs";
import {riga24} from "./europa-ost45-baltikum-verkehr.mjs";
import {aircraft} from "./europa-ost45-verkehr.mjs";
import {sarPatrol} from "./europa-ost45-estland-rettung.mjs";
import {build as caucasianModel} from "./kaukasus.mjs";
const sides=[-1,1],blue=0x335b9e,white=0xe4e1d5;
export function yerevanMetro(f,row){
  const [w,l,h]=row.size,green=0x71914e;
  metro717(f,row,green);
  const z=-l*.497;
  panel(f,[[-w*.40,h*.841,z],[w*.40,h*.841,z],[w*.42,h*.512,z-.032],[w*.31,h*.315,z-.052],[0,h*.235,z-.078],[-w*.31,h*.315,z-.052],[-w*.42,h*.512,z-.032]],0x35454b);
  f.box(0,h*.767,z-.069,w*.65,.238,.036,0x99a6a0);
  for(const s of sides){f.box(s*w*.501,h*.357,0,.034,.11,l*.92,white);f.egg(s*w*.347,h*.457,z-.071,.13,.14,.049,white);}
}
export function vl10(f,row){
  vl80(f,row);const [w,l]=row.size;
  for(const s of sides){f.egg(s*w*.287,2.348,-l*.497,.198,.184,.065,white);f.box(s*w*.493,2.72,0,.055,.064,l*.83,0x9eae9a);}
}
export function yerevanBus(f,row){riga24(f,row);paint(f,{[0x384c92]:0x3d9888,[0xe4e2d8]:0x4b9f92});
  const [w,l,h]=row.size;for(const s of sides){f.box(s*w*.485,h*.242,l*.047,.042,.212,l*.863,0xdddcd4);f.box(s*w*.491,h*.593,0,.035,.115,l*.856,0x40494e);}
}
export function mountainLandRover(f,row){
  sarPatrol(f,row);const [w,l,h]=row.size;
  paint(f,{[0x28477c]:0xce593f,[0xb94140]:0xd56a43});
  f.box(0,h*.963,l*.064,w*.839,.088,l*.59,0x464b4c);
  for(const s of sides){f.rod([s*w*.397,h*.967,-l*.221],[s*w*.397,h*1.004,-l*.221],.027,0x484a47);
    f.rod([s*w*.397,h*.999,-l*.224],[s*w*.397,h*.999,l*.342],.032,0x484a47);}
  f.box(0,h*.990,-l*.185,w*.437,.098,.12,0x3d608b);
}
export function sevanRaft(f,row,k){watercraft(f,row,k);paint(f,{[0xba6541]:0xc74639});const [w,l,h]=row.size;
  for(const s of sides){f.rod([s*w*.368,h*.445,-l*.276],[s*w*.408,h*.515,l*.261],.020,0xe7dca9);}
}
export function armenianLight(f,row){caucasianModel(f,{...row,id:"cessna"});}
export function flyone(f,row,k){
  aircraft(f,row,k);const [w,l,h]=row.size;
  paint(f,{[0x597c8d]:0xf0ede4,[0x707c80]:blue});
  for(const s of sides){
    panel(f,[[s*.069,h*.480,l*.379],[s*.071,h*.469,l*.422],[s*.074,h*.863,l*.464],[s*.07,h*.895,l*.438]],blue);
    const y=h*.39-w*.052*.47;
    panel(f,[[s*w*.49,y,l*.151],[s*w*.50,y,l*.183],[s*w*.502,y+.61,l*.191],[s*w*.5,y+.70,l*.168]],blue);
  }
}
