import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {chassis,cab} from "../bundeswehr/land.mjs";
import {landModel} from "../tschechien/fahrzeug-vorbilder.mjs";
import {dutchTint} from "../laenderausbau/west45-nl-lucht.mjs";
import {tracked,wheeled,field} from "./land.mjs";

const sides=[-1,1],olive=0x6a6951,edge=0x505344,steel=0x7b7c72;
function tipper(f,{size:[w,l]}) {
  chassis(f,w,l,.49,[-.33,.183,.36]);
  cab(f,w*.85,-l*.315,-l*.084,.91,2.51,.19,0x758486);
  panelBody(f,w*.58,-l*.483,-l*.283,1,1.66,1.74,.043,.07,0x778686);
  const nose=-l*.48;
  f.box(0,1.40,nose-.015,w*.48,.44,.066,edge);
  for(let i=-5;i<=5;i++)f.box(i*w*.042,1.41,nose-.059,.04,.37,.036,0x8d9590);
  f.box(0,.84,nose-.092,w*.95,.18,.22,0x666d6b);
  for(const s of sides){
    const zz=-l*.33;
    for(let i=0;i<12;i++){
      const a=i/12*Math.PI,b=(i+1)/12*Math.PI;
      const p=(angle,width)=>[s*w*width,.51+.65*Math.sin(angle),zz-.71*Math.cos(angle)];
      panel(f,[p(a,.29),p(a,.49),p(b,.49),p(b,.29)],0x748385);
    }
    f.rod([s*w*.364,1.18,nose+.04],[s*w*.364,1.18,nose-.07],.14,0x798788);
    f.rod([s*w*.364,1.18,nose-.073],[s*w*.364,1.18,nose-.085],.111,"cream");
  }
  const front=-l*.045,rear=l*.459,deck=1.27;
  f.box(0,deck,(front+rear)/2,w*.81,.14,rear-front,0x6b6660);
  for(const s of sides){
    const xx=s*w*.42;
    panel(f,[[xx,deck,front],[xx,deck,rear],[s*w*.49,1.99,rear],[s*w*.49,1.99,front]],0x907c66);
    for(let j=0;j<7;j++){const z=front+(rear-front)*j/6;f.rod([xx,deck,z],[s*w*.49,2.01,z],.05,0x766958);}
    f.rod([s*w*.49,2.00,front],[s*w*.49,2.00,rear],.06,0x9b8a73);
  }
  for(const z of [front,rear])f.box(0,1.64,z,w*.93,.70,.09,0x857663);
}
function crewCab(f,w,front,back) {
  const ring=(y,half,a,b)=>[[-half*.72,y,a],[half*.72,y,a],[half,y,a+.30],[half,y,b],[-half,y,b],[-half,y,a+.30]];
  const bottom=ring(1.02,w*.39,front+.16,back),belt=ring(1.94,w*.497,front-.05,back),roof=ring(2.84,w*.383,front+.63,back-.11);
  for(const [a,b] of [[bottom,belt],[belt,roof]])for(let k=0;k<a.length;k++){let j=(k+1)%a.length;panel(f,[a[k],a[j],b[j],b[k]],olive);}
  panel(f,roof,olive);
  for(const s of sides){
    const screen=[[s*.06,2.04,front+.006],[s*w*.312,2.04,front+.006],[s*w*.271,2.75,front+.49],[s*.06,2.75,front+.49]];
    panel(f,screen,0x586e71);seam(f,[...screen,screen[0]],.031,edge);
    const sidePane=[[s*w*.493,2.03,front+.30],[s*w*.490,2.03,back-.23],[s*w*.399,2.70,back-.29],[s*w*.397,2.70,front+.97]];
    panel(f,sidePane,0x596c6d);
    f.rod([s*w*.38,1.53,front+.014],[s*w*.38,1.53,front-.085],.108,edge);
    f.rod([s*w*.38,1.53,front-.087],[s*w*.38,1.53,front-.101],.076,0xcec9ae);
  }
  f.box(0,1.37,front+.02,w*.72,.33,.23,0x4b5048);
  for(let i=0;i<4;i++)f.box(0,1.25+i*.075,front-.11,w*.43,.024,.035,0x888a79);
  f.box(0,.99,front-.12,w*.86,.20,.25,0x45473c);
}
export function revisedVehicle(f,row){
  const {id,size:[w,l,h]}=row;
  if(id==="praga")return tipper(f,row);
  if(id==="leo"){
    landModel(f,row);
    for(const s of sides){
      panelBody(f,1.12,-1.54,-.74,1.78,2.34,2.61,.14,.05,olive);f.parts.at(-1).translate(s*.86,0,0);
      for(const z of [-1.17,-.94])f.box(s*1.41,2.22,z,.12,.43,.20,field,-.06);
    }
    return;
  }
  if(id==="tatrapan"||id==="tatrapanamb"){
    wheeled(f,row);
    // Replace the box cab only. Keep the two distinct medical and carrier bodies.
    f.parts=f.parts.filter(part=>{part.computeBoundingBox();const {min,max}=part.boundingBox;return !(min.z< -l*.177&&max.z< -l*.157&&min.y>=1.14&&max.y>1.3);});
    crewCab(f,w,-l*.483,-l*.164);
    for(const s of sides)for(const z of [-l*.36,-l*.08,l*.31]){
      seam(f,[[s*w*.466,.91,z-.79],[s*w*.49,1.38,z-.49],[s*w*.49,1.38,z+.49],[s*w*.466,.91,z+.78]],.063,olive);
    }return;
  }
  if(id==="aktis"){
    wheeled(f,row);const a=-l*.144,b=l*.474;
    // The full canvas dropsides on the old bed concealed the timber slats.
    f.parts=f.parts.filter(g=>{g.computeBoundingBox();return !(g.boundingBox.min.z>=a-.10&&g.boundingBox.max.y>1.74);});
    for(const s of sides){
      for(const t of [0,.5,1]){const z=a+(b-a)*t;f.box(s*w*.44,2.08,z,.078,1.70,.077,edge);}
      for(const y of [1.71,1.96])f.box(s*w*.44,y,(a+b)/2,.072,.135,b-a,0x786f51);
      panel(f,[[s*w*.48,2.66,a],[s*w*.48,2.66,b],[s*w*.42,2.95,b],[s*w*.42,2.95,a]],0x8b8771);
      panel(f,[[s*w*.42,2.95,a],[s*w*.42,2.95,b],[0,3.05,b],[0,3.05,a]],0x97917a);
    }return;
  }
  if(["t72","bvp1","bvp2","bozena"].includes(id))tracked(f,row);else wheeled(f,row);
  if(id==="t72"){
    for(const s of sides)for(let i=0;i<4;i++){
      const a=.39+i*.31,x=s*1.40*Math.sin(a),z=-1.38*Math.cos(a);
      f.box(x,1.99,z,.44,.46,.39,olive,-.09,-s*a);
      for(let j=0;j<4;j++)f.box(x+s*.10,1.86+j*.081,z-.086,.35,.027,.29,edge,-.08,-s*a);
    }
  }else if(id==="bvp1"){
    const corners=[[-w*.395,.77,-l*.506],[w*.395,.77,-l*.506],[w*.436,1.43,-l*.250],[-w*.436,1.43,-l*.250]];
    panel(f,corners,field);
    for(const s of sides)panel(f,[[s*w*.395,.77,-l*.506],[s*w*.436,1.43,-l*.250],[s*w*.440,1.05,-l*.249],[s*w*.390,.68,-l*.485]],field);
    for(const s of sides)seam(f,[[s*w*.395,.77,-l*.505],[s*w*.436,1.43,-l*.250]],.030,olive);
  }else if(id==="bvp2"){
    for(const s of sides){const z=6.72*.481,x=s*w*.203;
      f.egg(x,1.16,z+.14,w*.359,.95,.32,field);
      f.box(x,1.42,z+.29,.27,.12,.07,edge);
      f.rod([x-.135,.98,z+.304],[x+.09,.98,z+.304],.025,edge);
      for(const y of [.86,1.44])f.box(s*w*.385,y,z+.155,.21,.081,.17,olive);
    }
  }else if(id==="bozena"){
    for(const s of sides){
      panel(f,[[s*.97,1.25,.04],[s*.97,1.78,.74],[s*.97,2.05,1.28],[s*.97,2.01,2.91],[s*.97,1.70,3.26],[s*.97,1.28,3.26]],steel);
      for(const z of [1.38,2.15,2.77])f.box(s*.979,1.72,z,.05,.33,.44,0x454942);
      const flank=[[s*.94,1.95,.94],[s*.94,2.15,.88],[s*1.05,1.14,-2.36],[s*1.05,1.02,-2.38]];
      panel(f,flank,steel);seam(f,[...flank,flank[0]],.055,olive);
    }
  }else if(id==="patriabvp"){
    dutchTint(f,{[field]:0xa79e87,[0x485345]:0x6d695b,[0x849077]:0xb8ac93});
    for(const s of sides){f.box(s*.78,2.76,.14,.28,.35,1.58,0xb0a68d,-.06);f.box(s*.56,3.05,.44,.33,.29,.39,0x98947d);}
  }else if(id==="skot"){
    const d=1.98;
    f.rod([0,d,.12],[0,2.21,.12],.55,edge,.47);f.egg(0,2.30,.12,.92,.35,.91,field);
    for(const s of sides)panel(f,[[0,1.15,-l*.49],[s*w*.39,1.18,-l*.485],[s*w*.45,1.68,-l*.35],[0,1.68,-l*.35]],olive);
  }else if(id==="aligator"){
    for(const s of sides){const z=-l*.29,x=s*w*.415;f.box(x,1.38,z,.43,.17,1.49,olive);
      f.box(x,1.23,z-.67,.42,.33,.18,olive,-.23);f.rod([x,1.29,z-.75],[x,1.29,z-.80],.11,"cream");}
    f.box(0,1.05,-l*.474,w*.50,.42,.11,edge);
  }else if(id==="zuzana"){
    for(const s of sides){panelBody(f,.98,-1.07,1.96,2.53,3.29,3.38,.42,.34,olive);f.parts.at(-1).translate(s*.84,0,0);
      seam(f,[[s*1.39,2.00,-1.13],[s*1.39,2.91,-.67],[s*1.39,3.00,1.47],[s*1.39,2.35,1.98]],.065,edge);}
  }
}
