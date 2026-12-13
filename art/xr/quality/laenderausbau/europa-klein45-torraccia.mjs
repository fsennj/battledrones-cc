import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {blades} from "../bundesheer/luftfahrt.mjs";
import {sides,metal,dark,glass} from "./europa-klein45-form.mjs";

const white=0xe1e2db, red=0xb62b32, stripe=0x333c42;

function sideStripe(f,stations,lower,upper,colour){
  // Stations lie on the same longitudinal sections used for the fuselage.
  for(const side of sides){
    const surface=([z,rx,cy,ry],t)=>[side*(rx*Math.sqrt(1-t*t)+.012),cy+ry*t,z];
    for(let j=1;j<stations.length;j++){
      const a=stations[j-1],b=stations[j];
      panel(f,[surface(a,lower),surface(b,lower),surface(b,upper),surface(a,upper)],colour);
    }
  }
}

function rudder(f,outline,colour){
  for(const side of sides){
    const face=outline.map(([z,y])=>[side*.049,y,z]);
    panel(f,face,colour);
  }
  for(let i=0;i<outline.length;i++){
    const [z,y]=outline[i],[b,v]=outline[(i+1)%outline.length];
    panel(f,[[-.049,y,z],[.049,y,z],[.049,v,b],[-.049,v,b]],colour);
  }
}

function gear(f,zNose,zMain,track,fairings){
  for(const [x,z,r] of [[0,zNose,.185],[-track,zMain,.235],[track,zMain,.235]]){
    f.rod([x*.33,.92,z-.20],[x,r,z],.049,white);
    f.wheel(x,r,z,r,.125);
    f.rod([x-.077,r,z],[x+.077,r,z],r*.43,metal);
    if(fairings){
      f.egg(x,r+.076,z+.04,.322,.282,.705,red);
      f.box(x,r+.025,z+.03,.274,.052,.478,white);
    }
  }
}

export function viper(f){
  const stations=[[-2.76,.20,.96,.21],[-2.57,.38,1.01,.32],[-1.88,.50,1.03,.39],[-1.10,.604,1.045,.419],[-.26,.624,1.05,.437],[.42,.559,1.07,.401],[1.12,.424,1.11,.308],[2.43,.173,1.19,.164],[2.98,.10,1.21,.117]];
  // The red underside sweeps upwards at the tail. Give each paint boundary
  // its own cross-section vertices so it follows the skin through every view.
  const outline=[1,.86,.58,.30,.105,-.02,-.23,-.52,-.8,-1];
  const vertex=([z,rx,cy,ry],j,side)=>{
    const original=outline[j],rise=Math.min(.64,Math.max(0,z-1.05)*.58);
    const t=original+rise*(original>-.02?(1-original)/1.02:(1+original)/.98);
    return [side*rx*Math.sqrt(Math.max(0,1-t*t)),cy+ry*t,z];
  };
  for(const side of sides)for(let i=1;i<stations.length;i++){
    for(let j=0;j<outline.length-1;j++){
      panel(f,[vertex(stations[i-1],j,side),vertex(stations[i],j,side),vertex(stations[i],j+1,side),vertex(stations[i-1],j+1,side)],j>=5?red:j===4?stripe:white);
    }
  }
  for(const end of [stations[0],stations.at(-1)]){
    for(let j=0;j<outline.length-1;j++){
      const points=[vertex(end,j,-1)];
      if(j>0)points.push(vertex(end,j,1));
      points.push(vertex(end,j+1,1));
      if(j+1<outline.length-1)points.push(vertex(end,j+1,-1));
      panel(f,points,j>=5?red:j===4?stripe:white);
    }
  }
  f.hull([[-1.90,.13,1.32,.032],[-1.65,.427,1.414,.115],[-1.26,.551,1.49,.23],[-.76,.592,1.526,.292],[-.33,.568,1.52,.268],[.06,.513,1.48,.228],[.46,.398,1.39,.132],[.68,.185,1.35,.047]],glass,18);
  for(const s of sides){
    f.rod([s*.579,1.336,-.62],[s*.446,1.768,-.27],.046,white);
    f.rod([s*.446,1.768,-.27],[s*.235,1.812,-.258],.051,white);
    f.rod([s*.235,1.812,-.258],[0,1.831,-.257],.047,white);
    f.slab([[s*.34,-.66],[s*3.94,-.37],[s*4.14,-.22],[s*4.12,.12],[s*3.92,.34],[s*.40,.88]],.806,.092,white);
    f.slab([[s*1.02,.5],[s*3.73,.15],[s*3.72,.32],[s*1.05,.72]],.902,.012,0xbfc4be);
    panel(f,[[s*4.05,.88,-.25],[s*4.18,1.05,-.13],[s*4.17,1.04,.17],[s*4.06,.88,.25]],white);
    f.slab([[0,2.25],[s*1.30,2.49],[s*1.40,2.72],[s*1.36,2.91],[0,2.93]],1.26,.067,red);
  }
  rudder(f,[[1.40,1.24],[2.07,1.39],[2.65,2.14],[3.24,2.18],[3.025,1.16]],red);
  gear(f,-2.10,.12,.94,true);
  blades(f,0,1.032,-2.87,.831,3,"prop",dark);
  f.egg(0,1.032,-2.91,.341,.335,.35,white);
}

export function cessna152(f){
  const stations=[[-2.87,.265,1.18,.25],[-2.67,.424,1.21,.32],[-2.13,.491,1.22,.355],[-1.51,.528,1.23,.38],[-.49,.543,1.245,.38],[.32,.512,1.25,.36],[1.15,.375,1.31,.29],[2.79,.13,1.44,.14],[3.42,.074,1.48,.089]];
  f.hull(stations,white,16);sideStripe(f,stations,-.12,.62,red);
  f.hull([[-2.79,.304,1.385,.091],[-2.56,.415,1.437,.106],[-1.75,.473,1.487,.108],[-1.44,.492,1.50,.094]],red,14);
  for(const s of sides){
    panel(f,[[0,1.55,-1.62],[s*.485,1.53,-1.52],[s*.451,2.12,-1.03],[0,2.16,-1.05]],glass);
    panel(f,[[s*.505,1.53,-1.48],[s*.518,1.53,-.22],[s*.47,2.117,-.19],[s*.46,2.117,-1.025]],glass);
    panel(f,[[s*.508,1.54,-.14],[s*.436,1.52,.64],[s*.426,1.83,.48],[s*.473,2.027,-.137]],glass);
    f.rod([s*.51,1.49,-1.54],[s*.457,2.141,-1.02],.043,red);
    f.rod([s*.516,1.53,-.184],[s*.467,2.111,-.177],.037,red);
    f.slab([[s*.18,-1.15],[s*2.97,-1.15],[s*4.93,-.95],[s*5.075,-.81],[s*5.06,.012],[s*4.88,.14],[s*.16,.314]],2.12,.113,white);
    f.rod([s*.461,1.05,-.72],[s*3.25,2.14,-.52],.052,white);
    f.slab([[0,2.34],[s*1.48,2.61],[s*1.55,2.76],[s*1.52,3.10],[0,3.13]],1.48,.085,white);
  }
  rudder(f,[[1.85,1.48],[2.55,1.70],[3.043,2.53],[3.482,2.55],[3.45,1.43]],white);
  rudder(f,[[3.01,2.46],[3.086,2.578],[3.49,2.594],[3.482,2.476]],red);
  gear(f,-2.17,-.08,.88,false);
  blades(f,0,1.21,-2.92,.803,2,"prop",0x919c9b);
  f.egg(0,1.21,-3.025,.333,.32,.41,red);
}

