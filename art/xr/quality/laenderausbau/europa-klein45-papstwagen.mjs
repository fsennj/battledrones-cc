import {sides,ring} from "./europa-klein45-form.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
const black=0x292d30, leather=0x353638, gilding=0xb69751, burgundy=0x603c32, gold=0xac873f;

function coachWheel(f,x,z,r){
  ring(f,x,r,z,r*.945,.041,black,"x");
  ring(f,x,r,z,r*.906,.024,gilding,"x");
  for(let i=0;i<14;i++){
    const a=i*Math.PI/7;
    f.rod([x,r,z],[x,r+Math.cos(a)*r*.91,z+Math.sin(a)*r*.91],.017,burgundy);
  }
  f.rod([x-.068,r,z],[x+.068,r,z],.077,burgundy);
}
export function landau(f){
  for(const [z,r] of [[-1.12,.51],[1.13,.635]]){
    f.rod([-.78,r,z],[.78,r,z],.060,black);
    for(const s of sides)coachWheel(f,s*.775,z,r);
  }
  for(const s of sides){
    const x=s*.505;
    f.rod([x,.62,-1.52],[x,.76,1.44],.05,burgundy);
    // Curved leaf springs and the hanging central step stay separate from the body.
    for(const z of [-1.10,1.12]){
      f.rod([x,.73,z-.45],[x,.56,z],.031,gilding);
      f.rod([x,.56,z],[x,.73,z+.45],.031,gilding);
    }
    f.box(s*.65,.49,.29,.28,.054,.44,black);
    f.rod([s*.55,.90,.42],[s*.65,.50,.43],.024,black);
  }
  f.hull([[-.55,.44,.96,.18],[-.39,.613,1.014,.245],[.07,.641,.964,.299],[.65,.64,.95,.31],[1.32,.596,1.02,.25],[1.58,.51,1.08,.17]],black,12);
  // Closed exhibition position of the folding leather roof. The central door glass stays exposed.
  const belts=[[1.16,.626,-.57,1.56],[1.59,.650,-.59,1.57],[1.94,.617,-.52,1.50],[2.015,.532,-.42,1.41]];
  for(let i=1;i<belts.length;i++){
    const [y0,w0,f0,r0]=belts[i-1],[y,w,front,rear]=belts[i];
    for(const s of sides)panel(f,[[s*w0,y0,f0],[s*w0,y0,r0],[s*w,y,rear],[s*w,y,front]],leather);
    for(const pair of [[f0,front],[r0,rear]])panel(f,[[-w0,y0,pair[0]],[w0,y0,pair[0]],[w,y,pair[1]],[-w,y,pair[1]]],leather);
  }
  f.box(0,2.011,.492,1.078,.049,1.847,black);
  for(const s of sides){
    f.box(s*.650,1.64,.402,.045,.645,.575,gilding);
    f.box(s*.674,1.653,.402,.014,.555,.500,0x77756b);
    f.box(s*.637,1.19,.397,.043,.035,.608,gilding);
    f.egg(s*.641,1.01,.399,.044,.109,.092,gilding);
    for(const [a,b] of [[-.53,.08],[1.51,.724]])f.rod([s*.653,1.23,a],[s*.618,1.924,b],.023,black);
    // Pair of squared carriage lamps by the raised coachman's box.
    f.rod([s*.54,1.18,-.72],[s*.715,1.60,-.72],.027,gilding);
    f.box(s*.709,1.69,-.72,.153,.190,.130,0xc8bb96);
    for(const t of sides)f.box(s*.709,1.69+t*.109,-.72,.177,.039,.157,gilding);
  }
  f.box(0,1.16,-.996,1.185,.41,.644,black);
  f.egg(0,1.437,-.914,1.208,.161,.531,black);
  f.box(0,1.540,-.654,1.135,.313,.10,leather,-.15);
  f.box(0,.97,-1.49,1.191,.09,.55,black,-.32);
  f.box(0,.69,-1.75,1.46,.10,.116,burgundy);
}
export function salone(f){
  const blue=0x37444d, velvet=0xd7c7a1;
  for(const z of [-3.28,3.15]){
    f.rod([-.92,.5,z],[.92,.5,z],.072,black);
    for(const s of sides)f.wheel(s*.80,.48,z,.48,.137);
  }
  f.box(0,.935,0,2.47,.239,10.53,black);
  f.box(0,1.904,.19,2.49,1.81,8.58,blue);
  f.box(0,3.15,.19,2.48,.95,8.58,blue);
  f.box(0,3.655,.19,2.67,.151,8.91,gold);
  f.hull([[-4.25,1.21,3.69,.07],[-4.04,1.26,3.71,.113],[4.42,1.26,3.71,.113],[4.58,1.17,3.69,.067]],black,12);
  for(const s of sides){
    for(const y of [1.10,2.014,2.13])f.box(s*1.252,y,.17,.044,.044,8.47,gold);
    for(const z of [-2.64,.16,2.96]){
      f.box(s*1.26,2.77,z,.035,.968,2.27,gold);
      f.box(s*1.285,2.74,z,.034,.828,2.09,0x4e5b5e);
      for(let j=0;j<14;j++){
        const dz=(j-6.5)*.149,top=3.151+.102*(1-dz*dz);
        const bottom=2.58+.053*Math.cos(j*1.81)-.16*dz*dz;
        f.box(s*1.309,(top+bottom)/2,z+dz,.029,top-bottom,.152,j%3===0?0xc3b591:velvet);
      }
      for(let j=0;j<10;j++){
        const a=(j+.5)*Math.PI/10;
        f.box(s*1.321,3.15+.118*Math.sin(a),z+1.084*Math.cos(a),.042,.064,.347,gold);
      }
      f.egg(s*1.266,1.566,z,.059,.241,.195,gold);
      for(const t of sides)f.box(s*1.276,2.35,z+t*1.22,.072,2.34,.063,gold);
    }
    for(const z of [-4.92,4.93]){
      for(const offset of [-.42,0,.42])f.rod([s*1.201,1.13,z+offset],[s*1.201,1.97,z+offset],.027,black);
      f.box(s*1.201,1.97,z,.057,.068,.90,gold);
    }
  }
  for(const z of [-3.85,.10,4.19]){
    for(const s of sides){
      f.rod([s*1.16,3.65,z-.3],[s*1.16,3.882,z],.044,gold);
      f.rod([s*1.16,3.882,z],[s*1.16,3.65,z+.3],.044,gold);
    }
  }
  for(const z of [-4.92,4.93])f.box(0,1.09,z,2.51,.106,1.05,black);
  for(const z of [-4.14,4.51])f.box(0,2.05,z,.80,1.91,.086,0x9a753f);
}

