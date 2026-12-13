import {gable,opening} from "../tschechien/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const signs=[-1,1], red=0x8e423a, shingles=0x744039, fascia=0xa05344;
const pale=0xd4cdba, glass=0x617585, timber=0x6a5849;

export function kiruna(f,{size:[w,l,h]}) {
  const e=h*.285;
  f.box(0,e*.5,0,w*.925,e,l*.716,red);
  // Four pitched shoulders meet the high, steep crossing.
  const a=w*.490,b=l*.389,root=w*.254,innerZ=l*.184;
  for(const s of signs){
    panel(f,[[s*a,e,-b],[s*a,e,b],[s*root,h*.698,innerZ],[s*root,h*.698,-innerZ]],shingles);
    for(let i=1;i<12;i++){
      const n=i/12,xx=s*(a*(1-n)+root*n),zz=b*(1-n)+innerZ*n,yy=e*(1-n)+h*.698*n;
      seam(f,[[xx,yy+.034,-zz],[xx,yy+.034,zz]],.051,0x855047);
    }
    for(const z of [-.25,0,.25])opening(f,s*w*.466,h*.194,z*l,w*.105,h*.086,-s*Math.PI/2);
  }
  gable(f,0,0,w*.531,l*.37,h*.684,h*.273,shingles,red);
  for(const s of signs){
    const zz=s*l*.192;
    // The triangular glazing terminates below the ridge and follows the sloping timber frame.
    for(let col=-4;col<=4;col++){
      const xx=col*w*.040,height=h*(.239-.041*Math.abs(col)),y0=h*.647;
      f.box(xx,y0+height*.5,zz,w*.035,height,.145,glass);
      for(let k=1;k<5;k++)if(k*.90<height)f.box(xx,y0+k*.90,zz+s*.088,w*.035,.068,.07,pale);
      f.box(xx,y0+height*.5,zz+s*.09,.065,height,.062,pale);
    }
    for(const t of signs){
      seam(f,[[t*w*.264,h*.68,zz],[0,h*.957,zz]],.170,fascia);
      panel(f,[[t*a,e,s*b],[t*root,h*.698,s*innerZ],[t*w*.165,h*.585,s*l*.335],[t*w*.243,e,s*l*.349]],shingles);
    }
    // Projecting gable and lower entry have their own ridges and leave the high windows visible.
    const porchZ=s*l*.344,pw=w*.481,dd=l*.242;
    f.box(0,h*.116,porchZ,pw,h*.232,dd,red);
    gable(f,0,porchZ,pw,dd,h*.232,h*.385,shingles,red);
    const face=s*(Math.abs(porchZ)+dd/2+.055);
    f.box(0,h*.106,face,w*.092,h*.204,.18,0x333d3b);
    for(const t of signs)opening(f,t*w*.13,h*.143,face,w*.092,h*.06,s<0?0:Math.PI);
    for(let i=0;i<5;i++){
      const y=(5-i)*.163;
      f.box(0,y/2,face+s*(.14+i*.32),w*.184,y,.36,0x98958a);
    }
    for(const x of signs)f.rod([x*w*.225,h*.616,zz],[x*w*.225,h*.688,zz],.091,0x9c895c);
  }
  f.rod([0,h*.947,0],[0,h,0],.122,0xb5a076,.032);
}

export function landsbro(f,{size:[w,l,h]}) {
  const wall=0xbcb9ac,rib=0xaaa99e,roof=0x868988,top=h*.956;
  f.box(0,top/2,0,w*.90,top,l*.985,wall);
  f.box(0,top+.085,0,w*.914,.17,l*.992,roof);
  for(const s of signs){
    for(let i=0;i<=19;i++){
      const z=l*(-.485+i*.0511);
      f.box(s*w*.452,top*.509,z,.135,top*.985,.10,rib);
      if(i%3===0)f.box(s*w*.454,top*.513,z,.21,top*.975,.19,0xa0a29b);
    }
    for(let i=-5;i<=5;i++)f.box(i*w*.076,top*.51,s*l*.495,.135,top*.988,.13,rib);
  }
  const face=-l*.498;
  f.box(-w*.304,h*.118,face,.135*w,.235*h,.09,0x48524f);
  for(const x of [-.07,.145])f.box(w*x,h*.118,face,.168*w,h*.229,.094,0x454d4a);
  f.box(w*.040,h*.265,face-.73,w*.465,.15,1.66,roof,-.064);
  for(const x of [-.18,.245])f.rod([w*x,0,face-1.42],[w*x,h*.239,face-1.42],.060,0x68706a);
}

