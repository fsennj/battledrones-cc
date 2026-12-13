import {panel} from "../bundesheer/modelloberflaechen.mjs";
const stone=0xb8a995,trim=0xd7cbb6,face=0xae9f8b,side=[-1,1];
function span(f,start,end,topStart,topEnd,spring){
  const centre=(end+start)/2,w=7.2,r=(end-start)/2-.95,deck=z=>topStart+(z-start)/(end-start)*(topEnd-topStart);
  const rise=Math.min(r*1.05,deck(centre)-spring-.77);
  for(let k=0;k<15;k++){
    const a=k*Math.PI/15,b=(k+1)*Math.PI/15;
    const zi=centre+r*Math.cos(a),zj=centre+r*Math.cos(b),yi=spring+rise*Math.sin(a),yj=spring+rise*Math.sin(b);
    for(const s of side){
      const x=s*w/2;
      panel(f,[[x,yi,zi],[x,yj,zj],[x,deck(zj),zj],[x,deck(zi),zi]],stone);
      panel(f,[[x+s*.025,yi,zi],[x+s*.025,yj,zj],[x+s*.025,yj+.37,zj],[x+s*.025,yi+.37,zi]],k%2?trim:face);
    }
    panel(f,[[-w/2,yi,zi],[w/2,yi,zi],[w/2,yj,zj],[-w/2,yj,zj]],face);
  }
  for(const z of [start+.475,end-.475])f.box(0,deck(z)/2,z,w,deck(z),.95,stone);
  const grade=Math.atan2(topEnd-topStart,end-start),centreHeight=(topStart+topEnd)/2;
  f.box(0,centreHeight,centre,w,.18,Math.hypot(end-start,topEnd-topStart),trim,-grade);
  for(const s of side)f.box(s*3.3,centreHeight+.50,centre,.60,.97,Math.hypot(end-start,topEnd-topStart),trim,-grade);
}
export function drinaBridge(f){
  const widths=[13.1,14.4,15.9,16.6,16.8,16.9,16.9,17.0,16.9,16.8,18.2];
  let z=-89.75;for(let j=0;j<widths.length;j++){
    const next=z+widths[j];span(f,z,next,10.7,10.7,1.02);
    if(j>0){f.slab([[-3.6,z-.87],[-5.93,z],[-3.6,z+.87]],0,5.86,stone);f.slab([[3.6,z+.87],[5.26,z],[3.6,z-.87]],0,5.14,stone);}
    z=next;
  }
  const mark=f.parts.length;
  for(let j=0;j<4;j++)span(f,j*9.27,(j+1)*9.27,10.70-j*1.27,9.43-j*1.27,.65);
  for(const p of f.parts.slice(mark))p.rotateY(Math.PI/2).translate(3.59,0,86.16);
  for(const s of side){f.box(s*4.71,8.57,.17,2.65,4.39,7.52,stone);f.box(s*4.83,10.78,.17,2.83,.35,7.69,trim);}
  f.box(5.33,11.46,.17,.75,1.06,5.08,stone);f.box(-5.73,12.07,.17,.46,2.36,4.62,trim);
  for(const z of [-2.23,2.56])f.box(-5.72,12.26,z,.68,3.05,.61,stone);
  f.box(-5.73,13.40,.16,.56,.28,5.07,trim);
}

