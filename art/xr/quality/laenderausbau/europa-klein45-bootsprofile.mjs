import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {sides,wood,light,dark} from "./europa-klein45-form.mjs";

// Transverse half-sections describe an open shell. Each painted strake follows
// the sheer at the stem, and the thwarts meet the inner gunwale.
export function malteseBoat(f,r){
  const luzzu=r.id==="luzzu",blue=luzzu?0x29628a:0x533c34,ochre=0xdeaa48;
  const stations=[[-3.8,.035,1.79],[-3.48,.47,1.58],[-2.8,.91,1.34],[-1.65,1.21,1.16],[0,1.32,1.08],[1.64,1.20,1.16],[2.80,.86,1.34],[3.52,.40,1.57],[3.82,.032,1.80]];
  const rows=[[.00,.015],[.24,.41],[.55,.80],[.74,.946],[.80,.975],[.885,.991],[1,1],[.99,.93],[.77,.893],[.37,.55]];
  const inks=[0x343d40,blue,blue,luzzu?light:0xb77a43,ochre,luzzu?0xbd4937:0x4e3935,wood,0xac8455,0xa07e56];
  function section([z,b,h],s,[level,width]){return [s*b*width,.055+h*level,z];}
  for(const s of sides){
    for(let j=1;j<stations.length;j++)for(let k=1;k<rows.length;k++){
      const a=stations[j-1],b=stations[j];
      panel(f,[section(a,s,rows[k-1]),section(a,s,rows[k]),section(b,s,rows[k]),section(b,s,rows[k-1])],inks[k-1]);
    }
    seam(f,stations.map(t=>section(t,s,rows[6])),.045,wood);
  }
  for(let j=1;j<stations.length;j++){
    const a=stations[j-1],b=stations[j],ring=rows.at(-1);
    panel(f,[section(a,-1,ring),section(a,1,ring),section(b,1,ring),section(b,-1,ring)],wood);
  }
  for(const i of [2,4,6]){
    const [z,b,h]=stations[i];
    f.box(0,.055+h*.89,z,b*1.93,.086,.28,wood);
  }
  for(const e of sides){
    f.rod([0,.16,e*3.66],[0,luzzu?2.02:2.68,e*3.85],luzzu?.072:.087,ochre,.064);
    const s=stations[e<0?1:7];
    panel(f,[[0,1.87,e*3.80],section(s,-1,rows[6]),section(s,1,rows[6])],ochre);
  }
  if(luzzu)for(const s of sides){
    const rotate=-s*Math.atan2(.44,.33),start=f.parts.length;
    f.egg(0,0,0,.41,.165,.050,light); f.egg(0,0,-.027,.112,.103,.031,0x293c51);
    f.rod([-.19,.108,0],[-.038,.152,0],.024,dark);f.rod([-.038,.152,0],[.162,.104,0],.024,dark);
    for(const p of f.parts.slice(start))p.rotateY(rotate).translate(s*.303,1.59,-3.61);
  }
}

export function tuiga(f){
  const timber=0x674734,deck=0xb28b62,canvas=0xe5d9bb,mast=0x947446;
  const sections=[[-11.74,.035,1.68,1.53],[-9.1,1.06,1.54,.62],[-5.8,1.79,1.40,.19],[0,2.075,1.35,.04],[3.8,1.89,1.39,.16],[7.7,1.39,1.58,.45],[11.44,.23,1.85,1.56]];
  for(let i=1;i<sections.length;i++){
    const [za,wa,ya,ka]=sections[i-1],[zb,wb,yb,kb]=sections[i];
    panel(f,[[-wa,ya,za],[wa,ya,za],[wb,yb,zb],[-wb,yb,zb]],deck);
    for(const s of sides){
      panel(f,[[s*wa,ya,za],[s*wb,yb,zb],[s*wb*.72,kb+(yb-kb)*.35,zb],[s*wa*.72,ka+(ya-ka)*.35,za]],timber);
      panel(f,[[s*wa*.72,ka+(ya-ka)*.35,za],[s*wb*.72,kb+(yb-kb)*.35,zb],[0,kb,zb],[0,ka,za]],0x59544b);
      f.rod([s*wa,ya-.09,za],[s*wb,yb-.09,zb],.035,0xc1a877);
    }
  }
  const z=-2.8;f.rod([0,1.35,z],[0,26.4,z+.37],.15,mast,.052);
  f.rod([0,1.60,-10.9],[0,2.13,-15.92],.086,mast,.035);
  const throat=[0,16.8,z+.22],peak=[0,23.4,4.0],tack=[0,2.84,z+.03],clew=[0,3.62,11.34],head=[0,26.28,z+.36];
  f.rod(tack,clew,.079,mast,.053);f.rod(throat,peak,.075,mast,.040);
  panel(f,[tack,clew,peak,throat],canvas);panel(f,[head,throat,peak],0xe9ddc5);
  for(const [height,bow,foot] of [[23.8,-15.78,-8.6],[18.4,-11.77,-4.14]]){
    const high=[0,height,z+.22],low=[0,2.15,bow];f.rod(low,high,.018,dark);
    panel(f,[low,high,[.06,2.65,foot]],light);
  }
  for(const s of sides){
    f.rod([s*1.91,1.45,1.22],[0,21,z+.24],.022,dark);
    f.rod([s*1.54,1.47,6.1],head,.020,dark);
  }
  f.box(0,1.58,2.35,1.72,.44,3.78,timber);f.box(0,1.84,2.35,1.87,.12,3.86,deck);
  for(const s of sides)for(const dz of [1.05,1.89,2.73,3.57])f.box(s*.87,1.60,dz,.042,.16,.51,dark);
  f.box(0,1.55,-5.5,1.11,.21,1.32,timber);
}
