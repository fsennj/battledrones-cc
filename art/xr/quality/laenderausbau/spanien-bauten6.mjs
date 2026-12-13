import {gable} from "../tschechien/standort.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";

const lime=0xe0d9c6, stone=0xa99f88, roof=0xac684b, glass=0x536f74;
function windowBay(f,x,y,z,w,h) {
  f.box(x,y,z,w,h,.14,0x534f49);
  f.box(x,y,z-.085,w*.89,h*.88,.065,glass);
  f.box(x,y,z-.13,w*.035,h*.92,.05,lime);
  f.box(x,y+h*.13,z-.14,w*.92,.068,.05,lime);
  f.box(x,y-h*.52,z-.10,w*1.06,.12,.34,stone);
}
function hip(f,x,z,w,d,y,rise,ink) {
  const a=[x-w/2,y,z-d/2],b=[x+w/2,y,z-d/2],c=[x+w/2,y,z+d/2],e=[x-w/2,y,z+d/2];
  const p=[x-Math.max(0,w-d)/2,y+rise,z],q=[x+Math.max(0,w-d)/2,y+rise,z];
  for(const face of [[a,b,q,p],[b,c,q],[c,e,p,q],[e,a,p]])panel(f,face,ink);
}
function clockTower(f,x,z) {
  for(const [y,h,w,d,ink] of [[6.0,12,5.5,4.62,stone],[11.4,6.2,4.1,4.2,lime],
    [14.6,.47,4.9,4.85,stone],[16.1,2.8,3.67,3.7,0xb5aa92],[17.72,.39,3.98,4.01,stone]])f.box(x,y,z,w,h,d,ink);
  for (const dx of [-.91,0,.91])f.box(x+dx,9.15,z-2.37,.48,5.63,.17,0x655f54);
  f.rod([x,16.17,z-1.86],[x,16.17,z-1.96],.68,0x494d49);
  f.rod([x,16.17,z-1.97],[x,16.17,z-2.02],.54,0xd2cbb4);
  f.rod([x,16.17,z-2.035],[x+.23,16.43,z-2.035],.047,0x403e36);
  f.rod([x,16.17,z-2.035],[x-.26,16.18,z-2.035],.061,0x403e36);
  for(const dx of [-1.06,1.06])for(const dz of [-1,1])f.box(x+dx,18.52,z+dz,.26,1.44,.28,stone);
  f.egg(x,19.26,z,3.04,1.44,3.04,0x7c766a);
  f.rod([x,19.8,z],[x,20.67,z],.092,0x585348,.04);
}
export function marin(f) {
  f.box(0,4.62,0,39,9.24,12.22,lime);
  hip(f,0,0,39.64,12.92,9.24,2.38,roof);
  for(const x of [-17.9,-14.56,-11.22,-7.88,-4.54,4.54,7.88,11.22,14.56,17.9]){
    for(const y of [2.42,6.84])windowBay(f,x,y,-6.14,2.02,2.48);
    f.box(x-1.36,6.87,-6.15,.32,4.5,.24,0x9b7868);
  }
  clockTower(f,0,-5.05);
  f.box(0,1.94,-7.48,2.34,3.76,.20,0x574f44);
  for(const x of [-1.47,1.47])f.box(x,2.14,-7.50,.39,4.18,.37,stone);
  for(let i=0;i<4;i++)f.box(0,.12*(i+1),-8.82+i*.29,6.55,(i+1)*.24,.51,stone);
  for(let j=0;j<9;j++)for(const y of [2.54,6.83])f.box(-16+j*4,y,6.14,2.1,2.36,.11,glass);
}
export function berdeogas(f) {
  const l=24,w=2.03,base=1.09,eave=3.0;
  const granite=[0x8f8774,0x958b76,0x776e60,0x918373,0x847d6a];
  for(const [s,n] of [[-1,15],[1,16]])for(let j=0;j<n;j++){
    const z=-11.54+23.08*j/(n-1),x=s*.71;
    f.rod([x,.01,z],[x,.85,z],.243,granite[j%5],.229);
    f.rod([x,.85,z],[x,1.09,z],.397,granite[(j+2)%5],.35);
  }
  f.box(0,base+.075,0,w,.15,l,granite[2]);
  for(const s of [-1,1]) {
    for(let row=0;row<8;row++) {
      let z=-l/2,b=0;const y=1.34+row*.218;
      while(z<l/2-.004){const length=Math.min(l/2-z,b===0&&row%2?.56:1.03+.19*((b+row*3)%4));
        if(!(z>5.1&&z+length<7.60&&row<7))f.box(s*(w/2-.06),y,z+length/2,.155,.201,length-.015,granite[(b+row*2)%5]);
        z+=length;b++;}
    }
    f.box(s*(w/2+.012),1.99,6.22,.14,1.51,.90,0x645945);
    for(let r=0;r<8;r++)f.box(0,1.34+r*.218,s*11.95,w,.201,.14,granite[(r+1)%5]);
  }
  gable(f,0,0,w*1.13,l+.12,eave,.74,0xa47556,granite[3]);
  for(let i=0;i<92;i++){const z=-11.94+i*.262;
    for(const s of [-1,1])f.rod([s*1.115,3.03,z],[0,3.76,z],.043,0xa98061);}
}
export function terracedHouses(f) {
  const bays=[[-6.25,4.1,0xe1d6b7],[-1.59,5.21,0xbd7359],[3.42,4.82,0xd9cdb5],[7.23,2.77,0xc5baa3]];
  hip(f,.16,0,17.20,8.90,7.64,.97,roof);
  for(const [x,w,ink] of bays){
    f.box(x,3.82,0,w,7.64,8.6,ink);f.box(x,1.68,-4.32,w,3.36,.19,stone);
    const doors=w>4.5?2:1;
    for(let j=0;j<doors;j++){
      const xx=x+(j-(doors-1)/2)*w*.46,dw=w*(doors===1?.62:.40);
      f.box(xx,1.30,-4.45,dw,2.60,.15,ink===0xbd7359?0x534442:0x775d49);
      for(let k=1;k<8;k++)f.box(xx+dw*(k/8-.5),1.30,-4.54,.023,2.45,.025,0x493f39);
    }
    windowBay(f,x+w*.20,5.58,-4.35,w*.26,2.28);windowBay(f,x-w*.25,4.96,-4.35,w*.15,1.60);
    windowBay(f,x,5.13,4.35,w*.23,1.72);
  }
}
export function depot(f) {
  f.box(0,2.44,0,24,4.88,43,0x947b68);f.box(0,6.29,0,24,2.82,43,0x8b9190);
  gable(f,0,0,24.48,43.58,7.7,2.31,0x727b7d,0x8a8f8c);
  for(let j=0;j<67;j++)f.box(-11.81+j*.358,6.29,-21.55,.046,2.83,.1,0x6d7676);
  f.box(4.80,3.18,-21.62,6.11,6.38,.15,0x8e9a9f);
  f.box(4.80,3.18,-21.72,.056,6.38,.08,0x636c70);
  f.box(-6.03,2.65,-21.6,4.60,5.31,.16,0x8c7365);
  f.box(-8.92,1.46,-22.42,3.92,2.92,2.25,0xa59c8d);
  f.box(-8.92,3.01,-22.42,4.10,.18,2.46,0x777b76);
  for(const s of [-1,1])for(let j=0;j<14;j++)f.box(s*12.02,2.54,-20+j*3.1,.17,4.66,.16,0x837765);
}
export function hangarH6(f) {
  f.box(0,10,0,92,20,97,0xc2b99b);
  f.box(0,20.09,0,92.4,.18,97.4,0xabaa9b);
  for(let j=0;j<112;j++)f.box(-45.71+j*.823,10,-48.55,.13,20,.14,0xaba78e);
  f.box(4.5,2.6,-50.4,52,5.20,4.28,0x3d494d);
  f.box(4.5,4.67,-52.58,52,.22,.12,0xcdbb94);
  for(const x of [-17,-10,-2,5,13,24])f.box(x,1.38,-52.60,2.6,2.76,.24,0x9d9c91);
  const x=-33,z=-48.8,ink=0x394246;
  for(const off of [-1.26,.06])f.box(x+off,12.53,z,.31,2.36,.24,ink);
  f.box(x-.60,12.52,z,1.33,.29,.24,ink);
  for(const y of [11.53,12.49,13.56])f.box(x+1.42,y,z,1.19,.26,.24,ink);
  f.box(x+.90,12.55,z,.28,2.16,.24,ink);f.box(x+1.94,12.04,z,.26,.99,.24,ink);
}
