import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {fin,blades,wheel} from "../bundesheer/luftfahrt.mjs";

const sides=[-1,1],grey=0x85929a,glass=0x3b5666,red=0xa84744,white=0xe1e3de,metal=0x647078;
function airframe(f,stations,ink){
  f.hull(stations,ink,28);
  return (z,a,s,space=.025)=>{
    const i=Math.max(1,stations.findIndex(station=>station[0]>=z)),front=stations[i-1],back=stations[i],t=(z-front[0])/(back[0]-front[0]);
    const [,,y,r]=front.map((v,i)=>v+(back[i]-v)*t);
    const b=front[1]+(back[1]-front[1])*t;
    return [s*(b+space)*Math.sin(a),y+(r+space)*Math.cos(a),z];};
}
function canopyPane(f,skin,s,a,b,front,rear,skew,ink,rim){
  const grid=(u,v)=>skin(front+(rear-front)*u+skew*v,a+(b-a)*v,s,.051);
  for(let i=0;i<4;i++)for(let j=0;j<7;j++)panel(f,[grid(i/4,j/7),grid((i+1)/4,j/7),grid((i+1)/4,(j+1)/7),grid(i/4,(j+1)/7)],ink);
  for(const edge of [t=>grid(t,0),t=>grid(t,1),t=>grid(0,t),t=>grid(1,t)])seam(f,Array.from({length:8},(_,i)=>edge(i/7)),.023,rim);
}
function badge(f,x,y,z,side,scale){
  f.box(x,y,z,.028,.31*scale,.48*scale,red);
  f.box(x+side*.016,y,z,.019,.057*scale,.48*scale,white);
  f.box(x+side*.017,y,z-.042*scale,.018,.31*scale,.051*scale,white);
}
export function challenger(f){
  const shell=[[-10.4,.053,2.04,.08],[-9.94,.47,2.06,.49],[-9.24,.84,2.12,.76],[-8.25,1.14,2.25,1.055],[-7.41,1.27,2.36,1.22],[-6.36,1.32,2.36,1.29],[3.09,1.34,2.36,1.31],[5.29,1.12,2.52,1.10],[7.98,.48,2.84,.58],[10.33,.069,3.04,.11]];
  const skin=airframe(f,shell,grey);
  for(const s of sides){
    for(const [a,b,lo,hi] of [[.07,.68,-9.00,-8.16],[.74,1.20,-8.57,-7.66]]){
      canopyPane(f,skin,s,a,b,lo,hi,.19,glass,metal);}
    for(let j=0;j<8;j++){const z=-6.32+j*.949;const p=skin(z,1.271,s);
      f.egg(p[0],p[1],z,.078,.36,.288,glass);}
    for(const [a,b,ink] of [[1.87,1.947,red],[1.954,2.041,white],[2.04,2.084,red]]){
      const cuts=[-10.33,...shell.slice(1,-1).map(q=>q[0]),9.14];
      for(let j=1;j<cuts.length;j++){const z0=cuts[j-1],z1=cuts[j];panel(f,[skin(z0,a,s),skin(z0,b,s),skin(z1,b,s),skin(z1,a,s)],ink);}}
    f.slab([[s*.65,-2.21],[s*9.61,1.80],[s*9.77,2.44],[s*8.96,2.72],[s*4.03,2.46],[s*.69,2.31]],1.78,.134,grey);
    f.slab([[0,0],[.548,.53],[.633,1.06],[.13,.98]],0,.092,grey);
    f.parts.at(-1).rotateZ(s*1.33).translate(s*9.57,1.88,2.05);
    f.box(s*9.55,1.97,2.19,.10,.12,.35,red);
    f.slab([[s*.77,3.48],[s*2.31,4.04],[s*2.12,5.62],[s*.97,5.83]],2.72,.143,grey);
    f.egg(s*2.17,3.01,4.75,1.201,1.447,3.56,grey);f.rod([s*2.17,3.02,3.49],[s*2.17,3.02,3.10],.494,metal,.455);
    f.rod([s*2.17,3.02,3.09],[s*2.17,3.02,3.07],.386,0x3b4752);
    f.slab([[0,7.38],[s*3.46,8.97],[s*3.41,9.54],[s*.05,9.03]],6.05,.092,grey);
    f.rod([s*.84,1.55,.99],[s*1.24,.304,1.02],.067,metal);wheel(f,s*1.24,.304,1.02,.290);
    badge(f,s*.063,5.14,8.26,s,1.71);}
  fin(f,.045,2.91,5.76,4.38,3.27,grey,.61);
  f.rod([0,1.39,-6.96],[0,.242,-6.91],.069,metal);wheel(f,0,.253,-6.91,.239);
}
export function merlin(f){
  const olive=0x667153,trim=0xcccb62,ink=0x404d48;
  const ring=[[-5.52,.11,2.04,.19],[-5.29,.56,2.11,.56],[-4.67,1.06,2.24,1.02],[-3.71,1.37,2.33,1.31],[-2.39,1.51,2.36,1.41],[2.47,1.50,2.36,1.39],[4.48,1.18,2.51,1.14],[5.99,.67,2.83,.68],[10.71,.24,3.56,.28],[11.76,.16,3.65,.178]];
  const skin=airframe(f,ring,olive);
  for(const s of sides){
    for(const [a,b,z0,z1] of [[.08,.62,-5.09,-4.05],[.685,1.205,-4.83,-3.88],[1.235,1.573,-4.13,-3.24]]){
      canopyPane(f,skin,s,a,b,z0,z1,.24,0x537783,olive);}
    for(const [z,width] of [[-2.58,.69],[-1.41,.68],[.30,.67],[1.63,.74],[2.74,.42]]){
      const pos=skin(z,1.30,s);f.box(pos[0],pos[1],z,.092,.533,width,ink);f.box(pos[0]+s*.047,pos[1],z,.064,.447,width-.092,glass);}
    f.box(s*1.512,2.44,.31,.061,1.56,.985,trim);
    f.box(s*1.558,2.69,.31,.042,.510,.656,glass);
    f.egg(s*1.61,1.192,1.66,1.10,.82,3.93,olive);f.rod([s*.97,1.49,.79],[s*1.74,1.20,.84],.138,olive);
    f.rod([s*1.64,1.20,1.45],[s*1.75,.334,1.53],.082,metal);
    wheel(f,s*1.747,.324,1.53,.324);
    f.egg(s*.706,3.97,-.591,.85,.92,3.58,olive);
    f.rod([s*.73,3.96,.90],[s*.73,3.98,1.37],.283,metal);f.rod([s*.73,3.98,1.38],[s*.73,3.98,1.40],.212,ink);
    f.slab([[0,8.25],[s*2.42,8.72],[s*2.40,9.31],[0,8.99]],3.29,.115,olive);}
  f.egg(0,4.077,.48,1.02,1.04,3.29,olive);
  f.rod([0,4.14,1.74],[0,4.23,2.27],.264,metal);
  f.rod([0,4.20,-.66],[0,5.30,-.66],.189,metal);
  for(let j=0;j<5;j++){
    const a=j*2*Math.PI/5,plan=[[.32,-.13],[1.26,-.215],[7.48,-.377],[8.87,-.06],[9.30,.33],[8.41,.24],[7.10,.171],[.49,.15]];
    f.slab(plan,0,.08,ink);f.parts.at(-1).rotateY(a).translate(0,5.32,-.66);}
  fin(f,.03,3.55,9.51,2.43,2.72,olive,.67);
  blades(f,.23,5.38,11.22,1.227,4,"tail",ink);f.rod([0,1.23,-3.95],[0,.302,-3.91],.075,metal);
  for(const s of sides)wheel(f,s*.141,.270,-3.91,.257);
}

