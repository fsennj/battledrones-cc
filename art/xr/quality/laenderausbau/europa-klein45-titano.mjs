import {CylinderGeometry} from "three";
import {cessna152,viper} from "./europa-klein45-torraccia.mjs";
import {sammarineseAmbulance} from "./europa-klein45-ambulanzwache.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {arch,gable,sides,light,dark,wood,glass,metal,wheels} from "./europa-klein45-form.mjs";

const stone=0xb5a993, pale=0xe0d7c0, blue=0x689fca;
function pentagon(f,y,top,bottom,h,c){f.part(new CylinderGeometry(top,bottom,h,5),c,0,y,0);}
function montale(f){
  pentagon(f,6.74,3.35,3.71,13.48,stone);pentagon(f,13.73,4.02,3.40,.53,stone);
  pentagon(f,14.78,4.01,4.02,1.61,stone);pentagon(f,15.65,3.78,4.04,.14,pale);
  pentagon(f,15.94,.2,3.74,.47,0x918578);
  for(let side=0;side<5;side++){
    const a=side*2*Math.PI/5+Math.PI/5;
    for(const dx of [-1.25,0,1.25]){
      const x=2.99*Math.sin(a)+dx*Math.cos(a),z=2.99*Math.cos(a)-dx*Math.sin(a);
      f.box(x,13.38,z,.50,1.18,.65,stone,0,a);
      f.box(x,13.58,z,.63,.31,.83,pale,0,a);
    }
    for(let j=0;j<3;j++)f.box((2.92-j*.09)*Math.sin(a),3.42+j*3.6,(2.92-j*.09)*Math.cos(a),.23,.61,.19,dark,0,a);
  }
  pentagon(f,16.28,.31,.45,.34,pale);
}
function pointed(f,x,y,z,w,h){
  const r=w/2,tip=y+h;
  f.box(x,y+h*.32,z,w,h*.64,.15,dark);
  panel(f,[[x-r,y+h*.63,z-.083],[x+r,y+h*.63,z-.083],[x,tip,z-.083]],dark);
  for(const s of sides){f.box(x+s*r,y+h*.32,z-.08,.15,h*.64,.22,pale);f.rod([x+s*r,y+h*.63,z-.11],[x,tip,z-.11],.104,pale);}
  f.box(x,y+h*.34,z-.11,.13,h*.68,.19,pale);f.box(x,y-.05,z,w+.33,.17,.43,pale);
}
function palace(f){
  f.box(0,6.05,.91,18.3,12.10,10.1,stone);f.box(0,9.05,-5.29,18.3,6.10,2.54,stone);
  for(let j=0;j<4;j++)f.box((j-1.5)*5.80,1.83,-6.1,.87,3.66,1.12,pale);
  for(const x of [-5.80,0,5.80]){
    arch(f,x,3.51,-6.10,2.88,.67,1.19,stone);pointed(f,x,7.10,-6.65,2.22,3.67);
  }
  for(const s of sides)for(let j=0;j<3;j++)for(const h of [2.33,8.41])f.box(s*9.16,h,-2.92+3.52*j,.13,2.31,1.13,dark);
  f.box(0,12.04,.02,18.7,.53,13.07,pale);for(let j=0;j<14;j++)f.box((j-6.5)*1.30,12.72,-6.21,.72,1.02,.78,stone);
  const x=6.48,z=-2.20;
  f.box(x,15,z,3.87,6.10,3.9,stone);f.box(x,18.1,z,4.68,.7,4.7,pale);
  for(const s of sides)for(const t of sides)f.box(x+s*1.68,19.59,z+t*1.70,.62,2.69,.61,stone);
  for(const s of sides)arch(f,x,19.61,z+s*1.71,1.52,.37,.56,stone);
  f.box(x,21.17,z,4.65,.48,4.65,stone);
  for(const s of sides)for(const j of [-1,0,1]){f.box(x+s*1.95,21.83,z+j*1.61,.56,.94,.72,stone);f.box(x+j*1.61,21.83,z+s*1.95,.72,.94,.56,stone);}
  f.rod([x,15.81,z-1.93],[x,15.81,z-2.04],.91,pale);f.box(x,16.01,z-2.07,.10,.43,.09,dark);f.box(x+.20,15.82,z-2.08,.42,.10,.09,dark);
  f.box(0,7.03,-7.07,4.01,.38,1.28,pale);for(let j=0;j<9;j++)f.box((j-4)*.42,7.56,-7.55,.15,.78,.17,pale);f.box(0,8.04,-7.55,3.88,.17,.23,pale);
}
function basilica(f){
  f.box(0,5.01,3.13,16.3,10.02,25.6,pale);gable(f,0,10.02,3.13,16.6,25.83,3.69,0x956c56);
  f.box(0,11.09,-7.13,12.2,2.20,2.13,pale);gable(f,0,12.15,-7.16,12.65,2.32,2.83,pale);
  for(let i=0;i<6;i++)f.box(0,.10+i*.16,-13.32+i*.28,17.48-i*.06,.22+i*.32,6.47-i*.51,pale);
  for(const [x,z] of [...Array.from({length:6},(_,i)=>[(i-2.5)*2.82,-13.97]),[-7.05,-11.22],[7.05,-11.22]]){
    f.box(x,1.25,z,1.24,.39,1.27,pale);f.rod([x,1.40,z],[x,8.05,z],.52,pale,.43);
    for(const s of sides)for(const t of sides)f.egg(x+s*.34,8.19,z+t*.33,.38,.49,.38,pale);
    f.box(x,8.50,z,1.24,.28,1.19,pale);
  }
  f.box(0,8.95,-11.81,16.61,.67,5.92,pale);gable(f,0,9.29,-11.81,16.88,5.95,2.61,pale);
  for(const x of [-4.53,0,4.53])f.box(x,3.95,-9.69,1.77,5.73,.13,wood);
  f.box(-8.44,6.11,7.22,3.78,12.22,4.13,stone);for(const s of sides)for(const t of sides)f.box(-8.44+s*1.51,13.54,7.22+t*1.68,.59,2.65,.62,stone);
  f.box(-8.44,14.98,7.22,3.95,.31,4.33,pale);gable(f,-8.44,15.10,7.22,4.17,4.55,.89,0x8c7464);
}
function touristTrain(f,{id}){
  const engine=id==="vapore";
  for(const z of [-1.38,1.39])wheels(f,.774,.37,z,.364,.19,blue);
  f.box(0,.535,0,1.56,.32,3.99,blue);f.box(0,.73,0,1.77,.15,4.08,light);
  if(engine){
    f.rod([0,1.14,-1.91],[0,1.14,.22],.49,blue);for(const z of [-1.67,-.85,-.11])f.rod([0,1.14,z],[0,1.14,z+.056],.502,light);
    f.rod([0,1.55,-1.45],[0,1.94,-1.45],.116,metal,.174);
    f.box(0,.99,1.08,1.63,.51,1.53,blue);f.box(0,1.63,.37,1.48,.84,.04,glass);
    for(const s of sides)for(const z of [.33,1.88])f.box(s*.777,1.60,z,.092,1.49,.091,light);
    f.box(0,2.30,1.09,1.80,.14,1.82,pale);
    for(const s of sides)f.rod([s*.52,.92,-2.03],[s*.52,.92,-2.11],.141,pale);
  }else{
    for(const z of [-1.49,-.51,.49,1.49]){
      f.box(0,1.01,z,1.49,.18,.45,pale);f.box(0,1.26,z+.20,1.50,.48,.12,pale);
      for(const s of sides)f.box(s*.793,1.54,z,.083,1.54,.083,light);
    }
    for(const s of sides)f.box(s*.803,.93,0,.07,.35,3.91,blue);
    f.box(0,2.33,0,1.84,.14,4.11,pale);
  }
  for(const s of sides)f.rod([0,.54,s*1.95],[0,.54,s*2.23],.064,metal);
}
function porta(f){
  const wall=0xb7aa8f, rim=0xcbbaa0, roof=0x705848, ink=0x433f38;
  const half=2.81, depth=2.05, opening=1.26, spring=2.77, archTop=4.30;
  // Shape the masonry around a real, traversable opening. The street face has a pointed apex.
  for(const s of sides)f.box(s*(half+opening)/2,archTop/2,0,half-opening,archTop,depth*2,wall);
  f.box(0,6.76,0,2*half,4.93,2*depth,wall);
  const shoulder=(x,z)=>spring+(archTop-spring)*(z<0?Math.sqrt(1-(x/opening)**2)*(.97-.13*Math.abs(x/opening)):Math.sqrt(1-(x/opening)**2));
  const point=(x,z)=>[x,shoulder(x,z),z];
  for(let i=0;i<18;i++){
    const x0=opening*(i/9-1),x1=opening*((i+1)/9-1);
    for(const z of [-depth,depth]){
      const a=point(x0,z),b=point(x1,z);
      panel(f,[a,b,[x1,archTop+.05,z],[x0,archTop+.05,z]],wall);
      f.rod(a,b,.117,rim);
    }
    panel(f,[point(x0,-depth),point(x1,-depth),point(x1,depth),point(x0,depth)],wall);
  }
  for(const z of [-depth,depth]){
    for(const s of sides)f.box(s*opening,spring/2,z,.162,spring,.19,rim);
    for(const x of [-2,-.99,0,.99,2])f.box(x,8.77,z,.36,.74,.062,ink);
  }
  for(const s of sides)for(const z of [-1.42,-.48,.48,1.42])f.box(s*half,8.77,z,.060,.74,.356,ink);
  const eaves=9.24;f.box(0,eaves,0,6.21,.18,4.78,roof);
  for(const s of sides){
    panel(f,[[s*3.15,eaves,-2.42],[s*3.15,eaves,2.42],[s*.72,9.99,0]],roof);
    panel(f,[[-3.15,eaves,s*2.42],[3.15,eaves,s*2.42],[.72,9.99,0],[-.72,9.99,0]],roof);
  }
  for(const x of [-.79,0,.79]){
    f.rod([x,4.91,-2.08],[x,5.64,-2.60],.153,rim);
    f.box(x,5.79,-2.47,.257,.40,.855,rim);
  }
  f.box(0,6.01,-2.47,1.95,.201,.99,rim);f.box(0,6.31,-2.85,1.95,.450,.215,wall);
  for(const s of sides)f.box(s*.875,6.31,-2.47,.194,.45,.87,wall);
  f.egg(0,6.28,-2.984,.355,.395,.074,rim);
  f.box(0,5.90,depth,.56,.99,.110,rim);f.box(0,5.90,depth+.06,.40,.78,.059,ink);
  const side=3.94;f.box(side,2.75,.45,2.34,5.50,1.04,wall);
  for(let i=0;i<3;i++)f.box(3.13+i*.80,5.78,.45,.45,.56,1.04,wall);
  for(let i=0;i<10;i++)f.box(side,.17+i*.25,2.97-i*.26,1.04,.34+i*.50,.31,wall);
}
export const titanoStudies={montale,pubblico:palace,basilica,porta,vapore:touristTrain,vagone:touristTrain,
  aeroclub:cessna152,ulm:viper,soccorso:sammarineseAmbulance};

