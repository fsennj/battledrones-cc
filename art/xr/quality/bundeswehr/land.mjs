import {tyre} from "../bundesheer/pandur.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {panel, parkedWiper} from "../bundesheer/modelloberflaechen.mjs";

const steel=0x848a86, olive=0x515946, darkGreen=0x374337, red=0xb83432, silver=0xc1c5bc;

export function chassis(f,w,l,r,axles){
  f.box(0,r*1.07,0,w*.58,.30,l*.87,"dark");
  for(const az of axles){
    const z=l*az;
    f.rod([-w*.40,r,z],[w*.40,r,z],.095,"dark");
    for(const s of [-1,1]){
      tyre(f,s,s*w*.408,z,r,w*.16);
      f.box(s*w*.408,r*2+.073,z,w*.177,.116,r*1.68,"dark");
      f.box(s*w*.408,r*1.41,z+r*1.04,w*.15,r*.84,.045,"rubber");
    }
  }
}

// The cab narrows toward the roof. The screen, seals and parked blades share its slope.
export function cab(f,w,z0,z1,base,roof,rake,colour,panoramic=false){
  panelBody(f,w,z0,z1,base,roof,roof,rake,.03,colour);
  const angle=Math.atan(rake/(roof-base)), cy=base+(roof-base)*(panoramic?.625:.716), height=(roof-base)*(panoramic?.639:.414);
  const face=y=>z0+(y-base)*Math.tan(angle);
  f.box(0,cy,face(cy)-.025,w*.86,height+.06,.055,"frame",angle);
  f.box(0,cy,face(cy)-.061,w*.825,height,.024,"glass",angle);
  f.box(0,cy,face(cy)-.08,.042,height,.021,colour,angle);
  for(const s of [-1,1]){
    parkedWiper(f,s*w*.21,w*.39,cy-height*.5*Math.cos(angle),y=>face(y)-.061-.012/Math.cos(angle));
    const length=z1-z0-rake, z=z1-length*.53;
    f.box(s*w*.495,cy,z,.047,height+.065,length*.80,"frame");
    f.box(s*w*.510,cy,z,.024,height,length*.75,"glass");
    f.box(s*w*.51,cy-height*.76,z1-.17,.039,.053,.16,"dark");
    f.rod([s*w*.47,cy-.12,z0+rake+.13],[s*w*.58,cy,z0+rake+.11],.022,"metal");
    f.box(s*w*.58,cy+.07,z0+rake+.11,.105,.21,.074,"rubber");
  }
}

export function lamps(f,w,y,z){
  for(const side of [-1,1]){
    f.box(side*w*.359,y,z,.33,.16,.058,"frame");
    f.box(side*w*.343,y,z-.038,.17,.109,.023,"cream");
    f.box(side*w*.405,y,z-.038,.061,.102,.023,"orange");
  }
}

