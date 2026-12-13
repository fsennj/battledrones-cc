import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {sides,arch,gable,light,dark,glass,wood,metal,ring} from "./europa-klein45-form.mjs";
import {bayHouse,cupola,octagon} from "./europa-klein45-ohrid.mjs";
import {transitBus} from "./europa-klein45-bergbetrieb.mjs";
import {railcarY1,nohab} from "./europa-klein45-balkanbahn.mjs";
const stone=0xbcad93, brick=0xa57253, red=0xa35843, lead=0x777975;
function arcade(f,x,z,width,height,ink){
  f.box(x,height*.30,z,width,height*.60,.088,dark);
  f.rod([x,height*.60,z],[x,height*.60,z-.081],width/2,dark);
  arch(f,x,height*.60,z-.11,width*.51,.17,.21,ink);
  for(const s of sides)f.box(x+s*width*.51,height*.30,z-.091,.17,height*.60,.19,ink);
}
function gracanica(f){
  f.box(0,2.20,0,10.9,4.4,15.92,stone);
  for(const s of sides){
    f.box(s*3.31,4.89,.13,3.91,2.20,6.52,stone);
    gable(f,s*3.31,5.94,.13,4.14,6.81,1.91,0x91715a);
    for(const z of [-2.30,3.16]){octagon(f,s*3.41,6.13,z,1.55,1.84,1.17,stone);cupola(f,s*3.41,7.30,z,1.24,4.13,stone);}
  }
  f.box(0,6.17,.43,4.82,3.72,9.17,stone);gable(f,0,8.02,.43,5.10,9.39,1.91,0x97715b);
  f.box(0,8.24,.45,4.70,1.89,4.88,stone);cupola(f,0,9.18,.44,2.12,5.49,stone);
  for(const x of [-3.38,0,3.38]){octagon(f,x,.03,7.41,1.71,1.74,4.55,stone);octagon(f,x,4.59,7.41,.12,1.84,1.26,lead);}
  for(const x of [-3.42,-1.13,1.13,3.42])arcade(f,x,-7.99,1.29,4.10,brick);
  for(const s of sides)for(const y of [1.01,1.31,2.72,3.00])f.box(s*5.49,y,0,.075,.093,15.57,brick);
}
function pec(f){
  for(const [x,z,l,h,r] of [[-6.88,1.19,19.77,5.08,2.01],[0,-.63,23.31,6.45,2.61],[6.72,.63,18.08,5.30,2.14]]){
    f.box(x,h/2,z,6.82,h,l,red);gable(f,x,h,z,7.04,l+.35,1.74,lead);
    octagon(f,x,.02,z+l*.47,3.18,3.26,h*.92,red);octagon(f,x,h*.92,z+l*.47,.19,3.40,1.07,lead);
    cupola(f,x,h+1.37,z+l*.115,r,4.21,red,lead);
  }
  f.box(0,2.42,-9.67,20.85,4.84,4.51,red);gable(f,0,4.84,-9.67,21.3,4.74,1.60,lead);
  for(const x of [-7.91,-3.94,0,3.94,7.91])arcade(f,x,-11.96,1.57,3.85,stone);
}
function kalaja(f){
  const plan=[[-7.01,-11.72],[-3.96,-13.2],[5.29,-11.31],[8.83,-6.42],[7.33,.17],[6.17,8.43],[2.11,12.2],[-6.81,10.88],[-8.11,5.92]];
  for(let j=0;j<plan.length;j++){
    const [x,z]=plan[j],[xx,zz]=plan[(j+1)%plan.length],dx=xx-x,dz=zz-z,len=Math.hypot(dx,dz),a=Math.atan2(dx,dz);
    const h=[4.3,4.8,5.1,5.3,5.4,4.4,4.2,4.3,4.6][j];
    f.box((x+xx)/2,h*.50,(z+zz)/2,.88,h,len+.29,stone,0,a);
    f.box((x+xx)/2,h+.09,(z+zz)/2,.95,.19,len+.28,0xc4b7a4,0,a);
  }
  f.box(3.40,1.88,-6.88,4.33,3.76,4.51,stone);gable(f,3.40,3.77,-6.88,4.72,4.85,1.13,0xa9765a);
  for(let j=0;j<10;j++)f.box(-5.62,.13+j*.219,5.73-j*.39,1.58,.26+j*.438,.50,stone);
  f.slab([[-7.03,-11.5],[-3.91,-12.84],[4.89,-11.02],[8.44,-6.38],[6.68,.31],[5.81,8.32],[2.08,11.67],[-6.32,10.58],[-7.71,5.51]],0,.30,0x9f967b);
}
function kulla(f){
  f.box(0,4.12,0,7.43,8.24,8.04,stone);gable(f,0,8.24,0,7.95,8.53,1.76,0x867160);
  f.box(0,1.12,-4.069,1.24,2.14,.13,dark);arch(f,0,2.16,-4.12,.65,.21,.20,0xa19177);
  for(const s of sides){for(const z of [-2.19,1.36])for(const y of [3.81,6.88])f.box(s*3.741,y,z,.09,y>5?1.11:.57,y>5?.69:.30,dark);
    for(const x of [-2.21,.35,2.47])f.box(x,4.19,s*4.051,.26,.59,.10,dark);}
  f.box(-1.29,7.07,-4.18,3.91,2.19,1.05,stone);for(const x of [-2.48,-1.29,-.10]){const start=f.parts.length;arcade(f,x,-4.74,.63,1.20,stone);for(const p of f.parts.slice(start))p.translate(0,6.44,0); }
}
function theodolite(f){
  const brass=0xb39157;
  for(let j=0;j<3;j++){
    const a=j*2*Math.PI/3;for(const t of sides){
      f.rod([.55*Math.sin(a)+t*.035,.03,.55*Math.cos(a)],[.124*Math.sin(a)+t*.035,1.11,.124*Math.cos(a)],.024,wood);}
    f.rod([.55*Math.sin(a),0,.55*Math.cos(a)],[.51*Math.sin(a),.16,.51*Math.cos(a)],.024,metal);
  }
  octagon(f,0,1.09,0,.168,.167,.062,wood,16);octagon(f,0,1.152,0,.137,.148,.063,brass,16);
  for(const s of sides)f.box(s*.111,1.309,0,.035,.201,.049,brass);
  ring(f,.119,1.376,0,.091,.015,brass,"x");
  f.rod([0,1.33,-.191],[0,1.433,.207],.041,brass,.056);f.rod([0,1.433,.207],[0,1.440,.229],.055,glass);
  f.rod([-.147,1.375,0],[.146,1.375,0],.029,brass);
}
export const prizrenStudies={trainkos:railcarY1,di3:nohab,prishtina:transitBus,gracanica,pec,kalaja,kulla,emin:bayHouse,matje:theodolite};

