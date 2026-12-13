import {CylinderGeometry} from "three";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {sides,arch,gable,light,dark,metal} from "./europa-klein45-form.mjs";
const sienna=0xb8aa92,tile=0x866d59,shadow=0x4e504a;

function curtain(f,a,b,h,ink,teeth){
  const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz),angle=Math.atan2(dx,dz),cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2;
  f.box(cx,h/2,cz,.41,h,length,ink,0,angle);
  if(teeth)for(let i=0;i<Math.round(length/.64);i++){
    const t=(i+.5)/Math.round(length/.64);f.box(a[0]+dx*t,h+.14,a[1]+dz*t,.45,.31,.31,ink,0,angle);
  }
}
function crenels(f,x,y,z,w,d,c){
  for(const s of sides){
    for(let j=0;j<4;j++)f.box(x+w*(-.43+j*.286),y,z+s*d*.45,w*.106,.29,.15,c);
    for(let j=0;j<2;j++)f.box(x+s*w*.45,y,z+d*(-.15+j*.30),.15,.29,d*.14,c);
  }
}
function aperture(f,x,y,z,w,h){
  f.box(x,y+h*.30,z,w,.60*h,.074,shadow);
  f.rod([x,y+.60*h,z],[x,y+.60*h,z-.045],w*.50,shadow);
}
export function guaita(f){
  const outline=[[-3.4,-3.2],[-2.64,-5.6],[.63,-5.22],[2.58,-3.8],[3.3,-.29],[2.1,3.68],[-.40,5.3],[-2.95,3.4],[-3.4,-3.2]];
  for(let i=1;i<outline.length;i++)curtain(f,outline[i-1],outline[i],2.04,sienna,true);
  f.box(-.48,1.46,1.20,3.19,2.92,4.02,sienna);gable(f,-.48,2.91,1.20,3.3,4.12,.68,tile);
  const x=.26,z=2.55;
  f.box(x,2.4,z,2.47,4.8,2.47,sienna);f.box(x,5.77,z,1.91,2.36,1.94,sienna);
  crenels(f,x,4.94,z,2.65,2.65,sienna);f.box(x,4.69,z,2.68,.29,2.68,sienna);
  f.box(x,6.94,z,2.07,.20,2.11,sienna);gable(f,x,7.04,z,2.16,2.2,.47,tile);
  for(const s of sides){
    f.box(x+s*.31,5.99,z-.985,.13,.56,.04,shadow);f.box(x+s*.97,5.75,z,.045,.48,.14,shadow);
  }
  f.rod([x,7.45,z],[x,7.91,z],.025,metal);f.box(x+.15,7.78,z,.31,.11,.025,metal);
  const bx=-1.90,bz=-1.44;
  f.box(bx,2.29,bz,1.45,4.58,1.41,sienna);
  for(const u of sides)for(const v of sides)f.box(bx+u*.56,5.01,bz+v*.54,.29,.90,.30,sienna);
  f.box(bx,5.51,bz,1.58,.19,1.56,sienna);gable(f,bx,5.60,bz,1.6,1.6,.52,tile);
  f.rod([bx,4.80,bz],[bx,5.05,bz],.221,shadow,.115);
  for(let i=0;i<3;i++)aperture(f,-.96+i*.75,1.46,-.826,.20,.48);
  aperture(f,-1.14,0,-5.55,.92,1.25);
}
export function wignacourt(f){
  const c=0xb4a389,band=0x93816a;
  const floors=[[0,3.51],[.61,3.44],[3.2,3.10]];
  for(let j=1;j<floors.length;j++)for(const s of sides)for(const axis of [0,1]){
    const [lo,r0]=floors[j-1],[hi,r1]=floors[j],p=[[s*r0,lo,-r0],[s*r0,lo,r0],[s*r1,hi,r1],[s*r1,hi,-r1]];
    panel(f,axis?p.map(([x,y,z])=>[z,y,x]):p,c);
  }
  f.box(0,3.26,0,6.34,.25,6.34,band);f.box(0,3.53,0,6.20,.43,6.20,c);
  for(const s of sides)for(const t of sides){
    const x=2.81*s,z=2.81*t;f.box(x,2.41,z,1.35,4.82,1.35,c);
    f.box(x,3.75,z,1.43,.15,1.43,band);
    f.box(x,4.34,z+t*.679,.20,.33,.045,shadow);f.box(x+s*.68,4.34,z,.041,.33,.19,shadow);
  }
  aperture(f,0,1.8,-3.32,.39,.86);f.box(0,1.76,-3.46,.75,.13,.29,band);
  f.box(0,.65,-3.49,.78,1.3,.13,shadow);
}
export function vaticanObelisk(f){
  const granite=0xa78874,base=0xb5a58e,bronze=0x796f53;
  f.box(0,.55,0,8.2,1.10,8.2,base);f.box(0,1.52,0,7.42,.84,7.42,base);
  f.box(0,6.00,0,5.60,8.16,5.60,base);f.box(0,10.26,0,5.99,.41,5.99,base);
  for(const x of [-1.68,1.68])for(const z of [-1.68,1.68]){
    f.egg(x,11.10,z,.85,1.25,1.40,bronze);f.egg(x,11.68,z-.35,.65,.60,.66,bronze);
  }
  const boxSection=(y1,r1,y2,r2)=>{
    for(const s of sides)for(const axis of [0,1]){
      const p=[[s*r1,y1,-r1],[s*r1,y1,r1],[s*r2,y2,r2],[s*r2,y2,-r2]];
      panel(f,axis?p.map(([x,y,z])=>[z,y,x]):p,granite);
    }
  };
  boxSection(11.94,1.70,35.47,.72);boxSection(35.47,.72,37.30,.04);
  f.rod([0,37.27,0],[0,40,0],.12,bronze);f.rod([-.68,39.14,0],[.68,39.14,0],.105,bronze);
}
export function mosta(f){
  const c=0xc0a981,base=0xb5a683;
  f.part(new CylinderGeometry(3.12,3.13,2.62,32),c,0,1.31,.97);
  for(const [y,a,b,h] of [[2.62,3.20,3.1,.19],[2.81,3.1,3.01,.49],[3.30,3.01,2.77,.77],[4.07,2.77,2.16,.76],[4.83,2.16,1.22,.60],[5.43,1.22,.22,.28]])f.part(new CylinderGeometry(b,a,h,32),base,0,y+h/2,.97);
  f.box(0,1.36,-1.55,6.61,2.72,2.61,c);
  for(const s of sides){
    const x=s*2.73,z=-2.54;f.box(x,1.94,z,1.11,3.88,1.17,c);
    for(const a of sides)for(const b of sides)f.box(x+a*.447,4.17,z+b*.471,.21,.66,.23,c);
    f.box(x,4.56,z,1.23,.14,1.28,c); f.part(new CylinderGeometry(.19,.74,.45,4),base,x,4.85,z,0,Math.PI/4);
  }
  for(let i=0;i<6;i++){const x=(i-2.5)*.79;f.rod([x,.08,-3.52],[x,2.24,-3.52],.136,c,.118);}
  f.box(0,2.30,-3.35,4.49,.22,1.11,c);gable(f,0,2.41,-3.35,4.54,1.15,.67,base);
  aperture(f,0,0,-2.91,.86,1.79);
}


