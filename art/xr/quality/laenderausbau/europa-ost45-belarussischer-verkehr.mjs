import {carbody,bogies} from "./europa-ost45-nahverkehr.mjs";
import {panel,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
import {aircraft} from "./europa-ost45-verkehr.mjs";
import {riga24} from "./europa-ost45-baltikum-verkehr.mjs";

const sides=[-1,1],dark=0x353f44,pale=0xe0ddcb,blue=0x345891,red=0xaa5049,steel=0x858d91;
export function metro717(f,{size:[w,l,h]},skin=blue){
  const top=h*.961;
  bogies(f,w,l,2,.399);
  carbody(f,w,l,[[.76,.435,-.479,.476,skin],[1.08,.495,-.493,.493,skin],[top-.48,.497,-.489,.491,skin],[top-.22,.483,-.484,.485,skin],[top,.394,-.474,.475,steel]]);
  for(const s of sides){const x=s*w*.501;
    for(const p of [-.396,-.134,.128,.390]){
      const z=l*p;
      for(const t of sides){f.box(x,1.938,z+t*.297,.042,1.793,.581,skin);f.box(s*w*.514,2.369,z+t*.297,.035,.743,.424,"glass");}
      f.box(s*w*.514,1.908,z,.038,1.786,.029,dark);
    }
    for(const p of [-.264,-.004,.259]){const z=l*p;f.box(x,2.369,z,.046,.798,l*.146,"glass");f.box(s*w*.517,2.369,z,.038,.791,.043,skin);}
    for(let i=0;i<4;i++)f.box(x,1.14+i*.093,0,.049,.033,l*.95,i===1?0x99aebe:skin);
    f.box(s*w*.224,h*.699,-l*.492,w*.350,h*.213,.079,"glass");
    parkedWiper(f,s*w*.225,w*.307,h*.599,()=>-l*.499);
    for(const a of [.114,.232,.352])f.egg(s*w*a,h*.365,-l*.494,.144,.144,.056,pale);
    f.box(s*w*.194,h*.661,l*.491,w*.229,.60,.059,"glass");
  }
  f.box(0,h*.846,-l*.488,w*.457,.157,.068,dark);
  for(const p of [-.351,-.116,.122,.36])f.box(0,top+.048,l*p,w*.451,.096,l*.122,steel);
}
export function vl80(f,{size:[w,l,h]}){
  const green=0x577969;
  bogies(f,w,l,2,.626);
  carbody(f,w,l,[[.941,.440,-.475,.473,green],[1.63,.494,-.493,.485,green],[2.08,.498,-.493,.488,red],[2.26,.498,-.489,.488,green],[3.58,.491,-.476,.487,green],[3.93,.454,-.469,.481,dark],[4.07,.361,-.457,.469,steel]]);
  for(const s of sides){const z=-l*.481;
    f.box(s*w*.219,3.103,z,w*.382,.762,.087,"glass");parkedWiper(f,s*w*.218,w*.342,2.75,()=>z-.065);
    f.egg(s*w*.368,2.35,-l*.49,.256,.249,.084,pale);
    f.box(s*w*.501,3.04,-l*.388,.063,.75,l*.083,"glass");
    for(let j=0;j<6;j++){const x=s*w*.502,p=l*(-.251+j*.124);
      f.box(x,3.04,p,.071,.697,l*.091,dark);for(let t=0;t<7;t++)f.box(x+s*.038,2.79+t*.083,p,.026,.030,l*.088,steel);}
    for(let j=0;j<8;j++)f.box(s*w*.496,1.96+j*.094,0,.047,.028,l*.895,green);
    const x=s*w*.134,roofZ=-l*.16;for(const t of sides){f.rod([x,4.08,roofZ+t*.41],[x,h*.919,roofZ+t*.94],.047,dark);f.rod([x,h*.919,roofZ+t*.94],[x,h-.03,roofZ],.040,dark);}
  }
  f.rod([0,3.78,-l*.463],[0,3.78,-l*.484],.245,dark);f.rod([0,3.78,-l*.484],[0,3.78,-l*.489],.172,pale);
  f.box(0,h-.035,-l*.16,w*.639,.07,.093,steel);f.box(0,2.4,l*.487,w*.36,2.32,.164,dark);
}
export function minskTrolley(f,row){riga24(f,row);paint(f,{[0x384c92]:0xad4f55,[0xe4e2d8]:0xcad4bd});}
export function maz5335(f,{size:[w,l,h]}){
  const wheel=w*.204,grey=0xc3c4b9;chassis(f,w,l,wheel,[-.306,.284]);cab(f,w*.913,-l*.472,-l*.179,h*.275,h*.947,.226,grey);
  f.box(0,h*.422,-l*.469,w*.547,h*.229,.12,dark);
  for(let i=-5;i<=5;i++)f.box(i*w*.045,h*.422,-l*.480,.024,h*.215,.043,steel);
  f.box(0,h*.27,-l*.465,w*.949,.146,.221,steel);lamps(f,w*.896,h*.301,-l*.481);
  f.box(0,h*.42,l*.166,w*.943,.157,l*.641,dark);
  for(const s of sides){f.box(s*w*.459,h*.566,l*.164,.083,h*.261,l*.639,0x677576);
    for(let i=0;i<=6;i++)f.box(s*w*.479,h*.553,l*(-.134+i*.099),.058,h*.252,.045,dark);}
  for(const z of [-.155,.483])f.box(0,h*.566,z*l,w*.943,h*.261,.083,0x677576);
}
export function uaz(f,{size:[w,l,h]}){
  const r=w*.202,olive=0x778365;chassis(f,w,l,r,[-.317,.292]);
  f.box(0,h*.35,0,w*.821,h*.186,l*.854,olive);f.box(0,h*.492,-l*.315,w*.814,h*.152,l*.273,olive);
  f.box(0,h*.437,l*.151,w*.853,h*.256,l*.582,olive);
  for(const s of sides){
    f.box(s*w*.393,h*.457,-l*.302,w*.147,.104,l*.299,olive);
    f.rod([s*w*.398,h*.536,-l*.189],[s*w*.362,h*.881,-l*.128],.058,olive);
    panel(f,[[s*.026,h*.571,-l*.179],[s*w*.348,h*.571,-l*.179],[s*w*.327,h*.851,-l*.132],[s*.026,h*.851,-l*.132]],"glass");
    for(const z of [-.01,.174,.359])f.rod([s*w*.388,h*.553,l*z],[s*w*.355,h*.937,l*z],.039,dark);
    for(const z of [-.02,.196]){f.box(s*w*.207,h*.502,l*z,.524,.087,l*.131,dark);f.box(s*w*.207,h*.619,l*(z+.050),.526,h*.221,.085,dark,-.11);}
    f.rod([s*w*.423,h*.455,-l*.46],[s*w*.423,h*.455,-l*.415],.12,pale);
  }
  f.box(0,h*.91,l*.128,w*.786,.079,l*.603,0x8a866a,-.016);
  f.box(0,h*.445,-l*.467,w*.531,h*.186,.069,dark);
  for(let j=-3;j<=3;j++)f.box(j*w*.059,h*.444,-l*.479,.027,h*.177,.041,olive);
  f.rod([w*.188,h*.53,l*.424],[w*.188,h*.53,l*.491],r,dark);
}
export function belavia(f,row,k){
  aircraft(f,row,k);const [w,l,h]=row.size, blue=0x365e9c;
  paint(f,{[0xad4f46]:blue,[0x707c80]:k==="airliner"?blue:0xa5aeb4});
  for(const s of sides){
    if(k==="trijet"){for(const [y,c] of [[.385,blue],[.359,0x6f98b6]])f.box(s*w*.054,h*y,-l*.05,.040,h*.018,l*.565,c);}
    else{const y=h*.39-w*.052*.47;
      panel(f,[[s*w*.489,y,l*.154],[s*w*.499,y,l*.183],[s*w*.505,y+h*.111,l*.199],[s*w*.503,y+h*.12,l*.177]],blue);}
  }
}
