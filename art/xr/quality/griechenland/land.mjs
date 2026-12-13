import {Color,MathUtils} from "three";
import {TessellateModifier} from "three/addons/modifiers/TessellateModifier.js";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {cab,chassis,lamps,wolf} from "../bundeswehr/land.mjs";
import {tracked as leopard} from "../polen/land.mjs";
import {tracked as m113} from "../usa/land.mjs";
import {vehicle as van} from "../liechtenstein/fahrzeuge.mjs";
import {bombersVehicles} from "../laenderausbau/europa-klein45-bombers.mjs";
import {yellow,blue,lightbar} from "../liechtenstein/fahrgestell.mjs";

const olive=0x657054,edge=0x48533f,pale=0x85896d,sides=[-1,1];
const brown=new Color(0x86694e), charcoal=new Color(0x4a4c43), sand=new Color(0xbdb18b);
const skin=new TessellateModifier(.31,8);

// Broad ochre and dark panels with narrow pale seams, as in the Army's vehicle photographs.
function paintwork(f,inks,scale=1){
  const base=new Color(),colour=new Color();
  for(const [i,part] of f.parts.entries()){
    base.fromBufferAttribute(part.getAttribute("color"),0);
    if(!inks.has(base.getHex()))continue;
    const g=skin.modify(part),positions=g.getAttribute("position"),colors=g.getAttribute("color");
    for(let j=0;j<positions.count;j++){
      const x=positions.getX(j)*scale,y=positions.getY(j)*scale,z=positions.getZ(j)*scale;
      const band=Math.sin(2.15*z+.58*x+.69*y+.63*Math.sin(2.88*y+.42*z));
      const patch=Math.cos(1.39*z-.91*x+.54*y+.61*Math.sin(1.55*y));
      colour.copy(base).lerp(brown,MathUtils.smoothstep(band,.22,.46))
        .lerp(charcoal,MathUtils.smoothstep(patch,.49,.73))
        .lerp(sand,.85*(1-MathUtils.smoothstep(Math.abs(band-.31),.03,.20)));
      colors.setXYZ(j,colour.r,colour.g,colour.b);
    }
    f.parts[i]=g;
  }
}

function hatch(f,x,y,z,r){
  f.rod([x,y-.02,z],[x,y+.055,z],r,edge);
  f.rod([x,y+.055,z],[x,y+.085,z],r*.92,olive);
  seam(f,[[x-.10,y+.084,z],[x-.10,y+.137,z],[x+.10,y+.137,z],[x+.10,y+.084,z]],.016,"metal");
}

function hel(f,row){
  const w=row.size[0];
  leopard(f,{...row,id:"leopard"});
  const back=1.88;
  f.box(0,2.01,back,2.81,.10,.69,edge);
  for(const x of [-1.35,-.69,0,.69,1.35])f.rod([x,2.03,back+.30],[x,2.48,back+.30],.030,edge);
  for(const y of [2.18,2.48])seam(f,[[-1.37,y,back-.28],[-1.37,y,back+.31],[1.37,y,back+.31],[1.37,y,back-.28]],.030,edge);
  for(const s of sides)f.box(s*w*.31,2.23,back-.18,.46,.40,.43,olive);
  // L55 muzzle projects beyond the family's shorter source profile.
  f.rod([0,2.218,-5.82],[0,2.228,-7.32],.098,edge,.090);
  paintwork(f,new Set([0x59664e,0x708064,olive]),.82);
}

function leonidas(f,{size:[w,l]}){
  running(f,w*.96,l*.90,.02,.44,5);
  panelBody(f,w*.96,-2.91,2.81,.60,1.76,1.82,1.26,.17,olive);
  const onNose=(x,t)=>[x,.606+1.16*t,-2.927+1.26*t];
  const flap=[onNose(-.81,.23),onNose(.79,.23),onNose(.70,.73),onNose(-.70,.73)];
  panel(f,flap,pale);seam(f,[...flap,flap[0]],.023,edge);
  for(const s of sides){
    for(const j of [0,1,2])f.box(s*1.156,1.17,-.90+j*1.03,.13,.40,.98,olive);
    f.rod([s*1.12,1.43,-2.03],[s*1.12,1.43,2.36],.038,edge);
    const x=s*.97;
    f.rod([x,1.49,-2.08],[x,1.49,-2.23],.094,"cream");
    seam(f,[[x-.14,1.41,-2.24],[x-.14,1.62,-2.22],[x+.14,1.62,-2.22],[x+.14,1.41,-2.24]],.025,edge);
  }
  hatch(f,-.60,1.78,-1.28,.265);
  for(let j=0;j<8;j++)f.box(.54,1.792,-1.51+j*.105,.69,.035,.043,edge);
  f.rod([.20,1.77,.10],[.20,2.04,.10],.49,edge,.42);
  for(let j=0;j<7;j++){
    const a=2*Math.PI*j/7;
    f.box(.20+.44*Math.sin(a),1.966,.10+.44*Math.cos(a),.147,.061,.038,"glass",0,a);
  }
  hatch(f,.20,2.04,.10,.407);
  for(const x of [-.51,.50])f.box(x,1.839,1.42,.86,.085,1.14,pale);
  f.box(-.13,1.19,2.70,1.58,1.19,.18,edge);
  f.box(-.13,1.19,2.81,1.48,1.10,.07,olive);f.box(.43,1.30,2.86,.16,.063,.046,edge);
  paintwork(f,new Set([olive,pale]));
}

