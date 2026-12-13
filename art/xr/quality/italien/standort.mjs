import {Shape,ExtrudeGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {shelter} from "../bundeswehr/standort.mjs";

const stucco=0xc8b59a,tiles=0x9f664c,shutter=0x57664e;
const roles={alpino:"alpine",bersagliere:"militia",fante:"militia",geniere:"engineer",sanita:"medic",pilota:"pilot"};
export function person(f,{id}){
  const hat=id==="alpino"||id==="bersagliere";
  figure(f,{family:roles[id],headwear:hat?"bare":"standard"});
  if(hat){
    const alpine=id==="alpino",felt=alpine?0x70725b:0x383c35;
    f.egg(0,1.655,-.006,alpine?.37:.43,.050,alpine?.366:.439,felt);
    f.egg(0,1.714,.008,.274,.196,.284,felt);
    f.rod([0,1.676,.008],[0,1.696,.008],.139,"dark",.137);
    if(alpine){
      f.rod([-.116,1.68,.026],[-.19,1.96,.106],.012,0x5a503e,.005);
      f.egg(0,0,0,.044,.245,.037,0x333b32);
      f.parts.at(-1).rotateZ(.27).translate(-.161,1.835,.066);
    }else for(let i=0;i<10;i++){
      const z=-.04+i*.030, y=1.69-i*.013,x=.158+.073*Math.sin(i*.33);
      f.rod([.116,1.72,.028],[x,y,z],.023,0x32463b);
      f.egg(0,0,0,.052,.106,.184,i%3?0x33443a:0x485447);
      f.parts.at(-1).rotateX(.49).translate(x,y-.031,z+.049);
    }
  }
  if(id==="pilota")for(const s of [-1,1]){
    f.box(s*.115,1.264,-.158,.094,.28,.081,0xc4793f,0,0,-s*.20);
    f.box(s*.115,1.223,-.206,.068,.039,.017,"cream");
  }
  for(const [i,c] of [0x357652,"white","red"].entries())f.box(.294,1.295,-.034+i*.026,.023,.05,.027,c);
}
// Closed front/rear profiles keep the arch and gables readable from either side.
function prism(f,profile,x,z,length,colour){
  const shape=new Shape();profile.forEach(([u,v],i)=>i?shape.lineTo(u,v):shape.moveTo(u,v));shape.closePath();
  f.part(new ExtrudeGeometry(shape,{depth:length,bevelEnabled:false}),colour,x,0,z-length/2);
}
function roof(f,x,z,w,d,y,rise){
  prism(f,[[-w/2,y],[0,y+rise],[w/2,y]],x,z,d,stucco);
  const half=w/2+.20,angle=Math.atan(rise/half);
  for(const s of [-1,1]){
    f.box(x+s*half*.5,y+rise*.5,z,Math.hypot(half,rise),.17,d+.39,tiles,0,0,-s*angle);
    f.rod([x+s*half,y-.01,z-d*.5-.10],[x+s*half,y-.01,z+d*.5+.10],.09,"metal");
  }
  f.box(x,y+rise+.07,z,.21,.12,d+.44,tiles);
}
function window(f,x,y,z,s,w=1.06){
  f.box(x,y,z,w+.18,1.51,.14,"cream");f.box(x,y,z+s*.083,w,1.32,.06,"glass");
  f.box(x,y,z+s*.119,.07,1.34,.035,"wood");
  for(const k of [-1,1])f.box(x+k*w*.73,y,z+s*.048,w*.36,1.38,.088,shutter);
  f.box(x,y-.76,z+s*.07,w+.25,.12,.27,"stone");
}
function lodge(f,x,z,w,d,y,rise,bays){
  f.box(x,y*.5,z,w,y,d,stucco);f.box(x,.45,z,w+.12,.90,d+.12,"stone");roof(f,x,z,w,d,y,rise);
  for(const s of [-1,1])for(let i=0;i<bays;i++)for(const wy of [1.96,4.82]){
    window(f,x+w*((i+.5)/bays-.5),wy,z+s*d/2,s);
  }
  for(const s of [-1,1])for(let i=0;i<3;i++)for(const yy of [1.96,4.82]){
    const zz=z+d*((i+.5)/3-.5);
    f.box(x+s*w/2,yy,zz,.13,1.48,1.22,"cream");f.box(x+s*(w/2+.071),yy,zz,.055,1.28,1.03,"glass");
  }
}
function door(f,x,z,w,h,colour){
  f.box(x,h*.5,z,w+.17,h+.18,.18,"frame");f.box(x,h*.5,z-.105,w-.09,h-.10,.09,colour);
  for(let i=1;i<6;i++)f.box(x,h*i/6,z-.158,w-.14,.047,.024,"metal");
  for(let i=0;i<4;i++)f.box(x+w*((i+.5)/4-.5),h*.72,z-.177,w*.195,.41,.035,"glass");
}
export function site(f,{id,size:[w,d,h]}){
  if(id==="infermeria"){
    shelter(f,-3.8,0,5.7,9.0);shelter(f,3.8,1.25,5.7,8.4);
    f.box(0,1.18,.70,3,2.36,2.7,"canvas");
    f.box(-3.8,2.54,-4.55,.84,.74,.06,"white");
    f.box(-3.8,2.54,-4.59,.16,.56,.038,"red");f.box(-3.8,2.54,-4.60,.53,.16,.038,"red");return;
  }
  if(id==="caserma"){
    lodge(f,0,4.5,w,6.3,6.6,2.5,9);
    for(const s of [-1,1])lodge(f,s*10,-2.9,5.48,8.68,6.59,1.48,2);
    f.box(0,1.27,1.28,1.69,2.54,.15,"wood");f.box(0,2.89,.88,2.56,.18,1.08,"stone");
    f.box(4.47,8.05,4.19,.72,2.80,.81,"stone");return;
  }
  if(id==="guardia"){
    f.box(-2.67,1.57,0,4.8,3.14,6.36,stucco);roof(f,-2.67,0,4.8,6.36,3.14,.71);
    for(const s of [-1,1])window(f,-2.67,1.79,s*3.18,s,1.73);
    f.box(-.247,1.71,-.69,.12,1.28,3.10,"glass");
    f.box(2.27,3.00,.18,5.72,.20,3.54,"metal");
    for(const z of [-1.38,1.71])f.box(4.87,1.48,z,.13,2.95,.13,"metal");
    f.box(.37,.65,-1.92,.46,1.30,.47,"ochre");f.box(2.47,1.13,-1.92,4.40,.14,.11,"white");
    for(let i=0;i<5;i++)f.box(.74+i*.79,1.13,-1.92,.35,.15,.12,"red");return;
  }
  if(id==="hangar"){
    const wall=h*.66,rise=h-wall;
    const arc=Array.from({length:15},(_,i)=>{const x=i/7-1;return [w*.5*x,wall+rise*Math.sqrt(Math.max(0,1-x*x))];});
    prism(f,[[-w*.5,0],...arc,[w*.5,0]],0,0,d,0x91968c);
    for(let i=1;i<arc.length;i++){
      const [x0,y0]=arc[i-1],[x1,y1]=arc[i];f.box((x0+x1)/2,(y0+y1)/2+.031,0,Math.hypot(x1-x0,y1-y0)+.03,.10,d+.24,"metal",0,0,Math.atan2(y1-y0,x1-x0));
    }
    for(let i=0;i<6;i++)door(f,w*((i+.5)/6-.5)*.95,-d*.5,w*.157,wall*.93,0x787e74);
    for(const s of [-1,1])for(let i=0;i<9;i++){
      const z=d*((i+.5)/9-.5);f.box(s*w*.5,wall*.83,z,.14,.88,d*.079,"glass");f.box(s*w*.501,wall*.43,z+d*.053,.15,wall*.85,.13,"metal");
    }return;
  }
  const depot=id==="deposito",fire=id==="antincendio", mainW=w*(fire?.75:depot?.96:.75),mx=depot?0:-(w-mainW)/2;
  const wall=h*(fire?.425:depot?.82:.85);
  f.box(mx,wall/2,0,mainW,wall,d*.88,stucco);f.box(mx,wall+.06,0,mainW+.31,.17,d*.91,"metal");
  const gates=fire?3:depot?2:4;
  for(let i=0;i<gates;i++)door(f,mx+mainW*((i+.5)/gates-.5),-d*.44,mainW/gates*.84,wall*.80,fire?0x965345:0x606e63);
  for(const s of [-1,1])for(let i=0;i<5;i++)f.box(mx+s*mainW/2,wall*.74,d*(i-2)*.153,.12,.95,1.32,"glass");
  if(depot){
    f.box(0,.35,-d*.46,w,.70,2.20,"stone");f.box(0,wall*.84,-d*.45,w+.18,.16,2.78,"metal",-.04);
    for(const x of [-w*.44,w*.44])f.box(x,wall*.42,-d*.534,.13,wall*.82,.13,"metal");
    for(let i=0;i<3;i++)f.box(-w*.38+i*.93,1.15,-d*.48,.81,.86,.66,"wood");
  }else{
    const aw=w-mainW-.16,ax=mainW/2+mx+aw/2+.16,ah=fire?h:wall*.72;
    f.box(ax,ah/2,d*.093,aw,ah,d*(fire?.39:.65),"ochre");f.box(ax,ah+.06,d*.093,aw+.26,.18,d*(fire?.40:.67),"metal");
    const front=d*(.093-(fire?.39:.65)/2);
    for(let i=0;i<(fire?4:1);i++)window(f,ax,1.68+i*2.49,front,-1);
  }
}
