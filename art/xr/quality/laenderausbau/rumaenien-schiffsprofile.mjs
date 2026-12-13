import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {bridge, hull, rails} from "../kroatien/jadran.mjs";
import {TorusGeometry} from "three";

const plating=0x788384, shadow=0x515b5c, trim=0xa9adab, sides=[-1,1];

function railDeck(f,w,l,h) {
  const rings=hull(f,w,l,h);
  for(const s of sides) rails(f,rings.map(r=>r[s<0?0:1]),.67,.042);
  return rings;
}

const letters={
  "F":[[[0,0],[0,1],[.62,1]],[[0,.54],[.48,.54]]],
  "2":[[[0,.86],[.16,1],[.47,1],[.61,.82],[.58,.68],[0,0],[.65,0]]],
  "1":[[[0,.77],[.27,1],[.27,0]]],
  "7":[[[0,.99],[.62,.99],[.16,0]]],
  "6":[[[.57,.98],[.31,1],[.06,.65],[0,.22],[.13,.03],[.48,0],[.59,.15],[.56,.47],[.37,.56],[.08,.47]]]
};
function hullNumber(f,rings,word,z0,textHeight) {
  for(const s of sides) {
    const point=(x,y)=>{
      const z=z0-s*x*textHeight;
      const j=rings.findIndex(r=>r[0][2]>=z),a=rings[j-1],b=rings[j];
      const t=(z-a[0][2])/(b[0][2]-a[0][2]);
      const deckY=a[1][1]+t*(b[1][1]-a[1][1]),w=a[1][0]+t*(b[1][0]-a[1][0]);
      const yy=deckY*.71+(y-.5)*textHeight;
      const shoulder=a[2][1]+t*(b[2][1]-a[2][1]);
      return [s*(w*(.86+.14*(yy-shoulder)/(deckY-shoulder))+.036),yy,z];
    };
    [...word].forEach((ch,n)=>{for(const stroke of letters[ch])for(let i=1;i<stroke.length;i++){
      const p=([x,y])=>point(x+(n-word.length/2)*.85,y);
      f.rod(p(stroke[i-1]),p(stroke[i]),textHeight*.044,0xc3c6be);
    }});
  }
}
function tricolour(f,z,y,size) {
  f.rod([0,y-size*.85,z],[0,y+size*.88,z],size*.030,shadow);
  for(const [i,c] of [0x36598a,0xe0b24d,0xa54d41].entries()) {
    const p=(t,v)=>[size*.15*Math.sin(t*Math.PI),y+size*(v-.12*t),z+size*t];
    const a=i*.38,b=a+.38;
    panel(f,[p(a,.84),p(b,.84),p(b,.12),p(a,.12)],c);
  }
}
function lifebuoy(f,x,y,z,r) {
  f.part(new TorusGeometry(r,r*.23,6,20),0xca6542,x,y,z,0,Math.PI/2);
}

function openMast(f,z,base,h,r,ink) {
  const bottom=[[-r,base,z+r*.62],[r,base,z+r*.62],[0,base,z-r*.86]];
  const peak=[0,base+h,z];
  const point=(n,t)=>bottom[n].map((v,k)=>v+(peak[k]-v)*t);
  for(let n=0;n<3;n++) {
    f.rod(bottom[n],peak,r*.079,ink);
    for (let j=0;j<4;j++) {
      const t=j*.205,next=(n+1)%3;
      f.rod(point(n,t),point(next,t+.205),r*.046,ink);
      f.rod(point(n,t),point(next,t),r*.055,ink);
    }
  }
}

function housing(f,z,w,l,y,h,ink) {
  const rim = (u,v) => [[-u*.41,v,z-l*.50],[u*.41,v,z-l*.50],[u*.5,v,z-l*.32],
    [u*.5,v,z+l*.50],[-u*.5,v,z+l*.50],[-u*.5,v,z-l*.32]];
  const bottom=rim(w,y),top=rim(w*.79,y+h);
  for(let i=0;i<bottom.length;i++) panel(f,[bottom[i],bottom[(i+1)%6],top[(i+1)%6],top[i]],ink);
  panel(f,top,ink);
}