function recovery(f,{size:[w,l]}){
  running(f,w*.96,l*.91,.09,.49,5);
  panelBody(f,w*.94,-2.97,3.04,.69,1.36,1.52,.77,.10,olive);
  f.rod([0,1.46,1.12],[0,1.64,1.12],1.21,edge);
  panelBody(f,2.83,-.15,2.69,1.60,2.90,2.92,.21,.11,olive);
  for(const s of sides){
    const x=s*1.41;
    f.box(x,2.22,1.15,.049,1.04,1.79,edge);
    f.box(x+s*.037,2.22,1.15,.036,.96,1.68,olive);
    for(const z of [.55,1.65])f.box(x+s*.068,2.58,z,.043,.23,.43,"glass");
    f.box(x+s*.068,2.20,.51,.052,.071,.15,edge);
    f.rod([s*.83,1.22,2.49],[s*1.13,.94,3.05],.14,"metal");
    f.rod([s*.77,2.81,.17],[s*.27,2.21,-2.02],.107,pale,.09);
    for(let j=0;j<7;j++)f.box(s*.91,1.394,-2.00+j*.155,.55,.037,.080,edge);
  }
  // A stowed crane has two parallel box beams and a short hanging block.
  for(const s of sides){
    const a=[s*.24,2.93,.82],b=[s*.24,2.02,-3.09];
    f.box(s*.24,2.475,-1.135,.21,.34,4.02,olive,-.228);
    f.rod(a,b,.063,pale);
  }
  f.rod([-.34,2.05,-3.06],[.34,2.05,-3.06],.16,edge);
  f.rod([0,2.04,-3.10],[0,1.62,-3.10],.032,"metal");
  f.egg(0,1.56,-3.10,.18,.24,.17,edge);
  f.box(0,1.36,3.04,2.86,1.43,.17,olive,-.18);
  for(const x of [-1.0,-.51,0,.51,1.0])f.box(x,1.36,3.13,.059,1.34,.092,edge,-.18);
  hatch(f,-.85,2.91,1.45,.29);hatch(f,.85,2.91,1.45,.29);
  paintwork(f,new Set([olive]),.85);
}

function vbl(f,{size:[w,l]}){
  chassis(f,w,l,.39,[-.307,.315]);
  panelBody(f,w*.89,-1.98,1.90,.60,.94,1.07,.14,.12,olive);
  panelBody(f,1.60,-1.86,-.54,.88,.95,1.17,.09,.04,olive);
  const front=-.82,rear=1.70;
  // The VBL's roof is narrower than its shoulder. Trace glazing on the sloped faces.
  const ring=(half,y,a,b)=>[[-half,y,a],[half,y,a],[half,y,b],[-half,y,b]];
  const bottom=ring(.89,1.00,front,rear),top=ring(.67,1.62,front+.38,rear-.22);
  for(let j=0;j<4;j++){const k=(j+1)%4;panel(f,[bottom[j],bottom[k],top[k],top[j]],olive);}
  f.box(0,1.63,.52,1.34,.060,1.96,olive);
  const wind=(x,t,offset)=>[x,1+.62*t,front+.38*t-offset];
  for(const s of sides){
    for(const [inset,off,colour] of [[0,.015,"frame"],[.039,.03,"glass"]]){
      panel(f,[wind(s*(.09+inset),.35+inset,off),wind(s*(.68-inset),.35+inset,off),wind(s*(.59-inset),.84-inset,off),wind(s*(.09+inset),.84-inset,off)],colour);
    }
    const side=(t,z,offset)=>[s*(.89-.22*t+offset),1+.62*t,z];
    for(const [z,span] of [[-.02,.72],[.88,.48]]){
      for(const [m,off,colour] of [[0,.017,"frame"],[.04,.029,"glass"]]){
        panel(f,[side(.36+m,z-span/2+m,off),side(.36+m,z+span/2-m,off),side(.83-m,z+span/2-m,off),side(.83-m,z-span/2+.07+m,off)],colour);
      }
    }
    seam(f,[side(.78,-.40,.028),side(.04,-.54,.028),[s*.89,.69,-.44],[s*.89,.69,.43],side(.76,.46,.028)],.018,edge);
    f.box(s*.85,1.12,.28,.10,.054,.13,edge);
    f.rod([s*.68,.97,-1.73],[s*.68,.97,-1.85],.11,edge);
    f.rod([s*.68,.97,-1.84],[s*.68,.97,-1.87],.084,"cream");
  }
  f.box(0,.85,-1.92,.89,.19,.09,edge);f.box(0,.66,-1.92,1.62,.135,.14,olive);
  hatch(f,.09,1.65,.40,.31);
  paintwork(f,new Set([olive]),1.14);
}

