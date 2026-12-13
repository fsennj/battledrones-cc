import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody,canvasBody} from "../bundesheer/land-aussendetails.mjs";
import {chassis,cab,lamps} from "../bundeswehr/land.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

export const green=0x59664e;
const edge=0x414c40, light=0x708064, sides=[-1,1];

function hatch(f,x,y,z,r){
  f.rod([x,y-.04,z],[x,y+.04,z],r,edge);
  f.rod([x,y+.04,z],[x,y+.075,z],r*.91,green);
  seam(f,[[x-.07,y+.075,z],[x-.07,y+.12,z],[x+.07,y+.12,z],[x+.07,y+.075,z]],.018,"metal");
}
function optic(f,x,y,z,width){
  f.box(x,y+.08,z,width,.18,.21,light);
  f.box(x,y+.083,z-.112,width*.76,.087,.025,"glass");
}
function rearDoors(f,w,y,z,h){
  for(const s of sides){
    f.box(s*w*.201,y,z,w*.387,h,.075,edge);
    f.box(s*w*.201,y,z+.046,w*.362,h-.09,.045,green);
    f.box(s*w*.079,y,z+.081,.06,.17,.041,"metal");
    for(const t of sides)f.box(s*w*.365,y+t*h*.32,z+.085,.13,.062,.051,"metal");
  }
}
function glacis(f,w,front,inset,base,top,folding){
  const point=(x,t)=>[x,base+(top-base)*t+.012,front+inset*t-.025];
  const a=folding?.14:.25,b=folding?.86:.78,span=w*(folding?.365:.257);
  const lid=[point(-span,a),point(span,a),point(span*.95,b),point(-span*.95,b)];
  panel(f,lid,folding?0x68755e:green);
  seam(f,[...lid,lid[0]],.018,edge);
  for(const s of sides){
    const x=s*w*.332,[,y,z]=point(x,.77);
    f.box(x,y,z,.255,.179,.177,edge);
    f.box(x,y+.015,z-.098,.185,.115,.031,"cream");
    seam(f,[[x-.15,y-.067,z-.09],[x-.15,y+.138,z-.10],[x+.15,y+.138,z-.10],[x+.15,y-.067,z-.09]],.022,"metal");
    const hook=point(s*w*.289,.23);
    seam(f,[hook,[hook[0],hook[1]+.08,hook[2]-.093],[hook[0]+s*.096,hook[1]+.08,hook[2]-.093],point(s*w*.289+s*.096,.23)],.032,edge);
    if(folding)seam(f,[point(s*span*.878,a+.05),point(s*span*.878,b-.05)],.032,light);
  }
}
function turret(f,{w,d,z,base,rise,end,nose=.19,ink=green,basket=false,cheeks=false}){
  const y=base+rise,front=z-d/2,back=z+d/2;
  f.rod([0,base-.05,z],[0,base+.05,z],w*.38,edge);
  panelBody(f,w,front,back,base+.03,y-.12,y,d*nose,.11,ink);
  if(cheeks)for(const s of sides){
    const start=f.parts.length;
    panelBody(f,w*.39,-d*.29,d*.13,base+.11,y-.18,y-.091,d*.18,.055,light);
    f.parts[start].rotateY(-s*.21).translate(s*w*.316,0,z-d*.245);
  }
  const by=base+rise*.52;
  f.egg(0,by,front+.08,w*.30,rise*.61,.51,ink);
  f.rod([0,by,front+.11],[0,by+.028,end],w*.035,edge,w*.030);
  f.rod([0,by,front-.09],[0,by+.013,front+(end-front)*.51],w*.048,ink,w*.043);
  hatch(f,-w*.203,y-.04,z+.10,w*.128);optic(f,w*.22,y-.05,z-.13,w*.18);
  for(const s of sides){
    const x=s*w*.493;
    for(const k of [-.18,.12]){
      seam(f,[[x,base+rise*.65,z+d*k-.12],[x+s*.065,base+rise*.69,z+d*k-.12],[x+s*.065,base+rise*.69,z+d*k+.12],[x,base+rise*.65,z+d*k+.12]],.019,edge);
    }
    f.box(s*w*.33,base+rise*.61,back-.01,w*.205,rise*.38,.22,light);
  }
  if(basket){
    f.box(0,base+rise*.30,back+.20,w*.91,.08,.56,edge);
    for(let i=-2;i<=2;i++)f.rod([i*w*.20,base+rise*.31,back+.43],[i*w*.20,base+rise*.81,back+.43],.035,ink);
    f.rod([-w*.42,base+rise*.81,back+.43],[w*.42,base+rise*.81,back+.43],.044,ink);
  }
}
const profiles={
  k2:     {length:7.52,wheels:6,top:1.40,tw:.70,td:.43,tz:.008,reach:-.91},
  leopard:{length:7.68,wheels:7,top:1.49,tw:.85,td:.45,tz:.006,reach:-.77},
  abrams: {length:7.92,wheels:7,top:1.39,tw:.87,td:.49,tz:.005,reach:-.75},
  borsuk: {length:7.60,wheels:6,top:1.99,tw:.50,td:.25,tz:.060,reach:-.46},
  krab:   {length:8.10,wheels:6,top:1.51,tw:.82,td:.40,tz:.16,reach:-1.02}
};
export function tracked(f,{id,size:[w,,h]}){
  const p=profiles[id],l=p.length,front=-l*.49,rear=l*.47;
  running(f,w*.96,l*.91,.02,id==="borsuk"?.335:.375,p.wheels);
  panelBody(f,w*.95,front,rear,.67,p.top-.085,p.top,l*.132,.12,green);
  glacis(f,w,front,l*.132,.67,p.top-.085,id==="borsuk");
  for(const s of sides){
    for(let i=0;i<p.wheels;i++){
      const z=l*((i+.5)/p.wheels-.5)*.89,d=l*.86/p.wheels;
      f.box(s*w*.462,p.top*.77,z,.17,p.top*.41,d,i%3===1?light:green);
      for(const k of sides)f.box(s*w*.489,p.top*.88,z+k*d*.30,.038,.053,.064,"metal");
    }
    for(let j=0;j<8;j++)f.box(s*w*.267,p.top+.012,l*.313+j*.085,w*.25,.027,.045,edge);
  }
  hatch(f,-w*.22,p.top-.06,-l*.28,.228);
  for(const s of sides)f.box(s*w*.36,p.top*.79,rear+.034,.19,.10,.072,"red");
  turret(f,{w:w*p.tw,d:l*p.td,z:l*p.tz,base:p.top,rise:h-p.top-.18,end:l*p.reach,
    cheeks:["leopard","abrams"].includes(id),basket:id==="abrams",nose:id==="krab"?.105:.175});
  if(id==="abrams")for(let j=0;j<11;j++)f.box((j-5)*w*.065,.98,rear+.03,w*.044,.52,.09,edge);
  if(id==="k2")for(const s of sides){
    f.box(s*w*.345,h-.43,l*.081,w*.12,.38,.98,edge);
    f.box(s*w*.357,h-.42,l*.081,w*.107,.31,.87,green);
  }
  if(id==="borsuk"){
    f.box(w*.202,2.54,l*.079,.35,.48,.91,edge);
    f.box(w*.214,2.57,l*.081,.35,.37,.77,light);
    optic(f,-w*.118,h-.22,l*.119,.37);
    for(const s of sides)f.box(s*w*.411,p.top-.23,-l*.35,.35,.12,.74,light);
  }
  if(id==="borsuk")rearDoors(f,w,1.19,rear,1.40);
  if(id==="krab")rearDoors(f,w*.78,2.21,l*(p.tz+p.td/2),.93);
}
export function carrier(f,{id,size:[w,l,h]}){
  const front=-l*.494,rear=l*.468,deck=1.98;
  chassis(f,w,l,.51,[-.338,-.118,.112,.327]);
  panelBody(f,w*.97,front,rear,.84,deck,deck+.08,1.17,.115,green);
  glacis(f,w,front,1.17,.84,deck,true);
  for(const s of sides){
    f.box(s*w*.474,1.25,0,.145,.16,l*.86,edge);
    for(const z of [-.25,-.07,.13,.32])seam(f,[[s*w*.466,1.80,z*l-.11],[s*w*.50,1.80,z*l-.11],[s*w*.50,1.80,z*l+.11],[s*w*.466,1.80,z*l+.11]],.026,"metal");
  }
  for(const s of sides)f.box(s*w*.36,1.64,rear+.034,.19,.10,.072,"red");
  hatch(f,-w*.225,deck-.02,-l*.277,.245);optic(f,-w*.23,deck,-l*.297,.25);
  if(id==="wem"){
    panelBody(f,w*.91,-l*.120,rear,deck-.08,h-.16,h-.12,.44,.08,green);
    for(const s of sides){
      f.box(s*w*.454,2.52,l*.17,.08,.71,.76,"white");
      f.box(s*w*.473,2.52,l*.17,.025,.51,.16,"red");f.box(s*w*.474,2.52,l*.17,.026,.16,.51,"red");
    }
    f.box(0,h-.09,l*.22,.87,.13,1.07,light);
  }else{
    const rak=id==="rak";
    turret(f,{w:w*(rak?.76:.54),d:rak?2.69:1.84,z:rak?.57:.25,base:deck+.045,rise:h-deck-.24,end:rak?-2.77:-3.28,nose:rak?.19:.26});
    hatch(f,w*.226,deck+.067,l*.335,.245);
  }
  rearDoors(f,w,id==="wem"?1.93:1.42,rear+.01,id==="wem"?1.99:1.16);
}
export function utility(f,{id,size:[w,l,h]}){
  const lightCar=id==="honker",long=id==="jelcz662",r=lightCar?.365:.54;
  chassis(f,w,l,r,long?[-.344,.19,.355]:[-.31,.298]);
  const start=lightCar?-l*.235:-l*.467,end=lightCar?l*.022:-l*.16;
  cab(f,w*.91,start,end,lightCar?.73:1.03,lightCar?h-.10:h*.90,lightCar?.20:.16,green);
  if(lightCar){
    panelBody(f,w*.83,-l*.478,start+.2,.73,1.13,1.25,.034,.02,green);
    panelBody(f,w*.91,end-.05,l*.422,.73,h-.14,h-.14,.015,.037,green);
    f.box(0,h-.08,l*.112,w*.935,.13,l*.62,edge);
    for(const s of sides){
      for(const z of [.126,.313]){
        f.box(s*w*.456,1.69,l*z,.054,.49,l*.165,"frame");f.box(s*w*.473,1.69,l*z,.021,.419,l*.148,"glass");
      }
      f.box(s*w*.467,1.26,-l*.009,.033,.057,.15,edge);
      f.box(s*w*.45,.66,.17,.21,.085,l*.43,"metal");
    }
    f.rod([.22,1.28,l*.414],[.22,1.28,l*.484],.36,"rubber");
    f.rod([.22,1.28,l*.482],[.22,1.28,l*.494],.22,green);
  }else{
    const deck=1.30;
    f.box(0,deck,l*.168,w*.94,.17,l*.632,edge);
    for(const s of sides){
      const x=s*w*.456;
      seam(f,[[x,2.12,end-.142],[x,1.20,end-.142],[x,1.19,start+.36],[x,2.04,start+.30]],.015,edge);
      f.box(x+s*.025,1.93,end-.247,.047,.068,.168,edge);
      f.box(s*w*.462,deck+.31,l*.168,.072,.53,l*.63,green);
      for(let j=0;j<7;j++)f.box(s*w*.481,deck+.31,(-.112+j*.092)*l,.042,.55,.068,light);
      for(let j=0;j<2;j++)f.box(s*w*.421,.69+j*.22,-l*.182,w*.20,.064,.53,"metal");
    }
    if(!long)canvasBody(f,w,l,h,deck);
    else for(let j=0;j<13;j++)f.box(0,deck+.10,l*(-.131+j*.049),w*.89,.032,.037,0x777462);
    f.box(0,deck+.31,l*.48,w*.91,.53,.08,green);
  }
  const nose=lightCar?-l*.479:start+.035;
  f.box(0,lightCar?.96:1.39,nose,w*.59,lightCar?.23:.36,.13,edge);
  if(lightCar)for(let i=-3;i<=3;i++)f.box(i*w*.073,.96,nose-.075,.036,.18,.025,"metal");
  else for(let i=-2;i<=2;i++)f.box(0,1.39+i*.052,nose-.08,w*.54,.023,.039,"metal");
  lamps(f,w,lightCar?1.01:1.29,nose-.018);
  f.box(0,lightCar?.68:.92,nose-.048,w*.93,.16,.19,edge);
}
