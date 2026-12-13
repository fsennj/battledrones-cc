import {panel,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {carbody,bogies} from "./europa-ost45-nahverkehr.mjs";
import {aircraft,landVehicle} from "./europa-ost45-verkehr.mjs";
import {cfr060} from "./europa-ost45-rumaenien-verkehr.mjs";
import {lietuvosAircraft} from "./europa-ost45-litauen.mjs";
import {paint} from "./europa-ost45-wasser.mjs";

const sides=[-1,1], dark=0x3c4243, ivory=0xe6dec7, orange=0xcf763b, blue=0x296b9c;
export function bd46(f,row){
  cfr060(f,row);
  paint(f,{[0x34588c]:blue,[0xa3b1bf]:blue,[0xb85d4d]:0xe7b938,[0xe7e2d3]:0xedc045});
  const [w,l]=row.size;
  for(const s of sides){
    f.box(0,2.69,s*l*.492,w*.89,.26,.073,0xe2b641);
    f.box(s*w*.498,1.67,0,.034,.12,l*.94,0xe8bf42);
  }
}
export function t6a2(f,{size:[w,l,h]}){
  const top=h*.836;
  bogies(f,w,l,2,.327);
  carbody(f,w,l,[[.64,.39,-.477,.477,orange],[.96,.483,-.494,.494,orange],[1.51,.492,-.488,.488,orange],[1.59,.490,-.48,.484,ivory],[top-.19,.471,-.451,.466,ivory],[top,.421,-.439,.457,ivory]]);
  for(const s of sides){
    for(let i=0;i<8;i++){const z=l*(-.375+i*.105);f.box(s*w*.485,2.13,z,.039,.81,l*.087,"glass");}
    if(s>0)for(const p of [-.374,-.003,.363])for(const t of sides){const z=l*p+t*.253;
      f.box(s*w*.497,1.64,z,.037,1.68,.47,ivory);f.box(s*w*.507,1.84,z,.027,1.20,.33,"glass");}
    const face=y=>-l*(.48-.029*(y-1.59)/(top-.19-1.59))-.027;
    panel(f,[[s*.016,1.69,face(1.69)],[s*w*.419,1.69,face(1.69)],[s*w*.382,top-.35,face(top-.35)],[s*.016,top-.35,face(top-.35)]],"glass");parkedWiper(f,s*w*.204,w*.378,1.70,face);
    f.egg(s*w*.33,1.217,-l*.494,.218,.195,.073,ivory);
    const x=s*w*.134,z=-l*.25;for(const t of sides){
      f.rod([x,top+.043,z+t*.39],[x,h*.925,z+t*.83],.035,dark);f.rod([x,h*.925,z+t*.83],[x,h-.035,z],.034,dark);}
  }
  f.box(0,top-.132,-l*.451,w*.70,.24,.045,dark);
  f.box(0,h-.03,-l*.25,w*.64,.055,.083,dark);
}
export function bulgarianLorry(f,row,k){
  landVehicle(f,row,k);const [w,l,h]=row.size;
  paint(f,{[0x916648]:0x6891b3});
  const z=-l*.488;
  f.box(0,h*.507,z,w*.609,h*.299,.09,0xa8524a);
  for(let j=0;j<6;j++)f.box(0,h*(.40+j*.042),z-.054,w*.568,.022,.029,dark);
  for(const s of sides)f.egg(s*w*.374,h*.392,z-.046,.179,.181,.062,ivory);
}
export function sofiaAmbulance(f,{size:[w,l,h]}){
  const r=w*.207,chest=0x8a8570,olive=0x716e59;
  chassis(f,w,l,r,[-.30,.279]);f.box(0,r*1.69,0,w*.834,.23,l*.889,olive);
  f.box(0,h*.425,-l*.364,w*.739,h*.169,l*.224,olive);
  cab(f,w*.808,-l*.253,-l*.051,r*1.61,h*.796,.153,chest,true);
  f.box(0,h*.578,l*.198,w*.944,h*.641,l*.504,chest);
  f.box(0,h*.873,l*.098,w*.948,h*.182,l*.707,chest);
  f.box(0,h*.922,-l*.069,w*.953,h*.076,l*.374,0x6b9074);
  f.box(0,h*.408,-l*.478,w*.477,.291,.053,dark);
  for(let i=-4;i<=4;i++)f.box(i*w*.047,h*.41,-l*.483,.024,.238,.031,0x97988a);
  f.box(0,h*.26,-l*.469,w*.905,.13,.19,dark);
  lamps(f,w*.856,h*.424,-l*.473);
  for(const s of sides){f.egg(s*w*.321,h*.97,-l*.08,.18,.16,.18,0x3d6084);
    f.box(s*w*.478,h*.617,l*.195,.04,h*.39,l*.17,ivory);
    f.box(s*w*.49,h*.615,l*.195,.026,h*.289,.122,0xb84b43);f.box(s*w*.495,h*.615,l*.195,.028,.122,h*.28,0xb84b43);
  }
}
export function bulgarianAircraft(f,row,k){
  const [w,l,h]=row.size;
  if(k==="biplane"){lietuvosAircraft(f,row);paint(f,{[0x4a594b]:0xeae9da,[0x939c83]:0xc4c5b9});
    for(const s of sides){f.box(s*w*.055,h*.465,-l*.048,.050,h*.047,l*.45,0xae4444);
      f.box(s*w*.051,h*.410,-l*.041,.051,h*.049,l*.44,blue);}
    return;
  }
  aircraft(f,row,k);
  if(k==="airliner"){paint(f,{[0x916648]:0xe0e1d8});for(const s of sides){
    panel(f,[[s*.069,h*.493,l*.371],[s*.073,h*.524,l*.355],[s*.072,h*.878,l*.471],[s*.068,h*.921,l*.466]],0x598477);
    panel(f,[[s*.071,h*.478,l*.380],[s*.074,h*.50,l*.364],[s*.073,h*.842,l*.471],[s*.070,h*.881,l*.469]],0xac4e4a);
    const y=h*.39-w*.052*.47;
    panel(f,[[s*w*.489,y,l*.151],[s*w*.50,y,l*.184],[s*w*.512,y+.63,l*.208],[s*w*.507,y+.83,l*.183]],0x90989a);}
  }
}
