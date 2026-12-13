import {CylinderGeometry} from "three";
import {gable,opening} from "../tschechien/standort.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
const wood=0x85725c,dark=0x6d6559,cream=0xdcc8aa,stone=0xae7e65,sides=[-1,1];
function hip(f,x,z,w,l,e,r,ink,ridge=.19){
  const a=[x-w*.5,e,z-l*.5],b=[x+w*.5,e,z-l*.5],c=[x+w*.5,e,z+l*.5],d=[x-w*.5,e,z+l*.5],
    p=[x,e+r,z-l*ridge],q=[x,e+r,z+l*ridge];
  for(const face of [[a,b,p],[b,c,q,p],[c,d,q],[d,a,p,q]])panel(f,face,ink);
}
export function ushok(f,{size:[w,l,h]}){
  f.box(0,h*.112,0,w*.67,h*.224,l*.90,wood);
  for(const [z,width,len,base,rise] of [[-.331,.54,.262,.20,.42],[0,.89,.389,.21,.731],[.330,.58,.264,.20,.474]]){
    f.box(0,h*(base+.045),z*l,w*width*.808,h*.105,l*len*.79,wood);
    for(const [part,a,t] of [[0,1,.34],[.255,.71,.33],[.486,.51,.456]]){
      const wide=w*width*a,dep=l*len*a,bottom=h*(base+rise*part);
      f.box(0,bottom+.05,z*l,wide*.899,.164,dep*.88,dark);
      hip(f,0,z*l,wide,dep,bottom,h*rise*t,0x827a68,.016);
    }
    f.rod([0,h*(base+.921*rise),z*l],[0,h*(base+1.065*rise),z*l],w*.008,dark);
  }
  for(const s of sides)for(const p of [-.308,-.129,.10,.285])opening(f,s*w*.339,h*.119,l*p,.62,h*.079,s<0?Math.PI/2:-Math.PI/2);
}
export function lutsk(f,{size:[w,l,h]}){
  const a=w*.172,spring=h*.133,top=h*.279,d=l*.427,brick=0xa87560;
  for(const s of sides)f.box(s*(w*.448+a)/2,top*.5,0,w*.448-a,top,l*.854,brick);
  const arc=Array.from({length:17},(_,i)=>{const v=Math.PI*i/16;return [-Math.cos(v)*a,spring+Math.sin(v)*(top-spring)*.955];});
  for(let j=1;j<arc.length;j++){
    const [x,y]=arc[j-1],[xx,yy]=arc[j];
    for(const s of sides)panel(f,[[x,y,s*d],[xx,yy,s*d],[xx,top,s*d],[x,top,s*d]],brick);
    panel(f,[[x,y,-d],[xx,yy,-d],[xx,yy,d],[x,y,d]],0x997156);
  }
  f.box(0,h*.591,0,w*.899,h*.625,l*.855,brick);
  for(const s of sides){
    for(let i=-2;i<=2;i++){
      const x=w*.179*i,z=l*.166*i;
      f.box(x,h*.952,s*l*.408,w*.102,h*.095,l*.072,brick);f.box(s*w*.420,h*.952,z,w*.063,h*.095,l*.102,brick);
    }
    for(const y of [.39,.576,.767]){f.box(0,h*y,s*l*.428,w*.048,h*.049,.138,dark);f.box(s*w*.450,h*y,l*.164,.104,h*.052,l*.052,dark);}
  }
}
export function khata(f,{size:[w,l,h]}){
  const e=h*.467;f.box(0,e*.51,0,w*.754,e,l*.855,0xe4decd);
  hip(f,0,0,w*.962,l*.982,e,h*.532,0xa89166,.253);
  for(const s of sides){for(const z of [-.309,-.013,.292])opening(f,s*w*.380,e*.568,z*l,w*.128,e*.395,s<0?Math.PI/2:-Math.PI/2);}
}
export function vilshana(f,{size:[w,l,h]}){
  const hub=h*.579,radius=h*.408,front=-l*.194;
  f.part(new CylinderGeometry(w*.173,w*.259,h*.623,10),wood,0,h*.319,0);
  gable(f,0,0,w*.429,l*.382,h*.638,h*.121,dark,wood);
  for(let i=0;i<6;i++){const a=(i+.165)*Math.PI/3,pt=(r,b)=>[Math.sin(a)*r*radius+Math.cos(a)*b,hub+Math.cos(a)*r*radius-Math.sin(a)*b,front-.25];
    f.rod(pt(0,0),pt(1,0),.102,dark);f.rod(pt(.408,.541),pt(.99,.541),.046,dark);
    for(let n=0;n<9;n++)f.rod(pt(.415+n*.07,0),pt(.415+n*.07,.58),.043,wood);
  }
}
export function yaremche(f,{size:[w,l,h]}){
  const e=h*.710,slate=0x667276;
  f.box(0,e*.505,0,w*.791,e,l*.928,cream);hip(f,0,0,w*.878,l*.970,e,h*.220,slate,.368);
  for(const p of [-.254,.335]){f.box(0,e*.52,p*l,w*.92,e*1.039,l*.166,cream);hip(f,0,p*l,w*.975,l*.195,e*1.037,h*.212,slate,.018);}
  for(const s of sides){for(const p of [-.408,-.277,-.216,-.084,.038,.156,.287,.362]){
    const x=s*w*(p>-.295&&p<-.18||p>.271&&p<.398?.465:.400);
    for(const level of [.237,.546])opening(f,x,h*level,p*l,l*.034,h*.156,s<0?Math.PI/2:-Math.PI/2,level<.3);
  }}
  f.box(0,e*1.008,-l*.252,w*.966,h*.070,l*.177,0xe5d9c2);
  for(const s of sides){
    panel(f,[[s*w*.481,e*1.012,-l*.343],[s*w*.481,e*1.23,-l*.253],[s*w*.481,e*1.012,-l*.166]],cream);
    f.rod([s*w*.483,e*1.086,-l*.253],[s*w*.488,e*1.086,-l*.253],.287,dark);
  }
}
export function kizhi(f,{size:[w,l,h]}){
  const r=Math.min(w,l)*.333;
  f.box(0,h*.179,0,r*2.079,h*.350,r*2.08,wood);hip(f,0,0,r*2.36,r*2.36,h*.344,h*.099,dark,.009);
  f.part(new CylinderGeometry(r*.588,r*.678,h*.291,8),wood,0,h*.558,0);
  f.part(new CylinderGeometry(r*.793,r*.81,h*.025,8),dark,0,h*.710,0);
  for(let j=0;j<8;j++){const a=j*Math.PI/4;f.rod([Math.sin(a)*r*.644,h*.715,Math.cos(a)*r*.644],[Math.sin(a)*r*.644,h*.807,Math.cos(a)*r*.644],.091,wood);}
  f.part(new CylinderGeometry(.075,r*.814,h*.131,8),dark,0,h*.867,0);
  f.egg(0,h*.944,0,r*.251,h*.058,r*.251,wood);f.rod([0,h*.954,0],[0,h*.997,0],.044,dark);
}
export function kokuy(f,{size:[w,l,h]}){
  const r=Math.min(w,l)*.431,metal=0x989c97;
  f.box(0,h*.246,0,w*.861,h*.490,l*.859,0xa56c55);
  for(const [a,b,q,t,ink] of [[.461,.435,.505,.036,stone],[.411,.394,.589,.136,stone],[.431,.411,.666,.038,metal],[.314,.302,.738,.120,stone],[.345,.323,.811,.031,metal],[.311,.015,.904,.174,metal]]){
    f.part(new CylinderGeometry(r*b*2,r*a*2,h*t,8),ink,0,h*q,0);
  }
  for(const s of sides)for(const y of [.204,.397,.592,.741])f.box(0,h*y,s*(y<.49?l*.433:r*(y<.68?.763:.576)),w*.085,h*.060,.075,dark);
}
export function oshevnev(f,{size:[w,l,h]}){
  const x=-w*.145,e=h*.614;
  f.box(0,h*.266,0,w*.897,h*.529,l*.872,wood);f.box(x,h*.541,0,w*.547,h*.179,l*.873,wood);
  for(const s of sides){const outer=s<0?-w*.491:w*.485;
    panel(f,[[x,h*.995,-l*.482],[outer,h*(s<0?.573:.399),-l*.482],[outer,h*(s<0?.573:.399),l*.477],[x,h*.995,l*.477]],dark);}
  panel(f,[[-w*.456,h*.526,-l*.439],[x,h*.989,-l*.439],[w*.452,h*.405,-l*.439]],wood);
  f.box(x,e*.705,-l*.458,w*.595,.13,l*.131,wood);
  for(let j=-2;j<=2;j++){const xx=x+j*w*.118;
    f.rod([xx,e*.698,-l*.499],[xx,e*1.127,-l*.499],.085,wood);opening(f,xx,e*.921,-l*.44,w*.077,h*.119);}
  for(const y of [.306,.398])f.rod([x-w*.300,h*y,-l*.511],[x+w*.295,h*y,-l*.511],.075,wood);
  for(let j=-8;j<=8;j++)f.rod([x+j*w*.033,h*.301,-l*.509],[x+j*w*.033,h*.4,-l*.509],.048,wood);
  f.box(w*.175,h*.395,-l*.442,w*.105,h*.273,.13,0x544a3e);
  for(let j=0;j<5;j++)f.box(w*.176,h*(.023+j*.041),-l*(.505-j*.012),w*.124,h*.049,l*.062,wood);
  for(let j=0;j<11;j++)for(const s of sides)
    f.rod([-w*.447,h*(.035+j*.046),s*l*.439],[w*.444,h*(.035+j*.046),s*l*.439],.058,wood);
  for(const s of sides)for(const p of [-.308,-.114,.095,.281])opening(f,s*w*.448,h*.249,l*p,w*.081,h*.124,s<0?Math.PI/2:-Math.PI/2);
}
export function baltiysk(f,{size:[w,l,h]}){
  const r=Math.min(w,l)*.343;
  for(const [lo,hi,base,top,ink] of [[0,.073,1.29,1.19,cream],[.073,.482,1.02,.83,cream],[.482,.805,.83,.714,0xab4e47],[.805,.831,.891,.897,cream],[.831,.927,.588,.584,0x657d83],[.927,.948,.73,.68,cream],[.948,.994,.681,.035,0x8c5148]]){
    f.part(new CylinderGeometry(r*top,r*base,h*(hi-lo),24),ink,0,h*(lo+hi)/2,0);
  }
  for(let j=0;j<8;j++){const a=j*Math.PI/4;f.rod([r*.579*Math.cos(a),h*.832,r*.579*Math.sin(a)],[r*.579*Math.cos(a),h*.929,r*.579*Math.sin(a)],.055,cream);}
  for(const [p,b] of [[.18,.98],[.39,.87],[.617,.80],[.738,.75]])f.box(0,h*p,-r*b,r*.245,h*.054,.087,dark);
}
export function vorobi(f,{size:[w,l,h]}){
  const e=h*.556,x=w*.083,first=f.parts.length;
  f.box(0,h*.050,0,w*.937,h*.097,l*.928,dark);
  f.box(x,e*.591,0,w*.578,e*.822,l*.763,wood);
  for(let i=0;i<10;i++)for(const s of sides){
    const y=h*.124+i*h*.041;f.rod([x+s*w*.291,y,-l*.396],[x+s*w*.291,y,l*.396],h*.023,wood);
    f.rod([x-w*.308,y,s*l*.382],[x+w*.308,y,s*l*.382],h*.023,dark);
  }
  for(const z of [-.394,0,.394])f.rod([-w*.408,h*.094,l*z],[-w*.408,e,l*z],.098,wood);
  for(const z of [-.208,.202])f.box(-w*.233,h*.302,l*z,.075,h*.379,l*.133,0x554634);
  gable(f,0,0,w*.933,l*.935,e,h*.426,0x9d927d,dark);
  for(const part of f.parts.slice(first))part.rotateY(Math.PI);
}
