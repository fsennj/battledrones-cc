import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {gable,opening} from "../tschechien/standort.mjs";

const sides=[-1,1], stone=0xb3aa99, rubble=0x968b7c, beam=0x5f4e40, tile=0xaa6855;
function hip(f,x,z,w,l,e,top,ridge,ink){
  const a=[x-w/2,e,z-l/2],b=[x+w/2,e,z-l/2],c=[x+w/2,e,z+l/2],d=[x-w/2,e,z+l/2];
  const p=[x,top,z-l*ridge/2],q=[x,top,z+l*ridge/2];
  for(const facet of [[a,b,p],[b,c,q,p],[c,d,q],[d,a,p,q]])panel(f,facet,ink);
}
export function avramovo(f,{size:[w,l,h]}){
  const e=h*.552,wall=0xe4d39f;
  f.box(0,.16,0,w*.894,.32,l*.928,stone);
  f.box(-w*.041,e*.52,0,w*.781,e*.97,l*.898,wall);
  hip(f,0,0,w*.975,l*.957,e,h*.886,.61,tile);
  for(const j of [-.32,-.11,.08,.30])opening(f,-w*.435,e*.568,l*j,1.28,e*.435,Math.PI/2);
  for(const j of [-.32,-.09,.08])opening(f,w*.353,e*.57,l*j,1.30,e*.44,-Math.PI/2);
  for(const s of sides){
    opening(f,-w*.06,e*.569,s*l*.45,1.4,e*.44,s<0?0:Math.PI);
    f.box(s*w*.12,h*.875,l*s*.23,.50,h*.205,.59,rubble);
  }
  const z=l*.292;
  f.box(w*.348,e*.425,z,.10,e*.78,1.01,beam);
  f.box(w*.427,e*.857,z,w*.148,.145,l*.266,stone);
  for(const t of sides)f.rod([w*.485,.21,z+t*l*.105],[w*.485,e*.84,z+t*l*.105],.10,stone);
  f.box(w*.493,e*.897,z,.055,.386,l*.143,0x386391);
}
export function koprivshtitsa(f,{size:[w,l,h]}){
  const blue=0x5276a2, e=h*.671;
  f.box(0,h*.183,0,w*.814,h*.366,l*.80,0xc9bb9d);
  f.box(0,h*.486,0,w*.89,h*.38,l*.857,blue);
  hip(f,0,0,w*.97,l*.931,e,h*.829,.605,tile);
  const x=w*.003,z=-l*.349;
  f.box(x,h*.506,z,w*.701,h*.356,l*.233,blue);
  hip(f,x,z,w*.755,l*.274,e,h*.792,.29,tile);
  for(const s of sides){
    for(let i=-2;i<=2;i++)opening(f,s*w*.45,h*.492,l*i*.135,w*.116,h*.179,s<0?Math.PI/2:-Math.PI/2,true);
    for(let i=-1;i<=1;i++)opening(f,w*i*.216,h*.50,s<0?-l*.469:l*.432,w*.125,h*.178,s<0?0:Math.PI,true);
    f.box(s*w*.198,h*.854,l*s*.209,.63,h*.285,.72,rubble);
    f.box(s*w*.198,h*.985,l*s*.209,.78,.17,.85,beam);
  }
}
export function etar(f,{size:[w,l,h]}){
  const floor=h*.327,e=h*.739,x=-w*.087;
  for(const s of sides)for(const t of sides)f.box(x+s*w*.299,floor/2,t*l*.315,.44,floor,.48,stone);
  f.box(x,floor,0,w*.70,.25,l*.767,beam);f.box(x,(floor+e)/2,0,w*.67,e-floor,l*.713,0x8a7862);
  for(const s of sides)for(let i=-6;i<=6;i++)f.box(x+s*w*.338,(floor+e)/2,i*l*.055,.045,e-floor,.045,beam);
  hip(f,x,0,w*.793,l*.883,e,h,.49,0x6b655b);
  f.box(x,floor+(e-floor)*.45,-l*.362,w*.165,(e-floor)*.86,.07,beam);
  const wheelX=x+w*.40,r=h*.269,y=r*1.017,z=l*.071;
  f.rod([x+w*.324,y,z],[x+w*.48,y,z],.17,beam);
  for(let j=0;j<16;j++){const a=j*Math.PI/8,b=(j+1)*Math.PI/8;
    const p=[wheelX,y+r*Math.cos(a),z+r*Math.sin(a)],q=[wheelX,y+r*Math.cos(b),z+r*Math.sin(b)];
    for(const dx of [-.21,.21])f.rod([wheelX+dx,p[1],p[2]],[wheelX+dx,q[1],q[2]],.068,beam);
    if(j%2===0)f.rod([wheelX,y,z],p,.065,beam);f.box(wheelX,p[1],p[2],.59,.066,.19,0x7d6a53,a);
  }
}
export function rila(f,{size:[w,l,h]}){
  const z=l*.089,depth=l*.753;
  f.box(0,h*.481,z,w*.762,h*.963,depth,rubble);
  for(const s of sides)for(const t of sides){const x=s*w*.382,zz=z+t*depth*.5;f.box(x,h*.413,zz,w*.133,h*.826,l*.113,stone);}
  for(const s of sides){for(let i=1;i<=4;i++){const y=h*(.10+i*.155);f.box(s*w*.388,y,z,w*.029,h*.038,l*.056,0x514f46);}
    for(const j of [-.235,0,.235]){opening(f,s*w*.384,h*.790,z+l*j,w*.112,h*.084,s<0?Math.PI/2:-Math.PI/2,true);}
    for(let i=-2;i<=2;i++){f.box(s*w*.379,h*.969,z+i*depth*.212,w*.085,h*.062,depth*.123,stone);f.box(i*w*.150,h*.969,z+s*depth*.471,w*.088,h*.062,l*.06,stone);}}
  const front=z-depth*.5,floor=h*.573,xspan=w*.322;
  f.box(0,floor,front-l*.099,w*.804,.35,l*.23,stone);
  for(const x of [-xspan,0,xspan])for(const zz of [front-.12,front-l*.184]){
    f.box(x,floor*.50,zz,w*.089,floor,l*.072,stone);f.box(x,h*.651,zz,w*.085,h*.149,l*.066,stone);}
  for(const s of sides){const xx=s*xspan/2;
    for(let j=0;j<9;j++){const a=j*Math.PI/9,b=(j+1)*Math.PI/9;
      f.rod([xx+Math.cos(a)*xspan*.50,h*.721+Math.sin(a)*xspan*.48,front-l*.184],[xx+Math.cos(b)*xspan*.50,h*.721+Math.sin(b)*xspan*.48,front-l*.184],.197,stone);}}
  hip(f,0,front-l*.081,w*.831,l*.273,h*.791,h*.836,.63,0x7c756b);
}
export function chengene(f,{size:[w,l,h]}){
  const e=h*.696,base=h*.31,wall=0xdad3b9;
  for(const s of sides)for(const t of sides)f.rod([s*w*.342,0,t*l*.263],[s*w*.342,base,t*l*.263],.095,beam);
  f.box(0,base,0,w*.81,.22,l*.65,beam);f.box(0,(base+e)/2,0,w*.748,e-base,l*.587,wall);
  gable(f,0,0,w*.775,l*.631,e,h*.207,0x82796e,wall);
  f.box(0,base+.1,-l*.351,w*.828,.18,l*.107,beam);
  f.box(0,e,-l*.357,w*.835,.12,l*.105,0x938d7b);
  for(const s of sides){f.rod([s*w*.382,0,-l*.371],[s*w*.382,e,-l*.371],.07,beam);
    opening(f,w*.184*s,base+h*.218,-l*.297,w*.215,h*.212);}
}
