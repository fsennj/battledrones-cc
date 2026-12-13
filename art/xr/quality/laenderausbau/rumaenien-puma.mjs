import {blades, fin} from "../bundesheer/luftfahrt.mjs";
import {glazing} from "../schweiz/luft.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";

const green = 0x65774e, ochre = 0xb99e60, frame = 0x556446;
const sections = [
  [-5.03,.26,2.28,.47],[-4.76,.74,2.23,.83],[-3.48,1.17,2.33,1.08],
  [-2.70,1.29,2.30,1.18],[1.61,1.32,2.31,1.17],[2.96,1.11,2.44,1.03],
  [4.32,.53,2.63,.57],[7.81,.24,2.96,.29],[9.10,.16,3.03,.19]
];

// Follow the changing fuselage cross-section for markings, including the tapered tail.
function sidePoint(side,z,y,offset=.035) {
  const i = sections.findIndex(s=>s[0]>=z);
  const a=sections[i-1],b=sections[i],t=(z-a[0])/(b[0]-a[0]);
  const mix=k=>a[k]+t*(b[k]-a[k]);
  return [side*(mix(1)*Math.sqrt(Math.max(0,1-((y-mix(2))/mix(3))**2))+offset),y,z];
}

// A broad flat decal would cut through the curved cabin. Project small triangles
// onto the skin so the markings remain continuous in the glancing side view.
function paintSide(f,side,outline,ink,offset) {
  const center = outline.reduce(([z,y],[a,b])=>[z+a/outline.length,y+b/outline.length],[0,0]);
  const mid = (a,b) => [(a[0]+b[0])/2,(a[1]+b[1])/2];
  function triangle(a,b,c,depth) {
    if (!depth) {
      panel(f,[a,b,c].map(([z,y])=>sidePoint(side,z,y,offset)),ink);
      return;
    }
    const ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);
    for(const points of [[a,ab,ca],[ab,b,bc],[bc,c,ca],[ab,bc,ca]]) triangle(...points,depth-1);
  }
  outline.forEach((a,i)=>triangle(center,a,outline[(i+1)%outline.length],2));
}

export function rescuePuma(f) {
  f.hull(sections,green,20);
  for (const side of [-1,1]) {
    // Broad ochre fields on the rescue airframe wrap the lower sides and window line.
    for (const outline of [
      [[-3.21,2.05],[-2.88,2.96],[-2.22,3.18],[-1.93,2.86],[-2.14,2.16],[-2.50,1.68]],
      [[-1.65,1.65],[-1.31,2.97],[-.66,3.22],[.37,3.03],[.63,2.42],[.21,1.84],[-.67,1.36]],
      [[.79,2.71],[1.06,3.17],[1.93,3.18],[2.53,2.82],[2.13,2.48],[1.33,2.35]],
      [[3.12,2.24],[3.56,2.90],[4.25,2.97],[4.84,2.57],[4.29,2.39],[3.64,2.22]],
      [[6.08,2.75],[6.48,3.17],[7.36,3.18],[7.14,2.90],[6.73,2.73]]
    ]) paintSide(f,side,outline,ochre,.012);
    // Divider between the two front windscreen panes and the lower chin lights.
    for (const [a,b] of [[.12,.71],[.78,1.31],[1.39,1.72]]) glazing(f,sections.slice(1,3),side,a,b,.10,.97,frame);
    glazing(f,sections.slice(2,4),side,.82,1.64,.10,.91,frame);
    glazing(f,sections.slice(0,2),side,1.83,2.42,.23,.95,frame);
    for (const z of [-2.0,-.69,.60]) {
      const face = [[z-.37,2.20],[z-.37,2.74],[z-.26,2.82],[z+.35,2.82],[z+.38,2.23],[z+.29,2.17]];
      paintSide(f,side,face,0x486570,.033);
      for (let i=0; i<face.length; i++) {
        const a=face[i],b=face[(i+1)%face.length];
        f.rod(sidePoint(side,...a,.035),sidePoint(side,...b,.035),.020,frame);
      }
    }
    for (const z of [-2.55,-1.48,.98]) {
      const edge = [1.66,1.89,2.19,2.56,2.88,3.01].map(y=>sidePoint(side,z,y,.042));
      for(let j=1;j<edge.length;j++) f.rod(edge[j-1],edge[j],.016,frame);
    }
    const badge = [[-2.47,1.73],[-2.47,2.16],[-1.88,2.16],[-1.88,1.73]];
    paintSide(f,side,badge,0xe7e7d9,.054);
    for (const outline of [
      [[-2.24,1.78],[-2.24,2.11],[-2.11,2.11],[-2.11,1.78]],
      [[-2.37,1.89],[-2.37,2.01],[-1.99,2.01],[-1.99,1.89]]
    ]) paintSide(f,side,outline,0xaf4237,.067);
    f.egg(side*1.23,1.52,1.55,.94,.88,2.04,green);
    f.rod([side*1.38,1.31,1.54],[side*1.47,.34,1.64],.085,"metal");
    for(const dx of [-.12,.12]) f.wheel(side*1.47+dx,.28,1.64,.28,.13);
    // Front-facing intake lips sit above the windscreen on the shared dorsal fairing.
    f.egg(side*.53,3.53,-.73,1.07,.94,3.37,green);
    const nozzle=[side*.53,3.68,-2.19];
    f.rod([nozzle[0],nozzle[1],-1.86],nozzle,.31,0xafb2a0);
    f.rod(nozzle,[nozzle[0],nozzle[1],-2.22],.236,0x283232);
    f.rod([side*.86,3.54,-.18],[side*1.03,3.54,-.03],.206,"metal");
    for (const [i,ink] of [0xad4c3e,0xeac65a,0x4c7594].entries()) {
      const p=sidePoint(side,4.64,2.68,.08+i*.018);
      f.rod(p,[p[0]+side*.018,p[1],p[2]],.237-i*.067,ink);
    }
  }
  f.egg(0,2.30,-4.98,.34,.30,.33,0x333a37);
  f.rod([0,1.30,-3.48],[0,.28,-3.67],.088,"metal");
  for(const dx of [-.14,.14]) f.wheel(dx,.25,-3.67,.25,.14);
  f.egg(0,3.60,.36,1.64,1.02,2.66,green);
  fin(f,0,2.97,8.25,1.59,1.48,green,.65);
  f.slab([[0,7.35],[1.66,7.79],[1.62,8.22],[0,8.06]],3.02,.082,green);
  blades(f,.27,4.02,9.02,1.58,5,"tail","dark");
  f.rod([0,3.91,0],[0,4.56,0],.13,"metal");
  blades(f,0,4.56,0,7.545,4,"main","rubber");
}
