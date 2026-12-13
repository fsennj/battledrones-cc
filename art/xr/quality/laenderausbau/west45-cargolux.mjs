import {BufferGeometry,Float32BufferAttribute} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const white=0xefefec, aluminum=0xb6bec1, tyres=0x282d32, frame=0x56616a;
const red=0xb3163b, blue=0x19799f, glass=0x243943, sides=[-1,1];
// Longitudinal stations in metres: z, half-beam, centre, lower and upper radii.
// Only the forward stations rise above the full-length main cargo deck.
const body=[
  [-38.125,.08,5.72,.08,.08],[-37.8,.70,5.72,.62,.77],[-36.8,1.42,5.70,1.30,1.55],
  [-35.2,2.03,5.68,1.86,2.39],[-33.4,2.47,5.68,2.36,3.15],[-32,2.71,5.68,2.58,3.87],
  [-30.6,2.91,5.69,2.77,4.24],[-28.4,3.09,5.69,2.97,4.40],[-24,3.22,5.69,3.14,4.41],
  [-22,3.24,5.69,3.18,4.24],[-19,3.24,5.69,3.18,3.76],[-15.7,3.24,5.69,3.18,3.35],
  [-13.1,3.24,5.69,3.18,3.23],[17.5,3.24,5.69,3.18,3.23],[22,3.13,5.80,3.04,3.08],
  [26.7,2.83,6.05,2.68,2.71],[30.8,2.33,6.43,2.12,2.24],[34.1,1.59,6.82,1.38,1.55],
  [36.6,.75,7.12,.62,.74],[38.125,.08,7.32,.08,.10]
];
const lerp=(a,b,q)=>a+(b-a)*q;
function ring(z){
  const i=Math.max(1,body.findIndex(r=>r[0]>=z)),a=body[i-1],b=body[i];
  return a.map((n,j)=>lerp(n,b[j],(z-a[0])/(b[0]-a[0])));
}
function skin(z,angle,side,offset=0){
  const [,w,y,lower,upper]=ring(z),v=Math.cos(angle);
  return [side*(w+offset)*Math.sin(angle),y+v*((v>0?upper:lower)+offset),z];
}
function canvas(f,verts,ink){
  const g=new BufferGeometry();g.setAttribute("position",new Float32BufferAttribute(verts,3));f.part(g,ink);
}
function shell(f){
  const tris=[],n=40;
  for(let i=1;i<body.length;i++)for(let j=0;j<n;j++){
    const a=j*2*Math.PI/n,b=(j+1)*2*Math.PI/n;
    const p=skin(body[i-1][0],a,1),q=skin(body[i][0],a,1),r=skin(body[i][0],b,1),t=skin(body[i-1][0],b,1);
    tris.push(...p,...q,...t,...q,...r,...t);
  }
  canvas(f,tris,white);
}
function ribbon(f,side,rows,ink){
  const zz=[...new Set([...rows.map(r=>r[0]),...body.map(r=>r[0]).filter(z=>z>rows[0][0]&&z<rows.at(-1)[0])])].sort((a,b)=>a-b);
  function band(z){const i=Math.max(1,rows.findIndex(r=>r[0]>=z)),a=rows[i-1],b=rows[i];
    return a.slice(1).map((v,j)=>lerp(v,b[j+1],(z-a[0])/(b[0]-a[0])));}
  for(let i=1;i<zz.length;i++){
    const start=zz[i-1],end=zz[i],n=Math.max(1,Math.ceil((end-start)/1.5));
    for(let k=0;k<n;k++){
      const za=lerp(start,end,k/n),zb=lerp(start,end,(k+1)/n),a=band(za),b=band(zb);
      const section=(z,angles,t)=>skin(z,lerp(angles[0],angles[1],t),side,.048);
      const m=Math.max(1,Math.ceil(Math.max(a[1]-a[0],b[1]-b[0])/.10));
      for(let j=0;j<m;j++)panel(f,[section(za,a,j/m),section(zb,b,j/m),section(zb,b,(j+1)/m),section(za,a,(j+1)/m)],ink);
    }
  }
}
function glazing(f,side){
  // A swept six-pane flight deck, one crew-door pane and three small upper-deck ports.
  for(const points of [
    [[-33.91,.07],[-33.16,.55],[-32.46,.59],[-33.10,.09]],
    [[-33.04,.59],[-32.59,.82],[-31.85,.84],[-32.35,.63]],
    [[-32.46,.86],[-31.72,1.03],[-30.99,1.00],[-31.72,.86]]
  ])panel(f,points.map(([z,a])=>skin(z,a,side,.058)),glass);
  for(const [z,width] of [[-28.77,.84],[-27.02,.31],[-26.43,.31],[-25.84,.31]]){
    const p=[[z-width*.45,.94],[z+width*.45,.94],[z+width*.50,.958],[z+width*.47,1.062],[z-width*.45,1.062],[z-width*.50,1.034]];
    panel(f,p.map(([zz,a])=>skin(zz,a,side,.056)),glass);
  }
}
function wordmark(f,s){
  const curve=(cx,cy,a,b)=>Array.from({length:16},(_,i)=>[cx+.39*Math.cos(lerp(a,b,i/15)),cy+.42*Math.sin(lerp(a,b,i/15))]);
  const oval=curve(.44,.45,0,2*Math.PI),open=curve(.45,.45,.23*Math.PI,1.77*Math.PI);
  const glyphs=[
    [open],[oval,[[.84,.86],[.84,.05]]],[[[.12,.04],[.12,.85]],[[.12,.63],[.29,.78],[.51,.85],[.71,.85]]],
    [oval,[[.84,.86],[.84,.03],[.80,-.24],[.63,-.37],[.33,-.38],[.12,-.29]]],[oval],
    [[[.43,.04],[.43,1.22]]],[[[.10,.86],[.10,.32],[.16,.13],[.34,.04],[.55,.05],[.76,.21],[.83,.40]],[[.83,.86],[.83,.04]]],
    [[[.08,.85],[.85,.04]],[[.81,.85],[.09,.04]]]
  ];
  // Draw on the skin in side-view coordinates so the two titles both read left to right.
  const step=2.04,center=-22.22;
  for(const [i,paths] of glyphs.entries())for(const path of paths)for(let j=1;j<path.length;j++){
    const a=path[j-1],b=path[j],dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy);
    const vx=-dy/n*.073,vy=dx/n*.073;
    const P=(x,y)=>skin(center-s*(i+x-3.92)*step,1.665-y*.57,s,.079);
    const steps=Math.max(1,Math.ceil(n/.14));
    for(let k=0;k<steps;k++){
      const x=lerp(a[0],b[0],k/steps),y=lerp(a[1],b[1],k/steps);
      const xx=lerp(a[0],b[0],(k+1)/steps),yy=lerp(a[1],b[1],(k+1)/steps);
      panel(f,[P(x+vx,y+vy),P(xx+vx,yy+vy),P(xx-vx,yy-vy),P(x-vx,y-vy)],0x20282e);
    }
  }
}
function aerofoil(f,s,stations,ink){
  const shape=([x,y,z,chord,thickness])=>[[s*x,y,z],[s*x,y+thickness,z+chord*.28],[s*x,y+thickness*.19,z+chord],[s*x,y-thickness*.30,z+chord*.29]];
  for(let i=1;i<stations.length;i++){
    const a=shape(stations[i-1]),b=shape(stations[i]);for(let j=0;j<4;j++)panel(f,[a[j],b[j],b[(j+1)%4],a[(j+1)%4]],ink);
  }
}
function engine(f,x,y,z){
  // Pale intake lips, recessed fans, a tapered dark exhaust and separate pylon.
  const outer=[[-2.40,1.33],[-2.18,1.43],[-1.52,1.49],[.18,1.43],[1.40,1.19],[1.80,1.10]];
  f.hull(outer.map(([dz,r])=>[z+dz,r,y,r]),white,28);f.parts.at(-1).translate(x,0,0);
  f.rod([x,y,z-2.42],[x,y,z-2.49],1.30,aluminum);f.rod([x,y,z-2.50],[x,y,z-2.52],1.13,0x25343c);
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8,p=(r,b)=>[x+r*Math.cos(a+b),y+r*Math.sin(a+b),z-2.53];
    panel(f,[p(.24,0),p(1.08,.25),p(1.06,.33),p(.24,.16)],0x63717a);
  }
  f.egg(x,y,z-2.5,.48,.48,.37,aluminum);
  f.rod([x,y,z+.8],[x,y,z+2.74],.95,frame,.67);f.rod([x,y,z+2.75],[x,y,z+3.19],.65,0x46515a,.22);
  f.hull([[z-.70,.10,y+1.46,.12],[z+.23,.24,y+1.78,.60],[z+2.85,.19,y+2.15,.45],[z+3.45,.07,y+2.24,.21]],aluminum);
  f.parts.at(-1).translate(x,0,0);
}
function wheels(f,x,z,nose=false){
  const r=nose?.54:.66,track=nose?.34:.53,s=Math.sign(x);
  const axles=nose?[z]:[z-.86,z+.86];
  f.rod([x,r,z],[x+(nose?0:-s*.20),nose?3.05:3.43,z+.12],nose?.14:.21,aluminum);
  f.rod([x,r+.29,z],[x,nose?2.34:2.60,z-.68],.09,frame);
  if(!nose)f.rod([x,r,z-.93],[x,r,z+.93],.16,frame);
  for(const zz of axles)for(const side of sides){
    const xx=x+side*track,outer=xx+side*.18;
    f.rod([xx-.18,r,zz],[xx+.18,r,zz],r,tyres);
    f.rod([outer,r,zz],[outer+side*.033,r,zz],r*.52,aluminum);
    f.rod([outer+side*.034,r,zz],[outer+side*.044,r,zz],r*.21,frame);
  }
}
export function cargoluxFreighter(f){
  shell(f);
  for(const s of sides){
    glazing(f,s);wordmark(f,s);
    ribbon(f,s,[[-13.9,1.35,1.50],[10,1.32,1.48],[15,1.26,1.47],[18,1.06,1.47],[20.6,.69,1.47],[22.5,0,1.48],[28,0,1.47],[33,0,1.28],[35.7,0,.98]],red);
    ribbon(f,s,[[-13.9,1.55,1.71],[17,1.55,1.71],[24,1.55,1.72],[29,1.49,1.70],[33,1.30,1.58],[35.7,.98,1.29]],blue);
    const door=[];for(let j=0;j<=20;j++)door.push(skin(-32.18+Math.cos(j*Math.PI/20)*.31,.70+j/20*2.05,s,.035));
    seam(f,door,.017,0x949c9e);
    aerofoil(f,s,[[1.85,4.46,-8.3,16.8,1.27],[8.3,4.52,-4.1,12.65,.81],[17,5.16,1.75,8.05,.49],[28.9,6.55,9.1,4.08,.25],[32,7.0,11.5,2.75,.16],[34.225,7.59,14.27,.35,.045]],0xcdd0cf);
    aerofoil(f,s,[[1.20,7.27,22,9.80,.63],[7.5,7.94,27.22,5.72,.34],[11.15,8.46,30.28,2.91,.14]],0xc9cdce);
    engine(f,s*10.1,3.52,-5.52); engine(f,s*21.2,4.40,1.88);
    wheels(f,s*2.04,4.92);wheels(f,s*5.04,2.69);
    f.egg(s*2.43,3.49,3.17,2.0,1.76,11.2,white);
  }
  wheels(f,0,-29.25,true);
  const fin=[[19.7,8.02],[24.02,9.96],[32.98,18.85],[33.68,19.4],[37.62,19.4],[34.25,10.65],[32.37,7.75]];
  for(const s of sides){
    const p=fin.map(([z,y])=>[s*.18,y,z]);panel(f,p,red);
    for(let j=0;j<fin.length;j++)panel(f,[p[j],p[(j+1)%p.length],[-p[(j+1)%p.length][0],...p[(j+1)%p.length].slice(1)],[-p[j][0],...p[j].slice(1)]],red);
    for(const [z,y] of [[29.48,11.54],[32.27,11.54],[30.88,13.91]]){
      const r=1.53,pt=(a)=>[s*.235,y+r*Math.cos(a),z+r*Math.sin(a)],pts=Array.from({length:6},(_,i)=>pt(i*Math.PI/3));
      seam(f,[...pts,pts[0]],.18,white);for(const i of [0,2,4])seam(f,[[s*.235,y,z],pts[i]],.15,white);
    }
  }
}
