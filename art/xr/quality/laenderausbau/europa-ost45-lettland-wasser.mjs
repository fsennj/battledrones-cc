import {bridge,hull,rails} from "../kroatien/jadran.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
const side=[-1,1],ochre=0xe2b64e,iron=0x45525a;
export function libava(f,{size:[w,l,h]}){
  const d=h*.12,depth=l*.77,shift=l*.083,base=f.parts.length;hull(f,w,depth,d);
  for(const p of f.parts.slice(base))p.translate(0,0,shift);
  paint(f,{[0x738385]:0x645244,[0x606e70]:0x9e8056,[0x526066]:0x5b4134});
  const stern=shift+depth*.481;
  f.box(0,d*1.16,stern-depth*.107,w*.84,d*.83,depth*.205,0x743c37);
  f.box(0,d*1.61,stern-depth*.107,w*.886,.11,depth*.223,ochre);
  for(const s of side){f.box(s*w*.425,d*1.32,stern-depth*.106,.072,d*.371,depth*.20,0x387366);
    for(let j=0;j<4;j++)f.egg(s*w*.445,d*1.416,stern-depth*(.040+j*.047),.085,.10,.153,ochre);}
  for(let i=-2;i<=2;i++){f.box(i*w*.146,d*1.25,stern+.015,w*.108,.36,.061,0x406363);f.box(i*w*.146,d*1.57,stern+.024,w*.118,.052,.072,ochre);}
  const z=-l*.043;f.rod([0,d,z],[0,h,z+.18],.107,0x805d42,.038);
  for(const [y,span] of [[.61,.96],[.80,.76]]){f.rod([-w*span,h*y,z],[w*span,h*y,z],.050,0x805d42);}
  f.rod([0,d*1.09,-l*.286],[0,h*.24,-l*.50],.078,0x92664d);
  f.rod([0,h*.984,z+.15],[0,h*.24,-l*.496],.017,iron);
  f.rod([0,h*.45,z+.03],[0,h*.84,l*.245],.063,0x805d42);
  for(const s of side)for(const a of [.04,.12,.22])f.rod([0,h*.76,z+.1],[s*w*.417,d*1.09,l*a],.019,iron);
  const a=[0,d*1.25,stern-.16],b=[0,h*.424,stern-.31];f.rod(a,b,.046,iron);
  for(let i=0;i<3;i++)panel(f,[[0,h*(.41-i*.037),stern-.30],[0,h*(.394-i*.037),stern+l*.106],[0,h*(.361-i*.037),stern+l*.109],[0,h*(.374-i*.037),stern-.30]],i===1?0xe6dcca:0x95474a);
}
export function grots(f,{size:[w,l,h]}){
  const d=h*.282,r=hull(f,w,l,d);
  paint(f,{[0x738385]:0x9daeb2,[0x606e70]:0x697775});
  for(let i=1;i<r.length;i++)for(const j of [1,2,3,4,5]){const a=r[i-1],b=r[i],j1=(j+1)%6;
    if(j===2||j===3||j===4){const pt=p=>[p[0]*1.008,p[1]-.008,p[2]];panel(f,[pt(a[j]),pt(a[j1]),pt(b[j1]),pt(b[j])],0xb84c52);}}
  for(const s of side)rails(f,r.map(q=>q[s<0?0:1]),.73,.052);
  bridge(f,0,d*.99,-l*.09,w*.58,l*.218,h*.15);paint(f,{[0x738385]:0xd6d0b9,[0x606e70]:0x7c8585});
  const z=-l*.125;f.rod([0,d+h*.15,z],[0,h,z],.066,ochre);f.box(0,h*.821,z,w*.55,.10,.10,ochre);
  for(const s of side){f.rod([s*w*.303,d,l*.30],[s*w*.210,h*.645,l*.24],.09,ochre);f.rod([s*w*.21,h*.644,l*.24],[s*w*.353,d,l*.40],.032,iron);}
  f.rod([-w*.212,h*.641,l*.24],[w*.212,h*.641,l*.24],.08,ochre);
}
export function foros(f,{size:[w,l,h]}){
  const d=h*.202,r=hull(f,w,l,d);
  paint(f,{[0x738385]:0x344a48,[0x606e70]:0x65706b});
  for(const s of side)rails(f,r.map(q=>q[s<0?0:1]),.81,.083);
  const cream=0xc9b77e;
  for(const [ratio,ww,dep,zz] of [[.24,.68,.53,-.028],[.35,.63,.40,-.026],[.437,.51,.273,-.066]]){
    const yy=h*ratio;f.box(0,yy,zz*l,w*ww,h*.108,l*dep,cream);
    for(const s of side)for(let j=0;j<6;j++)f.box(s*w*(ww*.5+.003),yy,zz*l+l*dep*(-.398+j*.153),.066,.48,.66,"glass");
  }
  bridge(f,0,h*.488,-l*.119,w*.50,l*.152,h*.088);paint(f,{[0x738385]:cream,[0x606e70]:cream});
  f.rod([0,h*.372,l*.122],[0,h*.636,l*.111],w*.081,iron);f.rod([0,h*.634,l*.112],[0,h*.666,l*.11],w*.084,0x3e403b);
  const z=-l*.145;f.rod([0,h*.56,z],[0,h,z],.152,iron);for(const y of [.69,.79,.87])f.box(0,h*y,z,w*(1.10-y),.104,.149,iron);
}