export function fireTruck(f,{id,size:[w,l,h]}){
  const unimog=id==="lf1000", big=id==="z8", r=w*(unimog?.21:.183);
  const axles=unimog?[-.288,.294]:big?[-.31,-.105,.181,.367]:[-.303,.19,.368];
  chassis(f,w,l,r,axles);
  const cabFront=(unimog?-.352:-.482)*l, cabRear=l*(unimog?-.13:-.215);
  cab(f,w*.91,cabFront,cabRear,r*1.76,h*.84,unimog?.14:.46,red,!unimog);
  if(unimog){
    panelBody(f,w*.75,-l*.47,cabFront+.2,r*1.76,h*.563,h*.63,.025,.02,red);
    f.box(0,h*.475,-l*.471,w*.62,.26,.055,"dark");
    f.box(0,h*.31,-l*.49,w*.9,.17,.15,silver);
    // Folded rescue basket across the bumper.
    for(const x of [-.63,0,.63]) f.rod([x,h*.34,-l*.49],[x,h*.56,-l*.49],.030,steel);
    for(const y of [.36,.55])f.rod([-.66,h*y,-l*.49],[.66,h*y,-l*.49],.031,steel);
  }else{
    const z=cabFront-.105,base=r*1.43,top=h*.415;
    panelBody(f,w*.95,z,cabFront+.28,base,top,top,.036,.025,0xe3e0d2);
    for(const s of [-1,1]){
      const point=(x,y)=>[s*w*x,y,z-.010+.036*(y-base)/(top-base)];
      for(let i=0;i<3;i++){
        const y=base+.065+i*(top-base)*.267;
        panel(f,[point(.314,y),point(.406,y),point(.457,y+.105),point(.366,y+.105)],red);
      }
      f.box(s*w*.282,base+.182,z-.025,.21,.114,.04,"frame");
    }
  }
  lamps(f,w,r*1.95,-l*.48);
  const start=cabRear+.13,end=l*.477,depth=end-start,mid=(end+start)/2;
  panelBody(f,w*.93,start,end,r*1.92,h*.88,h*.855,.035,.12,red);
  f.box(0,h*.865,mid,w*.82,.105,depth*.95,steel);
  for(const side of [-1,1]){
    const bays=unimog?(side<0?1:2):big?4:2;
    for(let j=0;j<bays;j++){
      const span=!big&&!unimog?.44:.74;
      const z=start+depth*((unimog?.105:.075)+span*(j+.5)/bays),d=depth*(unimog?.70:span-.035)/bays;
      f.box(side*w*.466,h*.641,z,.048,h*.316,d,"dark");
      f.box(side*w*.477,h*.647,z,.030,h*.286,d-.068,steel);
      for(let i=0;i<5;i++)f.box(side*w*.484,h*(.533+i*.051),z,.018,.026,d-.079,silver);
      f.box(side*w*.489,h*.530,z,.020,.052,d*.21,"rubber");
    }
    if(!unimog&&!big)for(let i=0;i<4;i++)
      f.box(side*w*.477,h*(.50+i*.077),end-depth*.105,.060,.10,depth*.157,"dark");
    f.box(side*w*.467,h*.823,mid,.033,.077,depth*.92,"white");
    f.box(side*w*.41,h*.854,cabFront+.53,.15,.102,.25,0x3973aa);
    for(const z of [start+.25,end-.31])f.rod([side*w*.41,h*.88,z],[side*w*.41,h*.926,z],.031,steel);
    f.rod([side*w*.41,h*.922,start+.21],[side*w*.41,h*.922,end-.25],.033,steel);
  }
  f.box(0,h*.63,end+.012,w*.74,h*.36,.053,steel);
  if(unimog){
    for(const x of [-.19,.19])f.box(x,h*.92,mid,.045,.074,depth*.88,steel);
    for(let j=0;j<8;j++)f.box(0,h*.925,start+depth*(.10+j*.109),.40,.040,.047,steel);
  }else{
    f.rod([0,h*.836,cabRear-.43],[0,h*.955,cabRear-.43],.16,"metal");
    f.rod([0,h*.954,cabRear-.42],[0,h*.972,cabRear-1.20],.105,"metal",.086);
    if(big){
      for(const x of [-.29,.29])f.box(x,h*.927,mid,.16,.18,depth*.79,silver);
      f.rod([0,h*.94,mid+depth*.36],[0,h*.961,mid-depth*.40],.135,red);
    }
  }
}

export function wolf(f,{size:[w,l,h]}){
  chassis(f,w,l,.365,[-.313,.273]);
  panelBody(f,w*.89,-l*.46,l*.414,.64,.99,1.03,.05,.015,olive);
  panelBody(f,w*.78,-l*.452,-l*.178,.93,1.15,1.26,.028,.026,olive);
  const z=-l*.184;
  cab(f,w*.91,z,l*.085,.95,1.84,.179,olive);
  f.box(0,1.42,l*.244,w*.86,.88,l*.32,"canvas");
  f.box(0,1.86,l*.119,w*.92,.11,l*.59,0x666c58);
  for(const s of [-1,1]){
    f.box(s*w*.439,1.53,l*.246,.023,.40,l*.187,0x4f6768);
    f.box(s*w*.464,.66,-.04,.16,.08,l*.35,"metal");
    f.box(s*w*.365,1.054,-l*.437,.23,.23,.174,olive);
    f.rod([s*w*.365,1.054,-l*.451],[s*w*.365,1.054,-l*.472],.093,"cream");
  }
  f.box(0,1.028,-l*.463,w*.53,.22,.05,"dark");
  for(let i=0;i<3;i++)f.box(0,.954+i*.07,-l*.474,w*.51,.021,.018,olive);
  f.rod([.23,1.21,l*.411],[.23,1.21,l*.492],.338,"rubber");
  f.rod([.23,1.21,l*.49],[.23,1.21,l*.501],.193,olive);
  f.box(0,.70,-l*.467,w*.96,.15,.17,"dark");
}

