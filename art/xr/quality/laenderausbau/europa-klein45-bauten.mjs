import {CylinderGeometry} from "three";
import {landmarks} from "./europa-klein45-wahrzeichen.mjs";
import {sides,wood,roof,light,dark,metal,glass,arch,gable} from "./europa-klein45-form.mjs";

function facade(f,x,y,z,w,h,l,ink,{floors=2,bays=4,door=true}={}){
  f.box(x,y+h/2,z,w,h,l,ink);
  f.box(x,y+.09*h,z,w*1.02,.18*h,l*1.015,0x999080);
  for(const s of sides){
    for(let level=0;level<floors;level++){
      const wy=y+h*(.30+(.53/floors)+level*.65/floors),wh=h*.37/floors;
      for(let j=0;j<bays;j++){
        const wz=z+l*((j+.5)/bays-.5);
        f.box(x+s*(w*.502),wy,wz,.05,wh,l*.5/bays,dark);
        f.box(x+s*(w*.506),wy+.02,wz,.04,wh*.76,l*.36/bays,glass);
        f.box(x+s*w*.512,wy-wh*.53,wz,.085,.06,l*.55/bays,light);
      }
      for(let j=0;j<3;j++){
        if(door&&j===1&&level===0)continue;
        f.box(x+w*(j-1)*.29,wy,z+s*l*.502,w*.14,wh,.055,dark);
      }
    }
  }
  if(door)f.box(x,y+h*.24,z-l*.506,w*.18,h*.42,.07,wood);
}
function lantern(f,x,y,z,r,h,ink){
  f.rod([x,y,z],[x,y+h*.37,z],r,ink);
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4;f.box(x+r*Math.sin(a),y+h*.22,z+r*Math.cos(a),r*.38,h*.20,.035,dark,0,a);
  }
  f.rod([x,y+h*.37,z],[x,y+h*.64,z],r*1.04,0x69756f,r*.8);
  f.rod([x,y+h*.64,z],[x,y+h*.83,z],r*.8,0x69756f,r*.45);
  f.rod([x,y+h*.83,z],[x,y+h,z],r*.45,0x69756f,.04);
}
function tower(f,x,z,w,h,c,battlements=true){
  facade(f,x,0,z,w,h,w,c,{floors:2,bays:1,door:false});
  f.box(x,h-.27,z,w*1.1,.58,w*1.1,c);
  if(battlements){for(const s of sides)for(const j of [-1,0,1]){
    f.box(x+s*w*.48,h+.31,z+j*w*.41,w*.18,.71,w*.22,c);
    f.box(x+j*w*.41,h+.31,z+s*w*.48,w*.22,.71,w*.18,c);
  }}
}
function pitched(f,x,z,w,h,l,c,pitch=2){
  facade(f,x,0,z,w,h,l,c);gable(f,x,h,z,w*1.08,l*1.06,pitch,roof);
}
function clock(f,x,y,z,r){f.rod([x,y,z],[x,y,z-.1],r,light);f.box(x,y+r*.25,z-.12,.07,r*.52,.04,dark);f.box(x+r*.18,y,z-.14,r*.39,.065,.035,dark);}
function columns(f,z,w,n,h){
  for(let i=0;i<n;i++){const x=w*((i+.5)/n-.5);
    f.box(x,.22,z,.76,.44,.78,light);f.rod([x,.42,z],[x,h-.28,z],.28,light,.245);
    f.box(x,h-.24,z,.74,.39,.77,light);}
  f.box(0,h,z,w,.55,.9,light);
}
function bridged(f,form,c){
  const n=form==="gate"?1:form==="archbridge"?3:5,r=1.7,span=2*r+.65,l=span*n;
  for(let j=0;j<=n;j++)f.box((j-n/2)*span,1.32,0,.7,2.64,2.05,c);
  for(let j=0;j<n;j++)arch(f,(j+.5-n/2)*span,2.34,0,r+.15,.52,2.05,c);
  f.box(0,4.53,0,l+.7,.63,2.05,c);
  for(const s of sides)f.box(0,4.97,s*.92,l+.7,.44,.19,c);
  if(form==="gate")for(const s of sides)tower(f,s*2.43,0,1.8,6.1,c,true);
  if(form!=="gate")for(const p of f.parts)p.rotateY(Math.PI/2);
}
function apse(f,x,y,z,w,h,c){
  f.rod([x,y,z],[x,y+h,z],w,c);f.rod([x,y+h,z],[x,y+h+w*.71,z],w*1.04,roof,.06);
}
export function building(f,r,c){
  const k=r.form;
  if(landmarks[r.id])return landmarks[r.id](f,r);
  if(["archbridge","aqueduct","gate"].includes(k))return bridged(f,k,c);
  if(["temple","colonnade","basilica"].includes(k)){
    if(k==="temple"){
      for(let j=0;j<8;j++){const a=j*Math.PI/4;f.box(3.7*Math.sin(a),1.8,2.6*Math.cos(a),1.15,3.8+(j%3)*.3,1.35,c,.02,Math.PI/6-j*.13,.04);}
      f.box(0,4,-2.55,3.2,.85,1.42,c);
    }else if(k==="colonnade"){
      for(const row of [-2,-.66,.66,2])for(let j=0;j<10;j++){
        const z=j*1.35-6,x=row+z*z*.018;f.rod([x,.1,z],[x,4,z],.33,light,.28);f.box(x,4,z,.94,.4,1.41,c);}
    }else{pitched(f,0,1,7,5.5,11,c,1.9);columns(f,-5.4,7,6,5.1);gable(f,0,5.4,-5.05,7.8,2.2,1.4,c);}
    return;
  }
  if(["keep","keep-round","watchtower","bastion","palazzo"].includes(k)){
    if(k==="watchtower"){
      if(r.id==="montale"){
        f.part(new CylinderGeometry(2.12,2.2,8.55,5),c,0,4.275,0);
        f.part(new CylinderGeometry(2.50,2.18,.51,5),c,0,8.60,0);
        f.part(new CylinderGeometry(2.5,2.5,.76,5),c,0,9.2,0);
        for(let j=0;j<10;j++){const a=j*Math.PI/5;f.box(2.24*Math.sin(a),8.66,2.24*Math.cos(a),.28,.53,.30,c,0,a);}
        f.part(new CylinderGeometry(.20,2.48,.82,5),roof,0,9.99,0);
      }
      else pitched(f,0,0,5,7.8,5.2,c,1.25);
      for(let j=0;j<3;j++)f.box(.44,2.1+j*2.1,-2.02,.33,.82,.16,dark);
    }else if(k==="palazzo"){
      facade(f,0,0,0,7.5,5.5,5.15,c,{floors:2,bays:3,door:false});
      for(const x of [-2.28,0,2.28]){
        f.box(x,.60,-2.62,1.42,1.2,.14,dark);f.rod([x,1.15,-2.62],[x,1.15,-2.73],.71,dark);
        arch(f,x,1.17,-2.75,.74,.16,.19,light);
        for(const s of sides)f.box(x+s*.74,.57,-2.68,.17,1.14,.2,light);
      }
      for(let j=-6;j<=6;j++)f.box(j*.57,5.73,-2.49,.34,.48,.34,c);
      f.box(0,5.33,0,7.68,.36,5.29,c);
      tower(f,2.39,-1.27,1.95,8.48,c);
      f.box(2.39,7.94,-1.27,2.28,.28,2.28,c);
      clock(f,2.39,7.34,-2.285,.44);
    }else if(r.id==="kolossi"){tower(f,0,0,6.5,9,c);for(let j=0;j<7;j++)f.box(1.4,j*.23,-4.9+j*.26,1.3,(j+1)*.23,.46,c);}
    else{const round=k==="keep-round";
      for(const s of sides){f.box(s*3.72,1.6,0,.72,3.2,8,c);f.box(0,1.13,s*3.7,7.4,2.26,.7,c);}
      for(let j=0;j<9;j++)for(const s of sides)f.box(s*3.72,3.55,-3.55+j*.87,.79,.7,.54,c);
      if(round){
        f.part(new CylinderGeometry(1.9,1.93,7,5),c,-1,3.5,.7);
        f.part(new CylinderGeometry(.13,2.05,1,5),roof,-1,7.5,.7);
        for(let j=0;j<5;j++){const a=j*2*Math.PI/5+Math.PI/5;f.box(-1+1.55*Math.sin(a),5.55,.7+1.55*Math.cos(a),.28,.68,.06,dark,0,a);}
      }
      else tower(f,-1.85,1.58,k==="bastion"?3.4:2.6,k==="bastion"?4.7:7.6,c);
      if(k!=="bastion")tower(f,2.6,-2.45,2,4.2,c);
    }return;
  }
  if(["basilica-dome","domed","cathedral","tower-church","longchurch","chapel","stepped"].includes(k)){
    if(k==="stepped"){
      f.box(0,1.65,1.5,6.7,3.3,10.6,c);gable(f,0,3.28,1.5,6.85,10.8,1.55,slateRoof);
      for(let j=-15;j<=15;j++){const t=Math.abs(j)/15,h=Math.min(9.22,10.25-7.5*t**.80);f.box(j*.219,h/2,-3.55+t*.61,.205,h,1.82,c);}
      for(const s of sides)for(let j=0;j<8;j++)f.box(s*3.365,1.94,-1.91+j*1.02,.055,1.79,.41,glass);
      f.box(0,1.46,-4.519,.81,2.92,.17,dark);f.rod([0,2.91,-4.52],[0,2.91,-4.63],.412,dark);
      const towerZ=-3.63;
      f.box(0,7.45,towerZ,1.35,3.66,1.96,c);clock(f,0,8.73,-4.63,.36);
      for(const s of sides){
        f.rod([s*.681,8.73,towerZ],[s*.702,8.73,towerZ],.32,light);
        f.rod([s*.714,8.73,towerZ],[s*.714,8.91,towerZ-.05],.025,dark);
        for(let j=-2;j<=2;j++){
          f.box(j*.30,9.71,towerZ+s*.89,.079,.89,.11,c);
          f.box(s*.625,9.71,towerZ+j*.43,.099,.89,.090,c);
        }
        for(let j=0;j<8;j++)f.rod([s*3.40,.07,-2.08+j*1.02],[s*3.30,1.83,-2.08+j*1.02],.088,c);
      }
      f.box(0,10.13,towerZ,1.34,.11,1.91,c);
      for(let i=0;i<9;i++){
        const t=i/9;
        f.box(0,10.21+i*.184,towerZ,1.34*(1-t*.89),.206,1.87*(1-t*.89),i%3===0?0x929598:c);
      }
      f.rod([0,11.72,towerZ],[0,12.05,towerZ],.033,metal,.019);f.box(0,11.96,towerZ,.19,.033,.034,metal);
    }else if(k==="basilica-dome"||k==="domed"){
      const pec=r.id==="pec",broad=r.id==="mosta";pitched(f,0,.2,7.4,3.3,9,c,1.35);
      for(const s of sides)apse(f,s*2.7,0,1.9,1.37,3.2,c);
      if(pec){for(const z of [-2.5,.25,2.8])lantern(f,0,3.71,z,1.27,2.7,c);}
      else{lantern(f,0,3.9,.7,broad?3.85:k==="domed"?1.58:2.9,broad?5.8:6,c);
        if(r.id==="gracanica")for(const s of sides)for(const e of sides)lantern(f,s*1.74,3.8,e*2, .79,2.55,c);}
      if(broad||r.id==="pietro")columns(f,-4.76,7.5,6,3.3);
    }else{
      pitched(f,0,0,5.7,4.3,10,c,k==="longchurch"?4.1:2);
      if(k==="tower-church"||k==="cathedral"){
        const count=r.id==="akureyri"||k==="cathedral"?2:1;
        for(let j=0;j<count;j++){const x=count===1?2.53:(j-.5)*4.9;tower(f,x,-3.1,1.76,7,c,false);gable(f,x,7,-3.1,2,2,1.7,roof);}
      }
      if(k==="chapel")for(const s of sides)for(let i=0;i<5;i++)f.box(s*2.9,2.1,-3.8+1.9*i,.7,4.2,.55,c);
      if(k==="longchurch")gable(f,0,1.1,0,7.7,11,6,roof);
    }return;
  }
  if(["lighthouse","windmill","obelisk","fountain","observatory","monument","amphi"].includes(k)){
    if(k==="amphi"){
      for(let n=1;n<=7;n++)for(let j=-5;j<=5;j++){
        const a=j*.19,rad=2.65+n*.57;f.box(rad*Math.sin(a),n*.195,rad*Math.cos(a),rad*.2,n*.39,.63,c,0,a);}
    }else if(k==="obelisk"){f.box(0,.55,0,3.6,1.1,3.6,c);f.box(0,1.51,0,2.4,.85,2.4,c);
      f.rod([0,1.9,0],[0,9.5,0],.93,c,.55);f.rod([0,9.5,0],[0,10.3,0],.55,c,.02);f.box(0,10.6,0,.13,.69,.13,metal);f.box(0,10.68,0,.48,.11,.13,metal);
    }else if(k==="fountain"){for(const [y,rad] of [[.28,3],[2,1.9],[3.4,1.25]]){
      f.rod([0,y-.2,0],[0,y+.12,0],rad*.7,c,rad);f.rod([0,y+.14,0],[0,y+.18,0],rad*.9,0x648b90);f.rod([0,y,0],[0,y+1.2,0],.35,c,.2);}
    }else if(k==="monument"){f.egg(0,3.2,0,6.15,5.79,6.15,c);
      for(let j=0;j<10;j++){const a=j*Math.PI/5,upper=j%2===1,dx=Math.sin(a),dz=Math.cos(a),inner=upper?1.31:2.30,outer=upper?2.39:3.49,hi=upper?6.37:3.13;
        f.rod([inner*dx,upper?4.53:2.89,inner*dz],[outer*dx,hi,outer*dz],.83,c,.72);
        f.rod([outer*dx,hi,outer*dz],[(outer+.055)*dx,hi+(upper?.04:0),(outer+.055)*dz],.56,glass,.53);
        for(const s of sides)f.box(outer*dx+s*.18*dz,hi,outer*dz-s*.18*dx,.043,.82,.044,light);
      }
      f.box(0,1.38,-2.71,1.06,1.97,.52,dark);
      for(let j=0;j<11;j++)f.box(0,.055+j*.068,-5.11+j*.235,1.63,.12+j*.129,.35,0xa59c91);
    }else if(k==="observatory"){f.rod([0,0,0],[0,3.8,0],2.5,c);f.egg(0,3.65,0,5.2,4.4,5.2,metal);f.box(0,4.58,0,.31,1.9,3.79,dark);}
    else{const mill=k==="windmill";if(mill){
        f.box(0,1.40,.5,6,2.8,7,c);f.box(0,2.77,.5,6.17,.16,7.17,c);f.box(-.33,.70,-3.025,.77,1.40,.055,wood);
        for(const s of sides)for(const z of [-1.63,1.75])f.box(s*3.025,1.93,z,.06,.56,.38,dark);
      }
      f.rod([0,0,0],[0,7.6,0],mill?1.9:1.5,c,mill?1.35:.96);
      if(mill){for(let j=0;j<6;j++){const a=j*Math.PI/3+.15,dx=Math.cos(a),dy=Math.sin(a);
        f.rod([0,7,-1.45],[3.8*dx,7+3.8*dy,-1.45],.062,wood);
        for(const t of [.28,.54])f.rod([dx*1.61-dy*t,7+dy*1.61+dx*t,-1.47],[dx*3.76-dy*t,7+dy*3.76+dx*t,-1.47],.029,wood);
        for(let b=0;b<8;b++){const t=1.61+b*.30;f.rod([dx*t,7+dy*t,-1.47],[dx*t-dy*.57,7+dy*t+dx*.57,-1.47],.026,wood);}
      }f.rod([0,7.63,0],[0,8.04,0],1.38,0x629084,.67);}
      else{f.rod([0,7.45,0],[0,7.83,0],1.18,light);f.rod([0,7.83,0],[0,8.42,0],.75,glass);f.rod([0,8.41,0],[0,8.93,0],.96,0xa3423e,.07);
        for(let j=0;j<5;j++)f.box(0,1.43+j*1.12,-1.40+j*.079,.162,.34,.10,dark);}
    }return;
  }
  if(["hangar","heli-base","gondola-base","greenhouse"].includes(k)){
    const greenhouse=k==="greenhouse",station=k==="gondola-base";pitched(f,0,0,7,4,11,greenhouse?glass:c,station?.8:1.68);
    for(const s of sides)for(let i=0;i<7;i++)f.box(s*3.55,2.1,-4.9+i*1.62,.16,4.15,.13,metal);
    f.box(0,1.84,-5.52,5.75,3.64,.11,station||greenhouse?glass:metal);
    if(station){f.box(0,4.25,-6.19,8,.36,3,c);for(const s of sides)f.rod([s*3.2,0,-7],[s*3.2,4.25,-7],.14,metal);}
    else for(let j=0;j<8;j++)f.box(-2.65+j*.76,1.82,-5.59,.045,3.5,.05,light);return;
  }
  if(k==="tiered"){for(let j=0;j<4;j++){f.box(0,j*1.3+.66,j*.52,6.9-j*.58,1.25,13-j*1.45,glass);
    f.box(0,j*1.3+1.27,j*.52,7.86-j*.62,.25,14-j*1.4,light);}return;}
  if(k==="dryrack"){for(let j=-2;j<=2;j++)for(const s of sides)f.rod([s*2.5,0,j*2],[s*.05,3.7,j*2],.12,wood);
    for(const s of sides)for(let j=1;j<=4;j++)f.rod([s*j*.48,3.78-j*.69,-4.3],[s*j*.48,3.78-j*.69,4.3],.09,wood);return;}
  if(k==="market"){for(let j=0;j<4;j++){const z=-4.8+j*3.2;pitched(f,0,z,5.1,2.8+(j%2)*.5,3.14,c,.85);f.box(2.69,2.3,z,1.12,.15,2.85,roof,0,0,-.25);}return;}
  const high=["palace","balcony","bayhouse","manor","clock","pavilion"].includes(k);
  const base=k==="stilt"?1.95:0,h=high?5.75:3.35;
  if(base)for(const s of sides)for(let j=-2;j<=2;j++)f.rod([s*2.36,0,j*1.84],[s*2.36,base,j*1.84],.14,wood);
  facade(f,0,base,0,5.6,h,9,c,{floors:high?3:1,bays:high?5:3});
  gable(f,0,base+h,0,6.12,9.65,k==="longhouse"?3.25:1.75,k==="longhouse"?0x727651:k==="refuge"||r.country==="AD"?slateRoof:roof);
  if(k==="bayhouse"||k==="balcony"){for(const s of sides){f.box(s*2.95,h*.64,0,.86,h*.41,6.2,c);
    for(let j=-2;j<=2;j++)f.box(s*3.4,h*.69,j*1.03,.06,.89,.75,glass);}}
  if(k==="forge") {
    f.box(-2.1,4.75,2.8,.76,4,.92,metal);
    for(let j=0;j<16;j++){
      const a=j*Math.PI/8,b=(j+1)*Math.PI/8;
      for(const x of [2.82,3.43]){
        f.rod([x,1.6+1.46*Math.sin(a),1.3+1.46*Math.cos(a)],[x,1.6+1.46*Math.sin(b),1.3+1.46*Math.cos(b)],.095,wood);
        if(j%2===0)f.rod([x,1.6,1.3],[x,1.6+1.4*Math.sin(a),1.3+1.4*Math.cos(a)],.075,wood);
      }
      f.box(3.12,1.6+1.48*Math.sin(a),1.3+1.48*Math.cos(a),.74,.19,.12,wood,-a);
    }
  }
  if(k==="pavilion"||k==="palace"){for(const s of sides){facade(f,s*2.62,0,-3.35,2.32,h+1.4,2.8,c);
    lantern(f,s*2.62,h+1.4,-3.35,1.17,1.65,c);}}
  if(k==="manor"){
    tower(f,2.7,3.21,1.75,6.3,c,false);
    f.box(0,.77,-4.56,1.06,1.54,.12,dark);
    f.rod([0,1.47,-4.55],[0,1.47,-4.66],.53,dark);
    arch(f,0,1.49,-4.69,.60,.19,.21,light);
    for(const s of sides)f.box(s*.63,.74,-4.64,.16,1.49,.22,light);
  }
  if(k==="clock")clock(f,0,h*.83,-4.56,.75);
  if(k==="cottage"||k==="refuge")f.box(-1.38,h+1.22,2.5,.7,2.1,.75,metal);
}
const slateRoof=0x596166;

