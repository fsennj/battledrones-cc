import {CylinderGeometry,SphereGeometry} from "three";
import {arch,sides,glass,dark,light,metal} from "./europa-klein45-form.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";

const limestone=0xc4a980,trim=0xe1cc9e,shade=0x897452;
function drum(f,x,base,z,r,h,colour,top=r){
  f.part(new CylinderGeometry(top,r,h,40),colour,x,base+h/2,z);
}
function mosta(f){
  const z=5,rad=28.1;
  drum(f,0,0,z,rad-.35,19.5,limestone);drum(f,0,19.5,z,rad,.91,trim);
  drum(f,0,20.40,z,rad-.85,7.40,limestone);drum(f,0,27.8,z,rad-.31,.90,trim);
  for(let j=0;j<24;j++){
    const a=j*Math.PI/12;
    f.box(Math.sin(a)*(rad-.53),24.2,z+Math.cos(a)*(rad-.53),1.95,4.8,.38,shade,0,a);
    f.box(Math.sin(a+.091)*(rad-.40),24.1,z+Math.cos(a+.091)*(rad-.40),.47,6.9,.55,trim,0,a+.091);
  }
  f.part(new SphereGeometry(1,40,12,0,Math.PI*2,0,Math.PI/2).scale(26.73,19.8,26.73),0xb5a282,0,28.5,z);
  drum(f,0,47.3,z,3.53,.77,trim);drum(f,0,47.8,z,2.31,2.1,trim,1.80);
  f.egg(0,50.2,z,3.76,2.55,3.76,0xa59875);f.rod([0,50.9,z],[0,53.0,z],.17,metal);f.box(0,52.41,z,1.06,.15,.16,metal);
  const front=-23.5;
  f.box(0,10.85,-19.5,38.7,21.7,11.3,limestone);
  for(let j=0;j<6;j++){
    const x=(j-2.5)*4.09;
    drum(f,x,1.04,front-4.57,1.04,.58,trim);
    drum(f,x,1.58,front-4.57,.78,13.28,trim,.69);
    drum(f,x,14.82,front-4.57,1.12,.84,trim);
  }
  for(const s of sides){
    const x=s*16.66,firstTowerPart=f.parts.length;
    f.box(x,10.2,front,6.7,20.4,7.5,limestone);
    f.box(x,20.55,front,7.0,.59,7.73,trim);
    f.rod([x,18.13,front-3.74],[x,18.13,front-3.93],1.13,trim);
    f.rod([x,18.13,front-3.95],[x+.31,18.80,front-3.95],.075,shade);
    f.rod([x,18.13,front-3.95],[x-.48,18.34,front-3.95],.073,shade);
    for(const xx of sides)for(const zz of sides)f.box(x+xx*2.12,24.71,front+zz*1.71,1.21,7.85,1.30,limestone);
    arch(f,x,25.9,front-1.75,1.64,.59,1.40,trim);
    f.box(x,28.96,front,6.43,.66,5.53,trim);f.egg(x,29.40,front,5.58,2.75,4.83,limestone);
    for(let j=0;j<3;j++){const xx=x+(j-1)*1.87;f.box(xx,10.34,front-3.81,.92,6.52,.14,shade);arch(f,xx,13.57,front-3.89,.46,.19,.18,trim);}
    for(const part of f.parts.slice(firstTowerPart))part.scale(1,1.34,1);
  }
  for(let j=0;j<3;j++)f.box((j-1)*6.05,6.42,-25.25,3.1,9.9,.22,shade);
  f.box(0,16.03,-27.0,25.6,.94,6.3,trim);
  for(const zz of [-30.16,-24.14])panel(f,[[-12.94,16.48,zz],[12.94,16.48,zz],[0,20.94,zz]],limestone);
  for(const s of sides)panel(f,[[s*12.94,16.48,-30.16],[0,20.94,-30.16],[0,20.94,-24.14],[s*12.94,16.48,-24.14]],trim);
  for(let j=0;j<4;j++)f.box(0,.12+j*.24,-30.4+j*.61,39.97,.24,(4-j)*1.34,trim);
}
function hagar(f){
  // Each orthostat has its own footprint, battered sides and uneven cap.
  function block(x,z,w,d,h,tilt,tone){
    const footprint=[[-.47,-.49],[.37,-.50],[.51,-.33],[.46,.48],[-.36,.49],[-.50,.28]];
    const low=footprint.map(([u,v])=>[x+u*w,0,z+v*d]);
    const top=footprint.map(([u,v],i)=>[x+u*w*.87+tilt,h+(i%3-1)*.07,z+v*d*.89]);
    for(let i=0;i<6;i++){const j=(i+1)%6;panel(f,[low[i],low[j],top[j],top[i]],tone);}
    panel(f,top,tone);panel(f,low,tone);
  }
  block(-.99,-.26,.83,1.58,2.93,.08,limestone);block(.94,-.28,.89,1.56,2.89,-.03,trim);
  const before=f.parts.length;block(0,-.24,3.04,1.72,.57,.03,trim);for(const part of f.parts.slice(before))part.translate(0,2.88,0);
  for(const s of sides){
    block(s*1.96,-.53,1.17,1.30,2.61,.07*s,limestone);
    block(s*3.02,-.88,1.06,1.27,s<0?2.43:2.69,.09*s,trim);
    block(s*3.62,-1.28,.75,1.19,s<0?1.53:2.19,-.04*s,limestone);
    block(s*1.12,1.45,.72,1.65,2.13,.07*s,limestone);
    const capStart=f.parts.length;
    block(s*2.36,-.44,1.83,1.31,.42,s*.04,limestone);
    for(const part of f.parts.slice(capStart))part.translate(0,2.57,0);
  }
  f.box(0,.092,.25,1.21,.18,3.70,0xa28d68);
}
function gallarija(f){
  const green=0x426c60,plinth=0xbaa486;
  f.box(0,5.76,0,7.95,11.52,13.05,limestone);
  for(const y of [.41,3.75,7.29,11.44])f.box(0,y,-.05,8.03,y===.41?.82:.20,13.17,trim);
  f.box(0,11.83,0,8.01,.40,13.14,plinth);f.box(0,11.84,0,7.35,.41,12.38,dark);
  for(const x of [-2.51,0,2.51]){
    for(const y of [5.1,8.91]){f.box(x,y,-6.58,1.35,2.13,.12,trim);f.box(x,y,-6.68,1.04,1.87,.085,glass);}
    f.box(x,1.50,-6.58,1.38,2.89,.14,trim);f.box(x,1.45,-6.69,1.08,2.58,.06,green);
  }
  for(const x of [-1.56,0,1.56]){f.rod([x,7.01,-6.50],[x,7.66,-7.58],.15,plinth);}
  f.box(0,7.69,-7.11,4.58,.43,1.31,trim);
  f.box(0,8.33,-7.11,4.33,.94,1.27,green);
  const z=-7.77;
  for(let j=0;j<5;j++){const x=(j-2)*.83;f.box(x,9.40,z,.74,1.22,.058,glass);f.box(x,9.42,z-.04,.045,1.25,.045,green);}
  for(const s of sides){f.box(s*2.15,9.42,-7.12,.061,1.27,1.24,glass);f.box(s*2.17,9.42,-7.12,.055,1.33,.07,green);}
  for(let j=0;j<=5;j++)f.box(-2.09+j*.835,9.36,z,.087,1.57,.13,green);
  f.box(0,10.16,-7.09,4.56,.28,1.47,green);f.box(0,10.30,-7.08,4.72,.12,1.57,trim);
  for(let j=0;j<4;j++)f.box((j-1.5)*1.04,8.24,z-.024,.81,.43,.072,0x588272);
}
function harbourBastion(f){
  const outline=[[-15.4,-17],[-6.6,-20.9],[3.8,-18.8],[12.4,-21.2],[15.5,-11.2],[13.8,4.9],[7.8,20.9],[-4.9,20.5],[-13.8,10.7]];
  function terrace(points,base,height,tone){
    const cap=points.map(([x,z])=>[x*.966,z*.967]);
    f.slab(cap,base+height-.18,.18,trim);
    points.forEach(([x,z],i)=>{const j=(i+1)%points.length,[u,v]=points[j];panel(f,[[x,base,z],[u,base,v],[cap[j][0],base+height,cap[j][1]],[cap[i][0],base+height,cap[i][1]]],tone);});
  }
  terrace(outline,0,5.7,limestone);
  const upper=outline.map(([x,z])=>[x*.70-1.5,z*.64+4.1]);terrace(upper,5.5,3.15,0xbca280);
  f.box(-1.44,9.92,5.11,10.7,2.63,9.1,trim);f.box(-3.32,11.22,8.1,6.17,2.75,5.23,limestone);
  f.box(-3.32,12.66,8.1,6.32,.25,5.36,trim);
  for(const s of sides)for(let i=0;i<4;i++)f.box(-1.44+s*5.38,10.12,2.13+i*1.90,.08,.84,.48,shade);
  for(let i=0;i<8;i++)f.box(-10.1+i*2.75,5.99,-14.25,.82,.60,.51,trim);
  f.rod([5.80,8.62,8.72],[5.80,13.89,8.72],.085,metal);f.box(6.41,13.43,8.72,1.17,.62,.052,light);
}
export const malteseBuildings={mosta,hagar,gallarija,angelo:harbourBastion};