export function paphos(f){
  const ink=0xb09b80;
  f.box(0,2.19,0,5.98,3.17,6.71,ink);
  for(const side of sides)for(const axis of [0,1]){
    const hw=axis?3.37:3.00,half=axis?3.00:3.37;
    const p=[[side*(hw+.29),0,-half-.29],[side*(hw+.29),0,half+.29],[side*hw,1.09,half],[side*hw,1.09,-half]];
    panel(f,axis?p.map(([x,y,z])=>[z,y,x]):p,ink);
  }
  f.box(0,3.65,0,6.09,.19,6.81,0x998976);
  for(const side of sides)for(let j=0;j<3;j++){
    f.box(side*2.91,3.86,(j-1)*2.27,.24,.46,1.76,ink);
    f.box((j-1)*2.02,3.86,side*3.25,1.47,.46,.22,ink);
    f.box(side*3.003,2.62,(j-1)*1.5,.056,.25,.29,shadow);
  }
  f.box(.23,4.02,.16,2.76,1.1,2.85,ink);f.box(.23,4.60,.16,2.84,.12,2.94,ink);
  aperture(f,-.43,.50,-3.392,.77,1.43);f.box(-.43,.66,-4.16,1.23,.30,1.67,ink);
  for(const d of [-4.86,-3.67])for(const s of sides)f.box(-.43+s*.48,.32,d,.23,.63,.25,ink);
}

