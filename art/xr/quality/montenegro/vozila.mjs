import {chassis,cab,lamps,fireTruck} from "../bundeswehr/land.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {wheeled as engineer} from "../bosnien-herzegowina/land.mjs";
import {vehicle as van} from "../liechtenstein/fahrzeuge.mjs";

const sides=[-1,1],green=0x59604b,shadow=0x404a3e;
function jltv(f,{id,size:[w,l]}){
  const short=id==="spear",rear=short?.22:1.26;
  chassis(f,w,l,.56,[-.315,.311]);
  f.slab([[-.89,-2.81],[.89,-2.81],[1.07,-1.53],[.94,-1.05],[-.94,-1.05],[-1.07,-1.53]],1.25,.27,green);
  cab(f,1.96,-1.62,rear,1.04,2.45,.46,green);
  f.box(0,1.16,-2.83,1.73,.48,.14,green);lamps(f,w*.92,1.23,-2.915);
  for(let j=-3;j<=3;j++)f.box(j*.119,1.18,-2.91,.068,.24,.025,"frame");
  f.box(0,.86,-2.88,2.23,.19,.23,shadow);
  for(const s of sides){
    for(const z of [-1.98,1.94]){
      const pts=[[-.82,1.01],[-.61,1.43],[-.40,1.51],[.44,1.51],[.68,1.35],[.77,1.08]];
      for(let j=1;j<pts.length;j++){
        const [za,ya]=pts[j-1],[zb,yb]=pts[j];
        panel(f,[[s*1.23,ya,z+za],[s*.89,ya+.08,z+za],[s*.89,yb+.08,z+zb],[s*1.23,yb,z+zb]],green);
      }
    }
    if(!short){
      f.box(s*1.02,1.82,.03,.079,.90,.13,green);
      seam(f,[[s*1.014,1.57,.05],[s*1.014,1.11,.05],[s*1.014,1.07,.92]],.017,shadow);
      f.box(s*1.04,1.49,-.11,.045,.045,.19,shadow);
    }
    f.box(s*1.07,.90,-.03,.32,.10,short?1.24:2.17,"metal");
  }
  const end=2.85;
  f.box(0,1.22,(end+rear)/2,2.0,.21,end-rear,shadow);
  for(const s of sides)f.box(s*.96,1.51,(end+rear)/2,.10,.6,end-rear,green);
  f.box(0,1.50,end,1.98,.57,.10,green);
  if(short){
    f.box(0,1.70,1.48,1.49,.64,1.88,shadow);f.box(0,2.02,1.48,1.56,.11,1.95,green);
    for(const z of [.90,1.46,2.02])f.box(0,2.085,z,1.39,.04,.05,"metal");
  }else f.box(0,2.46,-.18,1.65,.10,1.96,green);
}
function truck(f,{id,size:[w,l]}){
  chassis(f,w,l,.56,[-.33,.18,.34]);const nose=-l*.47;
  cab(f,w*.91,nose,nose+1.9,1.11,3.11,.22,green);
  // Recessed grille across the raked lower cab face, under the windscreen.
  const grilleY=1.56,face=nose+.22*(grilleY-1.11)/2.0;
  f.box(0,grilleY,face-.05,w*.61,.52,.066,shadow,.105);
  for(let j=0;j<5;j++)f.box(0,grilleY-.19+j*.094,face-.095+(j-2)*.01,w*.55,.028,.04,"metal",.105);
  for(const s of sides)f.box(s*w*.44,1.98,nose+1.59,.055,.07,.23,shadow);
  lamps(f,w,1.02,nose-.035);f.box(0,.81,nose-.04,w*.96,.21,.20,shadow);

  const front=nose+2.11,end=l*.47,mid=(front+end)/2,d=end-front;
  f.box(0,1.22,mid,w*.92,.22,d,shadow);
  if(id==="cisterna"){
    f.hull([[front,.79,2.04,.65],[front+.28,1.13,2.04,.89],[end-.28,1.13,2.04,.89],[end,.79,2.04,.65]],green,20);
    f.box(0,2.99,mid,.63,.085,d*.82,"metal");
    for(const z of [front+.93,mid,end-.91])f.rod([0,2.98,z],[0,3.08,z],.30,shadow);
    for(const x of [-.23,.23])f.rod([x,.9,end+.05],[x,2.98,end+.05],.035,"metal");
    for(let j=0;j<8;j++)f.box(0,1+j*.26,end+.07,.49,.045,.045,"metal");
  }else if(id==="kontejner"){
    f.box(0,2.41,mid+.16,2.27,2.02,d-.54,0x697665);
    for(const s of sides)for(let j=0;j<21;j++)f.box(s*1.15,2.42,front+.47+j*(d-.68)/20,.05,1.90,.07,green);
    for(const x of [-.53,.53]){f.box(x,2.42,end-.07,1.03,1.91,.075,green);f.box(x,2.42,end-.02,.055,1.67,.06,"metal");}
    f.rod([0,1.34,front-.14],[0,2.61,front+.03],.16,shadow);
  }else{
    for(const s of sides){
      f.box(s*1.15,1.76,mid+.38,.096,.77,d-.76,green);
      for(let j=0;j<5;j++)f.box(s*1.21,1.76,front+.87+j*(d-.98)/4,.04,.76,.09,shadow);
    }
    f.box(0,1.76,end,2.32,.77,.085,green);
    f.rod([-.81,1.30,front+.31],[-.81,2.62,front+.31],.22,shadow);
    seam(f,[[-.81,2.58,front+.31],[-.30,3.18,front+.31],[.97,2.85,front+.31],[.15,2.48,front+.31]],.165,green);
    f.rod([.15,2.46,front+.31],[.15,2.21,front+.31],.061,"metal");
  }
}
export function wheeled(f,row){
  if(row.id==="jltv"||row.id==="spear")return jltv(f,row);
  if(row.id==="kipper"||row.id==="utovar")return engineer(f,{...row,id:row.id==="utovar"?"lader":"kipper"});
  if(row.id==="vmc"){
    van(f,{...row,id:"sanbus"});
    for(const s of sides)f.cross(s*row.size[0]*.507,1.86,.94,.41);
    return;
  }
  if(row.id==="vatrogasci")return fireTruck(f,{...row,id:"tlf"});
  truck(f,row);
}
