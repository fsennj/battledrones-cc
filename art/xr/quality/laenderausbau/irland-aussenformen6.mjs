import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

// Fractions refer to each catalogue entry's existing visual envelope, with the nose at -Z.
export function modelSpace(f,[w,l,h]){
  const point=([x,y,z])=>[x*w,y*h,z*l];
  return {
    point,
    face:(pts,c)=>panel(f,pts.map(point),c),
    line:(pts,r,c)=>seam(f,pts.map(point),r,c),
    box:(x,y,z,dx,dy,dz,c,...r)=>f.box(x*w,y*h,z*l,dx*w,dy*h,dz*l,c,...r),
    oval:(x,y,z,dx,dy,dz,c)=>f.egg(x*w,y*h,z*l,dx*w,dy*h,dz*l,c),
    wheel:(x,y,z,r,b)=>f.wheel(x*w,y*h,z*l,r,b)
  };
}
export const sides=[-1,1];
