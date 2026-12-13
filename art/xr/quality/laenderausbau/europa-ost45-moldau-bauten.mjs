import {gable,opening} from "../tschechien/standort.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],stone=0xb7ab98,iron=0x626b64,wood=0x827562,blue=0x679cc4;
export function beșalma(f,{size:[w,l,h]}){
  const z=l*.075,y=h*.26,wall=h*.55;
  f.box(0,y/2,z,w*.196,y,l*.21,0x725c47);f.box(0,y+wall/2,z,w*.58,wall,l*.44,wood);
  gable(f,0,z,w*.604,l*.447,y+wall,h*.159,0x88847b,0x938773);
  for(const s of sides){for(let j=-5;j<=5;j++)f.box(s*w*.291,y+wall*.49,z+j*l*.038,.045,wall*.975,.025,0x746a5d);}
  f.box(0,y+wall*.29,z+l*.224,w*.154,wall*.55,.056,0x4e463c);
  const p=[0,y+wall*.19,z+l*.22],t=[0,.17,l*.499];f.rod(p,t,.12,wood);
  for(const s of sides)f.rod([s*.234,y+.12,z+l*.226],[s*.234,.03,z+l*.338],.035,wood);
  for(let i=1;i<8;i++)f.rod([-.24,y*(1-i/8),z+l*(.227+i*.014)],[.24,y*(1-i/8),z+l*(.227+i*.014)],.027,wood);
  const hub=[0,h*.705,z-l*.236];for(const [dx,dy] of [[.42,.17],[-.21,.22]]){const e=[w*dx,hub[1]+h*dy,hub[2]-.24];f.rod(hub,e,.055,wood);for(let j=2;j<=5;j++)f.rod([e[0]*j/5,hub[1]+h*dy*j/5,e[2]],[e[0]*j/5+.10,hub[1]+h*dy*j/5-.40,e[2]],.026,wood);}
}
export function butuceni(f,{size:[w,l,h]}){
  const e=h*.591,wall=0x517da6;f.box(0,.39,0,w*.849,.78,l*.913,0x93a5b0);f.box(w*.065,e*.54,0,w*.717,e*.92,l*.87,wall);
  gable(f,0,0,w*.94,l*.927,e,h*.398,0x867c67,wall);
  for(const s of sides)for(const pos of [-.31,-.145,.145,.31])opening(f,s<0?-w*.296:w*.43,e*.602,l*pos,.86,1.35,s<0?Math.PI/2:-Math.PI/2);
  f.box(-w*.379,.532,0,w*.162,.27,l*.90,0xa1b1bf);
  for(let i=-2;i<=2;i++){let z=l*i*.201;f.rod([-w*.441,.62,z],[-w*.441,e,z],.14,blue,.105);
    if(i!==0)f.box(-w*.442,.96,l*(i*.162+Math.sign(i)*.023),.163,.841,l*.144,0x8caac4);}
  for(let j=0;j<3;j++)f.box(-w*(.417+j*.026),.17*(3-j),0,w*.115,.162,1.42,0x946957);
}
export function ungheniStation(f,{size:[w,l,h]}){
  const plaster=0xddd3bb,e=h*.641;f.box(0,.196,0,w*.884,.39,l*.951,stone);
  f.box(0,e*.51,0,w*.839,e*.976,l*.95,plaster);gable(f,0,0,w*.867,l*.949,e,h*.201,0x848581,plaster);
  f.box(0,h*.436,0,w*.922,h*.855,l*.373,plaster);
  for(const s of sides){for(let j=-6;j<=6;j++){
    const z=l*j*.069,mid=Math.abs(j)<3;opening(f,s*w*(mid?.468:.425),h*(mid?.45:.425),z,mid?1.90:1.06,h*(mid?.371:.245),s<0?Math.PI/2:-Math.PI/2,mid);}
    for(let j=-1;j<=1;j++)opening(f,w*j*.218,h*.385,s*l*.481,1.87*h/9,h*.429,s<0?0:Math.PI,true);
    f.box(s*w*.461,h*.874,0,w*.055,.28,l*.382,stone);}
  f.box(0,h*.886,0,w*.965,.282,l*.393,stone);f.box(0,h*.916,0,w*.925,.156,l*.374,plaster);
  for(const a of [-.319,.304])f.box(0,h*.815,l*a,.62,h*.19,.70,stone);
}
export function ungheniSpan(f,{size:[w,l,h]}){
  const deck=h*.189,top=h*.973;
  for(const s of sides){
    const x=s*w*.432;
    f.box(x,deck,0,.196,.243,l*.984,iron);f.box(x,top,0,.155,.184,l*.963,iron);
    for(let i=0;i<=10;i++){const z=l*(-.48+i*.096);f.rod([x,deck,z],[x,top,z],.084,iron);if(i===10)continue;
      const end=z+l*.096;f.rod([x,deck,z],[x,top,end],.090,iron);f.rod([x,top,z],[x,deck,end],.079,iron);
      if(s<0){f.rod([-x,top,z],[x,top,end],.057,iron);f.rod([x,top,z],[-x,top,end],.057,iron);}}
    f.box(s*.748,deck+.28,0,.091,.136,l*.999,iron);
  }
  f.box(0,deck-.177,0,w*.911,.38,l*.992,0x6b6f67);
  for(const end of sides)f.box(0,deck*.46,end*l*.473,w*.976,deck*.91,l*.05,stone);
  for(let j=0;j<43;j++)f.box(0,deck+.068,l*(-.49+j*.0232),2.44,.13,.20,wood);
}
export function barrier(f,{size:[w,l,h]}){
  for(let i=0;i<6;i++)f.box(0,h*(i+.47)/6,0,w*.375,h*.151,l*.987,0xbac0bd);
  for(const end of sides){const z=end*l*.488;f.box(0,h*.503,z,w*.962,h*.994,.102,0x969e9d);f.box(0,.034,z,w,.066,.197,iron);}
  f.box(0,h*.976,0,w*.537,.048,l*.998,0x969e9d);
}
