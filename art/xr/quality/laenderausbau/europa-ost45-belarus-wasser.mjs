import {hull,rails,bridge} from "../kroatien/jadran.mjs";
import {paint,watercraft} from "./europa-ost45-wasser.mjs";
import {mercur} from "./europa-ost45-moldau-wasser.mjs";
import {dange,punt} from "./europa-ost45-litauen.mjs";
const sides=[-1,1];
export function pinsk(f,{size:[w,l,h]}){
  const d=h*.175,r=hull(f,w,l,d),pale=0xe4e0cd,turquoise=0x509197;
  paint(f,{[0x738385]:pale,[0x606e70]:0x816c53});
  const z=-l*.057,base=d+h*.116;
  f.box(0,base,z,w*.818,h*.225,l*.745,pale);
  for(const s of sides){
    for(let i=0;i<13;i++)f.box(s*w*.413,base+.09,z+l*(-.331+i*.055),.044,h*.138,l*.044,"glass");
    rails(f,r.map(q=>q[s<0?0:1]),.544,.039);
    for(let i=0;i<9;i++){const pos=l*(-.179+i*.065);f.box(s*w*.322,d+h*.331,pos,w*.144,.16,l*.043,turquoise);
      f.rod([s*w*.369,d+h*.223,pos],[s*w*.369,d+h*.432,pos],.039,pale);}
    f.rod([s*w*.37,d+h*.429,-l*.203],[s*w*.37,d+h*.429,l*.37],.041,0x497b83);}
  f.box(0,d+h*.237,z,w*.854,.129,l*.764,turquoise);
  bridge(f,0,d+h*.236,-l*.195,w*.566,l*.161,h*.201);paint(f,{[0x738385]:pale,[0x606e70]:pale});
  f.rod([0,d+h*.431,-l*.20],[0,h*.92,-l*.20],.044,0x7a817f);
}
export function minskTug(f,row){mercur(f,row);paint(f,{[0x975044]:0x424b48,[0xac4c42]:0x60797b,[0x4a6490]:0x6f7370});}
export function hydroLaunch(f,row){dange(f,row);paint(f,{[0xd8753f]:0x333e41,[0xac6b47]:0x9a9c8e});const [w,l,h]=row.size;
  for(const s of sides)f.rod([s*w*.309,h*.392,l*.273],[s*w*.296,h*.773,l*.368],.056,0xa4a49d);
  f.rod([-w*.306,h*.775,l*.368],[w*.306,h*.775,l*.368],.057,0xa4a49d);
}
export function belarusKayak(f,row,k){
  watercraft(f,row,k);paint(f,{[0xac443c]:0x414b46});
  const [w,l,h]=row.size;
  for(const s of sides){f.egg(0,h*.91,s*l*.271,w*.51,.112,l*.154,0x535954);f.rod([-w*.29,h*.941,s*l*.291],[w*.29,h*.941,s*l*.252],.018,0x8e835f);}
}
export {punt as pare};
