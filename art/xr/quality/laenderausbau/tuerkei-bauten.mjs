import {shell,opening,gate,gable,crossSection} from "../tschechien/standort.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],limestone=0xd8cbb0,trim=0xece0c8,tile=0xa9634e,beams=0x705e4b,blue=0x597781;
function clock(f){
  const square=(y,h,w,c)=>f.box(0,y,0,w,h,w,c);
  square(.20,.40,12.85,"stone");square(.49,.20,12.1,limestone);
  for(const x of [-4.47,4.47])for(const z of [-4.47,4.47]){
    for(const dx of [-.91,.91])for(const dz of [-.91,.91]){
      f.rod([x+dx,.60,z+dz],[x+dx,3.56,z+dz],.17,trim,.13);
      f.rod([x+dx,3.42,z+dz],[x+dx,3.63,z+dz],.24,limestone);
    }
    f.rod([x,3.59,z],[x,3.84,z],1.67,limestone);
    f.egg(x,3.84,z,3.07,1.91,3.07,0x8e9488);
    f.rod([x,.61,z],[x,.87,z],.92,limestone);f.rod([x,.87,z],[x,1.27,z],.54,trim,.69);
  }
  for(const x of [-2.48,0,2.48])for(const z of [-2.48,0,2.48]){
    if(!x&&!z)continue;
    f.rod([x,.60,z],[x,4.55,z],.28,trim,.20);
    f.rod([x,4.32,z],[x,4.67,z],.34,limestone);
  }
  square(4.83,.51,6.45,limestone);square(5.17,.23,6.04,trim);
  for(let face=0;face<4;face++){
    const start=f.parts.length,z=-2.79;
    for(let j=-2;j<=2;j++){
      const x=j*1.31;f.rod([x,5.27,z],[x,7.09,z],.115,trim);
      f.rod([x,6.98,z],[x,7.13,z],.17,limestone);
      if(j<2)for(let i=0;i<10;i++){
        const arch=(k,r)=>[x+.655+r*Math.cos(Math.PI*k/10),7.04+r*.89*Math.sin(Math.PI*k/10),z];
        panel(f,[arch(i,.555),arch(i+1,.555),arch(i+1,.755),arch(i,.755)],limestone);
      }
    }
    for(const p of f.parts.slice(start))p.rotateY(face*Math.PI/2);
  }
  square(7.69,.25,6.04,trim);
  square(12.08,8.63,3.66,limestone);square(16.35,.42,4.48,trim);square(17.93,2.98,3.74,limestone);
  for(let j=0;j<4;j++){const start=f.parts.length;opening(f,0,10.34,-1.845,.68,1.42,0,true);
    for(const x of [-1.65,1.65])f.rod([x,7.84,-1.85],[x,16.12,-1.85],.094,trim);
    for(let k=0;k<8;k++)for(const x of [-1.12,1.12]){
      const y=8.20+k*.95;
      for(const d of [-1,1]){
        f.rod([x,y,-1.86],[x+d*.245,y+.34,-1.86],.040,trim);
        f.rod([x+d*.245,y+.34,-1.86],[x,y+.69,-1.86],.040,trim);
      }
    }
    f.rod([0,17.95,-1.868],[0,17.95,-1.99],1.18,beams);
    f.rod([0,17.95,-1.99],[0,17.95,-2.04],1.035,trim);
    for(let k=0;k<12;k++){const a=k*Math.PI/6;
      f.rod([.77*Math.sin(a),17.95+.77*Math.cos(a),-2.055],[.94*Math.sin(a),17.95+.94*Math.cos(a),-2.055],.026,beams);}
    f.rod([0,17.95,-2.08],[-.46,18.28,-2.08],.043,beams);f.rod([0,17.95,-2.09],[.56,18.57,-2.09],.032,beams);
    for(const p of f.parts.slice(start))p.rotateY(j*Math.PI/2);
  }
  square(19.58,.32,4.35,trim);
  for(const x of [-1.35,1.35])for(const z of [-1.35,1.35])f.rod([x,19.7,z],[x,21.78,z],.145,trim);
  square(21.89,.25,3.62,limestone);
  f.rod([0,22.01,0],[0,22.78,0],2.03,limestone,.81);f.rod([0,22.78,0],[0,23.45,0],.12,0x988254,.024);
}
function facade(f,w,d,eave,rows,cols){
  for(const s of sides){
    for(let j=0;j<cols;j++)for(let k=0;k<rows;k++)opening(f,(j-(cols-1)/2)*w/(cols+.45),eave*(k+.56)/rows,s*(d*.50+.032),w/(cols+1)*.5,eave/rows*.48,s<0?0:Math.PI);
    for(let j=-1;j<=1;j++)opening(f,s*w*.502,eave*.60,j*d*.31,1.45,1.55,-s*Math.PI/2);
  }
}
export function architecture(f,{id}){
  if(id==="izmirsaat")return clock(f);
  if(id==="boathouse"){
    shell(f,14,19,4.61,0xc3b49b);gable(f,0,0,14,19,4.61,3.33,tile);
    for(const x of [-3.45,3.45])gate(f,x,-9.53,5.54,3.72);
    for(const s of sides){for(const z of [-6,-2,2,6])opening(f,s*7.02,2.91,z,1.73,1.28,-s*Math.PI/2);
      for(const z of [-12.6,-10])f.rod([s*6.53,-.24,z],[s*6.53,.81,z],.18,beams);}
    for(let j=0;j<14;j++)f.box(0,.40,-9.70-j*.27,14.4,.20,.24,beams);
    f.hull([[-2.3,.04,.23,.16],[-1.1,.49,.28,.24],[.91,.48,.28,.24],[2.05,.07,.23,.16]],0x8c7558,10);
    f.parts.at(-1).rotateY(Math.PI/2).translate(-2.6,.49,-11.18);return;
  }
  if(id==="navalschool"){
    shell(f,27,10.8,7.61,limestone);
    const start=f.parts.length;gable(f,0,0,10.8,27,7.61,2.50,tile);for(const p of f.parts.slice(start))p.rotateY(Math.PI/2);
    facade(f,27,10.8,7.61,2,8);
    f.box(0,3.73,-6.25,26.77,.32,2.44,trim);
    for(let j=-4;j<=4;j++){
      const x=j*3.05;f.rod([x,.10,-7.35],[x,3.53,-7.35],.21,limestone,.16);
      if(j<4){const a=x+1.525;for(let k=0;k<11;k++){const theta=(k+.5)*Math.PI/11;
        f.box(a+1.47*Math.cos(theta),2.44+1.09*Math.sin(theta),-7.35,.37,.34,.32,trim,0,0,theta-Math.PI/2);}}
    }gate(f,0,-5.46,1.80,2.61);return;
  }
  if(id==="dockshop"){
    shell(f,23.0,15.8,4.65,0xa97a62);for(let j=0;j<3;j++){
      const x=-11.5+j*7.667;
      crossSection(f,[[0,4.6],[6.55,7.24],[7.64,4.64]],x,0,15.8,beams);
      f.box(x+3.25,5.99,0,7.14,.19,16.2,blue,0,0,.38);
      f.box(x+7.14,5.98,0,.14,2.63,15.72,"glass",0,0,.40);
    }gate(f,0,-7.94,6.53,4.00);for(const s of sides)for(const z of [-5,0,5])opening(f,s*11.54,2.86,z,2.98,1.63,-s*Math.PI/2);
    for(const x of [-10,-7,7,10])opening(f,x,2.90,-7.94,1.37,1.48);return;
  }
  if(id==="rescuestation"){
    shell(f,15.2,8.2,3.63,0xdddcd4);
    const a=[-7.88,3.69,-4.4],b=[7.88,3.69,-4.4],c=[7.88,3.69,4.4],d=[-7.88,3.69,4.4],u=[-4.09,5.29,0],v=[4.09,5.29,0];
    for(const p of [[a,b,v,u],[b,c,v],[c,d,u,v],[d,a,u]])panel(f,p,tile);
    f.box(-1.8,5.15,.6,.79,2.09,.63,trim);
    gate(f,-1.45,-4.17,1.31,2.53);
    for(const x of [-5.18,1.92,5.60])opening(f,x,2.01,-4.18,1.28,1.68);
    f.box(-3.3,2.84,-5.19,8.25,.13,2.32,0xa89c8a,-.08);
    for(const x of [-7.32,.71])f.box(x,1.40,-6.22,.094,2.79,.094,0xa34f42);
    return;
  }
  for(let j=-1;j<=1;j++){
    const x=j*6.50;f.box(x,1.65,0,6.31,3.3,9.31,0xd9d8cb);f.box(x,3.44,0,6.52,.26,9.71,blue);
    for(const dx of [-2.26,2.26])opening(f,x+dx,1.97,-4.69,1.28,1.11);gate(f,x,-4.69,1.43,2.30);
    f.box(x,3.85,1.70,1.38,.60,1.18,0xb3b4a8);
  }
  f.box(0,3.10,-5.78,20.2,.24,2.80,blue,0,0,0);
  for(const x of [-9.4,-3.2,3.2,9.4])f.rod([x,.1,-6.88],[x,3.02,-6.88],.083,"metal");
}
