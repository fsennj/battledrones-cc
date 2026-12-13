import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {chassis,cab,lamps} from "../bundeswehr/land.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],sand=0xab9c78,green=0x748064,deep=0x474e46;
function hatch(f,x,y,z,r){
  f.rod([x,y,z],[x,y+.085,z],r,deep);
  f.rod([x,y+.085,z],[x,y+.13,z],r*.86,green);
  f.rod([x-.11,y+.16,z],[x+.11,y+.16,z],.023,"metal");
}
function louvers(f,x,y,z,w,l){
  f.box(x,y,z,w,.052,l,deep);
  for(let i=0;i<7;i++)f.box(x,y+.043,z+l*(i-3)/8,w*.93,.045,l*.054,"metal");
}
function tracked(f,{id,size:[w,l,h]}){
  const tank=id==="altay",swim=id==="zaha",body=tank?7.65:l;
  running(f,w*.96,body*.895,tank?.38:0,w*(tank?.166:.189),tank?7:swim?6:5);
  const base=h*(tank?.29:.31),roof=h*(tank?.48:swim?.82:.70);
  panelBody(f,w*.92,-body*.49,body*.49,base,roof-.14,roof,swim?1.02:tank?.95:.61,.14,swim?sand:green);
  for(const s of sides){
    for(let j=0;j<(tank?7:4);j++){
      const n=tank?7:4,z=body*((j+.5)/n-.5)*.90;
      f.box(s*w*.458,roof-.19,z,.14,tank?.53:.27,body*.88/n-.045,swim?sand:green);
      f.box(s*w*.481,roof-.11,z,.027,.055,.11,"metal");
    }
    f.box(s*w*.368,roof-.24,-body*.438,.23,.17,.08,"frame");
    f.box(s*w*.369,roof-.24,-body*.450,.17,.113,.023,"cream");
  }
  if(tank){
    f.slab([[-1.53,-1.1],[-.91,-1.90],[.75,-1.89],[1.52,-1.14],[1.41,1.75],[-1.39,1.75]],roof,.70,green);
    for(const s of sides){
      panel(f,[[s*.68,roof+.53,-1.91],[s*1.5,roof+.55,-1.11],[s*1.65,roof+.23,-1.04],[s*.68,roof+.20,-2.04]],sand);
      f.box(s*1.43,roof+.45,.91,.16,.45,1.24,deep);
    }
    f.rod([0,roof+.33,-1.49],[0,roof+.36,-5.80],.125,green,.087);
    f.rod([0,roof+.33,-1.55],[0,roof+.35,-2.18],.244,deep,.19);
    hatch(f,-.56,roof+.70,-.18,.32);hatch(f,.57,roof+.70,.37,.36);
    f.box(.72,roof+.91,-.56,.36,.40,.35,deep);louvers(f,0,roof+.027,body*.359,w*.60,.92);
  }else if(swim){
    f.box(0,roof-.40,-body*.455,w*.79,.66,.12,sand,-.54);
    f.box(0,roof-.16,-body*.430,w*.83,.12,.16,deep,-.54);
    for(const s of sides){
      f.rod([s*w*.33,base+.24,body*.471],[s*w*.33,base+.24,body*.50],.277,deep);
      f.rod([s*w*.33,base+.24,body*.491],[s*w*.33,base+.24,body*.508],.190,"rubber");
      hatch(f,s*w*.22,roof+.03,body*.19,.34);
    }
    hatch(f,-.73,roof-.04,-body*.26,.36);louvers(f,.41,roof-.04,-body*.24,.72,1.06);
    f.box(.44,roof+.24,-.06,.77,.51,.86,deep);
  }else{
    f.rod([.26,roof,.07],[.26,roof+.41,.07],.64,green,.42);
    hatch(f,.25,roof+.4,.11,.33);f.rod([.25,roof+.28,-.32],[.25,roof+.30,-1.55],.064,deep);
    hatch(f,-.77,roof-.06,-body*.24,.29);louvers(f,.51,roof-.064,-body*.22,.72,.91);
    f.box(0,roof*.68,body*.489,w*.67,roof*.46,.097,deep);
  }
}
export function ground(f,row){
  if(row.category==="Kettenfahrzeuge")return tracked(f,row);
  const {id,size:[w,l,h]}=row,pars=id==="parsiv",truck=id==="bmccargo",kirpi=id==="kirpi2",c=kirpi||truck?sand:green,r=w*(truck?.204:pars?.190:.216);
  chassis(f,w,l,r,truck?[-.329,.157,.355]:pars?[-.317,0,.314]:[-.305,.303]);
  if(truck){
    cab(f,w*.90,-l*.469,-l*.211,r*1.83,h*.91,.18,sand);
    f.box(0,r*1.81,-l*.474,w*.92,.23,.17,deep);
    f.box(0,r*2.52,-l*.47,w*.52,.31,.092,deep);
    const bedY=r*2.65;
    f.box(0,bedY,l*.148,w*.93,.18,l*.63,deep);f.box(0,bedY+.38,l*.45,w*.92,.66,.11,sand);
    for(const s of sides){f.box(s*w*.45,bedY+.35,l*.14,.08,.66,l*.625,sand);
      for(let j=0;j<5;j++)f.box(s*w*.47,bedY+.35,l*(-.138+j*.14),.059,.69,.064,deep);}
    for(let j=0;j<5;j++){
      const z=l*(-.15+j*.147);
      for(const s of sides){f.rod([s*w*.424,bedY+.63,z],[s*w*.424,h*.88,z],.037,deep);f.rod([s*w*.424,h*.88,z],[s*w*.26,h*.98,z],.037,deep);}
      f.rod([-w*.26,h*.98,z],[w*.26,h*.98,z],.037,deep);
    }
    // Canvas slopes over the shoulders of the hoops. Slight sag between ribs
    // and broad olive patches follow the manufacturer's photographed cargo body.
    const cloth=0xc89763, patch=0x79816a;
    const section=(z,sag)=>[[-w*.456,bedY+.62,z],[-w*.453,h*.887-sag,z],[-w*.406,h*.963-sag,z],
      [-w*.295,h*.989-sag,z],[w*.295,h*.989-sag,z],[w*.406,h*.963-sag,z],[w*.453,h*.887-sag,z],[w*.456,bedY+.62,z]];
    let last=section(-l*.164,0);
    panel(f,last,cloth);
    for(let i=1;i<=16;i++){
      const ring=section(l*(-.164+.623*i/16),i%4===2?.042:0);
      for(let j=1;j<ring.length;j++)panel(f,[last[j-1],ring[j-1],ring[j],last[j]],cloth);
      last=ring;
    }
    panel(f,last,cloth);
    for(const side of sides)for(const z of [-.087,.119,.331]){
      const x=side*w*.459;
      panel(f,[[x,bedY+.64,l*z],[x,h*.881,l*(z+.021)],[x,h*.881,l*(z+.095)],
        [x,h*.755,l*(z+.084)],[x,bedY+.64,l*(z+.059)]],patch);
    }
  }else{
    const roof=h*(pars?.87:.91),hood=pars?-.45:kirpi?-.27:-.23;
    panelBody(f,w*.90,-l*.465,l*.46,r*1.55,pars?roof*.71:roof*.56,roof*.69,pars?.49:.23,.20,c);
    cab(f,w*.875,l*hood,l*(pars?-.16:-.046),r*2.05,roof,pars?.72:kirpi?.38:.34,c);
    if(!pars){
      panelBody(f,w*.77,-l*.47,l*hood,r*1.82,roof*.62,roof*.73,.087,.04,c);
      f.box(0,roof*.51,-l*.465,w*.62,.36,.074,deep);
      for(let j=-4;j<=4;j++)f.box(j*w*.059,roof*.51,-l*.474,.035,.28,.035,c);
    }
    const aft=pars?-.165:-.052;
    panelBody(f,w*.88,l*aft,l*.45,r*1.91,roof,roof-.07,.02,.22,c);
    for(const s of sides){
      const n=kirpi?4:pars?2:3;
      for(let i=0;i<n;i++){const z=l*(aft+(.43-aft)*(i+.5)/n);
        f.box(s*w*.443,roof*.849,z,.048,pars?.19:.35,l*(.43-aft)*.63/n,deep);
        f.box(s*w*.454,roof*.85,z,.025,pars?.12:.26,l*(.43-aft)*.52/n,"glass");
        f.box(s*w*.445,roof*.688,z+.13,.041,.047,.14,deep);
      }
      f.box(s*w*.48,r*1.72,l*.03,.18,.08,l*(kirpi?.40:.31),deep);
    }
    hatch(f,0,roof+.008,l*(pars?.14:.21),pars?.36:.30);
    for(const s of [-1,1])f.box(s*w*.225,roof*.65,l*.454,w*.38,roof*.47,.086,c);
    if(pars){f.box(.55,roof+.20,-l*.175,.49,.35,.63,deep);f.box(-.53,roof+.19,-l*.16,.43,.31,.48,deep);}
    if(kirpi){
      for(const s of sides){
        for(const j of [0,1,2])f.box(s*w*.452,r*2.01+j*.145,-l*.105,.115,.042,.64,deep);
        for(const z of [-.23,-.12])f.rod([s*w*.42,roof*.61,l*z],[s*w*.49,roof*.70,l*z],.025,deep);
      }
      f.box(0,roof*.47,-l*.486,w*.81,.12,.17,c);
      f.box(0,roof*.46,-l*.499,.48,.10,.08,deep);
    }else if(!pars){
      f.rod([.53,roof*.67,l*.443],[.53,roof*.67,l*.487],r*.81,"rubber");
      f.rod([.53,roof*.67,l*.483],[.53,roof*.67,l*.501],r*.52,green);
      for(const s of sides)for(const z of [-.046,.176]) {
        f.box(s*w*.444,roof*.706,z*l,.024,roof*.57,.028,deep);
        f.box(s*w*.450,roof*.562,(z+.080)*l,.026,.036,l*.152,deep);
      }
    }
  }
  lamps(f,w,r*2.1,-l*.474);
}
