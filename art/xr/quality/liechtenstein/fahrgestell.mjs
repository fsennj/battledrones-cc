import {Shape,ExtrudeGeometry} from "three";
import {panel,parkedWiper,seam} from "../bundesheer/modelloberflaechen.mjs";

export const red=0xb92e32,white=0xe1e2d9,yellow=0xe6d649,blue=0x274c80,glass=0x4d6872,
  seal=0x303c40,metal=0x919a98,graphite=0x485051,sides=[-1,1];
export function wheel(f,x,y,z,r,t){
  const sign=Math.sign(x)||1,a=x-sign*t/2,b=x+sign*t/2;
  f.rod([a,y,z],[b,y,z],r*.95,"rubber");
  f.rod([a+sign*.025,y,z],[b-sign*.025,y,z],r,"rubber");
  for(const [offset,radius,ink] of [[.005,.66,graphite],[.018,.52,metal],[.031,.24,graphite]]){
    f.rod([b,y,z],[b+sign*offset,y,z],r*radius,ink);
  }
  for(let j=0;j<7;j++){
    const angle=j*2*Math.PI/7;
    f.box(b+sign*.026,y+r*.38*Math.cos(angle),z+r*.38*Math.sin(angle),.028,r*.085,r*.075,seal,angle);
  }
}
export function axles(f,w,stations,r){
  f.box(0,r*1.10,(stations[0]+stations.at(-1))/2,w*.52,r*.47,stations.at(-1)-stations[0]+r*1.6,graphite);
  for(const z of stations){
    f.rod([-w*.405,r,z],[w*.405,r,z],r*.16,graphite);
    for(const s of sides)wheel(f,s*w*.422,r,z,r,w*.126);
  }
}
// Extruded side elevation. Wheel openings are part of the silhouette.
export function sill(f,w,z0,z1,base,top,stations,r,ink,bonnet){
  const shape=new Shape(),pts=[[z0,base]];
  for(const z of stations){
    const radius=r+.061;
    if(z-radius<z0||z+radius>z1)continue;
    pts.push([z-radius,base]);
    for(let j=0;j<=16;j++){const a=Math.PI-j*Math.PI/16;pts.push([z+radius*Math.cos(a),r+radius*Math.sin(a)]);}
    pts.push([z+radius,base]);
  }
  pts.push([z1,base],[z1,top],[z0,top]);
  pts.forEach(([z,y],i)=>i?shape.lineTo(-z,y):shape.moveTo(-z,y));shape.closePath();
  const body=new ExtrudeGeometry(shape,{depth:w,bevelEnabled:false}).rotateY(Math.PI/2);
  if(bonnet){
    const positions=body.getAttribute("position");
    for(let i=0;i<positions.count;i++){
      const z=positions.getZ(i),nose=Math.max(0,Math.min(1,(bonnet.end-z)/(bonnet.end-z0)));
      const x=positions.getX(i)-w/2,y=positions.getY(i);
      positions.setXYZ(i,w/2+x*(1-.105*nose*nose),y-bonnet.drop*nose*Math.max(0,(y-base)/(top-base)),z);
    }
    body.computeVertexNormals();
  }
  f.part(body,ink,-w/2);
}
export function lightbar(f,x,y,z,w){
  f.box(x,y,z,w,.055,.21,graphite);f.box(x,y+.062,z,w*.97,.084,.182,0x9faeae);
  for(const s of sides){
    f.box(x+s*w*.38,y+.076,z,w*.211,.104,.19,0x32648a);
    f.box(x+s*w*.381,y+.080,z-.098,w*.142,.036,.011,0x87b8ce);
  }
}
export function sideStripe(f,w,points,thickness,col){
  for(const s of sides)for(let i=1;i<points.length;i++){
    const [z0,y0]=points[i-1],[z1,y1]=points[i],x=s*w;
    panel(f,[[x,y0,z0],[x,y1,z1],[x,y1+thickness,z1],[x,y0+thickness,z0]],col);
  }
}
function upper(f,w,nose,start,end,tail,belt,roof,ink){
  const sections=[[nose,w*.47,belt+.02],[start,w*.455,roof-.04],[start+.14,w*.448,roof],[end,w*.446,roof],[tail,w*.464,belt+.055]];
  const rings=sections.map(([z,half,y])=>[[-w*.489,belt,z],[-half,y-.049,z],[-half*.89,y,z],[half*.89,y,z],[half,y-.049,z],[w*.489,belt,z]]);
  for(let j=1;j<rings.length;j++)for(let i=0;i<5;i++)panel(f,[rings[j-1][i],rings[j-1][i+1],rings[j][i+1],rings[j][i]],ink);
  panel(f,rings[0],ink);panel(f,rings.at(-1),ink);
}
// Both panes and the wipers follow the rake of the actual front face.
export function glazingCab(f,{w,front,glassBase,roofStart,roofEnd,rear,belt,roof,ink,divisions,split=false,rearGlass=true,roofBand=0}){
  upper(f,w,glassBase,roofStart,roofEnd,rear,belt,roof,ink);
  const height=roof-belt,span=roofStart-glassBase;
  const face=(x,t,offset)=>[x*w*(.462-.038*t),belt+t*height,glassBase+t*span-offset];
  for(const [bottom,top,width,offset,c] of [[.035,.938-roofBand,1,.027,seal],[.085,.87-roofBand,.956,.039,glass]]){
    panel(f,[face(-width,bottom,offset),face(width,bottom,offset),face(width,top,offset),face(-width,top,offset)],c);
  }
  if(split)seam(f,[face(0,.065,.046),face(0,.909,.046)],.019,graphite);
  const faceZ=y=>glassBase+(y-belt)*span/height-.055;
  for(const s of sides)parkedWiper(f,s*w*.20,w*.385,belt+height*.088,faceZ);
  let za=glassBase+.10;
  for(const [i,zb] of divisions.entries()){
    const angled=i===0?roofStart-glassBase:0;
    for(const s of sides){
      const point=(z,t,offset)=>[s*(w*(.489-.035*t)+offset),belt+t*height,z];
      for(const [pad,low,hi,offset,c] of [[0,.065,.86-roofBand,.023,seal],[.044,.123,.794-roofBand,.036,glass]]){
        panel(f,[point(za+pad+angled*low,low,offset),point(zb-pad,low,offset),point(zb-pad,hi,offset),point(za+pad+angled*hi,hi,offset)],c);
      }
      f.box(s*w*.498,belt-.13,zb-.13,.034,.045,.16,graphite);
    }
    za=zb+.083;
  }
  if(rearGlass){
    for(const s of sides){
      const p=(x,t)=>[x*w*.442,belt+t*height,rear+(roofEnd-rear)*t+.026];
      panel(f,[p(s*.045,.15),p(s*.94,.15),p(s*.89,.80-roofBand),p(s*.045,.80-roofBand)],glass);
    }
  }
  for(const s of sides){
    const z=Math.max(front+.26,glassBase+.28);
    f.rod([s*w*.465,belt+.13,z],[s*w*.565,belt+.205,z],.028,graphite);
    f.box(s*w*.565,belt+.27,z,.106,.196,.15,seal);
  }
}
export function noseLights(f,w,z,y,pale=false){
  f.box(0,y,z,w*.56,.214,.053,pale?graphite:seal);
  for(let j=0;j<3;j++)f.box(0,y-.076+j*.077,z-.038,w*.525,.025,.017,metal);
  for(const s of sides){
    f.box(s*w*.389,y+.016,z,w*.155,.184,.06,seal);
    f.box(s*w*.381,y+.020,z-.038,w*.123,.128,.028,"cream");
    f.box(s*w*.451,y+.011,z-.044,.056,.095,.030,0xcf8547);
  }
}
