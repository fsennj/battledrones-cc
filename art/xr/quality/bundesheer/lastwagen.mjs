import {tyre} from "./pandur.mjs";
import {parkedWiper} from "./modelloberflaechen.mjs";
import {canvasBody,panelBody,roadFinish} from "./land-aussendetails.mjs";

export function wheelArch(f,x,z,axle,radius,width,colour){
  const points=[-.99,-.58,0,.58,.99].map(a=>[axle+Math.cos(a)*radius,z+Math.sin(a)*radius]);
  for(let i=1;i<points.length;i++){
    const [y0,z0]=points[i-1],[y1,z1]=points[i];
    f.box(x,(y0+y1)/2,(z0+z1)/2,width,.072,Math.hypot(y1-y0,z1-z0)+.027,colour,-Math.atan2(y1-y0,z1-z0));
  }
}

function truckFront(f,k,w,l,lower,upper,front,rear,inset,austrianUnimog) {
  const unimog=k==="unimog", steyr=k==="canvas", scale=(upper-lower);
  const slope=inset/scale, angle=Math.atan(slope);
  const faceAt=y=>front+(y-lower)*slope;
  panelBody(f,w*.92,front,rear,lower,upper,upper,inset,.046,"olive");
  const roofZ=faceAt(upper);
  panelBody(f,w*.925,roofZ-.045,rear+.02,upper-.014,upper+.083,upper+.070,.064,.048,"light");
  const y=upper-scale*.294;
  f.box(0,y,faceAt(y)-.036,w*(austrianUnimog?.872:.805),scale*.53,.047,"frame",angle);
  f.box(0,y,faceAt(y)-.064,w*(austrianUnimog?.841:.770),scale*.454,.023,0x678089,angle);
  for(const s of [-1,1]){
    parkedWiper(f,s*w*.19,w*.36,y-scale*.227*Math.cos(angle),yy=>faceAt(yy)-.064-.0115/Math.cos(angle));
    const z=(front+rear+inset)*.5;
    f.box(s*w*.457,y,z,.057,scale*.53,(rear-roofZ)*.82,"dark");
    f.box(s*w*.471,y,z,.023,scale*.446,(rear-roofZ)*.72,0x637b82);
    f.box(s*w*.467,lower+scale*.31,z+.20,.047,.053,.16,"dark");
    f.box(s*w*.433,lower-.08,z,.23,.084,(rear-front)*.61,"metal");
  }
  const grilleZ=unimog?-l*.467:faceAt(lower+scale*.29)-.10;
  if(unimog)panelBody(f,w*.80,grilleZ+.015,front+.24,lower-.03,lower+scale*.29,lower+scale*.52,.040,.04,"light");
  const cy=lower+scale*(unimog?.15:.265), gh=scale*(unimog?.29:.32), gw=w*(steyr?.77:unimog?.71:.64);
  f.box(0,cy,grilleZ,gw,gh,.082,"dark");
  for(let i=0;i<5;i++) f.box(0,cy+gh*(i-2)*.176,grilleZ-.056,gw*.96,.026,.036,"light");
  if(steyr){
    f.box(0,cy,grilleZ-.082,.045,gh,.022,"olive");
    f.box(w*.248,cy+gh*.36,grilleZ-.084,.26,.07,.014,"cream");
  }
  f.box(0,lower-.111,-l*.465,w*.925,.274,.245,0x53594f);
  f.box(0,lower-.119,-l*.465-.127,w*.389,.106,.032,"dark");
  for(const s of [-1,1]){
    const lampZ=-l*.465-.138;
    f.box(s*w*.32,lower-.105,lampZ,.36,.23,.052,"dark");
    if(steyr) f.rod([s*w*.32,lower-.10,lampZ-.027],[s*w*.32,lower-.10,lampZ-.046],.095,"cream");
    else f.box(s*w*.32,lower-.10,lampZ-.033,.221,.115,.024,"cream");
    if(unimog){
      f.box(s*w*.335,lower+scale*.34,grilleZ+.20,.26,.18,.35,"olive");
      f.box(s*w*.335,lower+scale*.33,grilleZ+.015,.19,.079,.032,"cream");
    }
  }
}

