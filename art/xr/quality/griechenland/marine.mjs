import {TorusGeometry} from "three";
import {panel, seam} from "../bundesheer/modelloberflaechen.mjs";
import {bridge, mast, rails} from "../kroatien/jadran.mjs";

const sides = [-1, 1];
const plating = 0x849397, pale = 0xa5b2b3, deck = 0x59686a;
const graphite = 0x434e51, redLead = 0x77483f, chalk = 0xd7ddd4;

// Hull stations are fractions of length and beam. The last field rakes the stem at deck level.
const cruiser = [
  [-.5,.022,1.18,0],[-.455,.32,1.15,0],[-.36,.67,1.09,0],[-.22,.93,1.02,0],
  [-.05,1,1,0],[.19,1,1,0],[.38,.95,1,0],[.5,.82,1,0],
];
const lettering = {
  A: [[[0,1],[.45,0],[.9,1]],[[.20,.60],[.71,.60]]],
  F: [[[0,1],[0,0],[.85,0]],[[0,.47],[.67,.47]]],
  L: [[[0,0],[0,1],[.86,1]]],
  0: [[[.17,0],[.71,0],[.87,.16],[.87,.84],[.71,1],[.17,1],[0,.83],[0,.17],[.17,0]]],
  1: [[[.19,.21],[.52,0],[.52,1]]],
  2: [[[0,.15],[.15,0],[.69,0],[.85,.15],[.85,.32],[0,1],[.85,1]]],
  3: [[[0,0],[.83,0],[.83,.32],[.61,.49],[.83,.64],[.83,1],[0,1]],[[.20,.49],[.61,.49]]],
  4: [[[.68,1],[.68,0],[0,.64],[.89,.64]]],
  5: [[[.84,0],[0,0],[0,.43],[.66,.43],[.84,.57],[.84,.85],[.68,1],[0,1]]],
  6: [[[.77,0],[.31,0],[0,.36],[0,.86],[.14,1],[.70,1],[.85,.85],[.85,.58],[.71,.45],[0,.45]]],
  7: [[[0,0],[.88,0],[.25,1]]],
};
function pennant(f,rings,text,height) {
  // Project the lettering onto the flared shoulder, mirrored in position for a legible port side.
  const stern=rings.at(-1)[0][2], middle=-stern*.60;
  for(const side of sides) {
    const edge=side<0?0:1, chine=side<0?9:2;
    function point(z,v) {
      const j=rings.findIndex(r=>r[edge][2]>z);
      const a=rings[j-1],b=rings[j],t=(z-a[edge][2])/(b[edge][2]-a[edge][2]);
      const x=a[edge][0]+(b[edge][0]-a[edge][0])*t, y=a[edge][1]+(b[edge][1]-a[edge][1])*t;
      const lowX=a[chine][0]+(b[chine][0]-a[chine][0])*t, lowY=a[chine][1]+(b[chine][1]-a[chine][1])*t;
      const down=.70+height*v;
      return [x+(lowX-x)*down/(y-lowY)+side*.055,y-down,z];
    }
    Array.from(text).forEach((glyph,i)=>{
      for(const stroke of lettering[glyph]) {
        seam(f,stroke.map(([u,v])=>point(middle-side*(i*1.24+u-2.25)*height*.76,v)),height*.047,chalk);
      }
    });
  }
}
function surfaceHull(f, w, l, h, stations = cruiser) {
  const rings = stations.map(([z,b,y,rake]) => {
    const edge = w*b/2;
    return [[-edge,h*y,l*(z+rake)],[edge,h*y,l*(z+rake)],
      [edge*.93,h*.42,l*z],[edge*.925,h*.36,l*z],[edge*.74,h*.10,l*(z*.994)],
      [edge*.31,0,l*(z*.97)],[-edge*.31,0,l*(z*.97)],[-edge*.74,h*.10,l*(z*.994)],
      [-edge*.925,h*.36,l*z],[-edge*.93,h*.42,l*z]];
  });
  const colours = [deck,plating,graphite,redLead,redLead,redLead,redLead,redLead,graphite,plating];
  for (let j=1; j<rings.length; j++) {
    const a=rings[j-1], b=rings[j];
    for (let i=0; i<a.length; i++) {
      const k=(i+1)%a.length;
      panel(f,[a[i],a[k],b[k],b[i]],colours[i]);
    }
  }
  for (const r of [rings[0],rings.at(-1)]) {
    for (let i=0; i<4; i++) {
      panel(f,[r[(10-i)%10],r[i+1],r[i+2],r[9-i]],[plating,graphite,redLead,redLead][i]);
    }
  }
  for (const i of [0,1]) {
    const points=[];
    for (let j=0;j<rings.length-1;j++) {
      const a=rings[j][i], b=rings[j+1][i], count=Math.ceil((b[2]-a[2])/4.1);
      for(let k=0;k<count;k++) points.push(a.map((v,d)=>v+(b[d]-v)*k/count));
    }
    points.push(rings.at(-1)[i]);
    rails(f,points,.96,.057);
  }
  return rings;
}

