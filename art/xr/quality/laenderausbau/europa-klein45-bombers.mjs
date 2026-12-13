import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {dark,metal,glass,light,sides,wheels} from "./europa-klein45-form.mjs";
const red=0xba3c36,white=0xdddcd4,blue=0x385c8b;
function wheelbase(f,w,r,front,rear){
  for(const z of [front,rear])wheels(f,w*.432,r,z,r,w*.125);
  f.box(0,r*.83,(front+rear)*.5,w*.69,r*.43,rear-front+.73,dark);
}
function rescuePickup(f){
  wheelbase(f,1.92,.362,-1.48,1.55);
  f.box(0,.71,0,1.72,.41,4.91,red);f.box(0,.98,-1.76,1.75,.32,1.34,red);
  for(const s of sides){
    f.box(s*.821,.70,0,.16,.075,1.79,metal);
    f.box(s*.835,.98,.19,.11,.46,1.94,white);
  }
  f.box(0,1.72,.06,1.52,.086,1.47,red);
  f.box(0,1.41,.79,1.50,.64,.095,red);
  for(const s of sides){
    f.rod([s*.77,1.10,-1.17],[s*.705,1.72,-.66],.041,red);
    f.rod([s*.795,1.13,.055],[s*.744,1.70,.055],.040,red);
  }
  panel(f,[[-.743,1.11,-1.16],[.743,1.11,-1.16],[.685,1.71,-.65],[-.685,1.71,-.65]],glass);
  for(const s of sides){
    for(const [a,b] of [[-.79,-.03],[.07,.76]])panel(f,[[s*.81,1.22,a-.12],[s*.81,1.22,b],[s*.73,1.66,b],[s*.73,1.66,a+.11]],glass);
    f.egg(s*.67,.99,-2.43,.33,.17,.075,light);
  }
  f.box(0,.87,-2.47,1.10,.22,.073,metal);
  f.box(0,1.31,1.72,1.63,.78,1.51,red);f.box(0,1.71,1.72,1.69,.08,1.57,white);
  for(const s of sides)f.box(s*.823,1.42,1.7,.043,.39,1.27,glass);
  f.box(0,1.41,2.498,1.40,.40,.034,glass);
  f.box(0,1.84,.35,1.12,.13,.23,blue);
}
function ambulance(f){
  wheelbase(f,2.04,.36,-1.71,1.74);
  f.box(0,.77,0,1.92,.56,5.52,red);
  f.box(0,1.64,.65,1.93,1.71,4.26,red);
  f.box(0,2.50,.60,1.82,.19,4.28,red);
  f.box(0,1.02,-2.28,1.83,.27,1.04,red);
  f.box(0,2.28,-1.14,1.77,.12,.79,red);
  for(const s of sides)f.rod([s*.89,1.20,-2.40],[s*.84,2.27,-1.52],.049,red);
  panel(f,[[-.86,1.22,-2.38],[.86,1.22,-2.38],[.81,2.23,-1.51],[-.81,2.23,-1.51]],glass);
  for(const s of sides){
    panel(f,[[s*.966,1.28,-2.13],[s*.966,1.29,-.78],[s*.929,2.23,-.78],[s*.929,2.23,-1.48]],glass);
    panel(f,[[s*.98,.75,-.54],[s*.98,.75,1.1],[s*.98,2.10,1.69],[s*.98,2.10,.09]],white);
    f.box(s*.44,1.61,2.792,.81,1.53,.045,red);f.box(s*.44,1.83,2.824,.69,.68,.03,glass);
    f.box(s*.72,1.06,-2.73,.32,.17,.08,light);
  }
  f.box(0,2.63,-1.19,1.37,.14,.25,blue);f.box(0,.68,-2.80,1.84,.20,.13,metal);
}
function fireEngine(f,r){
  const ladder=r.id==="ladder",l=ladder?8.54:7.06,rear=l*.265,cabZ=-l*.308,rad=ladder?.465:.47;
  wheelbase(f,2.46,rad,-l*.30,rear);f.box(0,.76,0,2.32,.45,l*.92,red);
  const cabLength=l*(ladder?.229:.366);
  f.box(0,1.62,cabZ,2.34,1.70,cabLength,red);f.box(0,2.50,cabZ,2.36,.086,cabLength,white);
  f.box(0,1.98,cabZ-cabLength*.504,2.13,.72,.071,glass);f.box(0,.96,cabZ-cabLength*.518,2.29,.26,.12,white);
  for(const s of sides){
    f.box(s*1.177,1.96,cabZ-cabLength*.19,.047,.64,cabLength*.41,glass);
    if(!ladder)f.box(s*1.177,1.96,cabZ+cabLength*.28,.047,.56,cabLength*.30,glass);
    f.box(s*.86,1.10,cabZ-cabLength*.524,.37,.13,.08,light);
    f.box(s*.91,2.56,cabZ-.34,.18,.13,.23,blue);
  }
  const bodyZ=l*.145,bodyLength=l*.63,bh=ladder?.91:1.44;
  f.box(0,1+bh*.5,bodyZ,2.37,bh,bodyLength,red);
  for(const s of sides)for(let j=0;j<3;j++){
    const z=bodyZ+bodyLength*(j-1)/3;
    f.box(s*1.20,1.11+bh*.47,z,.037,bh*.84,bodyLength*.29,metal);
    for(let i=0;i<6;i++)f.box(s*1.224,1.13+bh*.11+i*bh*.116,z,.018,.019,bodyLength*.286,0x9a9d98);
  }
  if(!ladder)return;
  f.rod([0,1.76,l*.30],[0,2.21,l*.30],.54,metal);
  const start=-l*.435,end=l*.351;
  for(const s of sides){
    for(const y of [2.60,3.00])f.rod([s*.36,y,start],[s*.36,y,end],.047,light);
    for(let j=0;j<13;j++){
      const z=start+(end-start)*j/13,n=start+(end-start)*(j+1)/13;
      f.rod([s*.36,j%2?2.60:3.00,z],[s*.36,j%2?3.00:2.60,n],.023,metal);
      if(s===1)f.rod([-.34,2.62,z],[.34,2.62,z],.026,light);
    }
    seam(f,[[s*.48,2.65,start-.34],[s*.48,3.23,start-.34],[s*.48,3.23,start+.26],[s*.48,2.65,start+.26]],.03,light);
  }
  f.box(0,2.64,start,.99,.10,.66,metal);
  for(const y of [2.93,3.22])f.rod([-.48,y,start-.34],[.48,y,start-.34],.03,light);
}
export const bombersVehicles={pickup:rescuePickup,ambulance,fire:fireEngine,ladder:fireEngine};
