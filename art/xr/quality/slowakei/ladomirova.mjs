import {CylinderGeometry} from "three";
import {panel} from "../bundesheer/modelloberflaechen.mjs";

const shingles=0x595854, lightShingles=0x847567, timber=0xb0835d, frames=0x71372e;
const sides=[-1,1];
function squareTier(f,z,bottom,top,baseWidth,baseLength,topWidth,topLength,colour){
  const corners=(y,w,l)=>[[-w/2,y,z-l/2],[w/2,y,z-l/2],[w/2,y,z+l/2],[-w/2,y,z+l/2]];
  const a=corners(bottom,baseWidth,baseLength), b=corners(top,topWidth,topLength);
  for(let i=0;i<4;i++)panel(f,[a[i],a[(i+1)%4],b[(i+1)%4],b[i]],colour);
  panel(f,b,colour);
}
function cladRoom(f,z,w,l,h){
  f.box(0,.15,z,w+.13,.3,l+.13,0x999087);
  f.box(0,.30+h/2,z,w,h,l,timber);
  // Narrow battens cast shadows between the vertical planks.
  for(const s of sides){
    for(let j=0;j<Math.floor(l/.30);j++)f.box(s*(w/2+.012),.30+h/2,z-l/2+.17+j*.30,.056,h,.043,0x967155);
    for(let j=0;j<Math.floor(w/.30);j++)f.box(-w/2+.17+j*.30,.30+h/2,z+s*(l/2+.012),.045,h,.056,0x967155);
  }
}
function finial(f,z,start,size){
  const profile=[[0,.53],[.18,.63],[.48,1.0],[.78,1.03],[1.04,.90],[1.27,.55],
    [1.56,.43],[1.88,.40],[1.99,.58],[2.18,.62],[2.42,.37],[2.60,.23],[2.75,.33],[2.88,.23],[3.04,.07]];
  for(let i=1;i<profile.length;i++){
    const [y0,r0]=profile[i-1],[y1,r1]=profile[i];
    f.part(new CylinderGeometry(r1*size,r0*size,(y1-y0)*size,8),
      i===3||i===9?lightShingles:shingles,0,start+(y1+y0)*size/2,z);
  }
  const y=start+3.04*size;
  f.rod([0,y,z],[0,y+size*.75,z],.035,0x535457);
  f.box(0,y+size*.50,z,size*.42,.055,.065,0x535457);
}
export function ladomirova(f){
  const vestibule=-5.74,nave=.18,chancel=6.53;
  cladRoom(f,vestibule,5.55,6.1,2.83);
  cladRoom(f,nave,7.82,7.55,4.88);
  cladRoom(f,chancel,5.61,5.59,3.78);
  // The west entrance tower is square and flares towards the foot.
  squareTier(f,vestibule,3.05,4.30,6.05,6.57,4.03,4.23,lightShingles);
  squareTier(f,vestibule,4.29,9.0,4.02,4.22,2.98,3.17,shingles);
  f.box(0,9.83,vestibule,3.40,1.79,3.6,0x7c756c);
  for(const s of sides)for(let i=-4;i<=4;i++){
    f.box(s*1.71,9.80,vestibule+i*.35,.06,1.88+(i%2)*.08,.12,0x67625d);
    f.box(i*.35,9.80,vestibule+s*1.81,.11,1.88+(i%2)*.08,.06,0x67625d);
  }
  squareTier(f,vestibule,10.71,11.69,3.80,4.03,1.11,1.16,shingles);
  finial(f,vestibule,11.66,1.38);
  // Recessed vertical shingle courses separate the two roof stages.
  for(const [z,w,l,y,scale] of [[nave,8.46,8.13,5.16,1],[chancel,6.27,6.00,4.06,.77]]){
    squareTier(f,z,y,y+1.04*scale,w,l,w*.80,l*.81,lightShingles);
    squareTier(f,z,y+1.04*scale,y+1.57*scale,w*.80,l*.81,w*.80,l*.81,timber);
    squareTier(f,z,y+1.54*scale,y+3.17*scale,w*.86,l*.87,w*.31,l*.30,shingles);
    squareTier(f,z,y+3.16*scale,y+3.57*scale,w*.32,l*.32,w*.24,l*.24,timber);
    finial(f,z,y+3.55*scale,1.43*scale);
  }
  for(const s of sides)for(const [z,x,y,w,h] of [[nave,3.94,3.2,1.72,1.48],[chancel,2.84,2.44,.82,.9]]){
    f.box(s*x,y,z,.13,h+.22,w+.22,frames);
    f.box(s*(x+.079),y,z,.065,h,w,"glass");
    for(const dz of [-.24,.24])f.box(s*(x+.124),y,z+dz*w,.07,h,.067,frames);
    f.box(s*(x+.124),y,z,.07,.067,w,frames);
    f.box(s*(x+.09),y+h/2+.16,z,.33,.12,w+.39,shingles);
  }
  f.box(0,1.28,vestibule-3.08,1.46,2.13,.13,0x69503b);
  f.box(0,.185,vestibule-3.28,1.66,.37,.42,0x9a9388);
}