function andorranHouse(f,row){
  const parliament=row.id==="casa-vall",aristocrat=row.id==="areny",c=parliament?0x9e9687:aristocrat?0xb5a896:0xaca18d;
  const w=parliament?7.6:aristocrat?7.1:6.6,l=parliament?10.1:aristocrat?8.6:6.9,h=parliament?4.25:aristocrat?4.7:4.44;
  f.box(0,h/2,0,w,h,l,c);
  const ridge=h+(parliament?1.65:1.47);
  for(const s of sides){
    panel(f,[[0,ridge,-l/2-.20],[s*(w/2+.2),h,-l/2-.20],[s*(w/2+.2),h,l/2+.20],[0,ridge,l/2+.20]],0x626465);
    panel(f,[[-w/2,h,s*l/2],[w/2,h,s*l/2],[0,ridge,s*l/2]],c);
  }
  const front=-l/2,wood=0x645747,frame=0x908577;
  function sash(x,y,z,b,v){
    f.box(x,y,z,b+.12,v+.12,.076,frame);f.box(x,y,z-.042,b,v,.064,dark);
    f.box(x,y,z-.079,.052,v,.035,wood);f.box(x,y,z-.08,b,.048,.035,wood);
  }
  for(const s of sides)for(let j=0;j<3;j++)for(let level=0;level<2;level++){
    const z=l*(j-1)*.305,y=1.46+level*1.63;
    f.box(s*(w/2+.01),y,z,.069,.79,.60,frame);f.box(s*(w/2+.046),y,z,.03,.65,.45,dark);
  }
  const count=aristocrat?5:3;
  for(let j=0;j<count;j++){
    const x=w*.69*(j/(count-1)-.5);
    sash(x,3.24,front-.034,.48,.72);
    if(j!==(count-1)/2)sash(x,1.69,front-.034,.52,.70);
  }
  if(parliament||!aristocrat){
    aperture(f,0,.01,front-.11,.95,1.59);arch(f,0,1.04,front-.129,.54,.15,.19,0xc6b79e);
    for(const s of sides)f.box(s*.54,.55,front-.118,.16,1.10,.18,0xc6b79e);
    for(const s of sides)sash(s*w*.23,h+.29,front-.037,.78,.37);
  }else{
    f.box(0,1.53,front-.145,w*.89,.13,.49,c);
    for(let j=0;j<30;j++){const x=-w*.437+w*.874*j/29;f.rod([x,1.58,front-.35],[x,2.19,front-.35],.019,metal);}
    f.rod([-w*.44,2.19,front-.35],[w*.44,2.19,front-.35],.031,metal);
    for(const x of [-2.12,0,2.12])f.box(x,2.19,front-.046,.55,1.32,.085,wood);
  }
  if(parliament||aristocrat){
    const x=(parliament?1:-1)*w*.46,z=(parliament?1:-1)*l*.414;
    f.part(new CylinderGeometry(.59,.64,1.64,12),c,x,h-.35,z);
    f.part(new CylinderGeometry(.08,.67,.54,12),0x686864,x,h+.728,z);
    for(const s of sides)f.box(x+s*.269,h-.29,z-.55,.078,.31,.053,dark);
  }
}
function macedonium(f){
  const c=0xd9d8c9,window=0x4e6974;
  f.egg(0,2.80,.18,6.56,4.99,6.56,c);
  for(let j=0;j<10;j++){
    const a=2*Math.PI*j/10,upper=j%2===1,dx=Math.sin(a),dz=Math.cos(a);
    const from=upper?[dx*1.53,4.34,dz*1.53]:[dx*2.23,2.64,dz*2.23];
    const to=upper?[dx*2.46,5.98,dz*2.46]:[dx*3.56,2.73,dz*3.56];
    f.rod(from,to,.85,c,.81);
    f.rod(to,[to[0]+dx*.08,to[1]+(upper?.055:0),to[2]+dz*.08],.66,window);
  }
  f.box(0,1.49,-2.74,1.16,2.37,.72,dark);
  f.egg(0,4.15,-2.65,2.64,1.54,1.35,c);
  f.egg(0,4.15,-3.18,2.27,1.19,.38,window);
  for(let j=-3;j<=3;j++)f.box(j*.245,4.15,-3.36,.042,1.10*Math.sqrt(1-(j*.245/1.12)**2),.05,light);
  for(let j=-1;j<=1;j++)f.box(0,4.15+j*.247,-3.366,2.05*(1-.15*Math.abs(j)),.044,.05,light);
  for(let j=0;j<12;j++)f.box(0,.045+j*.065,-5.2+j*.24,1.83,.105+j*.13,.36,0x9f9d94);
  for(const s of sides)f.rod([s*.98,.13,-5.28],[s*.98,1.00,-2.51],.089,c);
}

export {andorranHouse,macedonium};
