import {hull} from "../kroatien/jadran.mjs";
import {carbody} from "./europa-ost45-nahverkehr.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
import {az8a} from "./europa-ost45-kaspi-verkehr.mjs";
import {aircraft,landVehicle} from "./europa-ost45-verkehr.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {belarusKayak} from "./europa-ost45-belarus-wasser.mjs";
const sides=[-1,1],silver=0xc1c4c0,blue=0x426b93,ochre=0xcfaa5c,dark=0x434b50;
export function iliKayak(f,row,k){belarusKayak(f,row,k);paint(f,{[0x414b46]:0xd9ad41});}
export function steppeSignal(f,{size:[w,l,h]}){
  const e=h*.772,cream=0xcfc59d,frame=0x845447;
  f.box(0,h*.178,0,w*.764,h*.356,l*.77,cream);
  f.box(0,h*.550,0,w*.854,h*.387,l*.86,cream);
  for(const s of sides){
    for(let i=-3;i<=3;i++)f.box(s*w*.431,h*.575,l*i*.111,.068,h*.258,l*.091,"glass");
    for(let i=-2;i<=2;i++)f.box(w*i*.156,h*.575,s*l*.431,w*.132,h*.259,.069,"glass");
    f.box(s*w*.435,h*.395,0,.104,.106,l*.884,frame);
    f.box(0,h*.395,s*l*.435,w*.869,.106,.117,frame);
  }
  const a=[-w*.473,e,-l*.47],b=[w*.473,e,-l*.47],c=[w*.473,e,l*.47],d=[-w*.473,e,l*.47],p=[0,h,-l*.193],q=[0,h,l*.193];
  for(const face of [[a,b,p],[b,c,q,p],[c,d,q],[d,a,p,q]])panel(f,face,dark);
}
export function sary(f,{size:[w,l,h]}){
  const cream=0xcfc49b,e=h*.685;
  f.box(0,e*.49,0,w*.88,e*.98,l*.94,cream);f.box(0,e*.986,0,w*.921,.23,l*.96,0xa49a7d);
  const z=l*.015;
  f.box(0,h*.81,z,w*.919,h*.24,l*.29,cream);
  f.box(0,h*.617,z,w*.949,.20,l*.287,0xe0cfac);
  for(const s of sides){const x=s*w*.444;
    for(const a of [-.38,-.241,.269,.399]){f.box(x,e*.533,l*a,.103,e*.486,l*.035,"glass");}
    f.box(s*w*.462,h*.766,z,.062,h*.115,l*.18,0xa99471);
    f.box(s*w*.452,e*.376,z,.096,e*.741,l*.054,dark);
  }
}
export function shu(f,{size:[w,l,h]}){
  const wall=0xc6b9a0,top=0x8a8279,terracotta=0xa57f66;
  for(const s of sides){
    const zz=l*s*.278,len=l*.410;
    f.box(0,h*.379,zz,w*.873,h*.741,len,wall);f.box(0,h*.761,zz,w*.909,h*.035,len*1.022,top);
    for(let j=-3;j<=3;j++)for(const side of sides){
      f.box(side*w*.44,h*.386,zz+j*len*.121,.116,h*.718,.136,0xb8ae98);
      if(j===0)for(let i=0;i<8;i++)f.box(side*w*.445,h*(.558-.046*i),zz,.124,.064,len*.070,terracotta,0,0,0);
    }
  }
  f.box(0,h*.496,0,w*.638,h*.984,l*.111,wall);
  f.box(0,h*.654,0,w*.528,.61,l*.539,top);
  for(const s of sides){for(const m of [.409,.566,.748,.876])f.box(s*w*.324,h*m,0,.065,.50,l*.073,"glass");}
}
export function lakeSkiff(f,{size:[w,l,h]}){
  const d=h*.649,r=hull(f,w,l,d);paint(f,{[0x738385]:0x626c72,[0x606e70]:0x725e47});
  for(const s of sides){for(const p of [.08,.24,.383])f.box(s*w*.48,d*.776,p*l,.036,d*.482,l*.061,0xddd5ba);}
  for(const z of [-.25,0,.238])f.box(0,d+.045,l*z,w*.694,.073,l*.084,0x81684d);
  f.box(0,d+l*.035,l*.453,w*.187,.178,l*.094,dark);f.box(0,d*.64,l*.492,.113,h*.665,.079,dark);
}
export function kz8(f,row){az8a(f,row);const [w,l,h]=row.size;
  paint(f,{[0x4d87af]:0xc2c4bd,[0x285391]:0x525961,[0xddb44f]:0x7babae});
  f.box(0,h*.271,-l*.497,w*.848,.256,.183,0xb44947);
}
export function tulpar(f,{size:[w,l,h]}){
  // Intermediate Talgo cars share running gear at the ends of adjoining cars.
  carbody(f,w,l,[[.349,.422,-.482,.482,dark],[.716,.489,-.488,.488,blue],[1.199,.50,-.49,.49,blue],
    [1.423,.50,-.49,.49,0xd06542],[h*.826,.50,-.49,.49,silver],[h*.942,.456,-.487,.487,silver],[h*.985,.363,-.478,.478,0x9ca4a8]]);
  for(const s of sides){
    f.wheel(s*.78,.358,l*.438,.358,.14);
    for(let j=0;j<8;j++){const z=l*(-.355+.095*j);f.box(s*w*.503,h*.636,z,.035,h*.226,l*.074,"glass");}
    f.box(s*w*.505,h*.492,-l*.429,.037,h*.538,.579,silver);f.box(s*w*.519,h*.620,-l*.429,.032,.489,.404,"glass");
    f.box(0,h*.493,s*l*.495,w*.546,h*.691,.105,dark);
  }
}
export function kirovets(f,row,k){
  landVehicle(f,row,k);const [w,l,h]=row.size;
  f.box(0,h*.462,-l*.321,w*.773,h*.194,l*.294,ochre);
  f.box(0,h*.463,-l*.471,w*.667,h*.176,.095,dark);
  for(const s of sides){f.box(s*w*.351,h*.483,-l*.289,w*.219,.106,l*.349,ochre);
    f.egg(s*w*.315,h*.566,-l*.464,.132,.128,.063,0xe4ddd0);}
  f.rod([-w*.213,h*.605,-l*.042],[-w*.213,h*.991,-l*.042],.055,0x6a665e);
}
export function astana(f,row,k){
  aircraft(f,row,k);const [w,l,h]=row.size,navy=0x38588f;
  paint(f,{[0x707c80]:0xcccfc9,[0x597c8d]:navy});
  for(const s of sides){
    const y=h*.39-w*.052*.47;
    if(k==="airliner")panel(f,[[s*w*.489,y,l*.151],[s*w*.50,y,l*.184],[s*w*.51,y+.68,l*.202],[s*w*.505,y+.89,l*.176]],navy);
    else panel(f,[[s*w*.489,y,l*.152],[s*w*.50,y,l*.184],[s*w*.533,y+.205,l*.209],[s*w*.531,y+.219,l*.198]],0xa5afa6);
    panel(f,[[s*.08,h*.733,l*.372],[s*.081,h*.785,l*.388],[s*.081,h*.764,l*.417],[s*.08,h*.718,l*.389]],ochre);
  }
}