function steyr(f,row){
  const [w,l]=row.size, cold=row.id==="steyr680";
  const front=-l*.475, back=front+(cold?1.60:1.84), start=back+.18,end=l*.482;
  const mid=(start+end)/2,depth=end-start;
  chassis(f,w,l,cold?.445:.53,[-.33,.165,.341]);
  cab(f,w*.90,front,back,.95,cold?2.49:2.82,cold?.23:.16,olive);
  f.box(0,1.38,front+.018,w*.56,.37,.13,edge);
  for(let j=0;j<4;j++)f.box(0,1.24+j*.08,front-.056,w*.51,.028,.049,olive);
  lamps(f,w,1.13,front-.026);f.box(0,.81,front-.05,w*.94,.19,.24,edge);
  f.box(0,1.17,mid,w*.91,.16,depth,edge);
  if(cold){
    f.box(0,2.15,mid,w*.94,1.78,depth,olive);
    f.box(0,2.92,start-.21,w*.64,.39,.49,edge);
    for(let j=0;j<9;j++)f.box((j-4)*.14,2.93,start-.466,.057,.262,.036,pale);
    for(const s of sides){
      f.box(s*w*.464,3.04,mid,.065,.069,depth,pale);
      f.box(s*w*.226,2.14,end+.021,w*.446,1.67,.09,edge);
      f.box(s*w*.226,2.14,end+.083,w*.416,1.57,.052,olive);
      f.rod([s*.36,1.44,end+.12],[s*.36,2.85,end+.12],.031,"metal");
    }
  }else{
    for(const s of sides){
      const low=s*w*.36,high=s*w*.48;
      panel(f,[[low,1.33,start],[low,1.33,end],[high,2.30,end],[high,2.30,start]],olive);
      f.box(high,2.31,mid,.089,.11,depth+.08,edge);
      for(let j=0;j<5;j++){
        const z=start+.13+j*(depth-.26)/4;
        f.rod([low,1.33,z],[high,2.30,z],.055,pale);
      }
      f.rod([s*.68,2.28,end+.07],[s*.97,2.28,end+.07],.075,edge);
    }
    for(const z of [start,end])panel(f,[[-w*.36,1.33,z],[w*.36,1.33,z],[w*.48,2.30,z],[-w*.48,2.30,z]],olive);
    f.box(0,2.39,start-.22,w*.97,.10,.63,olive);
  }
  paintwork(f,new Set([olive]),.89);
}

function militaryPolice(f,row){
  wolf(f,row);
  const [w,l]=row.size;
  for(const s of sides)f.box(s*w*.452,1.04,-.02,.038,.087,l*.77,"white");
  lightbar(f,0,1.93,-.12,.59);
}

function ambulance(f,row){
  if(row.bodyStyle==="highRoof2021"){
    bombersVehicles.ambulance(f);
    const white=new Color(0xe7e5dc),sample=new Color();
    for(const part of f.parts){
      const colour=part.getAttribute("color");if(sample.fromBufferAttribute(colour,0).getHex()!==0xba3c36)continue;
      for(let i=0;i<colour.count;i++)colour.setXYZ(i,white.r,white.g,white.b);
    }
    for(const s of sides){
      f.box(s*.994,1.21,.61,.045,.252,4.14,0xe78642);
      f.box(s*.978,1.21,-1.34,.041,.252,1.71,0xe78642);
      f.box(s*.48,1.17,2.825,.81,.197,.042,0xe78642);
      for(const [start,end] of [[-.61,.58],[.71,1.78]]){
        f.box(s*.993,1.83,(start+end)/2,.033,.65,end-start,0x394a50);
      }
      f.box(s*.94,2.35,.49,.035,.077,4.02,0xe78642);
      f.box(s*.73,.995,-2.79,.30,.14,.075,0xd8d4b5);
    }
    f.box(0,.70,-2.811,1.80,.29,.14,0x434745);
    panel(f,[[-.62,.98,-2.844],[.62,.98,-2.844],[.46,.72,-2.885],[-.46,.72,-2.885]],0x292e30);
    f.box(0,2.325,-1.51,1.64,.075,.04,0xe78642);
    return;
  }
  van(f,{...row,id:"sanbus"});
  const orange=new Color(0xea793d),cream=new Color(0xdba968);
  for(const part of f.parts){
    const color=part.getAttribute("color"),first=new Color().fromBufferAttribute(color,0).getHex();
    const target=first===yellow?orange:first===blue?cream:null;
    if(target)for(let j=0;j<color.count;j++)color.setXYZ(j,target.r,target.g,target.b);
  }
  lightbar(f,0,2.64,-row.size[1]*.156,row.size[0]*.61);
}

const builders={leo2hel:hel,m113:(f,row)=>{
  m113(f,row);paintwork(f,new Set([0x606a54,0x727a61]));
},leonidas,m578:recovery,vbl,gd240:militaryPolice,steyr680:steyr,steyrkipper:steyr,ambulance};

export function vehicle(f,row){
  builders[row.id](f,row);
}
