import {bridge,hull,rails} from "../kroatien/jadran.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
import {punt} from "./europa-ost45-litauen.mjs";
const sides=[-1,1],blue=0x365e94,cream=0xe3e1d8,dark=0x47535b;

export function saaremaa(f,{size:[w,l,h]}){
  const stations=[[-.50,.355],[-.465,.713],[-.384,.915],[-.281,.985],[-.12,1],[.12,1],[.281,.985],[.384,.915],[.465,.713],[.50,.355]];
  const deck=h*.214;
  for(const s of sides)for(let i=1;i<stations.length;i++){
    const p=([z,b],yy,ww)=>[s*w*.50*b*ww,yy,l*z],a=stations[i-1],b=stations[i];
    for(const [y0,m0,y1,m1,col] of [[.05,.70,deck*.39,.91,dark],[deck*.39,.91,deck,1,blue],[deck,1,deck+.17,1,cream]])panel(f,[p(a,y0,m0),p(b,y0,m0),p(b,y1,m1),p(a,y1,m1)],col);
    panel(f,[p(a,deck,1),p(b,deck,1),[0,deck,b[0]*l],[0,deck,a[0]*l]],0x949996);
  }
  for(const end of sides){
    const z=l*end*.50;panel(f,[[-w*.124,.05,z],[w*.124,.05,z],[w*.177,deck,z],[-w*.177,deck,z]],blue);
    f.box(0,deck+.16,z*.961,w*.55,.28,l*.041,0x838b8a);
  }
  for(const s of sides){
    const x=s*w*.443;f.box(x,h*.329,0,w*.096,h*.226,l*.663,cream);
    for(const end of sides){
      panel(f,[[x-s*.069,deck,l*end*.469],[x-s*.069,deck+.81,l*end*.455],[x-s*.069,h*.455,l*end*.251],[x-s*.069,deck,l*end*.251]],cream);
      f.rod([x,h*.431,l*end*.32],[x,deck+.74,l*end*.45],.133,cream);
    }
    for(let i=-3;i<=3;i++){const zz=l*i*.079;f.box(s*w*.493,h*.368,zz,.048,1.02,1.05,"glass");}
    for(const end of sides)f.rod([s*w*.396,h*.414,l*end*.193],[s*w*.396,h*.709,l*end*.196],.757,cream);
    for(const end of sides)f.rod([s*w*.396,h*.709,l*end*.196],[s*w*.396,h*.741,l*end*.203],.753,dark);
  }
  f.box(0,h*.457,0,w*.908,.47,l*.687,cream);f.box(0,h*.532,0,w*.793,h*.143,l*.445,cream);
  for(const s of sides){
    for(let j=0;j<15;j++)f.box(s*w*.401,h*.54,l*(-.204+j*.029),.052,.88,1.57,"glass");
    for(const t of sides)for(let j=-3;j<=3;j++)f.box(w*j*.097,h*.54,l*t*.225,.91,.98,.054,"glass");
    for(const a of [-.266,.268])f.egg(s*w*.334,h*.498,l*a,1.32,1.12,4.28,0xc96b42);
  }
  f.box(0,h*.648,0,w*.45,h*.162,l*.181,cream);
  bridge(f,0,h*.724,-l*.017,w*.819,l*.142,h*.105);
  paint(f,{[0x738385]:cream,[0x606e70]:0xb9c2bd});
  f.rod([0,h*.811,l*.034],[0,h*.995,l*.038],.154,dark);f.box(0,h*.918,l*.037,4.42,.098,.144,dark);
}
export function rannapaat(f,row){
  punt(f,row);paint(f,{[0x7d9580]:0x80725a,[0x53695c]:0x5c5445,[0x9aa796]:0x8b7d66});
  const [w,l,h]=row.size;
  for(let j=-3;j<=3;j++){const b=(1-Math.abs(j)*.096)*w*.41,z=l*j*.108;
    for(const s of sides)f.rod([s*b*.135,.115,z],[s*b,h*.609,z],.025,0x665b47);}
}
export function valvas(f,{size:[w,l,h]}){
  const d=h*.193,r=hull(f,w,l,d);
  paint(f,{[0x738385]:0x9faeb1,[0x606e70]:0x76898c});
  for(const s of sides)rails(f,r.map(q=>q[s<0?0:1]),.75,.054);
  const pale=0xc1c9c8;
  f.box(0,d+h*.056,l*.01,w*.719,h*.113,l*.430,pale);
  bridge(f,0,d+h*.115,-l*.086,w*.67,l*.179,h*.111);paint(f,{[0x738385]:pale,[0x606e70]:0x929fa0});
  for(const s of sides){for(let i=0;i<8;i++)f.egg(s*w*.362,d+h*.065,l*(-.163+i*.05),.041,.44,.44,"glass");
    f.egg(s*w*.342,d+h*.16,l*.093,.84,.77,l*.11,0xc3bca6);}
  f.rod([0,d+h*.114,l*.083],[0,h*.527,l*.096],.79,pale,.72);
  f.rod([0,h*.51,l*.093],[0,h*.555,l*.097],.775,dark,.74);
  const z=-l*.047;f.rod([0,h*.397,z],[0,h,z+.461],.133,dark,.054);
  for(const a of [.588,.72,.819]){f.box(0,h*a,z+.2,w*(1.07-a),.087,.133,dark);}
  f.box(0,d+.86,l*.363,w*.413,1.66,l*.127,pale);
}
