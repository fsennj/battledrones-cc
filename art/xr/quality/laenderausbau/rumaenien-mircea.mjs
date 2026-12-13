import {panel} from "../bundesheer/modelloberflaechen.mjs";

const white = 0xe9e5d8, deck = 0xa4875d, spar = 0xb78e4b, rope = 0x4a4641, sail = 0xded9c6;
const sides = [-1, 1];

// Stations run from the clipper bow to the rounded stern. Model baseline is the waterline.
function topsides(f) {
  const stations = [[-32.98, .04, 6.1], [-29.3, 2.6, 5.79], [-22, 4.9, 5.36],
    [-13.2, 5.81, 4.26], [-6, 6, 3.0], [10.2, 6, 2.95], [21.7, 5.68, 3.35],
    [28.7, 5.49, 5.14], [35.8, 4.49, 5.38], [39.7, 2.0, 5.40], [40.68, .13, 5.31]];
  for (let i = 1; i < stations.length; i++) {
    const a = stations[i - 1], b = stations[i];
    for (const side of sides) {
      const point = ([z, w, h], t) => [side * w * (.85 + .15 * t), h * t, z];
      for (const [bottom, top, ink] of [[0,.085,0x464d4b],[.085,.82,white],[.82,.87,0x596362],[.87,1,white]]) {
        panel(f, [point(a,bottom),point(b,bottom),point(b,top),point(a,top)],ink);
      }
      const start = point(a,1), end = point(b,1);
      f.rod(start,end,.11,spar);
      for (let n = 0; n < Math.ceil((b[0]-a[0])/2.65); n++) {
        const t = (n+.5)/Math.ceil((b[0]-a[0])/2.65), z = a[0]+t*(b[0]-a[0]);
        const w = a[1]+t*(b[1]-a[1]), h = a[2]+t*(b[2]-a[2]);
        if (w > 2.8) f.rod([side*w*.931,h*.54,z],[side*w*.943,h*.54,z],.165,0x364345);
        f.rod([side*w,h,z],[side*w,h+.70,z],.052,white);
      }
      f.rod([start[0],start[1]+.70,start[2]],[end[0],end[1]+.70,end[2]],.053,spar);
    }
    panel(f,[[-a[1],a[2],a[0]],[a[1],a[2],a[0]],[b[1],b[2],b[0]],[-b[1],b[2],b[0]]],deck);
    panel(f,[[-a[1]*.85,0,a[0]],[-b[1]*.85,0,b[0]],[b[1]*.85,0,b[0]],[a[1]*.85,0,a[0]]],0x464d4b);
  }
}

function shrouds(f, z, foot, head) {
  for (const side of sides) {
    const bottom = dz => [side*5.51,foot,z+dz], top = [side*.89,head,z+.46];
    for (const dz of [-1.55,-.10,1.35,2.80,4.25]) f.rod(bottom(dz),top,.061,rope);
    for (let i = 1; i <= 15; i++) {
      const t = i/17, at = dz => bottom(dz).map((v,k)=>v+(top[k]-v)*t);
      f.rod(at(-1.55),at(4.25),.039,rope);
    }
  }
}

export function mircea(f) {
  topsides(f);
  const bow = [0,10.45,-40.68];
  f.rod([0,5.2,-29.35],bow,.34,spar,.15);
  f.rod([0,1.85,-31.5],bow,.070,rope);
  f.egg(0,6.22,-33.10,.68,1.40,.83,0x354f69);
  f.egg(0,6.96,-33.34,.45,.52,.45,0xb49a65);
  const positions = [-17.0, 3.6, 22.4], heads = [44,44,39];
  let forward = bow;
  for (const [index,z] of positions.entries()) {
    const h = heads[index], foot = [5.55,2.98,3.52][index], top = [0,h,z+.93];
    const lower = [0,h*.51,z+.41], middle = [0,h*.795,z+.67];
    f.rod([0,foot,z],lower,.49,spar,.33);
    f.rod(lower,middle,.31,spar,.19);
    f.rod(middle,top,.18,spar,.079);
    f.box(0,lower[1],lower[2],2.15,.24,1.36,deck);
    f.rod(forward,top,.057,rope);
    f.rod(forward,middle,.060,rope);
    shrouds(f,z,foot,lower[1]);
    for (const side of sides) {
      f.rod([side,lower[1],lower[2]],[0,middle[1],middle[2]],.061,rope);
      f.rod([side*5.10,foot,z+6.1],middle,.056,rope);
    }
    if (index < 2) {
      const spans = [23.60,21.60,19.20,15.60,11.80];
      for (const [j,span] of spans.entries()) {
        const y = [15.6,22.1,26.3,32.9,37.5][j], zs = z + (y-foot)*.022-.50;
        for (const s of sides) {
          const end = [s*span/2,y+.14,zs];
          f.rod([0,y,zs],end,.165,spar,.087);
          f.rod([0,y+3.76,zs+.22],end,.048,rope);
          f.rod(end,[s*4.40,foot+.55,z+5.8],.041,rope);
        }
        for (let fold = 0; fold < 5; fold++) {
          const x = (fold-2)*span*.18;
          f.egg(x,y+.16,zs,span*.192,.31+(fold%2)*.13,.41,sail);
        }
      }
    } else {
      f.rod([0,7.48,z+.12],[0,8.45,z+15.8],.19,spar,.13);
      f.rod([0,20.93,z+.35],[0,27.2,z+11.8],.15,spar,.095);
      f.rod([0,27.2,z+11.8],top,.055,rope);
      f.rod([0,27.2,z+11.8],[0,8.45,z+15.8],.056,rope);
    }
    forward = top;
  }
  // Two light staysails break up the largely bare silhouette of the photographed barque.
  for (const [aft,low,clew,high] of [[-18.0,-37.0,-27.4,26.4],[2.4,-13.9,-6.2,24.3]]) {
    const a=[0,8.7,low],b=[0,high,aft],c=[.53,10.1,clew],p=[1.10,15.9,(low+aft+clew)/3];
    for (const face of [[a,b,p],[b,c,p],[c,a,p]]) panel(f,face,sail);
  }
  f.box(0,4.00,10.8,5.3,2.10,6.12,white);
  f.box(0,5.13,10.8,5.55,.21,6.38,deck);
  f.rod([0,5.19,12.2],[0,7.18,12.2],.70,spar,.53);
  f.rod([0,6.41,12.2],[0,6.91,12.2],.62,white,.57);
  f.rod([0,7.18,12.2],[0,7.25,12.2],.53,rope);
  for (const side of sides) {
    for (let j = 0; j < 3; j++) f.box(side*2.66,4.31,8.7+j*1.93,.09,.62,1.09,"glass");
    f.egg(side*4.52,5.11,17.6,1.55,1.04,5.55,white);
    for (const z of [15.8,19.4]) {
      f.rod([side*3.42,3.40,z],[side*3.64,6.62,z],.12,white);
      f.rod([side*3.64,6.62,z],[side*4.57,6.33,z],.11,white);
      f.rod([side*4.57,6.33,z],[side*4.57,5.39,z],.048,rope);
    }
  }
}
