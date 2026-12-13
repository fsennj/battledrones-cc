import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {sides,gable,glass,metal,dark,wood,light} from "./europa-klein45-form.mjs";
function nave(f){
  const concrete=0xbcbab0,frame=0xb4ada0,z=-8.16;
  f.box(0,2.42,1.36,6.91,4.84,15.3,concrete);gable(f,0,4.84,1.36,7.11,15.42,1.68,0x66665f);
  for(const s of sides){
    for(let j=0;j<8;j++){
      f.box(s*3.476,2.68,-4.87+1.75*j,.064,2.66,.48,dark);
      f.box(s*3.53,2.68,-4.87+1.75*j,.059,.066,.52,frame);
    }
    const x=s*2.91;
    f.box(x,4.59,-6.55,1.88,9.18,3.28,concrete);
    for(const e of sides){
      f.box(x+e*.58,5.26,-7.84,.47,10.52,.80,frame);
      f.box(x+e*.36,5.61,-7.98,.27,11.22,.51,concrete);
    }
    f.box(x,5.02,z-.038,.24,9.94,.081,dark);
    f.box(x,10.93,-7.93,.24,1.39,.49,frame);
  }
  f.box(0,3.44,-6.83,4.41,6.88,2.14,concrete);
  f.box(0,2.48,-7.928,1.84,4.87,.083,dark);
  for(let j=-3;j<=3;j++)f.box(j*.236,2.73,-8.001,.089,3.68,.097,frame);
  f.rod([0,5.88,-7.93],[0,5.88,-8.05],.74,dark);f.rod([0,5.88,-8.05],[0,5.88,-8.085],.62,light);
  f.rod([0,5.88,-8.11],[.30,5.68,-8.11],.042,dark);f.rod([0,5.88,-8.11],[-.25,6.19,-8.11],.033,dark);
  f.rod([0,6.90,-7.74],[0,7.84,-7.74],.048,metal);f.rod([-.26,7.52,-7.74],[.26,7.52,-7.74],.047,metal);
}
function greenhouse(f){
  const w=4.25,l=10.25,eave=1.84,ridge=2.95;
  f.box(0,.10,0,w*2,.20,l*2,0xacaaa0);
  for(const s of sides){
    f.box(s*w,eave*.5,0,.065,eave,l*2,glass);
    panel(f,[[0,ridge,-l],[s*w,eave,-l],[s*w,eave,l],[0,ridge,l]],glass);
    f.rod([s*w,eave,-l],[s*w,eave,l],.062,light);
    f.rod([s*w,.96,-l],[s*w,.96,l],.036,metal);
    for(let j=0;j<=12;j++){
      const z=-l+l*j/6;
      seam(f,[[s*w,.16,z],[s*w,eave,z],[0,ridge,z]],.045,light);
    }
  }
  for(const e of sides){
    const z=e*l;
    panel(f,[[-w,.15,z],[w,.15,z],[w,eave,z],[0,ridge,z],[-w,eave,z]],glass);
    for(let j=-3;j<=3;j++)f.rod([j*w/4,.19,z],[j*w/4,ridge-(ridge-eave)*Math.abs(j)/4,z],.037,light);
    f.box(0,.78,z+e*.055,.97,1.56,.06,metal);f.box(0,.87,z+e*.094,.76,1.12,.035,glass);
  }
}
function turfHall(f){
  const l=9.2,w=2.6,turf=0x768953,stone=0x868276;
  f.box(0,.42,0,w*2,.84,l*2,stone);
  for(const s of sides){
    panel(f,[[0,3.79,-l],[s*w,.71,-l],[s*w,.71,l],[0,3.79,l]],turf);
    for(let j=-9;j<=9;j++)f.box(s*w,.60,j*.94,.18,.83,.52,j%2?stone:0x807b6a);
    panel(f,[[-w,.70,s*l],[w,.70,s*l],[0,3.79,s*l]],turf);
    f.box(0,.89,s*(l+.03),1.45,1.80,.24,wood);
    for(const x of [-.58,-.34,0,.34,.58])f.box(x,.89,s*(l+.16),.027,1.65,.034,dark);
    for(const e of sides)f.rod([e*.83,.032,s*(l+.18)],[e*.83,1.87,s*(l+.18)],.094,wood);
    f.box(0,1.90,s*(l+.18),1.87,.18,.21,wood);
  }
}
function metalHouse(f){
  const red=0x99524b,roof=0x7c8181,w=3.68,l=5.72,eave=4.50;
  f.box(0,eave/2,0,w*2,eave,l*2,red);gable(f,0,eave,0,w*2+.29,l*2+.44,1.83,roof);
  for(const s of sides){
    for(let j=-17;j<=17;j++)f.box(s*(w+.016),eave/2,j*.320,.023,eave,.045,0xb06357);
    for(const z of [-4.12,-1.32,1.39,4.10])for(const y of [1.24,3.38]){
      f.box(s*(w+.054),y,z,.075,1.29,1.12,light);f.box(s*(w+.099),y,z,.049,1.10,.94,glass);
      f.box(s*(w+.128),y,z,.034,.067,.98,light);
    }
    for(const x of [-2.48,0,2.48]){
      f.box(x,3.39,s*(l+.04),1.06,1.24,.10,light);f.box(x,3.39,s*(l+.098),.88,1.02,.047,glass);
    }
  }
  f.box(0,1.06,-l-.08,1.20,2.12,.14,light);f.box(0,1.03,-l-.17,.94,1.95,.07,wood);
  f.box(2.14,5.98,2.1,.58,1.65,.59,0x89887e);
}
export const islandBuildings={akureyri:nave,hver:greenhouse,skali:turfHall,corrugated:metalHouse};

