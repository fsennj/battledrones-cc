import {blades,fin,wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {glazing,helicopter} from "../schweiz/luft.mjs";
import {spartan} from "../slowakei/luft.mjs";
import {commuter,trainer} from "../tschechien/luft.mjs";
import {jetTransport} from "../ungarn/luft.mjs";

const sides=[-1,1],sage=0x777957,olive=0x667559,brick=0x916d59,trim=0x596773;
function roundel(f,x,y,z,r){
  for(const [index,col] of ["white",0x36537b,0xa74040].entries()){
    const scale=1-index*.31;
    f.rod([x,y+index*.009,z],[x,y+.012+index*.009,z],r*scale,col);
  }
}
function sideMark(f,x,y,z,r){
  const start=f.parts.length;roundel(f,0,0,0,r);
  for(const part of f.parts.slice(start))part.rotateZ(-Math.sign(x)*Math.PI/2).translate(x,y,z);
}
function pc9(f,{size:[w,l,h]}){
  const y=1.35,b=.53,wy=1.03;
  f.hull([[-l*.465,.19,y,.20],[-l*.37,.34,y,.37],[-l*.22,b,y,.50],[0,b,y,.53],[l*.14,.46,y+.055,.52],[l*.375,.195,y+.16,.22],[l*.486,.095,y+.17,.12]],sage,16);
  const canopy={y:y+.43,z:-.45,width:.91,height:.91,depth:3.11};
  f.egg(0,canopy.y,canopy.z,canopy.width,canopy.height,canopy.depth,"glass");canopyFrame(f,canopy,[-.11,.65],trim);
  for(const s of sides){
    f.slab([[0,-1.38],[s*w*.46,-.42],[s*w*.499,-.16],[s*w*.47,.46],[0,1.01]],wy,.119,olive);
    f.slab([[s*w*.18,-.99],[s*w*.37,-.60],[s*w*.34,.61],[s*w*.25,.70]],wy+.12,.012,brick);
    f.slab([[0,2.95],[s*1.93,3.63],[s*1.83,4.30],[0,4.16]],y+.17,.080,sage);
    f.rod([s*.56,wy,-.02],[s*1.16,.225,.27],.056,"metal");wheel(f,s*1.16,.22,.27,.22);
    f.egg(s*.37,y-.02,-2.73,.19,.21,.46,"metal");
    sideMark(f,s*.52,y+.04,.44,.17);
  }
  fin(f,.04,y+.16,l*.235,l*.237,h-y-.16,olive,.62);
  panel(f,[[0,y+.43,1.10],[0,y+.57,2.70],[0,y+1.49,3.48],[0,y+.31,3.46]],sage);
  blades(f,0,y,-l*.466,1.04,4,"prop","rubber");f.egg(0,y,-l*.48,.42,.42,.54,"dark");
  wheel(f,0,.165,-2.41,.165);roundel(f,w*.36,wy+.138,.05,.198);
}
function porter(f,{size:[w,l]}){
  const wing=2.43;
  f.hull([[-l*.48,.225,1.61,.25],[-l*.40,.35,1.60,.33],[-l*.198,.51,1.56,.40],[-l*.117,.67,1.58,.72],[l*.134,.68,1.57,.73],[l*.34,.28,1.77,.32],[l*.47,.09,1.94,.15]],olive,8);
  for(const s of sides){
    panel(f,[[s*.036,1.84,-2.02],[s*.48,1.84,-2.00],[s*.61,2.19,-1.26],[s*.03,2.32,-1.25]],"glass");
    for(let j=0;j<3;j++)f.box(s*.657,1.82,-.98+j*.76,.076,.61,.57,"glass");
    f.slab([[0,-1.78],[s*w*.481,-1.78],[s*w*.50,-1.44],[s*w*.496,.01],[0,.23]],wing,.133,olive);
    f.rod([s*.52,.98,.31],[s*w*.338,wing,-.80],.056,olive);
    f.rod([s*.53,1.08,-1.27],[s*1.21,.36,-1.13],.083,edgeGreen);
    wheel(f,s*1.21,.32,-1.13,.32);
    f.slab([[0,3.52],[s*2.12,3.71],[s*2.08,4.58],[0,4.63]],2.05,.094,olive);
  }
  fin(f,.047,1.93,3.14,1.91,1.34,olive,.38);
  f.rod([0,1.52,4.31],[0,.96,4.61],.057,"metal");wheel(f,0,.88,4.65,.12);
  blades(f,0,1.60,-l*.477,1.05,3,"prop","dark");f.egg(0,1.60,-l*.483,.42,.42,.41,"red");
  roundel(f,w*.34,wing+.137,-.82,.26);
  // Rest the tailwheel and both main wheels on the same plane.
  for(const p of f.parts)p.rotateX(.134);
}
const edgeGreen=0x465448;
function zlin(f,row){
  trainer(f,row,roundel,3);
  if(row.id==="z143"){
    f.egg(0,1.48,.46,1.01,.77,1.41,"glass");
    canopyFrame(f,{y:1.48,z:.46,width:1.01,height:.77,depth:1.41},[.45],trim);
  }
  for(const s of sides){
    const points=[[s*.39,1.10,-2.40],[s*.54,1.07,-.77],[s*.49,1.07,.73],[s*.25,1.17,2.23]];
    seam(f,points,.030,0x405f8c);
    seam(f,points.map(([x,y,z])=>[x,y-.077,z]),.040,0xae4447);
    f.egg(s*.96,.21,.30,.23,.31,.58,"cream");
  }
}
export function aircraft(f,row){
  switch(row.id){
    case "pc9":return pc9(f,row);
    case "pc6":return porter(f,row);
    case "spartan":{
      spartan(f,row,roundel);
      for(const s of sides){
        const x=s*row.size[0]*.485;
        panel(f,[[x,4.68,-.20],[x+s*.69,5.78,.49],[x+s*.72,5.87,.99],[x,4.68,1.03]],0x9aa3a4);
      }
      return;
    }
    case "falcon":return jetTransport(f,{...row,id:"falcon2000"},roundel);
    case "l410":{
      commuter(f,row,roundel,5,0x76838b);
      for(const s of sides)f.egg(s*row.size[0]*.487,3.09,-.11,.42,.40,2.15,trim);
      return;
    }
    default:return zlin(f,row);
  }
}
export function drone(f){
  const shell=0xa5aba7;
  f.hull([[-.48,.017,.13,.025],[-.32,.117,.13,.102],[-.04,.16,.14,.129],[.23,.154,.14,.087],[.39,.068,.13,.064]],shell,12);
  for(const s of sides){
    f.slab([[0,-.446],[s*1.14,.177],[s*1.15,.342],[s*1.10,.438],[s*.34,.26],[0,.287]],.131,.047,shell);
    panel(f,[[s*1.10,.17,.18],[s*1.15,.17,.43],[s*1.16,.35,.45],[s*1.14,.32,.29]],0xc66a42);
    seam(f,[[s*.46,.181,.205],[s*1.06,.181,.375]],.005,"metal");
  }
  blades(f,0,.14,.399,.132,2,"prop","dark");
}
export function rotary(f,row,mark=sideMark){
  if(row.id==="cougar")return helicopter(f,row,sideMark);
  const light=row.id==="bell206",[diam]=row.size;
  const w=light?.73:1.06,y=light?1.10:1.49,d=light?.61:.87,nose=light?-2.10:-3.32;
  const tail=nose+(light?9.50:12.66)-.26,paint=light?0x76826c:olive;
  const rings=[[nose,.12*w,y-.13,.142],[nose*.79,w*.73,y-.04,d*.78],[nose*.44,w,y,d],[light?.69:1.40,w,y,d],[light?1.44:2.14,w*.56,y+.15,d*.61],[tail*.80,w*.14,y+.53,.17],[tail,w*.085,y+.61,.105]];
  f.hull(rings,paint,16);
  for(const s of sides){
    for(const [a,b] of [[.09,.66],[.69,1.14],[1.17,1.59]])glazing(f,rings.slice(1,3),s,a,b,0,1,paint);
    const n=light?2:3;
    for(let j=0;j<n;j++){
      const z=light?-.69+j*.84:-1.19+j*1.04;
      f.box(s*w,y+.139,z,.063,d*.89,light?.72:.90,"frame");
      f.box(s*(w+.04),y+.145,z,.032,d*.74,light?.62:.78,"glass");
      f.box(s*(w+.03),y-.27,z+.24,.043,.045,.137,"metal");
    }
    const sx=w*1.17;
    seam(f,[[s*sx,.28,nose*.79],[s*sx,.095,nose*.59],[s*sx,.095,light?1.18:1.91],[s*sx,.16,light?1.36:2.17]],.056,"metal");
    for(const z of [nose*.40,light?.82:1.31])f.rod([s*w*.65,y-d*.65,z],[s*sx,.131,z],.071,paint);
    f.slab([[0,tail*.47],[s*w*1.83,tail*.50],[s*w*1.77,tail*.61],[0,tail*.62]],y+.50,.059,paint);
    mark(f,s*w*.994,y-.24,.30,light?.122:.18);
  }
  f.egg(0,y+d*.99,.28,w*1.48,light?.49:.81,light?1.69:2.61,paint);
  for(const s of light?[0]:sides){
    const x=s*.39,ez=light?.99:1.49,ey=y+d*1.13;
    f.rod([x,ey,ez-.49],[x,ey+.07,ez],light?.14:.18,"metal");
    f.rod([x,ey+.07,ez],[x,ey+.071,ez+.016],light?.11:.14,"frame");
  }
  if(!light){
    f.box(w*.96,y+d*.78,-.05,.57,.20,.62,lightMetal);
    f.rod([w*1.15,y+d*.76,-.15],[w*1.15,y+.34,-.15],.022,"metal");
  }
  fin(f,0,y+.54,tail-1.09,1.37,light?.91:1.28,paint,.59);
  blades(f,.19,y+.96,tail-.13,light?.63:.89,2,"tail","dark");
  const ry=y+d+(light?.49:.66);
  f.rod([0,y+d,0],[0,ry,0],.118,"metal");blades(f,0,ry,0,diam*.5,light?2:4,"main","rubber");
}
const lightMetal=0x92978a;
