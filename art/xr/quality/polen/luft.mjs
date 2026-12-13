import {plane,helicopter as hawk,fin,blades,wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],airGrey=0x929ca2,bodyGrey=0x78848a;
function checker(f,x,y,z,r){
  // Four fields with counterchanged edging, viewed on the upper wing.
  for(const i of sides)for(const j of sides){
    const white=i===j, dx=x+i*r*.5,dz=z+j*r*.5;
    f.box(dx,y+.009,dz,r,.018,r,white?"red":"white");
    f.box(dx,y+.024,dz,r*.78,.018,r*.78,white?"white":"red");
  }
}
export function jets(f,{id,size:[w,l,h]},mark=checker,conformalTanks=true,tandem=false){
  const single=id==="f16",y=h*.38,b=single?.84:.72,ink=single?bodyGrey:airGrey;
  f.hull([[-l*.503,.026,y,.031],[-l*.396,b*.53,y,.42],[-l*.241,b*.87,y,.57],[-l*.07,b,y,.68],[l*.17,b,y,.68],[l*.418,b*.63,y,.41]],ink,16);
  const shortCanopy=single&&!tandem;
  const canopy={y:y+.54,z:-l*(shortCanopy?.231:.184),width:b*1.52,height:shortCanopy?.88:.96,depth:l*(shortCanopy?.209:.304)};
  f.egg(0,canopy.y,canopy.z,canopy.width,canopy.height,canopy.depth,single?0x8f876e:"glass");
  canopyFrame(f,canopy,shortCanopy?[.65]:[-.03,.67],ink);
  if(single){
    f.hull([[-l*.235,.69,y-.55,.35],[-l*.177,.77,y-.54,.40],[l*.095,.61,y-.31,.31]],ink,12);
    f.egg(0,y-.555,-l*.236,1.14,.55,.08,"frame");
    f.box(0,y-.554,-l*.239,.037,.44,.08,airGrey);
  }
  for(const s of sides){
    if(single&&conformalTanks){
      // Conformal tanks follow the F-16C Block 52+ shoulders aft of the canopy.
      f.hull([[-l*.108,.080,y+.39,.095],[-l*.046,.31,y+.41,.239],[l*.091,.31,y+.41,.247],[l*.178,.13,y+.37,.166]],airGrey,10);
      f.parts.at(-1).translate(s*b*.90,0,0);
    }
    if(!single){
      f.egg(s*b*.87,y-.14,-l*.07,b*.94,.72,l*.33,ink);
      f.egg(s*b*.87,y-.10,-l*.208,b*.71,.51,.32,"frame");
    }
    f.slab([[s*b*.54,-l*.219],[s*b*1.42,-l*.065],[s*w*.485,l*.105],[s*w*.486,l*.171],[s*b*.70,l*.21]],y-.085,.11,ink);
    f.rod([s*w*.485,y-.01,l*.051],[s*w*.485,y-.01,l*.202],.059,"metal");
    f.slab([[s*b*.45,l*.18],[s*w*.215,l*.321],[s*w*.208,l*.453],[s*b*.48,l*.39]],y-.14,.076,ink);
    for(const dz of [.02,.06])seam(f,[[s*b*1.10,y+.029,l*(.111+dz)],[s*w*.444,y+.029,l*(.111+dz)]],.013,bodyGrey);
    f.rod([s*b*.63,y-.36,l*.04],[s*w*.126,.28,l*.069],.075,"metal");wheel(f,s*w*.126,.24,l*.069,.24);
  }
  fin(f,0,y+.18,l*.145,l*.293,h*.51,ink,.57);
  f.rod([0,y,l*.34],[0,y,l*.454],b*.62,"metal",b*.54);
  f.rod([0,y,l*.453],[0,y,l*.458],b*.457,"rubber");
  wheel(f,0,.196,-l*.275,.196);mark(f,w*.31,y+.046,l*.112,.205);
}
import {c130} from "../laenderausbau/west45-dk-dienst.mjs";
function bryza(f,{size:[w,l,h]}){
  const y=2.04,b=.99,wy=3.39,ink=0x768064;
  f.hull([[-l*.495,.10,1.72,.20],[-l*.42,.69,1.93,.69],[-l*.29,b,y,1.09],[l*.18,b,y,1.06],[l*.31,.73,2.21,.82],[l*.47,.20,2.69,.28]],ink,8);
  for(const s of sides){
    const p=[[s*.04,2.31,-5.92],[s*.69,2.28,-5.58],[s*.83,2.91,-4.45],[s*.04,3.05,-4.51]];
    panel(f,p,"glass");seam(f,[...p,p[0]],.037,ink);
    for(let j=0;j<6;j++)f.box(s*.939,2.42,-3.04+j*.89,.048,.49,.53,"glass");
    f.slab([[0,-1.93],[s*w*.466,-1.68],[s*w*.499,-1.05],[s*w*.49,.14],[s*w*.31,.54],[0,.64]],wy,.16,ink);
    f.rod([s*.81,1.13,.03],[s*w*.313,wy+.02,-.46],.063,ink);
    const x=s*w*.187;
    f.egg(x,3.47,-1.09,1.05,1.18,3.35,ink);
    blades(f,x,3.49,-2.72,1.13,5,"prop","rubber");
    f.rod([s*.73,1.33,.48],[s*1.42,.34,.67],.102,"metal");wheel(f,s*1.42,.32,.67,.32);
    fin(f,s*2.49,2.79,4.34,1.81,2.04,ink,.24);
    const xc=s*2.49;
    for(const xsign of sides){
      const x=xc+xsign*.134;
      for(const a of [-1,1])for(const b of [-1,1])f.box(x,4.04+a*.089,5.33+b*.089,.026,.176,.176,a===b?0xb54c46:0xe2dfd1);
    }
  }
  f.slab([[-2.9,4.64],[2.9,4.64],[2.96,5.62],[0,5.98],[-2.96,5.62]],2.89,.10,ink);
  wheel(f,0,.23,-3.98,.23);checker(f,w*.34,wy+.171,-.41,.36);
}
export function aircraft(f,row){
  const {id,size:[w,l,h]}=row;
  if(id==="f16"||id==="fa50")return jets(f,row);
  if(id==="bryza")return bryza(f,row);
  if(id==="hercules")return c130(f,row,"PL");
  if(id==="orlik"){
    // The Orlik has a nose propeller and a stepped two-seat canopy.
    const y=1.42;
    f.hull([[-l*.46,.215,y,.25],[-l*.32,.39,y,.42],[-l*.19,.48,y,.58],[l*.075,.47,y,.61],[l*.29,.27,y+.10,.36],[l*.47,.08,y+.27,.13]],airGrey,14);
    const bubble={y:y+.48,z:-.52,width:.83,height:.88,depth:2.67};
    f.egg(0,bubble.y,bubble.z,bubble.width,bubble.height,bubble.depth,"glass");canopyFrame(f,bubble,[-.11,.66],airGrey);
    for(const s of sides){
      f.slab([[0,-.98],[s*w*.481,-.31],[s*w*.50,.27],[s*w*.46,.59],[0,.91]],y-.29,.11,airGrey);
      f.slab([[s*w*.425,-.379],[s*w*.481,-.31],[s*w*.50,.27],[s*w*.46,.59],[s*w*.425,.61]],y-.174,.018,"orange");
      f.slab([[0,2.49],[s*1.88,3.21],[s*1.87,3.62],[0,3.69]],y+.23,.075,airGrey);
      wheel(f,s*1.12,.20,.45,.20);
    }
    fin(f,0,y+.24,2.39,1.77,1.64,airGrey,.53);
    blades(f,0,y,-4.16,1.04,4,"prop","rubber");f.egg(0,y,-4.21,.42,.42,.55,"orange");
    wheel(f,0,.147,-2.39,.147);checker(f,3.39,y-.16,.08,.216);return;
  }
  if(id==="bielik")return plane(f,{...row,family:"twinjet"},checker);
  const herc=id==="hercules";
  plane(f,{...row,family:"fourprop"},checker,herc?4:6,herc?0x738073:0x94a0a4,herc?[.215,.365]:[.205]);
  for(const s of sides)f.egg(s*w*.069,h*.284,l*.01,w*(herc?.072:.046),h*(herc?.20:.14),l*.31,herc?0x69776d:bodyGrey);
}
export function helicopter(f,row){
  const {id,size:[diam,l,h]}=row;
  if(id==="blackhawk")return hawk(f,{...row,family:"hawk"});
  const aw=id==="aw149",sar=id==="anakonda",ink=sar?0x727f83:0x61715d;
  const w=aw?1.20:1.13,nose=aw?-4.54:-4.02,mid=2.05,deep=1.03,tail=l-diam/2-1.04;
  const sections=[[nose,.13,mid-.16,.24],[nose+.53,w*.72,mid-.08,.73],[nose+1.65,w,mid,deep],[1.54,w,mid,deep],[3.13,w*.86,mid+.19,.79],[3.95,w*.48,mid+.41,.49]];
  f.hull(sections,ink,14);
  if(sar)f.hull(sections.slice(0,2).map(([z,x,y,dh])=>[z-.018,x+.019,y,dh+.019]),"orange",14);
  for(const s of sides){
    // Trace the outside of the faceted nose so the glazing stays visible at grazing angles.
    const point=(section,angle)=>{const [z,r,y,d]=sections[section];return [s*(r+.025)*Math.sin(angle),y+(d+.026)*Math.cos(angle),z-.02];};
    for(const [a,b] of [[1.17,.85],[.85,.51],[.51,.13]]){
      const pane=[point(1,a),point(2,a),point(2,b),point(1,b)];panel(f,pane,"glass");
    }
    seam(f,[point(1,1.17),point(2,1.17),point(2,.13),point(1,.13),point(1,1.17)],.034,ink);
    const z=-.01,doorW=aw?2.21:1.70;
    // A door skin wraps down the shoulder into the belly.
    const edge=[[.85,-.56],[.977,-.21],[.986,.19],[.87,.51]];
    for(let i=1;i<edge.length;i++){
      const corner=([xx,yy],sign)=>[s*w*(xx+.021),mid+yy,z+sign*doorW/2];
      panel(f,[corner(edge[i-1],-1),corner(edge[i-1],1),corner(edge[i],1),corner(edge[i],-1)],ink);
    }
    for(const sign of sides)seam(f,edge.map(([xx,yy])=>[s*w*(xx+.025),mid+yy,z+sign*doorW/2]),.019,"frame");
    for(let j=0;j<4;j++){
      const zz=nose+1.97+j*1.04;
      f.box(s*w*1.037,mid+.22,zz,.049,.77,.86,"frame");f.box(s*w*1.059,mid+.23,zz,.029,.66,.77,"glass");
    }
    f.box(s*w*1.05,mid-.23,-.66,.04,.058,.22,"metal");
    f.egg(s*w*.61,3.13,.45,.86,.85,2.67,ink);
    f.rod([s*w*.62,3.21,1.07],[s*w*.66,3.23,1.99],.241,"metal",.203);
    f.rod([s*w*.66,3.23,1.98],[s*w*.66,3.23,2.01],.175,"rubber");
    if(sar){
      f.egg(s*w*1.07,1.25,.11,.46,.51,2.88,0x505a59);
      f.box(s*w*1.044,1.94,1.80,.052,.22,.75,"orange");
    }
    f.rod([s*.80,1.58,1.41],[s*1.48,.28,1.71],.093,"metal");wheel(f,s*1.48,.26,1.71,.26);
  }
  if(sar){
    f.rod([.81,3.01,-.65],[1.70,3.01,-.65],.094,ink);
    f.egg(1.65,2.98,-.65,.39,.40,.75,"metal");f.rod([1.65,2.89,-.71],[1.65,2.27,-.71],.028,"rubber");
    f.egg(0,1.42,nose+.24,.43,.40,.47,"frame");
  }
  f.hull([[3.02,.66,2.56,.57],[5.22,.38,2.81,.35],[tail,.113,3.08,.16]],ink,12);
  for(const s of sides){
    const start=f.parts.length;checker(f,0,0,0,.172);
    for(const p of f.parts.slice(start))p.rotateZ(-s*Math.PI/2).rotateY(s*.095).translate(s*.40,2.82,5.20);
  }
  fin(f,0,2.90,tail-1.24,1.56,1.50,ink,.62);
  f.slab([[-1.73,tail-1.79],[1.73,tail-1.79],[1.67,tail-1.27],[-1.67,tail-1.27]],2.97,.08,ink);
  blades(f,.22,3.78,tail-.21,1.04,aw?4:3,"tail","dark");
  f.egg(0,3.15,.02,1.45,.91,1.88,ink);f.rod([0,3.25,0],[0,4.11,0],.209,"metal");
  blades(f,0,4.13,0,diam/2,aw?5:4,"main","dark");
  wheel(f,0,.217,nose*.53,.217);
}