export function rahova(f) {
  // Broad river bow in the operator's 176 photograph. Use a flared nose plate.
  const sections=[[-22.25,1.10,1.57],[-20.1,2.71,1.65],[-14,3.73,1.63],
    [-8,4,1.60],[7.5,4,1.72],[16,3.90,1.72],[22.25,3.47,1.65]];
  const rings=sections.map(([z,w,h])=>[[-w,h,z],[w,h,z],[w*.86,.45,z],[-w*.86,.45,z]]);
  for(let j=1;j<rings.length;j++) {
    const a=rings[j-1],b=rings[j];
    for(let i=0;i<4;i++)panel(f,[a[i],b[i],b[(i+1)%4],a[(i+1)%4]],i===0?0x737f7c:shadow);
    for(const s of sides)panel(f,[[s*sections[j-1][1]*.86,.45,a[0][2]],[s*sections[j][1]*.86,.45,b[0][2]],
      [s*sections[j][1]*.79,0,b[0][2]],[s*sections[j-1][1]*.79,0,a[0][2]]],0x3f4949);
  }
  panel(f,rings[0],plating);panel(f,rings.at(-1),plating);
  f.slab(sections.map(([z,w])=>[-w*.79,z]).concat(sections.toReversed().map(([z,w])=>[w*.79,z])),0,.035,shadow);
  for(const s of sides)rails(f,rings.map(r=>r[s<0?0:1]),.56,.042);
  hullNumber(f,rings,"176",2.63,.90);
  f.box(0,1.74,-2.36,5.49,.94,13.1,shadow);
  housing(f,-2.7,5.52,7.7,2.21,2.68,plating);
  panel(f,[[-2.12,2.60,-6.57],[2.12,2.60,-6.57],[1.77,4.87,-6.57],[-1.77,4.87,-6.57]],trim);
  f.box(0,4.93,-2.70,4.50,.12,7.79,plating);
  for(let i=-1;i<=1;i++){
    f.box(i*1.14,4.23,-6.585,.84,.76,.09,trim);
    f.box(i*1.14,4.24,-6.64,.61,.54,.052,"glass");
  }
  for(const s of sides) {
    for(let j=0;j<3;j++) f.box(s*2.27,4.18,-4.18+j*1.49,.11,.55,.71,"glass");
    f.rod([s*2.62,2.38,-1.42],[s*2.77,11.65,-1.28],.062,trim,.036);
    f.egg(s*2.1,2.42,-8.20,1.1,1.1,1.38,plating);
    lifebuoy(f,s*2.77,2.63,-5.20,.35);
    f.box(s*2.37,3.44,-.58,.40,.85,.74,shadow);
    f.box(s*2.43,3.44,-.58,.33,.66,.57,plating);
    for(let j=0;j<4;j++)f.box(s*2.79,2.37+j*.32,.23,.12,.065,.40,trim);
  }
  openMast(f,-1.85,4.77,4.55,.87,shadow);
  f.box(0,7.61,-1.85,2.32,.085,.18,trim);
  housing(f,-11.07,3.82,3.81,1.66,1.41,plating);
  f.rod([0,2.48,-12.7],[0,2.52,-17.79],.12,plating,.092);
  f.box(0,1.91,8.52,3.63,1.24,6.21,plating);
  f.box(0,2.87,10.68,3.1,.69,2.10,trim);
  f.box(-1.76,2.47,9.35,.18,.47,2.88,0x546e88);
  for (let j=0;j<6;j++) f.box(.87,2.69,6.2+j*.50,1.45,.12,.14,trim);
  tricolour(f,-1.92,7.37,1.00);
}

export function kogalniceanu(f) {
  railDeck(f,9,52,1.05);
  f.box(0,1.66,1.56,7.46,1.43,28.3,shadow);
  f.box(0,2.88,1.72,6.95,1.12,18.30,plating);
  f.box(0,3.82,-2.94,5.64,1.07,8.97,plating);
  bridge(f,0,4.36,-3.81,5.36,4.20,1.34);
  for(const s of sides) {
    for(let j=0;j<5;j++) f.box(s*3.50,3.02,-4.68+j*2.1,.08,.35,.61,"glass");
    f.box(s*2.78,4.49,-1.10,.48,.25,4.71,trim);
  }
  openMast(f,-1.05,5.36,5.15,.87,shadow);
  f.rod([0,9.70,-1.05],[0,12,-1.05],.066,shadow);
  f.box(0,9.51,-1.05,2.87,.12,.16,plating);
  tricolour(f,-.91,9.31,1.19);
  for(const s of sides) {
    lifebuoy(f,s*3.80,2.29,-8.41,.28);
    for(let j=0;j<6;j++) f.box(s*3.74,1.99,1.86+j*1.77,.10,.48,.14,trim);
  }
  for(const s of sides) {
    const z=s*17.5;
    housing(f,z,4.52,4.28,1.21,1.38,plating);
    f.rod([0,2.01,z+s*1.28],[0,2.46,z+s*6.23],.133,shadow,.091);
  }
}

export function ferdinand(f) {
  const rings=railDeck(f,14.75,148.2,6.25);
  hullNumber(f,rings,"F221",-42,2.52);
  f.box(0,8.71,-3.0,12.57,5.93,72.0,plating);
  f.box(0,12.84,-15.2,11.8,2.43,41.2,plating);
  bridge(f,0,13.94,-28.45,12.0,13.6,2.46);
  for(const s of sides) for(let j=0;j<7;j++) {
    f.box(s*6.32,10.71,-26.4+j*7.3,.12,1.02,2.29,shadow);
  }
  // Forward pale lattice mast and separate dark after mast dominate the real bow view.
  openMast(f,-16.05,14.08,14.11,1.65,trim);
  f.box(0,26.98,-16.05,6.93,.67,.89,trim);
  f.rod([0,27.31,-16.05],[0,30.22,-16.05],.25,trim);
  f.box(0,30.01,-16.05,4.25,.68,.77,trim);
  tricolour(f,-16.85,22.0,1.95);
  for(const y of [19.4,22.7,24.9]) f.box(0,y,-16.05,7.66,.18,.28,trim);
  f.box(0,14.93,-1.18,6.82,5.84,7.05,plating);
  f.box(0,17.93,-1.18,6.96,.39,7.13,shadow);
  f.box(0,14.80,11.25,5.73,5.82,6.42,plating);
  housing(f,11.25,4.96,5.84,17.60,6.05,shadow);
  f.rod([0,23.53,11.25],[0,33,11.25],.25,shadow,.12);
  for(const y of [21.2,24.1,27.2,29.3]) f.box(0,y,11.25,(34-y)*.60,.20,.32,shadow);
  for(const s of sides) f.egg(s*5.82,12.28,9.45,1.62,1.43,6.24,trim);
  f.box(0,10.27,30.64,12.11,6.36,16.55,plating);
  f.box(0,10.1,38.97,9.86,4.89,.17,shadow);
  for(const s of sides) {
    lifebuoy(f,s*6.32,10.02,-12.7,.56);
    for(let j=0;j<8;j++) f.box(s*6.35,10.68,20.0+j*1.88,.11,2.48,.13,trim);
  }
  f.egg(0,8.52,-48.57,4.25,3.74,4.18,trim);
  f.rod([0,8.41,-49.9],[0,8.69,-55.55],.23,plating,.15);
}
