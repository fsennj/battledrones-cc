import {Shape,ExtrudeGeometry} from "three";

const red=0xb83f41, burgundy=0x883b40, dark=0x30383b, glass=0x547078, yellow=0xe4cb54, grey=0x646a69;
const sides=[-1,1];

// Vertical silhouettes in longitudinal/height coordinates, extruded across the vehicle.
function profile(f,points,left,right,color){
  const shape=new Shape();
  points.forEach(([z,y],i)=>i?shape.lineTo(-z,y):shape.moveTo(-z,y));
  shape.closePath();
  const geometry=new ExtrudeGeometry(shape,{depth:right-left,bevelEnabled:false}).rotateY(Math.PI/2);
  f.part(geometry,color,left,0,0);
}
function flank(f,s,points,x,thickness,color){
  const lo=s*x,hi=s*(x+thickness);
  profile(f,points,Math.min(lo,hi),Math.max(lo,hi),color);
}
function tyre(f,s,z){
  const x=s*1.17,y=.72;
  f.rod([x-s*.23,y,z],[x+s*.23,y,z],.71,0x2c2d2c);
  f.rod([x+s*.23,y,z],[x+s*.251,y,z],.39,dark);
  f.rod([x+s*.251,y,z],[x+s*.267,y,z],.23,0x424548);
  for(let i=0;i<22;i++){
    const a=Math.PI*i/11;
    f.box(x,y+.69*Math.cos(a),z+.69*Math.sin(a),.45,.065,.115,0x373938,a);
  }
}
export function bakuPanther(f){
  const chassis=[[-5.42,1.25],[-5.63,1.51],[-4.82,1.7],[5.38,1.78],[5.49,1.26],[5.20,.89],[-4.77,.87]];
  profile(f,chassis,-1.01,1.01,dark);
  const box=[[-1.18,.81],[-1.18,3.34],[2.50,3.36],[5.16,3.28],[5.49,3.08],[5.58,1.32],[5.28,1.02],
    [4.99,1.01],[4.94,1.35],[4.63,1.57],[2.35,1.57],[1.98,1.30],[1.80,.81]];
  profile(f,box,-1.39,1.39,red);
  const cab=[[-5.46,1.17],[-5.63,1.54],[-5.5,1.84],[-4.94,2.72],[-4.48,3.12],[-3.35,3.41],[-2.20,3.48],[-1.19,3.32],
    [-1.19,1.24],[-1.62,1.48],[-1.92,1.63],[-3.31,1.63],[-3.61,1.28],[-3.66,.81],[-4.79,.85]];
  profile(f,cab,-1.34,1.34,dark);
  const face=[[1.80,-5.51],[2.72,-4.95],[3.11,-4.49]];
  for(let i=1;i<face.length;i++){
    const [y0,z0]=face[i-1],[y1,z1]=face[i];
    f.box(0,(y0+y1)/2,(z0+z1)/2-.015,2.51,Math.hypot(y1-y0,z1-z0)+.01,.034,glass,Math.atan2(z1-z0,y1-y0));
  }
  for(const s of sides){
    f.rod([s*.72,1.92,-5.48],[s*.19,1.99,-5.44],.018,dark);
    f.rod([s*.46,1.97,-5.453],[s*.03,2.03,-5.41],.017,dark);
    f.box(s*1.02,1.68,-5.57,.42,.034,.05,0xe5e2d8);
  }
  const sideGlass=[[[-5.43,1.63],[-4.77,2.76],[-4.40,3.07],[-3.88,3.13],[-3.88,1.89],[-4.07,1.55],[-4.05,1.12],[-4.81,1.11]],
    [[-3.75,1.99],[-3.75,3.17],[-2.97,3.32],[-2.43,3.34],[-2.43,2.17],[-3.17,2.05]],
    [[-2.30,2.19],[-2.30,3.35],[-2.11,3.36],[-1.39,3.22],[-1.39,2.22]]];
  for(const s of sides){
    sideGlass.forEach(points=>flank(f,s,points,1.341,.014,glass));
    flank(f,s,[[-3.65,.81],[-3.61,1.27],[-3.24,1.55],[-1.91,1.55],[-1.52,1.33],[-1.21,1.18],[-1.21,2.15],[-1.66,2.26],[-2.10,2.35],[-3.62,1.99],[-3.82,1.76]],1.356,.046,red);
    const stripe=[[-1.38,2.08],[-1.12,2.20],[.89,2.20],[1.18,2.08],[4.46,2.08],[4.74,2.23],[5.32,2.23],
      [5.32,2.10],[4.80,2.10],[4.52,1.95],[1.12,1.95],[.83,2.07],[-1.10,2.07],[-1.38,1.95]];
    flank(f,s,stripe,1.401,.012,yellow);
    f.box(s*1.40,1.37,-.52,.036,.91,1.18,dark);
    f.box(s*1.40,1.24,1.03,.036,.68,1.58,dark);
    f.box(s*1.425,1.04,-.52,.016,.025,1.09,grey);
    f.box(s*1.425,.96,1.03,.016,.025,1.47,grey);
    for(const z of [-2.64,2.60,4.06])tyre(f,s,z);
    for(const z of [-.86,.10,1.97,4.46])f.box(s*1.406,3.16,z,.025,.075,.13,0xe1dfc4);
    f.rod([s*1.21,2.98,-4.48],[s*1.47,3.02,-4.95],.025,dark);
    f.box(s*1.47,2.83,-5.00,.085,.31,.14,dark);
    f.box(s*1.12,3.46,-2.74,.15,.07,.58,0x4b7192);
  }
  f.box(0,1.46,-5.58,2.58,.35,.17,red);
  for(const s of sides){
    f.box(s*1.03,1.60,-5.679,.45,.052,.025,0xe4dfce);
    for(const x of [.88,1.08])f.box(s*x,1.40,-5.681,.11,.19,.021,0xdadcd4,0,0,s*-.59);
  }
  f.box(0,2.22,5.54,2.39,1.21,.10,dark);
  for(let k=0;k<8;k++)f.box(0,1.72+k*.14,5.605,2.34,.042,.045,grey);
  f.box(0,2.21,5.64,.086,1.20,.055,red);
  for(const s of sides){
    f.box(s*1.09,1.31,5.59,.29,.12,.07,burgundy);
    f.box(s*.88,1.32,5.60,.10,.07,.05,0xddb071);
  }
  f.box(0,3.44,-3.40,.54,.17,.57,burgundy);
  f.rod([0,3.47,-3.45],[0,3.75,-5.08],.083,dark,.072);
  f.rod([0,3.75,-5.08],[0,3.79,-5.28],.11,dark);
  f.rod([0,1.61,-5.59],[0,1.63,-5.90],.084,red);
}
