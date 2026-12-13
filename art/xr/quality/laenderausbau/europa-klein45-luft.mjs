import {rotorcraft as transportHelicopter} from "../italien/luft.mjs";
import {rotary} from "../bosnien-herzegowina/luft.mjs";
import {helicopter as swiss,fenestron} from "../schweiz/luft.mjs";
import {blades,fin,plane,helicopter} from "../bundesheer/luftfahrt.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {fighter,firefighting} from "./europa-klein45-propellerflug.mjs";
import {sides,dark,glass,metal,light,wheels,ring,tint} from "./europa-klein45-form.mjs";

function fabricWing(f,r,c){
  const [w,l,h]=r.size,k=r.form,trike=k==="trike";
  if(trike){for(const s of sides)panel(f,[[0,h,-l*.51],[s*w*.5,h*.82,l*.45],[s*w*.29,h*.78,l*.34],[0,h*.91,0]],c);
    f.rod([0,.6,0],[0,h,0],.041,metal);f.egg(0,.55,0,.74,.73,1.95,c);
    wheels(f,.68,.23,.38,.22,.16);f.wheel(0,.2,-1,.2,.13);blades(f,0,1.03,.83,.72,2,"prop",dark);return;}
  for(let j=0;j<14;j++){const a=j/7-1,b=(j+1)/7-1,ya=h*(1-.23*a*a),yb=h*(1-.23*b*b),za=l*a*a*.19,zb=l*b*b*.19;
    panel(f,[[w*a/2,ya,za-l*.4],[w*b/2,yb,zb-l*.4],[w*b/2,yb-h*.03,zb+l*.37],[w*a/2,ya-h*.03,za+l*.37]],j%7<2?light:c);
    if(j%2===0)f.rod([w*a*.5,ya-.09,za],[0,.86,0],.013,metal);}
  f.egg(0,.71,0,.42,.84,.51,dark);f.egg(0,1.21,0,.25,.25,.26,c);for(const s of sides)f.rod([s*.095,.49,0],[s*.14,.19,-.35],.075,dark);
}
function airliner(f,r,c){
  const [w,l,h]=r.size,k=r.form,prop=k==="twinprop",rad=(k==="widejet"?2.52:prop?1.30:1.89),cy=rad+h*.12;
  const stations=[[-l*.5,.06,cy-.2,.1],[-l*.474,rad*.55,cy-.11,rad*.48],[-l*.422,rad*.94,cy,rad*.91],[-l*.32,rad,cy,rad],[l*.25,rad,cy,rad],[l*.405,rad*.70,cy+.23,rad*.68],[l*.50,.06,cy+rad*.75,.08]];
  f.hull(stations,light,16);
  if(r.id==="dash200"){
    const surface=(z,a)=>{
      const i=stations.findIndex(p=>p[0]>=z),p=stations[i-1],q=stations[i],u=(z-p[0])/(q[0]-p[0]);
      return [(p[1]+u*(q[1]-p[1])+.024)*Math.sin(a),p[2]+u*(q[2]-p[2])+(p[3]+u*(q[3]-p[3])+.024)*Math.cos(a),z];
    };
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16,b=(i+1)*Math.PI/16,edge=t=>l*(.211-.083*Math.cos(t));
      for(const [offset,stop,colour] of [[0,.024,0xe2af41],[.024,.125,c],[.125,.224,c]]){
        const end=t=>stop===.224?l*.495:edge(t)+stop*l;
        panel(f,[surface(edge(a)+offset*l,a),surface(end(a),a),surface(end(b),b),surface(edge(b)+offset*l,b)],colour);
      }
    }
  }
  for(const s of sides){
    const z=prop?-.014:.16,wy=cy+rad*(prop?.72:-.53);
    f.slab([[s*rad*.7,-l*.095],[s*w*.5,l*(prop?-.015:z)],[s*w*.49,l*(z+.043)],[s*rad*.66,l*.145]],wy,.17,light);
    if(r.id==="b737"||r.id==="b767"){
      const x=s*w*.485,zz=l*(z+.006),tall=r.id==="b767"?2.76:1.55;
      panel(f,[[x,wy,zz],[s*w*.50,wy+tall,zz+l*.041],[s*w*.50,wy+tall,zz+l*.055],[x,wy,zz+l*.045]],c);
      if(r.id==="b737")panel(f,[[x,wy,zz],[s*w*.5,wy-.92,zz+l*.038],[s*w*.5,wy-.85,zz+l*.049],[x,wy,zz+l*.040]],c);
    }else if(k==="winglet"||r.id==="b757")fin(f,s*w*.489,wy,l*z,l*.045,h*.135,c);
    f.slab([[0,l*.34],[s*w*.18,l*.41],[s*w*.177,l*.47],[0,l*.437]],prop?h*.79:cy+rad*.49,.12,light);
    const ex=s*w*(prop?.23:.207),ey=wy-(prop?.12:rad*.71),ez=prop?-l*.02:-l*.06,er=prop?rad*.49:rad*.67;
    const nacelle=r.country==="IS"&&!prop?0xe1ab36:c;
    f.rod([ex,ey,ez-l*.05],[ex,ey,ez+l*.052],er,nacelle,er*.81);
    if(prop)blades(f,ex,ey,ez-l*.052,rad*1.44,4,"prop",dark);
    else{f.rod([ex,ey,ez-l*.052],[ex,ey,ez-l*.054],er*.81,dark);panel(f,[[ex-.11,ey+er*.68,ez-l*.017],[ex-.11,wy+.03,l*.033],[ex-.11,wy+.03,l*.068],[ex-.11,ey+er*.43,ez+l*.047]],metal);
      f.rod([ex,ey+er*.49,ez+l*.025],[ex,wy,l*.039],.23,metal);}
    const n=prop?9:Math.round(l*.68);
    for(let i=0;i<n;i++)f.box(s*rad*.975,cy+rad*.20,l*(-.314+.59*i/(n-1)),.057,prop?.32:.36,prop?.36:.31,glass);
    for(const dz of [-.329,.28])f.box(s*rad*.969,cy-.029,dz*l,.07,rad*1.01,.75,0xb7c0bd);
    panel(f,[[s*rad*.15,cy+rad*.67,-l*.45],[s*rad*.76,cy+rad*.50,-l*.44],[s*rad*.87,cy+rad*.51,-l*.406],[s*rad*.47,cy+rad*.82,-l*.426]],glass);
    const x=Math.abs(ex)*.55,radius=rad*.245;
    f.rod([s*(x-.08),wy,0],[s*x,radius,l*.052],.075,metal);
    if(!prop){
      f.rod([s*x,radius,l*.033],[s*x,radius,l*.073],.087,metal);
      const axles=r.id==="b737"?[.052]:[.033,.073];
      for(const bogie of axles)for(const offset of [-.14,.14])f.wheel(s*(x+offset),radius,l*bogie,radius,.18);
    }else f.wheel(s*x,radius,l*.052,radius,.24);

  }
  fin(f,0,cy+rad*.46,l*.28,l*.21,h-cy-rad*.46,c,.62);f.rod([0,cy-rad*.72,-l*.313],[0,rad*.19,-l*.314],.066,metal);
  for(const s of sides)f.wheel(s*.108,rad*.19,-l*.314,rad*.19,.142);
  if(r.id==="dash200")for(const s of sides){
    const x=s*.080,y=cy+(h-cy)*.63,z=l*.419;
    const outline=[[0,0],[-.12,.09],[-.29,.06],[-.36,-.05],[-.27,-.10],[-.18,-.056],[-.19,-.20],[-.04,-.28],[.10,-.29]];
    for(let j=1;j<outline.length;j++)f.rod([x,y+outline[j-1][1],z+outline[j-1][0]],[x,y+outline[j][1],z+outline[j][0]],.026,light);
    for(let j=0;j<3;j++)f.rod([x,y+.044-j*.07,z+.015],[x,y+.075-j*.067,z+.52-j*.09],.022,light);
  }else if(r.country==="IS")for(const s of sides)for(const j of [0,1]){
    const x=s*.073,yy=cy+(h-cy)*(.52+j*.105),zz=l*(.407+j*.018);
    panel(f,[[x,yy,zz-l*.028],[x,yy+(h-cy)*.035,zz+l*.044],[x,yy+(h-cy)*.090,zz+l*.05],[x,yy+(h-cy)*.065,zz-l*.017]],0xe1ab36);
  }
}
function compactHeli(f,r,c){
  const [d,l,h]=r.size,rounded=r.id==="dauphin",mid=h*.43,bw=d*.089,cz=-l*.105;
  f.hull([[-l*.29,.07,mid,.13],[-l*.25,bw*.78,mid,h*.17],[cz,bw,mid,h*.21],[l*.06,bw*.91,mid+.12,h*.2],[l*.17,bw*.44,mid+.21,h*.108],[l*.39,.13,mid+.47,.14]],c,16);
  if(r.id==="ec130"){
    const colours=f.parts[0].getAttribute("color"),pos=f.parts[0].getAttribute("position");
    for(let j=0;j<pos.count;j++){
      if(pos.getZ(j)<l*.155&&pos.getY(j)<mid+h*.06+pos.getZ(j)*.044)colours.setXYZ(j,.72,.715,.67);
    }
  }
  f.egg(0,mid+.12,-l*.202,bw*1.87,h*.36,l*.19,glass);
  for(const s of sides){for(let j=0;j<3;j++)f.box(s*bw*.962,mid+.17,l*(-.126+j*.066),.037,h*.2,l*.053,glass);
    f.rod([s*bw*.59,mid-h*.13,-.8],[s*bw*1.07,.17,-.83],.065,metal);
    f.rod([s*bw*.59,mid-h*.13,1],[s*bw*1.07,.17,1],.065,metal);
    if(rounded){f.wheel(s*bw,.22,.8,.22,.12);}else f.rod([s*bw*1.07,.13,-1.62],[s*bw*1.07,.13,1.65],.073,metal);}
  if(r.id==="ec130"){
    f.egg(0,mid+h*.220,l*.025,bw*1.24,.53,2.49,0x4a5052);
    for(const s of sides){
      f.rod([s*bw*.27,mid+.15,-l*.294],[s*bw*.35,mid+h*.184,-l*.216],.035,0x4d5152);
      f.rod([s*bw*.69,mid-h*.105,-l*.19],[s*bw*.91,mid-h*.05,-l*.14],.042,0xccddd6);
      f.rod([s*bw*1.07,.13,-1.62],[s*bw*1.07,.25,-1.91],.07,metal);
    }
  }
  const tail=l*.365;
  if(r.id==="vol-panoramic"){
    fin(f,0,mid+.44,l*.322,l*.076,h*.39,c,.73);
    blades(f,.17,mid+.82,tail,.74,2,"tail",dark);
  }else fenestron(f,mid+.65,tail,c);
  f.egg(0,mid+h*.205,-.02,bw*1.36,.69,2.25,c);
  f.rod([0,mid+.31,0],[0,h*.88,0],.13,metal);blades(f,0,h*.88,0,d*.5,rounded?4:3,"main",dark);
}
export function aircraft(f,r,c){
  const k=r.form,[w,l,h]=r.size;
  if(k==="warbird"||k==="hurricane")return fighter(f,r);
  if(k==="crop")return firefighting(f,r);
  if(["liner","winglet","widejet","twinprop"].includes(k))return airliner(f,r,c);
  if(["trike","paraglider"].includes(k))return fabricWing(f,r,c);
  if(k==="tandem")return transportHelicopter(f,{...r,id:"chinook"});
  if(k==="heli-super")return swiss(f,{...r,id:"superpuma"},()=>{});
  if(k==="heli4"&&r.id==="uh60")return helicopter(f,{...r,family:"hawk"});
  if(k==="heli5"){helicopter(f,{...r,family:"lion"});tint(f,[0x586049],c);return;}
  if(k==="heli2")return rotary(f,{...r,id:"hueyii"});
  if(r.id==="gazelle")return rotary(f,{...r,id:"gazela"});
  if(k==="skeletal")return swiss(f,{...r,id:"alouette"},()=>{});
  if(k==="heli3"||k==="heli4")return compactHeli(f,r,c);
  if(k==="drone"){
    f.egg(0,.32,0,.32,.18,.38,c);
    for(const s of sides)for(const e of sides){f.rod([0,.31,0],[s*.26,.35,e*.24],.029,c);blades(f,s*.26,.36,e*.24,.17,2,"main",dark);}
    f.egg(0,.18,-.09,.12,.12,.14,metal);for(const s of sides)f.box(s*.13,.092,0,.034,.14,.29,metal);return;
  }
  if(k==="glider"){
    f.hull([[-l*.5,.03,h*.42,.03],[-l*.37,.31,h*.46,.34],[-l*.1,.34,h*.43,.37],[l*.41,.065,h*.47,.073]],light,14);
    f.egg(0,h*.67,-l*.24,.63,.43,l*.32,glass);
    for(const s of sides){
      f.slab([[0,-l*.06],[s*w*.49,.13],[s*w*.5,.31],[s*w*.29,.69],[0,.93]],h*.47,.075,light);
      f.slab([[0,l*.31],[s*w*.092,l*.39],[s*w*.09,l*.45],[0,l*.455]],h*.88,.05,light);}
    fin(f,.001,h*.44,l*.28,l*.17,h*.47,light);f.wheel(0,.12,-l*.09,.125,.13);return;
  }
  if(k==="twinboom"){
    f.egg(0,h*.40,-l*.19,w*.17,h*.41,l*.57,c);f.egg(0,h*.55,-l*.25,w*.10,h*.25,l*.24,glass);
    for(const s of sides){f.slab([[0,-l*.23],[s*w*.50,l*.12],[s*w*.488,l*.18],[0,l*.14]],h*.37,.13,c);
      f.rod([s*w*.14,h*.37,0],[s*w*.14,h*.48,l*.43],w*.025,c,w*.012);fin(f,s*w*.14,h*.47,l*.29,l*.17,h*.42,c);f.wheel(s*w*.14,.16,0,.16,.11);}
    f.box(0,h*.54,l*.402,w*.31,.11,l*.10,c);f.wheel(0,.15,-l*.28,.15,.105);return;
  }
  const family=k==="highprop"||k==="floatplane"?"highprop":k==="twinjet"?"twinjet":"trainer";
  plane(f,{...r,family},()=>{});tint(f,[0x586049,0x98a2a5],c);
  if(k==="twinjet"){for(const s of sides)f.egg(s*w*.24,h*.324,0,w*.091,h*.25,l*.34,c);}
  if(k==="floatplane")for(const s of sides){f.egg(s*w*.103,.015,0,.43,.45,l*.64,metal);
    for(const z of [-.17,.16])f.rod([s*w*.044,h*.36,l*z],[s*w*.103,.1,l*z],.041,metal);}
}