export function kat(f,{size:[w,l,h]}){
  chassis(f,w,l,.632,[-.346,.172,.352]);
  cab(f,w*.93,-l*.468,-l*.274,1.21,2.81,.113,olive);
  f.box(0,1.39,-l*.467,w*.84,.29,.093,darkGreen);
  f.box(0,1.02,-l*.46,w*.94,.24,.22,"metal");
  lamps(f,w,1.34,-l*.48);
  f.box(0,1.96,-l*.22,w*.9,1.38,l*.095,olive);
  for(let i=0;i<8;i++)f.box(w*.451,2.02+i*.056,-l*.22,.018,.021,l*.078,"dark");
  const front=-l*.15,end=l*.48;
  f.box(0,1.61,(front+end)/2,w*.96,.16,end-front,"metal");
  for(const side of [-1,1]){
    f.box(side*w*.46,1.98,(front+end)/2,.095,.60,end-front,olive);
    for(let i=0;i<6;i++)f.box(side*w*.488,1.97,front+.09+i*(end-front-.18)/5,.044,.66,.060,darkGreen);
  }
  for(const z of [front,end])f.box(0,1.97,z,w*.93,.62,.09,olive);
  for(const z of [front+.26,(end+front)/2,end-.24]){
    for(const s of [-1,1])f.rod([s*w*.438,2.17,z],[s*w*.438,2.96,z],.033,steel);
    f.rod([-w*.438,2.96,z],[w*.438,2.96,z],.033,steel);
  }
}

export function boxer(f,{id,size:[w,l,h]}){
  const medical=id==="boxer-san";
  chassis(f,w,l,.629,[-.350,-.139,.129,.333]);
  panelBody(f,w*.97,-l*.488,l*.469,.96,1.53,1.86,.16,.11,olive);
  panelBody(f,w*.85,-l*.401,l*.435,1.49,1.79,2.12,.86,.11,darkGreen);
  panelBody(f,w*.92,-l*.12,l*.465,1.56,medical?2.73:2.37,medical?2.83:2.42,.36,.13,olive);
  for(const side of [-1,1]){
    f.box(side*w*.455,1.66,l*.176,.062,.095,l*.52,"dark");
    for(let i=0;i<4;i++)f.box(side*w*.456,1.88,l*(-.016+i*.113),.056,.30,.53,i%2?0x62644d:darkGreen);
    if(medical){
      const start=f.parts.length;
      f.cross(w*.466,2.32,l*.184,.67);
      if(side<0)for(const part of f.parts.slice(start))part.rotateY(Math.PI).translate(0,0,l*.368);
    }
  }
  lamps(f,w,1.40,-l*.472);
  f.box(w*.18,1.91,-l*.24,.66,.25,.64,olive,-.10);
  f.box(w*.18,2.012,-l*.283,.45,.10,.041,"glass",-.10);
  f.box(0,1.83,l*.462,w*.68,1.28,.075,darkGreen);
  f.box(0,1.86,l*.470,w*.61,1.13,.041,olive);
  if(medical){
    f.box(0,2.82,l*.22,.77,.046,.77,"white");
    f.box(0,2.85,l*.22,.54,.022,.17,"red");f.box(0,2.85,l*.22,.17,.022,.54,"red");
  }else if(id==="boxer-fahrschule"){
    cab(f,1.62,-.63,1.13,2.36,3.36,.23,0x606651);
    f.box(0,3.39,.26,1.76,.13,1.86,olive);
    f.box(0,3.035,1.144,1.33,.50,.038,"glass");
  }else{
    for(const z of [.43,1.69])for(const s of [-1,1]){
      f.box(s*.57,2.40,z,.84,.11,.86,darkGreen);
      f.box(s*.57,2.46,z,.73,.046,.73,olive);
    }
    f.rod([-.62,2.35,-.24],[-.62,2.55,-.24],.32,darkGreen);
    f.egg(-.62,2.59,-.24,.62,.15,.58,olive);
  }
}
