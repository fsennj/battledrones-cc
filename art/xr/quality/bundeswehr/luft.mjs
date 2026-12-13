import {TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";

// Flared arms and a narrow pale surround, laid onto the wing skin.
export function wingCross(f,x,y,z,r){
  for(const [k,ink,level] of [[1,"white",y],[.83,"dark",y+.012]]){
    for(let i=0;i<4;i++){
      const a=r*k;
      f.slab([[-a*.23,0],[a*.23,0],[a*.35,a],[-a*.35,a]],0,.012,ink);
      f.parts.at(-1).rotateY(i*Math.PI/2).translate(x,level,z);
    }
  }
}

export function atlas(f,_row,mark=wingCross){
  const grey=0x7c8689,light=0x949e9f;
  f.hull([[-22.5,.19,4.33,.21],[-21.35,1.12,4.52,1.08],[-19.2,2.04,4.65,1.76],
    [-16.2,2.62,4.79,2.38],[-12.2,2.84,4.69,2.76],[6.5,2.84,4.69,2.79],
    [11.9,2.34,5.05,2.32],[17.1,1.04,6.16,1.10],[20.4,.28,6.78,.31]],grey,18);
  for(const s of [-1,1]){
    const pane=[[s*.05,6.13,-19.68],[s*1.53,5.97,-18.95],[s*1.70,6.62,-17.49],[s*.05,6.96,-17.68]];
    panel(f,pane,"glass");seam(f,[...pane,pane[0]],.060,grey);
    panel(f,[[s*1.58,5.97,-18.92],[s*2.30,5.82,-17.15],[s*2.37,6.33,-15.91],[s*1.75,6.61,-17.43]],"glass");
    f.slab([[s*1.42,-6.77],[s*6.08,-5.36],[s*20.98,1.82],[s*21.18,2.99],
      [s*19.76,4.29],[s*9.2,3.40],[s*2.02,3.87]],6.61,.43,grey);
    f.slab([[s*7.62,2.59],[s*18.91,3.32],[s*19.41,3.99],[s*7.42,3.12]],7.05,.021,light);
    mark(f,s*14.0,7.071,1.34,.71);
    for(const [x,z,twist] of [[6.7,-4.30,1],[13.0,-1.35,-1]]){
      f.egg(s*x,6.04,z,1.60,1.72,5.31,grey);
      f.rod([s*x,5.98,z-2.33],[s*x,5.98,z-3.17],.51,light,.18);
      for(let i=0;i<8;i++){
        f.slab([[.23,0],[.98,-.13],[2.04,-.26],[2.62,-.06],[2.67,.12],[2.12,.15],[.91,.23],[.23,.12]],0,.082,"rubber");
        f.parts.at(-1).scale(1,1,twist*s).rotateX(Math.PI/2).rotateZ(i*Math.PI/4).translate(s*x,5.98,z-2.77);
      }
    }
    f.egg(s*2.50,2.60,1.84,2.02,1.70,10.0,grey);
    for(const z of [-.64,1.17,2.98]){
      f.rod([s*2.34,2.38,z],[s*2.61,.68,z],.15,"metal");
      for(const dx of [-.26,.26])f.wheel(s*(2.63+dx),.68,z,.68,.40);
    }
    for(const z of [-12.2,-8.4,8.7])f.egg(s*(z>8?2.59:2.81),5.28,z,.10,.41,.35,"glass");
    f.slab([[0,15.30],[s*7.96,19.56],[s*8.20,21.22],[s*6.94,21.44],[0,19.12]],13.74,.24,grey);
  }
  f.slab([[0,8.9],[7.68,16.30],[7.79,18.98],[0,20.7]],0,.23,grey);
  f.parts.at(-1).rotateZ(Math.PI/2).translate(.115,6.36,0);
  f.rod([0,3.01,-15.28],[0,.53,-15.15],.16,"metal");
  for(const s of [-1,1])f.wheel(s*.265,.53,-15.15,.53,.34);
}

export function sar(f){
  const green=0x4e5848,orange=0xe98231;
  f.hull([[-3.45,.09,1.38,.15],[-3.03,.68,1.40,.62],[-2.23,.96,1.43,.96],
    [-1.23,1.10,1.49,1.04],[1.10,1.10,1.47,1.08],[2.02,.80,1.51,.87],[2.72,.32,1.83,.40]],green,14);
  f.egg(0,1.62,-2.55,1.89,1.55,1.64,"glass");
  canopyFrame(f,{y:1.62,z:-2.55,width:1.89,height:1.55,depth:1.64},[-.30,.71],green);
  seam(f,[[0,1.36,-3.34],[0,1.87,-3.32],[0,2.22,-3.02],[0,2.40,-2.54]],.035,green);
  for(const s of [-1,1]){
    f.box(s*1.03,1.57,-1.54,.065,1.37,.95,green);
    f.box(s*1.070,1.84,-1.53,.040,.69,.81,"glass");
    f.box(s*1.09,1.52,-.32,.065,1.53,1.25,orange);
    f.box(s*1.131,1.87,-.32,.036,.64,1.03,"glass");
    // Stroked SAR lettering stays sharp on both door panels at tabletop scale.
    const letters=[
      [[[.16,.21],[0,.21],[0,.12],[.16,.10],[.16,0],[0,0]]],
      [[[0,0],[.075,.21],[.16,0]],[[.035,.081],[.127,.081]]],
      [[[0,0],[0,.21],[.14,.21],[.16,.17],[.14,.12],[0,.12]],[[.076,.12],[.17,0]]]
    ];
    letters.forEach((paths,i)=>paths.forEach(path=>seam(f,path.map(([u,v])=>
      [s*1.137,1.216+v,-.32+s*(.32-i*.237-u)]),.016,0x284656)));
    f.box(s*1.130,1.32,.127,.044,.074,.18,"dark");
    f.box(s*1.08,1.80,.85,.06,.54,.66,"glass");
    f.egg(s*.52,2.52,.28,.88,.74,2.32,orange);
    f.rod([s*.52,2.55,1.13],[s*.52,2.55,1.46],.20,"metal",.173);
    f.rod([s*.52,2.55,1.47],[s*.52,2.55,1.49],.139,"rubber");
    const runner=[[s*1.10,.37,-2.61],[s*1.12,.13,-2.24],[s*1.12,.11,1.64],[s*1.10,.15,1.93]];
    seam(f,runner,.080,"dark");
    for(const z of [-1.53,1.02])f.rod([s*.76,.94,z],[s*1.12,.145,z+.12],.081,green);
    f.slab([[0,4.05],[s*1.61,4.35],[s*1.57,4.73],[0,4.64]],2.01,.074,green);
  }
  f.hull([[1.88,.57,1.77,.52],[2.83,.35,1.98,.34],[5.59,.18,2.27,.21],[6.61,.14,2.30,.14]],green);
  // Side-on fenestron with a real aperture, visible even in the silhouette.
  f.part(new TorusGeometry(.65,.17,8,32),"orange",0,2.57,6.26,0,Math.PI/2);
  f.rod([-.18,2.57,6.26],[.18,2.57,6.26],.13,"metal");
  for(let i=0;i<10;i++){
    const a=i*Math.PI/5;
    f.rod([0,2.57+Math.sin(a)*.09,6.26+Math.cos(a)*.09],[0,2.57+Math.sin(a+.16)*.55,6.26+Math.cos(a+.16)*.55],.027,"dark");
  }
  f.slab([[0,5.67],[.89,6.23],[1.06,6.75],[.09,6.58]],0,.18,orange);
  f.parts.at(-1).rotateZ(Math.PI/2).translate(.09,3.14,0);
  f.rod([0,2.72,-.23],[0,3.40,-.23],.115,"metal");
  for(let i=0;i<4;i++){
    f.slab([[.20,-.10],[5.23,-.18],[5.50,-.04],[5.36,.13],[.67,.16]],0,.045,"dark");
    f.parts.at(-1).rotateY(.33+i*Math.PI/2).translate(0,3.40,-.23);
  }
  f.rod([.47,1.19,-2.70],[.57,.81,-2.76],.102,green);
  f.egg(.57,.72,-2.76,.41,.42,.42,"frame");
  f.box(1.15,2.40,.20,.37,.24,.45,"metal");
}

export function stallion(f){
  const green=0x565f52, shade=0x434d43;
  const rings=[[-8.35,.20,2.12,.24],[-7.78,1.08,2.22,.94],[-6.48,1.68,2.38,1.48],
    [-4.55,1.98,2.57,1.76],[2.89,1.99,2.58,1.81],[4.82,1.54,2.84,1.46],
    [6.65,.59,3.38,.71],[12.55,.23,4.28,.33]];
  f.hull(rings,green,16);
  function cockpitPoint(s,z,angle){
    const i=rings.findIndex(r=>r[0]>=z),a=rings[i-1],b=rings[i],t=(z-a[0])/(b[0]-a[0]);
    const at=k=>a[k]+(b[k]-a[k])*t;
    return [s*(at(1)+.055)*Math.sin(angle),at(2)+(at(3)+.055)*Math.cos(angle),z];
  }
  for(const s of [-1,1]){
    for(const [lo,hi,front,rear] of [[.045,.78,-7.66,-6.42],[.83,1.38,-7.16,-6.14],[.91,1.40,-6.10,-4.99]]){
      const top=[],bottom=[];
      for(let j=0;j<=4;j++){
        const a=lo+(hi-lo)*j/4;
        top.push(cockpitPoint(s,rear+.21*j/4,a));
        bottom.push(cockpitPoint(s,front+.29*j/4,a));
        if(j)panel(f,[top[j-1],top[j],bottom[j],bottom[j-1]],"glass");
      }
      const border=[...top,...bottom.reverse(),top[0]];
      seam(f,border,.037,green);
    }
    // Fairings bridge the nacelles to the shoulder and wheels to the sponsons.
    f.egg(s*1.30,3.74,-1.63,1.47,1.32,4.20,green);
    f.egg(s*1.67,4.06,-1.92,1.29,1.32,4.88,green);
    f.rod([s*1.67,4.08,-3.70],[s*1.67,4.08,-4.16],.54,shade,.43);
    f.rod([s*1.67,4.08,-4.14],[s*1.67,4.08,-4.19],.33,"rubber");
    f.egg(s*2.05,1.59,.91,1.43,1.20,5.17,green);
    f.egg(s*2.98,1.65,1.23,1.05,1.0,5.61,shade);
    f.box(s*2.50,1.80,1.36,.97,.23,1.63,green);
    for(let i=0;i<5;i++){
      const z=-4.02+i*1.34;
      f.egg(s*1.92,2.90,z,.15,.61,.56,shade);
      f.egg(s*1.979,2.90,z,.035,.49,.44,"glass");
    }
    const doorX=s*1.967;
    seam(f,[[doorX,2.21,-4.62],[doorX,3.18,-4.62],[doorX,3.18,-3.43],[doorX,2.21,-3.43]],.033,shade);
    f.box(s*1.997,2.68,-3.55,.06,.07,.25,shade);
    for(const offset of [-.49,.49])f.rod([s*1.92,1.94,1.96+offset],[s*2.13,.47,1.96],.094,green);
    f.rod([s*2.11,1.62,1.96],[s*2.13,.42,1.96],.16,"metal");
    for(const dx of [-.18,.18])f.wheel(s*(2.13+dx),.43,1.96,.43,.27);
  }
  f.rod([0,1.84,-5.99],[0,.35,-5.82],.13,"metal");
  for(const s of [-1,1])f.wheel(s*.185,.35,-5.82,.35,.24);
  f.slab([[0,10.56],[3.27,12.75],[3.91,13.54],[.32,12.89]],0,.25,green);
  f.parts.at(-1).rotateZ(Math.PI/2).translate(.125,3.95,0);
  f.slab([[0,10.85],[-3.10,11.53],[-3.37,12.17],[0,11.96]],4.30,.17,green);
  f.egg(0,4.32,-1.27,2.15,1.72,3.79,green);
  f.rod([0,4.98,-1.52],[0,5.74,-1.52],.23,"metal");
  f.egg(0,5.77,-1.52,1.05,.42,1.05,"metal");
  for(let i=0;i<6;i++){
    f.slab([[.34,-.19],[1.92,-.35],[10.89,-.29],[10.99,.08],[10.45,.25],[1.51,.22]],0,.071,"dark");
    f.parts.at(-1).rotateY(.20+i*Math.PI/3).translate(0,5.76,-1.52);
  }
  const hub=[.42,6.44,12.55];
  f.rod([0,hub[1],hub[2]],hub,.18,"metal");
  for(let i=0;i<4;i++){
    f.slab([[.10,-.09],[2.08,-.12],[2.24,.06],[.25,.14]],0,.052,"dark");
    f.parts.at(-1).rotateY(i*Math.PI/2+.40).rotateZ(Math.PI/2).translate(...hub);
  }
}
