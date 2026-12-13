import {hull,bridge,rails} from "../kroatien/jadran.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
const sides=[-1,1],red=0xac4c42,blue=0x488199,pale=0xdeddd6;
export function mercur(f,{size:[w,l,h]}){
  const d=h*.21,r=hull(f,w,l,d,true);paint(f,{[0x738385]:0x975044,[0x606e70]:0x6b7069});
  for(const side of sides){
    rails(f,r.map(q=>q[side<0?0:1]),.66,.056);
    f.box(side*w*.339,d+h*.074,-l*.431,.47,h*.207,.56,red,-.15);}
  f.box(0,d+h*.099,0,w*.771,h*.197,l*.673,pale);
  f.box(0,d+h*.228,-l*.162,w*.669,h*.077,l*.321,pale);
  bridge(f,0,d+h*.406,-l*.213,w*.633,l*.172,h*.173);paint(f,{[0x738385]:pale,[0x606e70]:red});
  for(const s of sides){
    for(let j=0;j<5;j++)f.box(s*w*.387,d+h*.113,l*(-.27+j*.116),.037,.55,.81,"glass");
    for(let j=0;j<2;j++)f.rod([s*w*.248,d+h*.224,l*(-.011-j*.11)],[s*w*.248,d+h*.475,l*(-.165-j*.093)],.092,pale);
    f.rod([s*w*.195,d+h*.194,l*.221],[s*w*.191,d+h*.364,l*.263],.268,0x4a6490);}
  f.rod([0,d+h*.602,-l*.14],[0,h,-l*.143],.061,0x53626a);
}
export function nistruBoat(f,{size:[w,l,h]}){
  const d=h*.218,r=hull(f,w,l,d);
  paint(f,{[0x738385]:pale,[0x606e70]:0x73a2a4});
  for(const side of sides)rails(f,r.map(q=>q[side<0?0:1]),.59,.04);
  const y=d+h*.105;
  f.box(0,y,l*.019,w*.774,h*.211,l*.697,pale);f.box(0,d+h*.222,l*.014,w*.852,.103,l*.779,blue);
  for(const s of sides){for(let j=0;j<12;j++)f.box(s*w*.388,y+.16,l*(-.292+j*.057),.045,.55,l*.043,"glass");
    for(let j=0;j<8;j++){const z=l*(-.224+j*.074);f.rod([s*w*.407,d+h*.228,z],[s*w*.376,d+h*.567,z],.059,pale);
      if(j%2)f.egg(s*w*.414,d+h*.293,z,.083,.385,.392,0xc76f42);}}
  f.box(0,d+h*.573,l*.017,w*.802,.126,l*.648,blue);bridge(f,0,d+h*.218,-l*.23,w*.548,l*.16,h*.237);
  paint(f,{[0x738385]:pale});f.rod([0,d+h*.577,-l*.20],[0,h,-l*.20],.042,0x647476);
}
