import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {sides, dark, metal, wood} from "./europa-klein45-form.mjs";

const ivory = 0xe4dfce;
const cord = 0x555148;

// Jules Richard, fig. 2. The sheer rises into a clipper bow and a counter stern.
export function princessAlice(f) {
  const stations = [
    [-39,.07,8.8],[-35,1.9,8.4],[-28,3.85,7.8],[-18,4.95,7.25],
    [-5,5.2,7.05],[12,5.17,7.1],[23,4.68,7.45],[32,3.3,7.95],[39,.38,8.45]
  ];
  for (let i = 1; i < stations.length; i++) {
    const section = ([z,w,y], s) => [
      [0, .25 + 2.4 * (Math.abs(z)/39)**4, z*.92],
      [s*w*.77,2.0 + 2.8*(Math.abs(z)/39)**4,z*.95],
      [s*w, y-1.0,z*.99],[s*w,y,z]
    ];
    for (const s of sides) {
      const a=section(stations[i-1],s), b=section(stations[i],s);
      for (let j=1;j<a.length;j++) panel(f,[a[j-1],b[j-1],b[j],a[j]],j===1?0x69645c:ivory);
      panel(f,[[0,a[3][1],a[3][2]],a[3],b[3],[0,b[3][1],b[3][2]]],wood);
      f.rod(a[3],b[3],.10,cord);
      const count=Math.floor((b[3][2]-a[3][2])/2.4);
      for(let j=0;j<count;j++){
        const t=(j+.5)/count, x=a[3][0]*(1-t)+b[3][0]*t;
        const y=a[3][1]*(1-t)+b[3][1]*t-1.0,z=(a[3][2]*(1-t)+b[3][2]*t)*.99;
        f.rod([x-s*.14,y,z],[x+s*.07,y,z],.19,dark);
      }
    }
  }
  // Low deckhouses and a single pale funnel leave both masts readable in profile.
  for (const [z,w,l] of [[-6,4.8,5.4],[6.5,5.6,8.1],[21,4.2,7.5]]) {
    f.box(0,8.1,z,w,1.95,l,0xa68b6c);
    f.box(0,9.13,z,w+.55,.24,l+.55,ivory);
    for(const s of sides) for(let i=0;i<3;i++) f.box(s*(w/2+.02),8.45,z+l*(i-1)*.27,.07,.63,.83,dark);
  }
  f.rod([0,7,0],[0,22,.65],1.62,0xe5d5b4);
  f.rod([0,21.9,.65],[0,22.2,.66],1.65,dark);
  f.rod([0,7.7,-32],[0,13.2,-51],.35,wood,.12);
  for (const [z,h] of [[-16,56],[13.5,54]]) {
    f.rod([0,7.0,z],[0,h*.72,z+.4],.49,wood,.26);
    f.rod([0,h*.71,z+.4],[0,h,z+.65],.27,wood,.085);
    for(const s of sides) for(const shift of [-2.2,2.2]) f.rod([s*4.50,7.6,z+shift],[0,h*.72,z+.4],.073,cord);
  }
  for (const [height,length] of [[29,25],[38.5,19],[49.5,13]]) {
    const dx=.30*length/2,dz=.954*length/2;
    f.rod([-dx,height,-16-dz],[dx,height,-16+dz],.19,wood,.17);
    for(const s of sides) f.rod([s*dx,height,-16+s*dz],[0,height+5.6,-15.6],.065,cord);
  }
  f.rod([0,13.15,-51],[0,49.5,-15.5],.08,cord);
  f.rod([0,51,-15.45],[0,49,14.05],.065,cord);
  f.rod([0,46,13.95],[0,8.5,37],.08,cord);
  for(const s of sides) for(const z of [8,24]){
    f.egg(s*3.75,9.10,z,1.48,1.18,5.9,ivory);
    f.egg(s*3.75,9.60,z,1.23,.28,4.95,wood);
    for(const dz of [-2,2]) f.rod([s*3.1,7.4,z+dz],[s*3.9,10.3,z+dz],.11,metal);
  }
}

export function solarFerry(f) {
  const alloy=0xb7bec0, red=0xb94643, pv=0x404f65;
  for(const side of sides){
    const x=side*1.84, first=f.parts.length;
    f.hull([[-7.2,.09,.54,.27],[-6.1,.53,.55,.50],[-3.8,.68,.58,.55],
      [4.9,.68,.58,.55],[6.8,.56,.63,.50],[7.2,.43,.69,.41]],alloy,10);
    for(const part of f.parts.slice(first)) part.translate(x,0,0);
  }
  f.slab([[-1.82,-6.85],[1.82,-6.85],[2.45,-5.8],[2.45,6.6],[-2.45,6.6],[-2.45,-5.8]],1.03,.20,0xb1aba1);
  for(const s of sides){
    const x=s*2.35;
    for(const z of [-5.62,-3.6,-1.2,1.2,3.6,5.98]) f.rod([x,1.15,z],[x,2.32,z],.042,alloy);
    for(const y of [1.58,1.95,2.31]) f.rod([x,y,-5.62],[x,y,5.98],.047,alloy);
    for(const z of [-4.4,-1.3,1.8,4.9]){
      f.rod([x,2.25,z],[s*2.47,1.62,z+.12],.026,dark);
      f.egg(s*2.47,1.50,z+.12,.18,.52,.22,0x2d3340);
    }
    for(const z of [-4.05,-.40,4.25]) f.rod([s*2.01,1.23,z],[s*2.01,3.55,z],.073,alloy);
    for(const z of [-2.96,-1.65,-.34,.97,2.28,3.59]){
      f.box(s*1.22,1.61,z,1.26,.18,.56,red);
      f.box(s*1.22,1.93,z+.22,1.26,.58,.115,red);
      f.box(s*1.22,1.41,z,.42,.30,.37,metal);
    }
  }
  f.box(0,3.48,0,4.52,.15,10.96,ivory);
  for(const s of sides) f.box(s*2.19,3.38,0,.12,.13,10.75,red);
  for(const s of sides) for(let i=0;i<7;i++) f.box(s*1.04,3.575,(i-3)*1.48,1.98,.053,1.39,pv);
  f.box(0,1.79,6.02,2.9,1.10,.12,red);
  for(const s of sides) f.box(s*.7,1.62,6.11,.84,.39,.06,ivory);
  f.box(-1.35,1.79,-4.55,1.16,1.0,.68,red);
  f.rod([0,3.57,4.65],[0,4.36,4.65],.037,alloy);
  for(const [y,c] of [[4.23,red],[4.02,ivory]]) panel(f,[[0,y+.105,4.65],[.06,y+.075,5.36],[.06,y-.105,5.36],[0,y-.105,4.65]],c);
}
