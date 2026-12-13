import {tracked as earlyTank} from "../slowakei/land.mjs";
import {tracked as leopard} from "../polen/land.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody,canvasBody} from "../bundesheer/land-aussendetails.mjs";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

export const field=0x646f53;
const sides=[-1,1],edge=0x434d41,sand=0x8a8970;
function lid(f,x,y,z,r){
  f.rod([x,y,z],[x,y+.055,z],r,edge);
  f.rod([x,y+.055,z],[x,y+.085,z],r*.93,field);
  f.box(x,y+.115,z-r*.77,r*.91,.106,.12,"frame");
  f.box(x,y+.125,z-r*.77-.062,r*.70,.055,.024,"glass");
}
function bridge(f){
  for(const layer of [0,1]){
    const y=1.86+layer*.65;
    for(const s of sides){
      const x=s*1.25;
      f.box(x,y+.49,0,1.30,.13,13.8,field);
      for(const side of [-.59,.59]){
        const xx=x+side;
        f.box(xx,y,0,.105,.12,13.68,edge);
        for(let i=0;i<12;i++){
          const z=-6.84+i*1.14;
          f.rod([xx,y,z],[xx,y+.46,z+.57],.067,sand);
          f.rod([xx,y+.46,z+.57],[xx,y,z+1.14],.067,sand);
        }
      }
      for(let j=0;j<32;j++)f.box(x,y+.567,(j-15.5)*.431,1.19,.033,.076,edge);
    }
    for(const z of [-5.67,-2.01,2.01,5.67])f.box(0,y+.17,z,2.55,.14,.24,field);
  }
}
function digger(f){
  panelBody(f,2.12,-2.37,1.51,1.46,2.27,2.31,.59,.20,field);
  lid(f,-.51,2.30,-.50,.31);
  f.box(0,.63,-4.56,3.51,1.04,.21,sand,-.19);
  for(const s of sides)f.rod([s*1.22,1.08,-2.83],[s*1.46,.53,-4.52],.15,edge);
  const joints=[[1.10,1.67,1.84],[1.20,3.02,.66],[1.37,2.17,-1.91],[1.36,1.65,-2.46]];
  seam(f,joints,.20,field);
  for(const [x,y,z] of joints)f.rod([x-.22,y,z],[x+.22,y,z],.18,edge);
  f.rod([1.26,1.98,1.57],[1.30,2.81,.69],.085,"metal");
  f.rod([1.36,2.82,.48],[1.39,2.12,-1.49],.087,"metal");
  f.hull([[-2.99,.40,1.48,.084],[-2.63,.40,1.61,.26],[-2.32,.37,1.75,.19]],sand,8);
  f.parts.at(-1).translate(1.35,0,0);
}
export function tracked(f,row){
  const {id,size:[w]}=row;
  if(id==="t72"||id==="leo4")return earlyTank(f,{...row,id:id==="t72"?"t72":"leo"});
  if(id==="leo7"){
    leopard(f,{...row,id:"leopard"});
    for(const s of sides)for(let j=0;j<3;j++)f.box(s*w*.476,1.13,-2.78+j*.82,.17,.60,.79,sand);
    f.box(.67,2.91,.65,.34,.24,.39,edge);return;
  }
  const lynx=id==="lynx",deck=lynx?2.03:1.50;
  running(f,w*.95,7.18,0,lynx?.37:.39,lynx?6:7);
  panelBody(f,w*.95,-3.84,3.84,.61,deck-.09,deck,lynx?1.41:.88,.18,field);
  for(const s of sides){
    for(let j=0;j<6;j++){
      f.box(s*w*.458,deck-.30,-2.95+j*1.18,.19,.61,1.14,j%3===1?sand:field,0,0,s*.13);
      f.box(s*w*.48,deck-.12,-2.95+j*1.18,.041,.062,.16,"metal");
    }
    for(let j=0;j<7;j++)f.box(s*.94,deck+.016,2.37+j*.15,.79,.045,.074,edge);
  }
  if(id==="leguan")return bridge(f);
  if(id==="wisent")return digger(f);
  const tz=lynx?.11:1.45,tw=lynx?1.98:3.04,th=lynx?.71:1.31;
  panelBody(f,tw,tz-(lynx?1.24:1.84),tz+(lynx?1.27:2.02),deck,deck+th,deck+th,.42,.18,field);
  const start=tz-(lynx?.98:1.41),y=deck+th*.47;
  f.egg(0,y,start,.61,.51,.77,edge);
  f.rod([0,y,start],[0,y,lynx?-3.85:-7.83],lynx?.069:.11,edge);
  f.rod([0,y,start],[0,y,lynx?-2.36:-3.66],lynx?.103:.16,field);
  lid(f,-tw*.21,deck+th,tz-.17,.27);lid(f,tw*.21,deck+th,tz+.24,.24);
  for(const s of sides)f.box(s*tw*.26,deck+th*.57,tz+(lynx?1.23:2.01),tw*.37,th*.58,.31,sand);
  if(lynx){
    f.box(.55,2.94,.05,.38,.39,.33,edge);f.box(.55,2.95,-.13,.26,.21,.047,"glass");
    f.box(0,1.28,3.83,2.24,1.14,.11,edge);f.box(0,1.27,3.91,2.12,1.01,.065,field);
  }
}
function btr(f,{id,size:[w,l]}){
  const frame=f.parts.length;
  chassis(f,w,l,.51,[-.345,-.127,.110,.336]);
  f.parts[frame].scale(1,1,.79);
  f.hull([[-3.81,.51,1.29,.10],[-3.28,1.13,1.26,.30],[-2.08,1.41,1.33,.54],[1.81,1.43,1.36,.53],[3.69,1.17,1.33,.30]],field,8);
  for(const s of sides){
    f.box(s*.48,1.63,-2.71,.67,.29,.083,edge,.39);
    f.box(s*.48,1.64,-2.76,.54,.18,.038,"glass",.39);
    for(const z of [-1.40,-.48,.51,1.47])f.box(s*1.25,1.65,z,.10,.12,.28,edge,0,0,s*.41);
    seam(f,[[s*1.33,1.37,.41],[s*1.44,1.21,.41],[s*1.44,1.21,-.42],[s*1.33,1.37,-.42]],.034,sand);
  }
  f.box(0,1.40,-3.28,1.75,.16,.49,field,.25);
  for(const side of sides){
    f.egg(side*.87,1.50,-2.92,.19,.16,.15,"cream");
    for(let j=0;j<5;j++)f.box(side*.66,1.84,1.91+j*.18,.76,.045,.072,edge);
  }
  const tall=id==="btr80a",y=tall?2.25:2.08;
  f.rod([0,1.84,-.47],[0,y,-.47],.63,field,tall?.40:.34);
  if(tall)f.box(0,y+.15,-.49,.56,.35,.98,field);
  f.rod([0,y+(tall?.17:-.03),-.75],[0,y+(tall?.17:-.03),tall?-3.76:-2.18],tall?.059:.048,edge);
  lid(f,.54,1.86,.69,.28);
}
export function wheeled(f,row){
  const {id,size:[w,l,h]}=row;
  if(id.startsWith("btr"))return btr(f,row);
  const gid=id==="gidran",old=id==="csepel",short=old||gid||id==="h14";
  chassis(f,w,l,gid?.51:.53,short?[-.32,.31]:[-.32,.16,.34]);
  const front=-l*.48,base=1.13;
  if(gid||old){
    const nose=old?-.24*l:-.26*l;
    panelBody(f,w*(old?.62:.80),front,nose+.14,base,old?1.57:1.68,old?1.79:1.86,.12,.05,field);
    cab(f,w*.88,nose,gid?-.014*l:-.05*l,base,gid?2.44:2.50,gid?.57:.23,field);
    if(gid){
      panelBody(f,w*.90,-.02*l,.45*l,base,2.44,2.44,.04,.19,field);
      for(const s of sides)for(let j=0;j<3;j++){
        const z=-.37+j*1.11,x=s*w*.458;
        f.box(x,1.90,z,.074,.85,.89,field);f.box(x+s*.045,2.07,z,.048,.37,.59,edge);
        f.box(x+s*.075,2.07,z,.027,.28,.49,"glass");f.box(x+s*.060,1.70,z+.26,.056,.043,.16,"metal");
      }
      lid(f,0,2.44,.45,.42);
    }
    if(old){
      f.box(0,1.44,front-.035,w*.52,.40,.054,"dark");
      for(let bar=0;bar<5;bar++)f.box(0,1.27+.085*bar,front-.071,w*.51,.028,.029,0x94998f);
      for(const side of sides){
        f.egg(side*w*.36,1.45,front+.08,.20,.20,.16,"frame");
        f.egg(side*w*.36,1.45,front+.015,.145,.145,.049,"cream");
      }
    }else{
      for(let i=-3;i<=3;i++)f.box(i*.133,1.43,front-.024,.073,.32,.043,"dark");
    }
  }else{
    cab(f,w*.91,front,-l*.17,base,2.85,.22,field);
    for(let j=0;j<4;j++)f.box(0,1.32+j*.104,front+j*.018-.023,w*.58,.064,.059,edge);
  }
  lamps(f,w,1.34,front-.046);
  for(const s of sides){
    f.box(s*w*.438,.98,front+.89,.33,.10,.68,edge);
    f.box(s*w*.447,.78,front+1.02,.26,.08,.49,"metal");
    if(gid||old)f.box(s*w*.397,1.20,-l*.32,w*.21,.13,1.36,field);
  }
  if(gid)return;
  const z=l*.166;
  if(id==="h18"){
    for(const s of sides){
      f.box(s*.59,1.29,z,.15,.24,l*.62,edge);
      f.rod([s*.49,1.41,2.67],[s*.49,1.61,-.17],.126,"metal");
    }
    seam(f,[[0,1.45,2.83],[0,1.63,-.55],[0,2.86,-.80],[0,2.86,-.40],[0,2.70,-.35]],.161,field);
  }else if(id==="h25"){
    const rings=[[-.14,.87],[.005,1],[.37,1],[.454,.88]].map(([p,k])=>[p*l,w*.456*k,2.18,.78*k]);
    f.hull(rings,field,24);
    for(const p of [.05,.22,.355])f.hull([[p*l,1.18,2.18,.80],[p*l+.080,1.18,2.18,.80]],edge,24);
    f.box(0,3.01,z,.63,.085,l*.54,sand);
    for(const s of sides)f.box(s*w*.41,1.19,z,.35,.51,2.01,field);
  }else{
    f.box(0,1.35,z,w*.94,.20,l*.60,"wood");
    for(const s of sides){
      for(let j=0;j<(old?4:2);j++)f.box(s*w*.455,1.55+j*.14,z,.09,.129,l*.60,old?"wood":field);
      for(let j=0;j<5;j++)f.box(s*w*.478,1.77,l*(-.11+j*.14),.045,.68,.076,edge);
    }
    f.box(0,1.66,l*.466,w*.90,.51,.10,old?"wood":field);
    if(!old)canvasBody(f,w,l,h,1.41);
  }
}
