import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {TorusGeometry} from "three";

const steel=0x738385,rail=0x526066,deck=0x606e70,side=[-1,1];
export function hull(f,w,l,h,barge=false){
  const slices=barge?[[-.50,.83,1],[-.40,1,1],[.37,1,1],[.50,.91,.91]]:[[-.50,.018,1.30],[-.39,.63,1.19],[-.23,.92,1.06],[0,1,1],[.33,.978,.93],[.49,.84,.91]];
  const rings=slices.map(([z,b,y])=>[[-w*.50*b,h*y,z*l],[w*.50*b,h*y,z*l],[w*.43*b,h*.37,z*l],[w*.27*b,.12,z*l],[-w*.27*b,.12,z*l],[-w*.43*b,h*.37,z*l]]);
  for(let j=1;j<rings.length;j++)for(let i=0;i<6;i++){
    const a=rings[j-1],b=rings[j],k=(i+1)%6;
    panel(f,[a[i],a[k],b[k],b[i]],i===0?deck:i===3?rail:steel);
  }
  panel(f,rings[0],steel);panel(f,rings.at(-1),steel);
  return rings;
}
export function rails(f,points,h,r){
  for(const [x,y,z] of points)f.rod([x,y,z],[x,y+h,z],r,rail);
  for(const t of [.51,1])seam(f,points.map(([x,y,z])=>[x,y+h*t,z]),r*.88,rail);
}
export function bridge(f,x,bottom,z,w,d,h){
  const near=z-d/2,far=z+d/2,lean=Math.min(.44,d*.11);
  const ring=(y,fw,front)=>[[-fw+x,y,front],[fw+x,y,front],[w*.5+x,y,far],[-w*.5+x,y,far]];
  const lo=ring(bottom,w*.46,near+lean),hi=ring(bottom+h,w*.48,near);
  for(let i=0;i<4;i++)panel(f,[lo[i],hi[i],hi[(i+1)%4],lo[(i+1)%4]],steel);
  f.box(x,bottom+h,z,w*1.05,.093,d*1.03,deck);
  const face=(u,t)=>[x+u*w*(.46+.02*t),bottom+h*t,near+lean*(1-t)-.016];
  for(let j=0;j<5;j++){
    const a=-.95+j*.386,b=a+.33;
    panel(f,[face(a,.37),face(b,.37),face(b,.82),face(a,.82)],"glass");
  }
  for(const s of side)for(let j=0;j<4;j++){
    const t=.105+j*.22,xx=x+s*w*(.481+.019*t);
    f.box(xx,bottom+h*.60,near+d*t,.070,h*.46,d*.17,"glass");
  }
}
export function mast(f,x,y,z,h){
  for(const s of side)f.rod([x+s*h*.105,y,z+.28],[x+s*.055,y+h*.84,z],h*.019,rail);
  f.rod([x,y,z-.39],[x,y+h,z],h*.022,rail);
  for(let j=1;j<=3;j++)f.box(x,y+j*h*.205,z,h*(.47-j*.075),.085,.115,rail);
  f.box(x,y+h*.73,z,h*.34,.12,.18,"white");f.egg(x,y+h+.08,z,.15,.18,.15,"red");
}
function patrol(f,{id,size:[w,l]}){
  const large=id==="omis",h=large?3.27:2.43,rings=hull(f,w,l,h);
  for(const s of side)rails(f,rings.map(r=>r[s<0?0:1]),.74,.047);
  const base=h*1.07;
  f.box(0,base+.56,.038*l,w*.72,1.33,l*.46,steel);
  bridge(f,0,base+1.18,-l*.032,w*(large?.77:.68),l*.242,large?1.96:1.54);
  mast(f,0,base+2.71,l*.063,large?5.14:4.17);
  for(const s of side){
    for(let j=0;j<6;j++)f.rod([s*w*.36,base+.63,-l*.148+j*l*.062],[s*w*.366,base+.63,-l*.148+j*l*.062],.15,"frame");
    const x=s*w*.46;
    // A sloping coast guard band follows the flare at the forward shoulder.
    if(large)for(let j=0;j<3;j++){
      const z=-l*.21+j*.36;
      panel(f,[[x,h*1.055,z],[x,h*1.055,z+.34],[s*w*.38,h*.48,z+.96],[s*w*.38,h*.48,z+.60]],["red","white",0x365378][j]);
    }
  }
  const bow=-l*.308;
  f.rod([0,h*1.13,bow],[0,h*1.13+.61,bow],large?.67:.60,steel,.48);
  f.rod([0,h*1.13+.45,bow],[0,h*1.13+.61,bow-1.91],.095,rail);
  f.egg(0,h+.48,l*.34,w*.34,.68,l*.13,rail);
  if(large)for(const s of side)f.box(s*w*.245,base+1.97,l*.15,.56,.85,1.03,rail);
}
function modrulj(f){
  const w=4.20,l=11.66,rings=hull(f,w*.89,l,1.06);
  for(const s of side){
    const tube=rings.map(r=>{const [x,y,z]=r[s<0?0:1];return [x,y-.24,z];});
    seam(f,tube,.24,steel);seam(f,tube.map(([x,y,z])=>[x+s*.20,y-.059,z]),.057,rail);
    rails(f,rings.slice(0,4).map(r=>r[s<0?0:1]),.55,.037);
    f.box(s*.98,1.09,4.08,.68,.21,.74,rail);
  }
  bridge(f,0,1.02,.34,2.46,4.43,1.32);mast(f,0,2.40,2.20,1.10);
  f.part(new TorusGeometry(.28,.066,6,20),"orange",-.88,1.43,4.31);
}
function pontoon(f){
  const w=14.05,l=30.84,h=1.50;hull(f,w,l,h,true);
  const x=3.88;
  f.box(x,h+1.04,6.29,4.12,2.08,8.89,steel);
  bridge(f,x,3.58,4.24,3.79,4.24,1.67);mast(f,x,5.32,4.44,2.53);
  for(const s of side){
    rails(f,Array.from({length:13},(_,j)=>[s*6.39,h,-11.39+2.06*j]),.77,.052);
    seam(f,[[s*4.39,h,-13.39],[s*4.39,3.32,-11.52],[s*4.39,h,-9.85]],.12,steel);
    f.rod([s*4.39,3.32,-11.52],[s*3.98,h+1.05,-15.31],.051,rail);
  }
  f.box(0,h+.43,-13.81,8.34,.21,3.37,deck,.22);
  for(let j=-4;j<=4;j++)f.box(j*.85,h+.54,-13.81,.053,.095,3.34,rail,.22);
}
export function vessel(f,row){
  if(row.id==="modrulj")return modrulj(f);
  if(row.id==="pontoon")return pontoon(f);
  patrol(f,row);
}