export function skerryPair(f,{size:[w,l,h]}) {
  const huts=[[-.197,.02,.534,.67,.67],[.256,-.088,.344,.62,.593]];
  for(const [t,b,length,width,high] of huts){
    const x=t*l, z=b*w,d=length*l,breadth=width*w,floor=h*.192,e=h*high,start=f.parts.length;
    for(const s of signs)for(const u of [-.41,0,.40])f.box(s*breadth*.39,floor/2,u*d,.268,floor,.275,timber);
    f.box(0,(floor+e)/2,0,breadth,e-floor,d,red);
    for(const s of signs){
      for(let i=0;i<22;i++)f.box(s*breadth*.504,(floor+e)/2,d*(-.474+i*.045),.049,e-floor,.046,0xa35745);
      for(const u of [-.247,.214])opening(f,s*breadth*.506,e*.72,u*d,.86,1.01,-s*Math.PI/2);
      f.box(0,e*.66,s*d*.504,1.08,e*.46,.083,0x6b3930);
    }
    gable(f,0,0,breadth,d,e,h*.266,0x797366,red);
    const angle=t<0?Math.PI/2:0;
    for(const part of f.parts.slice(start))part.rotateY(angle).translate(x,0,z);
  }
  f.box(-l*.387,h*.176,-w*.395,l*.191,.135,w*.103,0x92816d);
  for(const part of f.parts)part.rotateY(-Math.PI/2);
}

export function gavle(f,{size:[w,l,h]}) {
  const bays=8,span=1.09,radius=25,depth=8.9,wall=0xa86750,roof=0x565d60;
  const point=(angle,r,y)=>[Math.sin(angle)*r,y,Math.cos(angle)*r-radius-depth*.48];
  const frontR=radius,rearR=radius+depth,ridge=radius+depth*.46,eave=h*.73;
  for(let i=0;i<bays;i++){
    const a=span*(i/bays-.5),b=span*((i+1)/bays-.5),c=(a+b)/2;
    panel(f,[point(a,frontR,0),point(b,frontR,0),point(b,frontR,eave),point(a,frontR,eave)],wall);
    panel(f,[point(a,rearR,0),point(b,rearR,0),point(b,rearR,eave),point(a,rearR,eave)],wall);
    for(const [r0,y0,r1,y1]of [[frontR-.28,eave,ridge,h*.96],[ridge,h*.96,rearR+.25,eave]]){
      panel(f,[point(a,r0,y0),point(b,r0,y0),point(b,r1,y1),point(a,r1,y1)],roof);
      seam(f,[point(a,r0,y0+.033),point(a,r1,y1+.033)],.046,0x747a79);
    }
    const width=2*Math.sin((b-a)/2)*frontR,start=f.parts.length;
    for(const s of signs){
      f.box(s*width*.225,eave*.476,0,width*.44,eave*.94,.12,0x507654);
      for(let j=0;j<3;j++)for(let k=0;k<3;k++)f.box(s*width*.225+(j-1)*width*.123,eave*(.622+k*.088),-.084,width*.093,eave*.070,.042,0x354c49);
      f.box(s*width*.449,eave*.48,-.10,.077,eave*.94,.08,0x789081);
    }
    const [x,,z]=point(c,frontR-.12,0);
    for(const part of f.parts.slice(start))part.rotateY(c).translate(x,0,z);
    if(i===0||i===bays-1){const side=i===0?a:b;
      panel(f,[point(side,frontR,0),point(side,rearR,0),point(side,rearR,eave),point(side,ridge,h*.96),point(side,frontR,eave)],wall);
    }
  }
  // Catalogue depth follows Z. The photographed fan is wider across its entrance than it is deep.
  for(const part of f.parts)part.rotateY(-Math.PI/2);
}
