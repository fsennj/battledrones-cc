import {jets} from "../polen/luft.mjs";
import {globemaster,helicopter as apache} from "../grossbritannien/luft.mjs";
import {aircraft as lightning,rotorcraft} from "../italien/luft.mjs";
import {plane,helicopter as blackhawk,fin,wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],grey=0x929b9f,shadow=0x6b767a,mark=0x545e62,pale=0xa6aeb0;
function star(f,x,y,z,r){
  f.box(x,y+.014,z,r*3.05,.027,r*.55,mark);
  f.rod([x,y,z],[x,y+.029,z],r*.83,mark);
  const points=Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,radius=r*(i%2?.27:.67);return [x+Math.cos(a)*radius,z+Math.sin(a)*radius];});
  f.slab(points,y+.031,.012,pale);
  for(const s of sides)f.box(x+s*r*1.12,y+.032,z,r*.66,.018,r*.31,pale);
}
function sideStar(f,x,y,z,r){
  const start=f.parts.length,s=Math.sign(x);star(f,0,0,0,r);
  for(const p of f.parts.slice(start))p.rotateY(Math.PI/2).rotateZ(-s*Math.PI/2).translate(x,y,z);
}
function portWing(f,x,y,z,r){star(f,-Math.abs(x),y,z,r);}
function transportWindscreen(f){
  // Interpolate the two adjacent nose rings. Breaking the glass at each facet
  // keeps all six panes on the exterior even from a low viewing angle.
  for(const s of sides){
    function glassPoint(t,a){
      const w=2.43+.89*t,mid=5.35+.16*t,depth=2.23+.88*t;
      return [s*(w+.062)*Math.sin(a),mid+(depth+.069)*Math.cos(a),-22.91+3.81*t];
    }
    for(const [a,b] of [[.044,.47],[.49,.80],[.82,1.11]]){
      const pane=[glassPoint(.01,a),glassPoint(.01,b),glassPoint(.51,b),glassPoint(.51,a)];
      panel(f,pane,"glass");seam(f,[...pane,pane[0]],.049,grey);
    }
  }
}
function canopy(f,y,z,w,h,d,ink){
  f.egg(0,y,z,w,h,d,"glass");
  canopyFrame(f,{y,z,width:w,height:h,depth:d},[-.56,.64],ink);
}
function gear(f,x,z,r,anchor){
  f.rod(anchor,[x,r,z],r*.30,"metal");
  f.rod([anchor[0],anchor[1]-.06,anchor[2]+.36],[x,r+.16,z+.04],r*.17,"metal");
  wheel(f,x,r,z,r);
}
function hornet(f){
  const y=2.04,wy=y+.04;
  f.hull([[-9.15,.041,y,.047],[-8.07,.44,y,.38],[-6.03,.72,y,.54],[-3.9,.89,y,.69],[-1.44,1.26,y,.68],[2.71,1.30,y+.06,.63],[6.48,1.00,y+.11,.47],[7.27,.68,y+.12,.37]],grey,16);
  canopy(f,2.61,-4.75,1.25,.92,2.64,grey);
  for(const s of sides){
    f.slab([[s*.55,-5.18],[s*1.18,-4.20],[s*1.90,-1.37],[s*2.09,-.88],[s*1.94,1.57],[s*.65,1.97]],wy,.151,grey);
    f.slab([[s*1.02,-1.31],[s*2.33,-.91],[s*6.66,1.97],[s*6.61,2.94],[s*2.38,3.51],[s*1.10,3.41]],wy,.15,grey);
    seam(f,[[s*1.91,wy+.158,2.92],[s*5.36,wy+.158,2.61],[s*6.49,wy+.158,2.48]],.017,shadow);
    seam(f,[[s*4.51,wy+.158,.71],[s*4.59,wy+.158,3.15]],.023,shadow);
    f.rod([s*6.63,wy+.07,1.53],[s*6.63,wy+.07,3.19],.067,shadow);
    // Faceted intake lips and the dark recess sit in front of the side ducts.
    const duct=[[s*.74,y+.15,-3.30],[s*1.58,y+.25,-3.11],[s*1.43,y-.46,-3.23],[s*.83,y-.49,-3.44]];
    f.hull([[-3.0,.43,y-.14,.43],[-1.0,.52,y-.14,.49],[3.7,.56,y-.04,.53],[6.70,.48,y+.02,.44]],grey,8);
    f.parts.at(-1).translate(s*1.10,0,0);
    panel(f,duct,"frame");seam(f,[...duct,duct[0]],.062,grey);
    f.slab([[s*.63,4.25],[s*3.97,6.78],[s*3.57,7.77],[s*1.07,7.29]],y+.083,.115,grey);
    fin(f,0,0,0,4.11,2.44,grey,.53);f.parts.at(-1).rotateZ(-s*.30).translate(s*1.04,y+.32,3.34);
    f.rod([s*.78,y+.03,5.66],[s*.78,y+.035,7.36],.57,shadow,.47);
    f.rod([s*.78,y+.035,7.35],[s*.78,y+.035,7.39],.40,"rubber");
    gear(f,s*1.63,.86,.28,[s*.96,1.76,.63]);
  }
  gear(f,.09,-4.24,.21,[.08,1.84,-4.15]);f.wheel(-.13,.21,-4.24,.21,.116);
  star(f,-4.82,wy+.164,2.01,.32);
}
function thunderbolt(f){
  const ink=0x889397;
  f.hull([[-7.91,.19,1.72,.24],[-7.48,.48,1.76,.48],[-5.85,.71,1.91,.67],[-4.41,.83,1.99,.76],[-1.10,.83,1.99,.80],[2.08,.77,2.10,.72],[5.36,.39,2.33,.37],[7.10,.16,2.49,.19]],ink,16);
  canopy(f,2.58,-4.32,1.22,.93,2.66,ink);
  for(const s of sides){
    f.slab([[0,-1.64],[s*5.87,-1.62],[s*8.64,-.77],[s*8.76,.29],[s*8.43,.85],[s*3.51,1.47],[0,1.42]],1.66,.17,ink);
    f.egg(s*2.50,1.39,-.51,.82,.74,2.89,ink);
    gear(f,s*2.52,-.29,.324,[s*2.48,1.36,-.62]);
    seam(f,[[s*3.25,1.837,.96],[s*7.83,1.837,.55]],.025,shadow);
    const x=s*1.28,ey=3.07;
    f.box(s*.82,2.58,2.53,.95,.41,1.65,shadow,0,0,s*.25);
    f.hull([[1.27,.65,ey,.65],[1.60,.74,ey,.74],[3.62,.71,ey,.70],[4.69,.53,ey+.04,.52]],ink,20);f.parts.at(-1).translate(x,0,0);
    f.rod([x,ey,1.29],[x,ey,1.23],.586,"frame");f.egg(x,ey,1.21,.32,.32,.16,"metal");
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      f.rod([x+.18*Math.cos(a),ey+.18*Math.sin(a),1.21],[x+.515*Math.cos(a+.22),ey+.515*Math.sin(a+.22),1.23],.020,shadow);
    }
    f.rod([x,ey+.04,4.55],[x,ey+.04,4.72],.476,shadow,.445);
    f.rod([x,ey+.04,4.71],[x,ey+.04,4.74],.38,"frame");
    f.slab([[0,4.91],[s*3.27,5.24],[s*3.57,6.57],[s*3.21,7.23],[0,6.95]],2.42,.127,ink);
    fin(f,s*2.54,2.46,5.05,2.32,1.75,ink,.28);
  }
  gear(f,.24,-5.18,.245,[.23,1.53,-5.21]);star(f,-6.17,1.84,-.15,.41);
}
export function aircraft(f,row){
  switch(row.id){
    case "f16": return jets(f,row,portWing,false);
    case "f35": return lightning(f,row,portWing);
    case "hornet": return hornet(f);
    case "a10": return thunderbolt(f);
    case "globemaster":
      globemaster(f,(f,x,y,z,r)=>{if(x<0)star(f,x,y,z,r);},sideStar);
      transportWindscreen(f);
      return;
    case "hercules":{
      plane(f,{...row,family:"fourprop"},portWing,6,0x838e93);
      for(const s of sides)f.egg(s*2.79,3.39,.19,2.85,2.12,9.14,0x798488);
      return;
    }
  }
}
function osprey(f){
  const ink=0x909b9e,wy=4.17;
  const hull=[[-8.0,.20,2.24,.32],[-7.22,.85,2.40,.83],[-5.39,1.31,2.66,1.34],[-3.04,1.46,2.70,1.44],[1.98,1.46,2.76,1.44],[4.84,1.17,2.96,1.07],[7.69,.56,3.46,.49]];
  f.hull(hull,ink,16);
  for(const s of sides){
    const point=(j,a)=>{const [z,w,y,d]=hull[j];return [s*(w+.03)*Math.sin(a),y+(d+.03)*Math.cos(a),z-.02];};
    for(const [a,b] of [[.11,.67],[.69,1.22]]){
      const pane=[point(1,a),point(1,b),point(2,b),point(2,a)];panel(f,pane,"glass");seam(f,[...pane,pane[0]],.040,ink);
    }
    for(let i=0;i<5;i++){
      const z=-3.61+i*1.16;
      f.rod([s*1.42,2.94,z],[s*1.487,2.94,z],.30,shadow);f.rod([s*1.483,2.94,z],[s*1.506,2.94,z],.242,"glass");
    }
    f.egg(s*1.40,1.83,.56,.97,.93,4.35,ink);
    f.slab([[0,-1.59],[s*7.16,-1.29],[s*7.34,.23],[s*1.50,1.21],[0,1.09]],wy,.22,ink);
    const x=s*7.06,cy=4.60;
    f.egg(x,cy,-.33,1.30,3.78,1.69,shadow);
    f.rod([x,5.68,-.33],[x,6.59,-.33],.37,ink,.18);
    f.box(x,4.28,-1.04,.74,.72,.16,"frame");
    for(let i=0;i<3;i++){
      const start=f.parts.length,angle=i*Math.PI*2/3+(s<0?Math.PI:0);
      f.slab([[.34,-.12],[.93,-.31],[3.83,-.34],[5.79,-.21],[5.72,.18],[3.83,.29],[1.09,.32],[.47,.18]],0,.086,0x485054);
      f.slab([[5.51,-.22],[5.76,-.21],[5.70,.17],[5.50,.19]],.088,.017,0xb7b0a1);
      f.rod([.15,.016,0],[.87,.066,0],.089,"metal",.059);
      for(const p of f.parts.slice(start))p.rotateY(angle).translate(x,6.56,-.33);
    }
    f.egg(x,6.59,-.33,.52,.39,.52,ink);
    f.slab([[0,5.22],[s*3.76,5.67],[s*3.95,6.68],[0,6.85]],3.42,.15,ink);
    fin(f,s*2.98,3.43,5.35,2.53,1.96,ink,.34);
    gear(f,s*1.64,1.28,.32,[s*1.43,1.77,1.18]);
    sideStar(f,s*1.44,2.52,-1.39,.27);
  }
  gear(f,0,-4.64,.255,[0,1.83,-4.50]);star(f,-4.22,wy+.236,-.18,.31);
}
export function rotorcraftUS(f,row){
  const {id}=row;
  if(id==="osprey")return osprey(f);
  if(id==="apache")return apache(f,row,()=>{});
  if(id==="chinook")return rotorcraft(f,row);
  blackhawk(f,{...row,family:"hawk"});
  if(id==="dustoff"){
    for(const s of sides){
      const x=s*1.36;
      f.box(x,1.90,.45,.037,.65,.69,"white");f.box(x+s*.026,1.90,.45,.023,.47,.162,"red");f.box(x+s*.027,1.90,.45,.024,.157,.47,"red");
    }
    f.rod([.94,3.02,-.71],[1.76,3.11,-.71],.081,shadow);
    f.egg(1.70,3.10,-.71,.35,.37,.65,"metal");
    f.rod([1.70,3.00,-.74],[1.70,2.41,-.74],.025,"rubber");
    f.egg(.22,1.50,-3.97,.54,.56,.55,"frame");f.egg(.22,1.45,-4.19,.34,.27,.17,"glass");
  }
}
