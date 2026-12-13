import {Color,TorusGeometry} from "three";
import {hull,rails,bridge,mast} from "../kroatien/jadran.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],rig=0x474948,wood=0x997955,ivory=0xe5dfc9,grey=0x75858b;
function paintedHull(f,w,l,h,side,deck) {
  const start=f.parts.length,rings=hull(f,w,l,h);
  for(const g of f.parts.slice(start)){
    const a=g.attributes.color,hex=new Color().fromBufferAttribute(a,0).getHex();
    const tint=new Color(hex===0x606e70?deck:side);
    for(let i=0;i<a.count;i++)a.setXYZ(i,tint.r,tint.g,tint.b);
  }
  return rings;
}
function bulwark(f,rings,h,r){
  for(const i of [0,1])rails(f,rings.map(slice=>slice[i]),h,r);
}
function cabin(f,x,z,w,l,base,h,paint){
  f.box(x,base+h/2,z,w,h,l,paint);
  f.box(x,base+h,z,w*1.07,.14,l*1.03,ivory);
  for(const s of sides)for(let i=0;i<4;i++)
    f.box(x+s*w*.503,base+h*.62,z+l*(i-1.5)*.235,.07,h*.43,l*.16,"glass");
}
function flag(f,x,y,z,w){
  panel(f,[[x,y,z],[x+w*.56,y+.06,z+.09],[x+w,y-.03,z],[x+w,y-w*.46,z],[x+w*.56,y-w*.41,z+.09],[x,y-w*.43,z]],0xcba15d);
  panel(f,[[x+.06,y-.05,z-.03],[x+w-.055,y-.08,z-.03],[x+w-.055,y-w*.40,z-.03],[x+.06,y-w*.37,z-.03]],0xb6443e);
}
function jadran(f){
  const rings=paintedHull(f,8.9,55,4.05,ivory,wood);bulwark(f,rings,.86,.064);
  for(const s of sides){
    const points=rings.map(r=>{const [x,y,z]=r[s<0?0:1];return [x*.975,y-.5,z]});
    seam(f,points,.080,0xad8c59);
    for(let i=0;i<17;i++){const z=-17+i*2.24;
      const j=rings.findIndex(r=>r[0][2]>=z),a=rings[j-1][1],b=rings[j][1],t=(z-a[2])/(b[2]-a[2]);
      const x=s*((1-t)*a[0]+t*b[0])*.974;f.rod([x,3.10,z],[x+s*.12,3.10,z],.15,rig);
    }
  }
  cabin(f,0,2,4.6,6.3,4,1.8,ivory);cabin(f,0,17.2,4.5,6.3,3.8,1.45,ivory);
  for(const s of sides)f.egg(s*3.03,5.15,7,1.55,.91,5.65,ivory);
  f.rod([0,5,-21],[0,8.1,-36.5],.32,wood,.11);
  f.rod([0,3.90,25.65],[0,7.17,26.34],.095,wood);flag(f,0,7.12,26.34,1.88);
  let previous=[0,8,-36.5];
  for(const [z,height] of [[-12.4,37],[3.3,39],[18.5,30.2]]){
    const top=[0,height,z+.65];
    f.rod([0,4,z],top,.31,wood,.09);
    f.rod(previous,top,.086,rig);previous=top;
    for(const s of sides)for(const dz of [0,1.35,2.7]){
      f.rod([s*3.62,4.65,z+dz],[0,height*.71,z+.42],.082,rig);
      for(let j=1;j<12&&dz===0;j++){
        const t=j/14;f.rod([s*3.62*(1-t),4.65+(height*.71-4.65)*t,z+.42*t],[s*3.62*(1-t),4.65+(height*.71-4.65)*t,z+2.7*(1-t)+.42*t],.047,rig);
      }
    }
    if(z<0)for(const [y,span] of [[13,14],[19,12.7],[24.8,10.5],[30,8],[34.2,5.8]]){
      f.rod([-span/2,y,z-.19],[span/2,y,z-.19],.14,wood);
      f.egg(0,y-.22,z-.21,span*.94,.54,.53,ivory);
      for(const s of sides)f.rod([s*span*.49,y,z-.19],[0,y+3.8,z+.30],.045,rig);
    }else{
      const len=z<10?10:7.1;
      f.rod([0,7.1,z],[0,7.55,z+len],.18,wood);
      f.rod([0,height*.59,z+.26],[0,height*.76,z+len*.79],.14,wood);
      f.rod(top,[0,7.55,z+len],.047,rig);f.egg(0,7.36,z+len*.50,.53,.60,len*.95,ivory);
    }
  }
}
function patrol(f,row){
  const modern=row.id==="petar",[w,l]=row.size,h=modern?4.1:3.0;
  const rings=hull(f,w,l,h);bulwark(f,rings,.82,.055);
  const deck=h*1.04;
  f.box(0,deck+.78,-l*.025,w*.72,1.68,l*.47,grey);
  bridge(f,0,deck+1.56,-l*.108,w*.78,l*.178,modern?2.6:1.89);
  if(modern){
    f.hull([[-2,.96,deck+5.0,1.36],[-.8,1.27,deck+5.5,2.1],[2.3,1.08,deck+5.22,1.83]],grey,6);
    f.rod([0,deck+6,0],[0,deck+10,0],.33,grey,.12);f.box(0,deck+8.8,0,3.1,.27,.36,"metal");
    f.box(0,deck-.13,l*.345,w*.86,.24,l*.245,0x68797a);
    f.part(new TorusGeometry(w*.29,.065,6,36),ivory,0,deck+.016,l*.345,Math.PI/2);
    f.box(0,deck+.05,l*.345,1,.035,.14,ivory);
  }else{
    mast(f,0,deck+3.35,-1.4,7.0);
    for(const s of sides){
      f.box(s*1.08,deck+2.25,3.35,1.32,2.65,2.18,grey,-.13);
      f.box(s*1.08,deck+3.55,3.52,1.36,.38,2.20,rig,-.13);
    }
    f.egg(0,deck+.48,l*.34,2.5,.79,5.7,"dark");
  }
  for(const s of sides){
    for(let j=0;j<7;j++)f.rod([s*w*.358,deck+.83,-l*.17+j*l*.047],[s*w*.372,deck+.83,-l*.17+j*l*.047],modern?.22:.165,"frame");
    f.part(new TorusGeometry(modern?.50:.37,.10,8,24),0xbf6644,s*w*.374,deck+1.1,l*.15,0,Math.PI/2);
    const x=s*w*.28;
    for(const pos of [-.33,.33]){
      f.box(x,deck+.09,l*pos,.68,.12,1.18,"metal");
      for(const dz of [-.34,.34])f.rod([x,deck+.11,l*pos+dz],[x,deck+.44,l*pos+dz],.125,rig);
    }
  }
  const z=-l*.321;
  f.egg(0,deck+.48,z,2.5,1.7,2.65,grey);
  f.rod([0,deck+.80,z-.60],[0,deck+1.06,z-3.17],.13,grey);
}
function tug(f){
  const rings=paintedHull(f,10,32,3.18,0x3c4c51,0x7a817c);
  bulwark(f,rings,.75,.065);cabin(f,0,-3,6.55,10.4,3.2,2.05,ivory);
  bridge(f,0,5.25,-4.55,5.65,5.6,1.92);mast(f,0,7.23,-4,4.0);
  for(const s of sides){
    f.rod([s*2.0,5.26,.84],[s*2.0,7.1,1.24],.46,0x9a6446);
    for(const z of [-6,-1,4,9])f.part(new TorusGeometry(.69,.22,8,16),"rubber",s*4.84,2.66,z,0,Math.PI/2);
  }
  f.rod([-1.57,4.18,7.2],[1.57,4.18,7.2],.86,rig);
  for(const s of sides)f.box(s*1.59,3.73,7.2,.26,1.15,1.6,0xb48f61);
}
function responseBoat(f){
  const rings=hull(f,3.68,13,1.37);
  for(const i of [0,1]){
    seam(f,rings.map(r=>[r[i][0],r[i][1]-.18,r[i][2]]),.29,rig);
    rails(f,rings.slice(0,4).map(r=>r[i]),.64,.04);
  }
  bridge(f,0,1.32,-.78,2.68,5.16,1.8);mast(f,0,3.18,.50,1.26);
  // Flush aft working deck and twin waterjet outlets at the transom.
  for(const x of [-.71,.71]){
    f.rod([x,.55,6.26],[x,.55,6.65],.205,"metal",.17);
    f.rod([x,.55,6.64],[x,.55,6.67],.127,"frame");
    f.box(x,1.35,4.78,.69,.12,1.62,"metal");
  }
  for(const s of sides){
    rails(f,[[s*1.45,1.24,2.2],[s*1.45,1.24,3.9],[s*1.45,1.24,5.7]],.65,.045);
    f.part(new TorusGeometry(.24,.056,7,18),"orange",s*1.39,2.04,1.19,0,Math.PI/2);
  }
}
function submarine(f){
  const rings=[[-25,.07,3.06,.18],[-23,1.85,3.12,1.89],[-18.3,2.94,3.19,2.85],[-11,3.32,3.26,3.12],[8.7,3.32,3.26,3.13],[16,2.72,3.2,2.63],[22,1.24,3.14,1.30],[25,.14,3.12,.18]];
  f.hull(rings,0x576a72,24);
  f.hull([[-14.1,.30,5.91,.14],[-10,1.37,6,.39],[9,1.32,5.99,.37],[15,.36,5.77,.13]],0x586c76,12);
  f.hull([[-7.6,.12,7.34,.82],[-6.65,1.15,7.52,1.50],[-2.36,1.17,7.5,1.55],[-1.53,.32,7.5,1.32]],0x397495,12);
  for(const z of [-5.9,-4.4])f.rod([0,8.88,z],[0,10,z],.12,"metal");
  for(const s of sides)for(const [z,w] of [[-15,3.94],[20,3.5]])f.slab([[0,z-1],[s*w,z-.67],[s*w,z+.79],[0,z+1.48]],3.24,.17,0x4a5c63);
  panel(f,[[0,3.1,19],[0,6.51,22.5],[0,6.53,24.0],[0,3.13,23.7]],0x4d606a);
}
export function vessel(f,row){
  ({jadran,durmitor:patrol,petar:patrol,orada:tug,cfrb:responseBoat,heroj:submarine})[row.id](f,row);
}
