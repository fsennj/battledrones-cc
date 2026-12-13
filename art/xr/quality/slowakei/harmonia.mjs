import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {ring} from "../laenderausbau/europa-klein45-form.mjs";

const white=0xe7e8de, teal=0x395d5d, deck=0x968c7b, alloy=0x919c9c, orange=0xdb662f;

// Each station gives the longitudinal position and half-beam. Matching stations
// at different heights make the rake of the wraparound glazing explicit.
function outline(stations){
  return [...stations.map(([z,x])=>[x,z]),...stations.slice().reverse().map(([z,x])=>[-x,z])];
}
function belt(f, lower, upper, bottom, top, colour){
  const a=outline(lower), b=outline(upper);
  for(let i=0;i<a.length;i++){
    const j=(i+1)%a.length;
    panel(f,[[a[i][0],bottom,a[i][1]],[a[j][0],bottom,a[j][1]],
      [b[j][0],top,b[j][1]],[b[i][0],top,b[i][1]]],colour);
  }
}
function rails(f,points,height){
  for(let i=0;i<points.length;i++){
    const [x,y,z]=points[i];
    f.rod([x,y,z],[x,y+height,z],.045,alloy);
    if(i)for(const h of [height*.46,height]){
      const [px,py,pz]=points[i-1];
      f.rod([px,py+h,pz],[x,y+h,z],.045,white);
    }
  }
}
export function harmonia(f){
  const hull=[[-20.95,.48],[-20.2,2.16],[-18.15,3.58],[-13,4.35],[-8,4.5],[15,4.5],[19.1,4.17],[20.95,3.68]];
  const keel=hull.map(([z,x])=>[z*.963,x*.74]);
  const stripe=hull.map(([z,x])=>[z*.988,x*.955]);
  belt(f,keel,stripe,0,.91,0x6b7070);
  belt(f,stripe,stripe,.91,1.03,orange);
  belt(f,stripe,hull,1.03,2.16,white);
  f.slab(outline(keel),0,.08,0x666c6d);
  f.slab(outline(hull),2.15,.09,deck);

  const saloon=[[-17.45,1.78],[-16.72,2.87],[-14.63,3.58],[-9.42,3.92],[14.92,3.92],[17.63,3.42],[18.68,2.64]];
  const soffit=[[-15.92,1.75],[-15.33,2.80],[-13.31,3.60],[-9.20,3.99],[14.91,3.99],[17.42,3.47],[18.17,2.77]];
  belt(f,saloon,saloon,2.19,2.62,white);
  belt(f,saloon,soffit,2.62,4.57,teal);
  f.rod([0,2.62,-17.48],[0,4.57,-15.96],.078,white);
  // Glazing follows the sloping nose. The lateral salon panes are near vertical.
  for(const s of [-1,1]){
    for(let i=0;i<saloon.length;i++){
      f.rod([s*saloon[i][1],2.62,saloon[i][0]],[s*soffit[i][1],4.57,soffit[i][0]],i<3?.095:.069,white);
    }
    for(let i=0;i<12;i++)f.rod([s*3.93,2.62,-8.3+i*2.05],[s*4.0,4.57,-8.3+i*2.05],.05,alloy);
    rails(f,hull.map(([z,x])=>[s*x,2.22,z]),.85);
  }
  const promenade=[[-16.86,2.15],[-16.07,3.28],[-13.11,4.10],[-8.3,4.30],[16.4,4.30],[18.05,3.95],[18.76,3.04]];
  f.slab(outline(promenade),4.56,.34,white);
  const bridge=[[-15.62,1.7],[-14.93,2.88],[-13.16,3.50],[-10.50,3.74],[-5.70,3.74],[-4.34,3.15]];
  belt(f,bridge,bridge,4.90,5.66,white);
  belt(f,bridge,bridge,5.66,7.04,teal);
  const crown=bridge.map(([z,x])=>[z< -9?z-.39:z+.42,x+.21]);
  f.slab(outline(crown),7.04,.26,white);
  for(const s of [-1,1]){
    for(const [z,x] of bridge)f.rod([s*x,5.67,z],[s*x,7.05,z],.061,alloy);
    for(const z of [-9.1,-7.45])f.box(s*3.75,6.36,z,.095,1.4,.10,alloy);
    rails(f,crown.map(([z,x])=>[s*x,7.28,z]),.70);
    rails(f,[-4.2,-1.5,1.2,3.9,6.6,9.3,12,14.7,16.8].map(z=>[s*4.15,4.89,z]),.95);
    for(const z of [-8.6,9.4])ring(f,s*(z<0?3.79:4.18),5.33,z,.265,.083,orange,"x");
    for(const z of [-3.95,17.1])f.rod([s*3.87,4.92,z],[s*3.83,7.00,z+.68],.18,white);
    f.rod([s*3.84,7.00,-4.10],[s*3.84,7.00,17.78],.080,white);
  }
  // Individual fabric shades sag between the side cables. Leave gaps over the tables.
  for(let i=0;i<7;i++){
    const z=-3.75+i*3.04;
    for(const s of [-1,1])panel(f,[[s*3.82,7.0,z],[0,6.74,z+.14],[0,6.74,z+1.99],[s*3.82,7.0,z+1.83]],0xd0c8b7);
    for(const s of [-1,1]){
      f.box(s*1.97,5.65,z+.63,1.12,.10,.79,0xb6a083);
      f.rod([s*1.97,4.90,z+.63],[s*1.97,5.6,z+.63],.07,alloy);
      for(const dz of [-.69,.69])f.box(s*1.97,5.29,z+.63+dz,.89,.13,.36,0x987453);
    }
  }
  f.rod([0,7.29,-11.2],[0,9.51,-11.2],.085,alloy,.060);
  f.rod([-.51,9.32,-11.20],[.51,9.32,-11.20],.064,alloy);
}
