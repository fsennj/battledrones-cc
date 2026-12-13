import {rotary as transport} from "../slowenien/luft.mjs";
import {rotary as gazelle} from "../bosnien-herzegowina/luft.mjs";
import {fin,blades} from "../bundesheer/luftfahrt.mjs";
import {seam,panel} from "../bundesheer/modelloberflaechen.mjs";
export {aircraft} from "../kroatien/luft.mjs";

const graphite=0x454e4f;
function roundel(f,x,y,z,r){
  const s=Math.sign(x);
  for(const [i,[scale,color]] of [[1,0xab4c44],[.58,0xc39f57]].entries()){
    f.rod([x+s*i*.009,y,z],[x+s*(i+1)*.009,y,z],r*scale,color);
  }
}
function trainer(f){
  const rings=[[-2.95,.13,1.17,.18],[-2.59,.60,1.21,.59],[-1.83,.78,1.31,.84],[-.34,.81,1.31,.85],[.75,.66,1.36,.72],[1.53,.35,1.58,.41],[2.12,.19,1.69,.20],[6.93,.076,1.87,.088]];
  f.hull(rings,graphite,20);
  for(const s of [-1,1]){
    // Facet each pane along the fuselage curvature so the opaque body cannot cut through its centre.
    for(const [j,top,bottom,inset] of [[0,.13,2.06,.012],[1,.13,2.06,.012],[2,.38,1.92,.052],[3,.38,1.60,.065]]){
      const a=rings[j],b=rings[j+1];
      const vertex=(t,angle)=>{
        const r=a.map((v,i)=>v+(b[i]-v)*t);
        return [s*(r[1]+.027)*Math.sin(angle),r[2]+(r[3]+.027)*Math.cos(angle),r[0]];
      };
      for(let n=0;n<8;n++){
        const lo=top+(bottom-top)*n/8,hi=top+(bottom-top)*(n+1)/8;
        panel(f,[vertex(inset,lo),vertex(1-inset,lo),vertex(1-inset,hi),vertex(inset,hi)],"glass");
      }
      for(const angle of [top,bottom])f.rod(vertex(inset,angle),vertex(1-inset,angle),.024,graphite);
      if(j>=2)for(const t of [inset,1-inset]){
        seam(f,Array.from({length:9},(_,n)=>vertex(t,top+(bottom-top)*n/8)),.026,graphite);
      }
    }
    seam(f,[[s*.91,.23,-2.35],[s*.91,.082,-1.95],[s*.91,.082,1.01],[s*.91,.17,1.27]],.046,"metal");
    for(const z of [-1.50,.48])f.rod([s*.54,.73,z],[s*.91,.10,z],.046,graphite);
    f.slab([[0,4.78],[s*1.18,4.93],[s*1.11,5.28],[0,5.22]],1.80,.055,graphite);
    roundel(f,s*.66,1.17,.82,.098);
  }
  f.egg(0,2.08,.21,.88,.60,2.05,graphite);
  f.rod([.17,2.29,.53],[.20,2.37,1.21],.14,"metal");
  f.rod([.20,2.37,1.21],[.20,2.371,1.231],.11,"rubber");
  fin(f,0,1.80,6.02,1.18,1.1,graphite,.49);blades(f,-.13,2.46,6.72,.60,2,"tail","rubber");
  f.rod([0,2.31,0],[0,2.89,0],.09,"metal");blades(f,0,2.89,0,5.64,2,"main","rubber");
}
export function rotary(f,row){
  if(row.id==="bell505")return trainer(f);
  if(row.id==="gazela")return gazelle(f,row);
  transport(f,{...row,id:"bell412"},roundel);
  if(row.id==="bell412epi"){
    // Open starboard sliding door. The dark sill and seat backs frame the cabin at tabletop scale.
    f.box(1.127,1.50,.32,.035,1.37,1.71,0x252f30);
    f.box(1.157,.84,.32,.12,.085,1.77,"metal");
    for(const z of [-.05,.56]){
      f.box(1.158,1.18,z,.056,.43,.39,0x59665e);
      f.box(1.183,.993,z,.099,.091,.43,0x778273);
    }
    f.box(1.13,1.63,1.61,.093,1.17,.89,0x606c58);
    f.box(1.187,1.84,1.62,.032,.51,.68,"glass");
  }
}
