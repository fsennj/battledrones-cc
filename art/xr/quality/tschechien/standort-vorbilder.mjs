import {crossSection, opening, gate} from "./standort.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1], sill=0xdfd9c7, metal=0x929b9a;
function hip(f,w,d,e,r,ink){
  const a=[-w/2,e,-d/2],b=[w/2,e,-d/2],c=[w/2,e,d/2],g=[-w/2,e,d/2];
  const left=[-(w-d)/2,e+r,0],right=[(w-d)/2,e+r,0];
  for(const face of [[a,left,right,b],[b,right,c],[c,right,left,g],[g,left,a]])panel(f,face,ink);
}
function lodging(f,{id,size:[w,d,h]}){
  const clinic=id==="osetrovna",riding=id==="jizdarna",floors=clinic?3:2;
  const roof=clinic?2.72:riding?1.02:2.20,e=h-roof;
  const paint=clinic?0xc48579:riding?0xa7a69d:0xd7c9ae;
  f.box(0,e/2,0,w,e,d,paint);f.box(0,.31,0,w+.08,.62,d+.08,0x918a7c);
  if(clinic||riding)hip(f,w+.35,d+.35,e,roof,clinic?0x8d6e5a:0x787770);
  else {crossSection(f,[[-d/2,e],[0,h],[d/2,e]],0,0,w,paint);f.parts.at(-1).rotateY(Math.PI/2);
    for(const s of sides)f.box(0,e+roof/2,s*d*.25,w+.55,.14,Math.hypot(d/2,roof)+.3,0x856f5f,s*Math.atan2(roof,d/2));}
  for(let k=0;k<floors;k++){
    const y=.66+(k+.52)*(e-.66)/floors,wh=riding?1.72:1.22;
    if(clinic){f.box(0,(k+1)*e/floors-.12,0,w+.26,.17,d+.26,sill);
      for(const x of [-w*.49,w*.49])for(let j=0;j<5;j++)f.box(x,k*e/floors+.45+j*.57,0,.42,.23,d+.09,sill);}
    for(const s of sides){
      const bays=riding?10:clinic?9:8;
      for(let j=0;j<bays;j++){const x=w*((j+.5)/bays-.5);
        if(s===-1&&k===0&&(j===3||riding&&j===6)){gate(f,x,-d/2-.05,riding?1.65:1.20,2.44);continue;}
        opening(f,x,y,s*(d/2+.015),wh,riding?1.38:1.62,s<0?0:Math.PI);}
      for(let j=-1;j<=1;j++)opening(f,s*(w/2+.01),y,j*d*.28,1.17,1.57,-s*Math.PI/2);
    }
  }
}
function vault(f,{size:[w,d,h]}){
  const arc=(r,angle,z)=>[w*.5*r*Math.cos(angle),.15+(h-.15)*r*Math.sin(angle),z];
  const sections=26,roof=0xa9a99d;
  f.box(0,.075,0,w,.15,d,0xa69f90);
  for(let j=0;j<sections;j++){
    const a=j*Math.PI/sections,b=(j+1)*Math.PI/sections;
    for(const r of [1,.969])panel(f,[arc(r,a,-d/2),arc(r,b,-d/2),arc(r,b,d/2),arc(r,a,d/2)],r===1?roof:0x8d9087);
    panel(f,[arc(1,a,-d/2),arc(.969,a,-d/2),arc(.969,b,-d/2),arc(1,b,-d/2)],0xc8c7b9);
    for(let k=0;k<9;k++){const z=d*(k/8-.5)+.06;f.rod(arc(.966,a,z),arc(.966,b,z),.088,0x6d756f);}
  }
  crossSection(f,Array.from({length:sections+1},(_,i)=>arc(.973,Math.PI*i/sections,0).slice(0,2)),0,d/2-.14,.26,0x767c72);
}
function industrial(f,{id,size:[w,d,h]}){
  const garage=id==="garaz",work=id==="dilna",bodyW=work?w*.68:w,offset=work?-(w-bodyW)/2:0;
  const x0=offset-bodyW/2,z=-d/2;
  f.box(offset,h/2,0,bodyW,h,d,garage?0xb4bebe:work?0x9b9a94:0xc0c6c3);
  f.box(offset,h-.05,0,bodyW+.22,.20,d+.23,0x6f7777);
  for(const s of sides)for(let i=0;i<38;i++){const zz=d*((i+.5)/38-.5);f.box(offset+s*(bodyW/2+.02),h*.5,zz,.052,h-.19,.042,metal);}
  for(const s of sides)for(let i=0;i<38;i++){const x=x0+bodyW*(i+.5)/38;f.box(x,h*.50,s*(d/2+.025),.044,h-.22,.05,metal);}
  if(garage){
    for(const x of [-w*.205,w*.205]){
      const gw=w*.244,gh=h*.69;f.box(x,gh/2,z-.096,gw,gh,.14,0x285149);
      for(let j=1;j<12;j++)f.box(x,j*gh/12,z-.175,gw,.043,.027,0x4c6760);
      for(let j=0;j<3;j++)for(let k=0;k<3;k++)f.box(x+(j-1)*gw*.29,gh*(.63+k*.11),z-.184,gw*.259,gh*.073,.035,"glass");
    }
  }else if(work){
    gate(f,x0+bodyW*.60,z-.11,bodyW*.35,h*.7,true);gate(f,x0+bodyW*.27,z-.11,1.1,2.1);
    const span=w-bodyW,roofY=h*.66,join=offset+bodyW/2;
    for(let k=0;k<8;k++){const a=Math.PI/2+k*Math.PI/14,b=a+Math.PI/14;
      const point=(t,zz)=>[join-span*Math.cos(t),roofY-1.3+1.3*Math.sin(t),zz];
      panel(f,[point(a,z),point(b,z),point(b,d*.39),point(a,d*.39)],0xa7b3b2);
      for(let j=0;j<5;j++)f.rod(point(a,z+j*d*.22),point(b,z+j*d*.22),.042,0x646c6b);
    }
    for(let j=0;j<5;j++)f.rod([w/2,0,z+j*d*.22],[w/2,roofY-1.3,z+j*d*.22],.07,metal);
  }else{
    for(const s of sides)for(let k=0;k<4;k++){
      const zz=d*((k+.5)/4-.5);f.box(s*(w/2+.065),h*.73,zz,.07,h*.24,d*.205,"glass");
      f.box(s*(w/2+.11),h*.71,zz,.045,.068,d*.21,sill);
      f.box(s*(w/2+.115),h*.73,zz,.036,h*.24,.08,sill);}
    gate(f,0,z-.10,w*.42,h*.50,true);
  }
}
export function siteModel(f,row){
  if(["kasarna","jizdarna","osetrovna"].includes(row.id))return lodging(f,row);
  if(row.id==="hangar")return vault(f,row);
  industrial(f,row);
}