export function cargoTruck(f,k,w,l,h,austrianUnimog=false) {
  const long=["module","recovery","hook","fold"].includes(k);
  const wheels=long?[-.345,-.169,.210,.366]:[-.295,.318];
  const r=Math.min(w*.224,h*.158);
  for(const z of wheels){
    f.rod([-w*.39,r,z*l],[w*.39,r,z*l],.091,"dark");
    for(const s of [-1,1])tyre(f,s,s*w*.408,l*z,r,w*.156);
    if(austrianUnimog)for(const s of [-1,1])wheelArch(f,s*w*.409,l*z,r,r*1.115,w*.184,0x545d4c);
  }
  f.box(0,r*1.29,.01*l,w*.60,.31,l*.89,"dark");
  const front=(k==="unimog"?-.373:-.452)*l, rear=-(long?.221:.172)*l;
  const lower=r*1.87, upper=h*(k==="module"?.765:k==="unimog"?.845:.879), inset=k==="canvas"?.16:.135;
  truckFront(f,k,w,l,lower,upper,front,rear,inset,austrianUnimog);
  const deck=r*2.10+.092, bedFront=k==="module"?-.055*l:rear+.23, end=.475*l;
  f.box(0,deck,(bedFront+end)/2,w*.921,.17,end-bedFront,"dark");
  if(k==="canvas"||k==="unimog"){
    canvasBody(f,w,l,h,deck);
    for(const s of [-1,1])f.box(s*w*.44,deck+.22,l*.16,.09,.37,l*.61,"olive");
  }else if(k==="module"){
    panelBody(f,w*.91,bedFront,end,deck+.08,h*.94,h*.94,.04,.04,"olive");
    for(const s of [-1,1])for(const [z,sz,c] of [[.004,.073,0x4e584e],[.128,.081,0x756859],[.297,.095,0x48554c]]){
      f.box(s*w*.456,h*.803,l*z,.020,h*.205,l*sz,c,0,0,s*.012);
    }
    // Folded column and elbow occupy the visible gap ahead of the swap body.
    f.box(0,deck+.15,rear+.30,w*.72,.22,.43,"metal");
    f.box(-w*.20,(h*.87+deck)/2,rear+.31,.25,h*.87-deck,.29,"dark");
    f.box(-.02,h*.845,rear+.32,w*.55,.17,.21,"olive",0,0,-.14);
  }else if(k==="recovery"){
    // Three distinct masses in the Bundesheer side photograph: cab, ventilated
    // cooling pack and the full-height lockers behind the second axle.
    const coolerZ=rear+l*.047;
    f.box(0,h*.585,coolerZ,w*.84,h*.39,l*.087,"olive");
    for(const s of [-1,1]){
      const face=s*w*.429;
      f.box(face,h*.59,coolerZ,.038,h*.32,l*.077,"dark");
      for(let i=0;i<9;i++)f.box(face+s*.023,h*(.452+i*.034),coolerZ,.023,.025,l*.072,"metal");
      panelBody(f,w*.23,-.015*l,end-.12,deck,h*.86,h*.81,.075,.21,"light");
      f.parts.at(-1).translate(s*w*.345,0,0);
      const railX=s*w*.43;
      f.rod([railX,h*.892,.005*l],[railX,h*.849,end-.28],.027,"metal");
      for(const z of [.005,.15,.30,.443]){
        const railY=h*(.892-.098*z);
        f.rod([railX,railY-.18,z*l],[railX,railY,z*l],.027,"metal");
      }
    }
    f.rod([-w*.31,h*.57,-.046*l],[w*.31,h*.57,-.046*l],.25,"dark");
    f.rod([0,h*.65,-.074*l],[0,h*.88,l*.23],.20,"olive");
    f.rod([0,h*.88,l*.23],[0,h*.68,l*.42],.145,"metal");
  }else if(k==="hook"){
    for(const s of [-1,1]) f.box(s*w*.446,deck+.60,l*.18,.106,1.18,l*.56,"olive");
    for(const z of [-.10,.46])f.box(0,deck+.60,l*z,w*.91,1.18,.095,"olive");
    for(let i=0;i<9;i++)for(const s of [-1,1])f.box(s*w*.47,deck+.61,l*(-.079+i*.065),.051,1.13,.067,"light");
  }else{
    for(let i=0;i<9;i++){
      const y=deck+.16+i*.126,z=l*(.16+(i%2)*.012);
      f.box(0,y,z,w*.865,.098,l*.548,i%2?"light":"olive");
      for(const s of [-1,1])f.box(s*w*.431,y,z,.058,.069,l*.55,"metal");
    }
    for(let i=0;i<17;i++)f.box(0,deck+1.23,l*(-.099+i*.032),w*.82,.039,.064,"dark");
  }
  roadFinish(f,k,w,l,h,true,(front+rear)/(2*l),(rear-front)/l,upper,lower,r,wheels);
}