// Faceted deckhouses with a narrower upper footprint. Each tier has its own aft offset.
function house(f,z,bottom,w,d,h,topW=w,topD=d,shift=0,colour=pale) {
  function rim(y,width,length,center) {
    const x=width/2, front=center-length/2, back=center+length/2, cut=Math.min(width*.13,length*.12);
    return [[-x+cut,y,front],[x-cut,y,front],[x,y,front+cut],[x,y,back-cut],
      [x-cut,y,back],[-x+cut,y,back],[-x,y,back-cut],[-x,y,front+cut]];
  }
  const low=rim(bottom,w,d,z), high=rim(bottom+h,topW,topD,z+shift);
  for(let i=0;i<low.length;i++) {
    const j=(i+1)%low.length;
    panel(f,[low[i],low[j],high[j],high[i]],colour);
  }
  panel(f,high,deck);
}
function sideLights(f,w,y,start,count,step) {
  for (const s of sides) for(let i=0;i<count;i++) {
    f.box(s*(w/2+.015),y,start+i*step,.10,.66,1.03,"glass");
  }
}
function boat(f,x,y,z,l,colour) {
  f.egg(x,y,z,l*.36,l*.17,l,colour);
  f.egg(x,y+l*.051,z+.04,l*.27,l*.095,l*.79,graphite);
  f.box(x,y+l*.105,z,l*.27,.16,l*.094,pale);
}
function flightDeck(f,z,y,w,d) {
  // Painted circle, landing H and an inset edge line across the after end.
  f.box(0,y,z,w,.16,d,deck);
  f.part(new TorusGeometry(w*.29,.095,5,36),chalk,0,y+.094,z,Math.PI/2);
  for (const s of sides) f.box(s*w*.064,y+.102,z,.20,.06,w*.24,chalk);
  f.box(0,y+.106,z,w*.14,.07,.20,chalk);
  f.box(0,y+.100,z+d*.42,w*.87,.05,.16,chalk);
}
function hangarDoor(f,y,z,w,h) {
  f.box(0,y,z,w,h,.20,graphite);
  for(let i=1;i<=6;i++) f.box(0,y-h/2+i*h/7,z+.12,w*.97,.11,.11,plating);
}
function funnel(f,z,bottom,w,d,h) {
  house(f,z,bottom,w,d,h,w*.78,d*.77,.9,plating);
  house(f,z+.9,bottom+h,w*.81,d*.79,.78,w*.79,d*.77,0,graphite);
}
function hydra(f,{size:[w,l]}) {
  pennant(f,surfaceHull(f,w,l,9.3),"F452",2.06);
  house(f,-8.3,9.18,12.8,37.2,3.2);
  sideLights(f,12.8,11.2,-20,8,3.5);
  house(f,-16.3,12.38,11.6,17.0,3.05);
  bridge(f,0,15.43,-17.6,11.7,9.3,3.0);
  mast(f,0,15.50,-10.0,15.2);
  for(const s of sides) {
    f.rod([s*2.02,15.55,-8.01],[s*.44,26.3,-9.77],.23,plating);
    for(let i=0;i<3;i++) {
      const y=16.0+i*2.87;
      f.rod([s*(1.85-i*.36),y,-8.26-i*.37],[-s*(1.48-i*.36),y+2.87,-8.63-i*.37],.13,plating);
    }
  }
  f.box(0,27.17,-10.0,4.8,.81,.54,graphite);
  f.rod([0,30.2,-10],[0,33.1,-10],.15,graphite);
  f.egg(0,22.2,-9.8,2.9,1.8,2.4,pale);
  funnel(f,1.9,12.2,6.3,7.9,7.5);
  house(f,19.6,9.26,12.7,22.9,6.3,11.6,21.6);
  hangarDoor(f,12.10,30.50,8.5,5);
  mast(f,0,15.53,12.2,7.3);
  flightDeck(f,43.4,9.38,12.25,22.0);
  for(const s of sides) {
    boat(f,s*5.35,13.06,5.1,6.15,graphite);
    f.egg(s*4.3,16.21,20.1,1.6,1.57,1.6,pale);
  }
  house(f,-36.7,10.0,4.2,4.7,2.45,3.4,3.6);
}
function kimon(f,{size:[w,l]}) {
  const stations=cruiser.map(st=>[...st]);
  stations[0]=[-.5,.020,1.17,.034];
  stations[1]=[-.447,.32,1.14,.005];
  pennant(f,surfaceHull(f,w,l,10.4,stations),"F601",2.22);
  house(f,1.1,10.36,16,60.5,5.80,14.2,55.8,1.4);
  house(f,-11.7,16.16,13.85,26.4,3.55,12.8,22.0,.65);
  bridge(f,0,19.71,-15.6,12.4,10.3,2.8);
  house(f,-7.9,19.69,9.95,9.8,9.25,6.65,6.5,.38);
  for(const s of sides) {
    panel(f,[[s*4.59,22.3,-10.35],[s*4.59,22.3,-5.3],[s*3.71,27.16,-5.45],[s*3.71,27.16,-10.24]],0x65777b);
  }
  house(f,-7.52,28.94,6.45,6.25,2.7,4.65,4.55,0,pale);
  f.rod([0,31.64,-7.51],[0,36.72,-7.51],.21,graphite,.12);
  for(const s of sides) f.egg(s*5.19,20.32,-1.20,2.25,2,2.25,pale);
  funnel(f,6.55,16.16,7.8,8,5.6);
  hangarDoor(f,13.10,30.66,9.10,4.64);
  flightDeck(f,44.4,10.49,14.2,24);
  house(f,-37.5,11.08,4.65,5.3,2.38,3.7,4.25);
}
function papanikolis(f) {
  const body=0x39464a, upper=0x475559;
  f.hull([[-32.65,.16,3.9,.32],[-31.7,1.93,3.9,2.10],[-29,3.37,3.90,3.48],[-24,3.85,3.93,3.88],
    [-16,3.98,3.97,4.0],[11,3.98,3.97,4],[17.4,3.77,3.93,3.75],[22.6,3.12,3.9,3.05],
    [27,2.13,3.93,2.08],[31,1.04,3.91,1.04],[32.65,.26,3.9,.29]],body,24);
  f.slab([[-.7,-22],[.7,-22],[1.06,-17],[1.06,13],[.63,19],[-.63,19],[-1.06,13],[-1.06,-17]],7.81,.19,upper);
  house(f,-10.3,7.58,2.09,9.9,4.05,1.64,7.57,.43,upper);
  for(const [z,h] of [[-11.37,1.63],[-9.92,1.21]]) f.rod([0,11.63,z],[0,11.63+h,z],.115,graphite);
  for(const z of [-18.8,2.7,12.7]) {
    f.rod([0,8.003,z],[0,8.060,z],.48,graphite);
    f.rod([0,8.06,z],[0,8.09,z],.36,upper);
  }
  f.slab([[-.7,22.1],[-3.95,25.17],[-3.68,26.37],[-.4,25.8],[.4,25.8],
    [3.68,26.37],[3.95,25.17],[.7,22.1]],3.88,.24,body);
  for(const s of sides) {
    panel(f,[[0,3.93,22.7],[0,3.93+s*3.62,25.8],[0,3.93+s*3.55,27.65],[0,3.93,26.9]],upper);
    f.box(s*1.06,10.75,-11.42,.21,.36,1.11,graphite);
  }
}
function lesvos(f,{size:[w,l]}) {
  const stations=cruiser.map(st=>[...st]);
  stations[0]=[-.5,.26,1.05,.023];
  stations[1]=[-.455,.58,1.06,0];
  pennant(f,surfaceHull(f,w,l,7.3,stations),"L176",1.98);
  // The centreline and lower return describe the paired, closed bow doors.
  const z=-l*.5;
  seam(f,[[0,3.16,z-.055],[0,7.69,z+l*.023-.055]],.11,graphite);
  for(const s of sides) {
    seam(f,[[s*1.78,3.16,z],[s*3.61,3.16,z+4.1],[s*4.51,7.72,z+5.63]],.1,graphite);
  }
  house(f,16.9,7.22,13.3,34.2,4.0);
  house(f,15.5,11.22,12.3,23.2,3.32);
  sideLights(f,13.3,9.93,3.8,8,3.42);
  bridge(f,0,14.54,10.42,13.01,9.62,2.85);
  mast(f,0,17.4,12.2,10.98);
  for(const s of sides) {
    f.box(s*4.9,15.11,22.3,2.10,6.0,3.28,plating,-.12);
    f.box(s*4.9,18.25,22.72,2.18,.74,3.32,graphite,-.12);
    for(const zz of [-26.8,-12.5]) {
      boat(f,s*4.39,8.23,zz,9.24,plating);
      for(const dz of [-3,3]) {
        seam(f,[[s*2.04,7.61,zz+dz],[s*2.04,11.36,zz+dz],[s*4.14,12.13,zz+dz]],.16,pale);
        f.rod([s*4.14,12.13,zz+dz],[s*4.14,8.79,zz+dz],.064,graphite);
      }
    }
  }
  flightDeck(f,44.63,7.39,12.15,19.75);
}
function prometheus(f,{size:[w,l]}) {
  pennant(f,surfaceHull(f,w,l,12.3),"A374",2.60);
  house(f,18.6,12.21,18.2,41.2,4.1);
  house(f,18.1,16.31,15.82,31,3.35);
  sideLights(f,18.2,14.5,1.5,10,3.6);
  sideLights(f,15.82,18.1,5.2,8,3.65);
  house(f,12.5,19.66,14.10,17.8,2.73);
  bridge(f,0,22.39,10.8,15.72,9.93,2.85);
  mast(f,0,25.24,12.3,9.25);
  funnel(f,25.0,19.66,7.62,7.3,6.9);
  for(const z of [-31.6,-11.3]) {
    for(const s of sides) {
      f.rod([s*5.20,12.4,z],[s*6.53,24.55,z+.6],.62,pale,.42);
      f.rod([s*5.55,13.28,z-3.2],[s*6.12,19.21,z+.32],.26,plating);
      f.rod([s*6.52,24.5,z+.6],[s*7.61,14.05,z+5.0],.075,graphite);
    }
    f.rod([-6.53,23.21,z+.55],[6.53,23.21,z+.55],.31,pale);
    f.box(0,12.68,z+5.5,8.27,.74,5.85,plating);
  }
  for(const s of sides) {
    boat(f,s*8.12,16.95,21.4,6.54,0xbf7042);
    f.rod([s*2.64,12.53,-44],[s*2.64,12.53,-4],.22,plating);
  }
  flightDeck(f,54.8,12.41,17.3,29.0);
}
function olympias(f) {
  const wood=0xa27146, darkWood=0x614331, plank=0xc39b65, trim=0xb04735;
  const stations=[[-16.3,.09,3.73],[-14.41,.69,2.89],[-11.0,1.77,2.58],[-7.5,2.32,2.46],
    [-4.5,2.55,2.46],[5.25,2.55,2.46],[9.25,2.24,2.52],[12.4,1.68,2.80],[14.65,.73,3.32],[15.77,.11,4.18]];
  const rings=stations.map(([z,x,h])=>[[-x,h,z],[x,h,z],[x*.95,h*.77,z],[x*.77,h*.48,z],
    [x*.42,h*.18,z],[0,.10,z],[-x*.42,h*.18,z],[-x*.77,h*.48,z],[-x*.95,h*.77,z]]);
  for(let j=1;j<rings.length;j++) {
    for(let i=0;i<rings[j].length;i++) {
      const k=(i+1)%rings[j].length;
      panel(f,[rings[j-1][i],rings[j-1][k],rings[j][k],rings[j][i]],i===0?darkWood:[wood,plank,wood,darkWood][Math.min(i-1,8-i)%4]);
    }
  }
  for (const i of [0,1]) seam(f,rings.map(r=>r[i]),.105,trim);
  for(const [x,w] of [[-1.86,.71],[1.86,.71],[0,.69]]) {
    f.box(x,2.66,0,w,.22,18,plank);
  }
  for(let j=0;j<22;j++) {
    const z=-9.15+j*.88;
    const a=stations.findIndex(st=>st[0]>z);
    const [za,xa,ha]=stations[a-1], [zb,xb,hb]=stations[a], u=(z-za)/(zb-za);
    const x=xa+(xb-xa)*u, h=ha+(hb-ha)*u;
    f.box(0,h+.035,z,x*1.96,.09,.16,wood);
    for(const s of sides) for(let tier=0;tier<3;tier++) {
      const offset=z+tier*.18, silhouette=[];
      for(let k=0;k<8;k++) {
        const angle=k*Math.PI/4, zz=offset+Math.cos(angle)*.17;
        const yy=.59+tier*.17+Math.sin(angle)*.035;
        const xx=yy<.77 ? .77+.18*(yy-.48)/.29 : .95+.05*(yy-.77)/.23;
        silhouette.push([s*((x+(xb-xa)*(zz-z)/(zb-za))*xx+.028),h*yy,zz]);
      }
      panel(f,silhouette,0x493a2c);
    }
  }
  // Bronze-tinted stem cap, painted eyes and the compact curled stern of the display form.
  f.hull([[-18.6,.10,.63,.12],[-18.2,.27,.69,.23],[-16.47,.34,.74,.31],[-15.11,.45,.90,.40]],0x9b8054);
  seam(f,[[0,3.62,-16.24],[0,4.05,-16.56],[0,4.24,-16.44]],.14,darkWood);
  seam(f,[[0,4.10,15.70],[0,4.98,16.38],[0,5.49,16.24],[0,5.65,15.75],[0,5.45,15.41]],.21,wood);
  // Berthed configuration in the museum photograph: bare masts, no yards
  // across the beam. Mast heights are estimates from the fixed hull length.
  for(const [foot,headZ,headY,r] of [[-10.0,-10.72,8.2,.14],[-2.2,-2.35,14.4,.20]]){
    const head=[0,headY,headZ];
    f.rod([0,2.46,foot],head,r,wood,r*.53);
    for(const s of sides)for(const offset of [-2.3,2.3])
      f.rod([s*(foot<-5?1.55:2.45),2.60,foot+offset],head,.028,darkWood);
  }
  for(const s of sides) {
    const z=-13.43, x=s*1.02;
    f.egg(x,2.43,z,.19,.39,.79,chalk);
    f.egg(x+s*.075,2.44,z,.12,.26,.29,graphite);
    seam(f,[[s*1.95,2.47,10.4],[s*2.41,1.04,12.50],[s*2.55,.59,13.21]],.096,darkWood);
  }
}
const vessels={hydra,kimon,papanikolis,lesvos,prometheus,olympias};
export function vessel(f,row) {
  vessels[row.id](f,row);
}
