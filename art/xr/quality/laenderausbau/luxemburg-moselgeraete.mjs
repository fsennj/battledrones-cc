import {CatmullRomCurve3, TubeGeometry, Vector3} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],red=0xc43e40,rubber=0x383c3e,aluminium=0x9ca5a5;
function rescueBoat(f,{size:[w,l,h]}) {
  const rim=[[-.39,.40,.42],[-.012,.413,.43],[.19,.41,.42],[.34,.40,.41]];
  const tube=[];
  // A single curved bow tube joins the two long sides. Both tails stop at the transom.
  for(const [z,x,y] of [...rim].reverse())tube.push(new Vector3(-x*w,y*h,z*l));
  for(const [x,y,z] of [[-.28,.48,-.425],[0,.54,-.437],[.28,.48,-.425]])tube.push(new Vector3(x*w,y*h,z*l));
  for(const [z,x,y] of rim)tube.push(new Vector3(x*w,y*h,z*l));
  const radius=w*.105;
  f.part(new TubeGeometry(new CatmullRomCurve3(tube),50,radius,14,false),red);
  for(const s of sides){
    f.rod([s*.40*w,.41*h,.34*l],[s*.39*w,.39*h,.391*l],radius,red,.09);
    f.rod([s*.39*w,.39*h,.390*l],[s*.39*w,.39*h,.398*l],.09,rubber,.07);
    for(let i=0;i<5;i++){
      const z=l*(-.32+.14*i),x=s*w*.42;
      seam(f,[[x,h*.42+radius,z],[x+s*.013,h*.42+radius+.070,z+.11],[x,h*.42+radius,z+.23]],.018,rubber);
    }
    const chine=[[-.414,.01,.46],[-.31,.27,.25],[-.12,.34,.19],[.24,.34,.18],[.339,.32,.20]];
    for(let i=1;i<chine.length;i++){
      const side=([z,x,y])=>[s*x*w,h*y,z*l],keel=([z,,y])=>[0,h*(y-.15),z*l];
      panel(f,[side(chine[i-1]),side(chine[i]),keel(chine[i]),keel(chine[i-1])],0x99373a);
    }
    seam(f,[[s*w*.342,h*.34,l*.236],[s*w*.345,h*.44,l*.234],[s*w*.334,h*.97,l*.309],[s*w*.291,h*.993,l*.315],[0,h*.993,l*.315]],.035,aluminium);
    f.rod([s*w*.335,h*.37,l*.335],[s*w*.334,h*.97,l*.309],.028,aluminium);
  }
  f.slab([[0,-.415],[-.29,-.32],[-.355,-.16],[-.35,.336],[.35,.336],[.355,-.16],[.29,-.32]].map(([x,z])=>[w*x,l*z]),h*.243,.07,0x927c71);
  f.box(0,h*.375,l*.33,w*.64,h*.23,.088,0x895d4f);
  for(const z of [-.21,.06])f.box(0,h*.368,z*l,w*.61,.065,l*.071,0x616668);
  f.box(0,h*.404,l*.365,.23,.33,.32,rubber);
  f.egg(0,h*.625,l*.386,.46,.54,.58,0x4a5564);
  f.rod([0,h*.55,l*.397],[0,h*.086,l*.470],.125,0x505b69,.094);
  f.egg(0,.15,l*.475,.19,.16,.37,0x596273);
  f.box(0,.31,l*.45,.45,.035,.28,0x4f565d);
}

function damagedBuoy(f,{size:[w,l,h]}) {
  const green=0x429576,bright=0x52a687,deep=0x3c7f66;
  const count=32;
  // Deformed buoy at the photographed waterline. The shoulders buckle asymmetrically.
  const stations=[[0,.40,0],[.12,.49,.032],[.32,.49,.115],[.54,.35,.16],[.76,.245,.11],[.87,.17,.035],[.94,.165,.012]];
  const point=([y,r,distortion],i)=>{
    const a=2*Math.PI*i/count;
    const dent=.52*Math.sin(3*a+.40)+.31*Math.sin(5*a-.57)+.17*Math.sin(8*a+.30);
    const radial=r+distortion*dent;
    return [w*(Math.sin(a)*radial-.055*y),h*(y+distortion*.56*Math.cos(4*a+.8)),l*(Math.cos(a)*radial+.043*y)];
  };
  for(let n=1;n<stations.length;n++)for(let i=0;i<count;i++){
    const prev=stations[n-1],next=stations[n],k=(i+1)%count;
    panel(f,[point(prev,i),point(prev,k),point(next,k),point(next,i)],n<2?deep:n>4?bright:green);
  }
  panel(f,Array.from({length:count},(_,i)=>point(stations.at(-1),i)),green);
  const x=-.054*w,z=.042*l;
  for(const s of sides) {
    seam(f,[[x+s*.115*w,.932*h,z+.03],[x+s*.126*w,.994*h,z+.01],[x+s*.108*w,h,z-.04],[x+s*.098*w,.948*h,z-.055]],.025,deep);
  }
  seam(f,[[-.28*w,.51*h,.04*l],[-.29*w,.80*h,.06*l],[-.255*w,.85*h,.09*l],[-.215*w,.78*h,.105*l]],.020,green);
}
export const luxRiverEquipment={cgdis:rescueBoat,"mosel-buoy":damagedBuoy};
