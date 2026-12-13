import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const white=0xe0ded2, wood=0x9b8060, dark=0x5c564e, rope=0x72685c;
const sides=[-1,1];
// Coordinates start at the photographed waterline. The 94 m hull excludes the bowsprit.
const stations=[
  [-47,.07,6.20],[-44,1.58,5.72],[-39,3.55,5.12],[-31,5.41,4.59],[-21,6.32,4.15],
  [-7,6.575,3.88],[13,6.52,3.87],[26,6.21,4.09],[36,5.53,4.53],[43,3.90,4.90],[47,.73,5.08]
];
function cross([z,b,d]){return [[0,.01,z],[-b*.75,.04,z],[-b*.93,1.18,z],[-b,d,z],[b,d,z],[b*.93,1.18,z],[b*.75,.04,z]];}
function deckAt(z){
  const k=stations.findIndex(row=>row[0]>=z),[za,ba,da]=stations[k-1],[zb,bb,db]=stations[k],t=(z-za)/(zb-za);
  return [ba+(bb-ba)*t,da+(db-da)*t];
}
export function elcano(f){
  const sections=stations.map(cross);
  for(let i=1;i<sections.length;i++)for(let j=0;j<7;j++){
    const a=sections[i-1],b=sections[i],n=(j+1)%7;
    panel(f,[a[j],a[n],b[n],b[j]],j===3?wood:j===0||j===6?dark:white);
  }
  panel(f,sections[0],white);panel(f,sections.at(-1),white);
  for(const s of sides){
    const lip=stations.map(([z,b,d])=>[s*b,d+.03,z]);seam(f,lip,.096,white);
    seam(f,lip.map(([x,y,z])=>[x,y+.76,z]),.049,white);
    for(let i=0;i<38;i++){
      const z=-43.7+i*2.35,[b,d]=deckAt(z);
      f.rod([s*b,d,z],[s*b,d+.76,z],.05,white);
      const x=s*(b-.02)*(1-.05*(d-2)/d);
      f.rod([x-.12*s,d*.60,z],[x+.11*s,d*.60,z],.161,0x4a5050);
    }
    for(const z of [-8,13,22]){
      const [b,h]=deckAt(z);
      f.egg(s*(b-.98),h+1.48,z,1.56,1.13,5.52,white);
      f.box(s*(b-.98),h+1.98,z,1.22,.13,4.35,0x88765d);
      for(const dz of [-1.76,1.76])seam(f,[[s*(b-1.97),h,z+dz],[s*(b-1.91),h+2.36,z+dz],[s*(b-.95),h+2.20,z+dz]],.082,white);
    }
  }
  f.box(0,4.81,10.36,5.38,1.80,13.16,white);
  f.box(0,5.78,10.36,5.61,.20,13.50,wood);
  f.box(0,5.02,-17.07,5.95,1.69,5.21,white);
  f.box(0,5.94,-17.07,6.22,.17,5.53,wood);
  const nose=[0,12.58,-66.1];
  f.rod([0,5.05,-39.55],nose,.42,wood,.11);
  seam(f,[[0,1.13,-42.9],[0,7.36,-56.14],nose],.092,rope);
  const masts=[[-22.15,49.9],[-3.47,47.85],[12.77,45.68],[28.33,43.89]];
  let previous=nose;
  for(const [index,[z,height]] of masts.entries()){
    const top=[0,height,z+.68],[beam,deck]=deckAt(z);
    f.rod([0,deck,z],top,.405,wood,.095);
    const platformY=height*.611;
    f.rod([0,platformY,z+.39],[0,platformY+.25,z+.39],1.02,wood,.95);
    f.rod(previous,top,.048,rope);
    for(const s of sides){
      for(const dz of [-1.5,.20,1.65])f.rod([s*(beam-.42),deck+.1,z+dz],[s*.30,platformY,z+.35],.050,rope);
      f.rod([s*(beam-.60),deck+.15,z+3.33],top,.041,rope);
    }
    // Only the foremast carries the square yards. All four sails are stowed in this harbour view.
    if(index===0)for(const [y,span] of [[27.7,23.8],[34.0,20.8],[35.8,18.3],[42.0,13.9]]){
      const offset=y/height*.68;
      f.rod([-span/2,y,z+offset+.35],[span/2,y,z+offset-.35],.142,wood);
      for(const s of sides)f.rod([s*span*.48,y,z+offset],[0,y+3.35,z+offset+.08],.038,rope);
    }
    const length=index===3?13.35:14.22;
    f.rod([0,deck+1.85,z+.09],[0,deck+3.37,z+length],.141,wood);
    f.rod([0,deck+2.12,z+.39],[0,deck+3.60,z+length-.41],.223,0xb4a38c);
    previous=top;
  }
  const flagZ=12.77+.68;
  panel(f,[[0,45.46,flagZ],[.15,45.15,flagZ+2.83],[.24,43.93,flagZ+2.76],[0,44.30,flagZ]],0xa24a40);
}
