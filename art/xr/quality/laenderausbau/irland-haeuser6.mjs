import {modelSpace,sides} from "./irland-aussenformen6.mjs";
import {crossSection,opening} from "../tschechien/standort.mjs";

function cottage(f,{size:[w,l,h]}){
  const m=modelSpace(f,[w,l,h]),chalk=0xe3e1cd,green=0x385b54;
  m.box(0,.264,0,.88,.528,.956,chalk);
  const section=[[-.492,.504],[-.49,.554],[-.466,.582],[-.424,.608],[-.095,.867],[-.035,.887],[.035,.887],[.095,.867],[.424,.608],[.466,.582],[.49,.554],[.492,.504]];
  crossSection(f,section.map(([x,y])=>[x*w,y*h]),0,0,l*.995,0x81755d);
  for(let i=0;i<160;i++){
    const z=l*(-.495+i*.00621);
    for(const s of sides){const offset=(Math.sin(i*7.38)+1)*.009;
      const strand=[[s*.491,.516+offset,z/l],[s*.465,.573,z/l],[s*.087,.858,z/l],[s*.015,.88,z/l]];
      for(let j=1;j<strand.length;j++){const a=strand[j-1],b=strand[j];m.face([a,b,[b[0],b[1],b[2]+.0016],[a[0],a[1],a[2]+.0016]],[0x92836a,0x796e58,0x85795e,0x8a7c62][i%4]);}}}
  for(const s of sides){for(const z of [-.37,-.18,.208,.378]){
    opening(f,s*.447*w,.29*h,z*l,w*.119,h*.236,-s*Math.PI/2);
    for(const g of [-1,1])m.box(s*.464,.29,z+g*.035,.022,.241,.021,green);}
    m.box(s*.447,.231,.028,.026,.453,.071,green);m.box(s*.464,.229,.029,.014,.394,.048,0x497265);}
  for(const z of [-.393,.076,.403]){m.box(0,.864,z,.109,.157,.061,chalk);m.box(0,.945,z,.139,.025,.076,0xaaa493);m.box(0,.977,z,.064,.054,.037,0x9e765d);}
}
function goods(f,{size:[w,l,h]}){
  const m=modelSpace(f,[w,l,h]),wall=0x77786f,shadow=0x393d3c,lintel=0x96958b;
  m.box(0,.314,0,.97,.628,.99,wall);
  crossSection(f,[[-w*.485,h*.625],[0,h*.99],[w*.485,h*.625]],0,0,l*.99,0x585c57);
  for(const s of sides){m.face([[0,.995,-.502],[s*.50,.630,-.502],[s*.50,.630,.502],[0,.995,.502]],0x717571);
    for(let j=0;j<7;j++)m.line([[s*.50*j/7,.996-.367*j/7,-.5],[s*.50*j/7,.996-.367*j/7,.5]],.022,0x676d69);}
  function arch(x,y,z,ww,hh,side){
    const half=ww/2,top=hh*.76,pt=(a,b,dep=0)=>side?[x+dep,b+y,z+a]:[x+a,b+y,z-dep];
    const profile=[pt(-half,0),pt(half,0),pt(half,top)];
    for(let k=0;k<=14;k++){const a=k*Math.PI/14;profile.push(pt(half*Math.cos(a),top+hh*.24*Math.sin(a)));}
    m.face(profile,shadow);
    for(let k=0;k<14;k++){const a=k*Math.PI/14,b=(k+1)*Math.PI/14;
      m.face([pt(half*Math.cos(a),top+hh*.24*Math.sin(a),.002),pt(half*Math.cos(b),top+hh*.24*Math.sin(b),.002),pt((half+.012)*Math.cos(b),top+(hh*.24+.025)*Math.sin(b),.002),pt((half+.012)*Math.cos(a),top+(hh*.24+.025)*Math.sin(a),.002)],k%3?lintel:0x82847b);}
  }
  for(const x of [-.239,.229])arch(x,.006,-.498,.387,.555,false);
  for(const s of sides){for(const z of [-.347,-.035,.275])arch(s*.488,.12,z,.169,.357,true);
    for(let j=0;j<96;j++){const z=(((j*61)%97)/97-.5)*.976,y=.071+((j*37)%73)/73*.505;
      if([-.347,-.035,.275].some(a=>Math.abs(a-z)<.09)&&y<.51)continue;
      m.box(s*.486,y,z,.005,.019+(j%3)*.006,.025+(j%5)*.006,[0x85847a,0x7e7f74,0x929086][j%3]);}}
}
function hangar(f,{size:[w,l,h]}){
  const m=modelSpace(f,[w,l,h]),sheet=0x9b9c82,colours=[0x9c9d85,0xa1a18a,0x93967b,0xa7a48c];
  const ring=(theta,z)=>[.496*Math.sin(theta),.125+.86*Math.cos(theta),z];
  m.box(0,.061,0,.992,.122,.994,0x7a7b69);
  for(let i=0;i<30;i++){const a=(i/30-.5)*Math.PI,b=((i+1)/30-.5)*Math.PI;
    m.face([ring(a,-.495),ring(a,.495),ring(b,.495),ring(b,-.495)],sheet);}
  for(const s of sides){const arc=Array.from({length:31},(_,i)=>ring((i/30-.5)*Math.PI,s*.495));
    m.face([[-.496,.118,s*.495],...arc,[.496,.118,s*.495]],sheet);}
  for(let k=0;k<78;k++){const z=(k/77-.5)*.99;
    for(let i=0;i<20;i++){const a=(i/20-.5)*Math.PI,b=((i+1)/20-.5)*Math.PI;
      const ridge=t=>{const [x,y]=ring(t,z);return [x+.0016*Math.sin(t),y+.0036*Math.cos(t),z];};
      for(const s of sides)m.face([ring(a,z+s*.0019),ring(b,z+s*.0019),ridge(b),ridge(a)],colours[(k+(s>0?1:0))%4]);}}
  for(const s of sides){m.box(s*.222,.387,-.499,.438,.746,.016,colours[s<0?0:2]);
    for(let j=0;j<21;j++)m.box(s*(.01+j*.0208),.383,-.511,.004,.734,.007,colours[(j*7)%4]);}
  m.box(0,.771,-.511,.925,.026,.02,0x5c6258);m.box(0,.378,-.515,.008,.746,.009,0x4f544b);
}
export const irishBuildings6={atlantikkuste:cottage,"steinerne-guterhalle-am-bahnhof":goods,halle:hangar};
