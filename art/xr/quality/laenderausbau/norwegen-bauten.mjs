import {TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {gable,opening,gate} from "../tschechien/standort.mjs";
const sides=[-1,1],wood=0x785947,tar=0x49433a,trim=0xa28e72, zinc=0x606665, white=0xe0dfd3,red=0xa8483b;
function planks(f,x,z,w,l,base,h,color){
  f.box(x,base+h/2,z,w,h,l,color);
  for(const s of sides){
    const n=Math.ceil(l/.32),m=Math.ceil(w/.32);
    for(let i=0;i<n;i++)f.box(x+s*(w/2+.016),base+h/2,z+l*((i+.5)/n-.5),.047,h,.030,tar);
    for(let i=0;i<m;i++)f.box(x+w*((i+.5)/m-.5),base+h/2,z+s*(l/2+.016),.032,h,.047,tar);
  }
}
function churchRoof(f,z,w,l,base,rise){
  gable(f,0,z,w,l,base,rise,tar,wood);
  for(const s of sides)for(let i=1;i<=7;i++){
    const t=i/8;f.box(s*w*.5*t,base+rise*(1-t)+.11,z,.07,.07,l+.63,0x655342);
  }
  f.rod([0,base+rise+.12,z-l*.52],[0,base+rise+.12,z+l*.52],.105,trim);
}
function dragons(f,z,w,l,y){
  for(const s of sides){
    const a=s*l*.51+z;
    seam(f,[[0,y-.11,a-s*.72],[0,y+.05,a],[0,y+.47,a+s*.46],[0,y+.78,a+s*.40],[0,y+.73,a+s*.78]],.14,wood);
    f.rod([0,y+.54,a+s*.46],[0,y+.99,a+s*.34],.11,wood,.025);
  }
}
function borgund(f){
  planks(f,0,.68,11.25,15.7,.20,2.20,0x5a4a3c);churchRoof(f,.68,11.95,16.1,2.38,3.0);
  planks(f,0,.55,7.32,11.72,3.1,2.60,wood);churchRoof(f,.55,8.70,13.18,5.59,2.89);
  planks(f,0,.35,4.95,8.58,6.74,2.06,0x594938);churchRoof(f,.35,6.14,9.56,8.72,2.57);
  planks(f,0,.35,2.25,2.76,10.62,1.30,wood);churchRoof(f,.35,3.43,3.54,11.78,1.21);
  f.box(0,13.21,.35,1.45,.72,1.55,tar);
  const top=[0,15.09,.35];for(let i=0;i<4;i++){
    const corner=j=>[(j===0||j===3?-1:1)*1.12,13.54,.35+(j<2?-1:1)*1.21];panel(f,[corner(i),corner((i+1)%4),top],tar);
  }
  for(const s of sides){
    for(let j=0;j<7;j++){
      const z=-4.98+j*1.72;
      f.box(s*5.646,1.49,z,.065,.81,.65,0x302f29);
      for(const dz of [-.22,.22])f.rod([s*5.69,1.09,z+dz],[s*5.69,1.88,z-dz],.037,trim);
    }
    for(let j=0;j<6;j++)f.rod([s*3.70,4.92,-3.38+j*1.56],[s*3.74,4.92,-3.38+j*1.56],.23,0x352f29);
  }
  planks(f,0,-7.21,3.16,2.61,.19,2.58,wood);churchRoof(f,-7.21,4.08,2.81,2.76,1.83);
  gate(f,0,-8.58,1.10,1.96);
  dragons(f,.35,6.14,9.56,11.32);dragons(f,-7.21,4.08,2.81,4.57);
}
function light(f){
  f.rod([0,0,0],[0,.52,0],3.45,0x999891,3.12);
  f.rod([0,.52,0],[0,10.65,0],2.63,white,1.93);
  for(let j=0;j<5;j++){
    const y=1.07+j*1.90,r=2.63-(y-.52)*.069;
    f.rod([0,y,0],[0,y+.06,0],r+.02,0xb9bcb7,r+.015);
  }
  for(const [y,angle] of [[3,.05],[5.15,Math.PI*.66],[7.35,Math.PI*1.30],[9.04,.08]]){
    const r=2.63-(y-.52)*.069,k=f.parts.length;
    f.box(0,y,-r,.56,.87,.07,zinc);f.box(0,y,-r-.05,.41,.70,.065,"glass");
    for(const p of f.parts.slice(k))p.rotateY(angle);
  }
  f.rod([0,10.64,0],[0,10.98,0],2.01,white,2.80);
  f.rod([0,10.97,0],[0,11.09,0],2.81,red);
  for(let j=0;j<16;j++){
    const a=2*Math.PI*j/16,x=Math.sin(a),z=Math.cos(a);
    f.rod([x*2.68,11.02,z*2.68],[x*2.68,11.86,z*2.68],.043,red);
    f.rod([x*1.85,11.22,z*1.85],[x*1.85,13.49,z*1.85],.06,red);
  }
  for(const y of [11.43,11.83])f.part(new TorusGeometry(2.68,.043,7,40).rotateX(Math.PI/2),red,0,y,0);
  f.rod([0,11.09,0],[0,11.57,0],1.99,red);
  f.rod([0,11.54,0],[0,13.46,0],1.80,"glass");f.rod([0,13.45,0],[0,13.61,0],2.17,red);
  f.rod([0,13.56,0],[0,14.68,0],2.14,red,.37);f.rod([0,14.64,0],[0,15.51,0],.12,zinc,.026);
  f.box(0,1.47,-2.58,1.00,1.80,.15,zinc);f.box(0,1.44,-2.68,.82,1.65,.08,white);
}
function framheim(f){
  planks(f,0,0,3.87,7.77,.16,2.17,0x695243);
  gable(f,0,0,3.92,7.80,2.30,1.34,0x756651,wood);
  f.box(0,1.21,-3.93,1.10,1.91,.10,trim);f.box(0,1.19,-4.01,.90,1.79,.08,wood);
  for(const s of sides)for(const z of [-1.94,.98])opening(f,s*1.97,1.51,z,.70,.62,-s*Math.PI/2);
  f.rod([.67,2.94,1.9],[.67,4.03,1.9],.115,zinc);f.rod([.67,3.95,1.9],[.67,4.05,1.9],.16,coal);
  for(const x of [-.65,.64])f.rod([x,.08,-4.05],[x,1.94,-4.05],.048,trim);
}
const coal=0x474844;
function rosenkrantz(f){
  const masonry=0x918b80,slate=0x626969,w=17.8,l=20.2,wall=26.8;
  f.box(0,wall/2,0,w,wall,l,masonry);f.box(0,.54,0,w+.36,1.08,l+.34,0x817c72);
  // A recessed roof rises inside the crenellated parapet.
  const corner=j=>[(j===0||j===3?-1:1)*7.09,wall,(j<2?-1:1)*7.50];
  for(let i=0;i<4;i++)panel(f,[corner(i),corner((i+1)%4),[0,32.27,0]],slate);
  for(const s of sides){
    f.box(0,26.54,s*l/2,w+.2,.82,.42,0xa39e92);
    f.box(s*w/2,26.54,0,.42,.82,l+.2,0xa39e92);
    for(let j=0;j<8;j++)f.box(w*((j+.5)/8-.5),27.39,s*l*.5,1.36,1.38,.44,masonry);
    for(let j=0;j<9;j++)f.box(s*w*.5,27.39,l*((j+.5)/9-.5),.44,1.38,1.39,masonry);
    for(const yy of [4.6,11.22,17.05,23.34]){
      for(const zz of [-5.39,1.11,6.83])opening(f,s*(w/2+.02),yy,zz,.74,yy>21?2.3:1.30,-s*Math.PI/2,yy>16);
    }
    for(const yy of [4.37,12.8,19.9,23.8])opening(f,s*3.57,yy,-l/2-.03,.88,yy>20?2.40:1.46,0,yy>12);
    // Large irregular stones break the faces between the dressed window surrounds.
    for(let j=0;j<19;j++)for(let k=0;k<5;k++){
      const x=-7.6+k*3.25+(j%3)*.39,y=.71+j*1.30;
      f.box(x,y,s*(l/2+.018),1.01+(j+k)%3*.26,.30+(j+2*k)%3*.091,.07,[0xa29b8b,0x84867c,0x9e9989][(j+k)%3]);
    }
    for(let j=0;j<28;j++)f.box(s*(w/2-.08),.53+j*.90,-l/2,.61,.38,.45,0xb0aa9a);
  }
  const x=-6.01,z=7.55;
  f.box(x,13.92,z,4.82,27.84,5.22,masonry);
  const rings=[[27.84,2.77],[28.16,2.88],[29.82,1.26],[30.65,1.13],[31.42,1.30],[32.22,1.29],[33.31,.67],[35.44,.14]];
  for(let j=1;j<rings.length;j++){
    const [y,a]=rings[j-1],[yy,b]=rings[j];f.rod([x,y,z],[x,yy,z],a,0x647b70,b);
  }
  f.rod([x,35.37,z],[x,37.3,z],.091,coal,.031);
}
function stabbur(f){
  for(const s of sides)for(const z of [-2.35,0,2.35]){
    const x=s*1.86;f.rod([x,.035,z],[x,.92,z],.33,0x817866,.27);f.rod([x,.88,z],[x,1.04,z],.48,wood);
  }
  f.box(0,1.57,.43,4.27,1.16,5.43,wood);
  for(let i=0;i<12;i++){
    const yy=2.12+i*.153;
    for(const s of sides){
      f.rod([s*2.54,yy,-2.87],[s*2.54,yy,3.34],.115,wood);
      f.rod([-2.68,yy,s*3.02+.23],[2.68,yy,s*3.02+.23],.113,i%2?wood:0x8a6750);
    }
  }
  f.box(0,2.97,.23,5.08,1.65,6.0,wood);
  gable(f,0,.23,5.42,6.33,3.94,1.50,0x79815e,wood);
  f.box(0,2.66,-2.86,1.25,1.73,.13,tar);f.box(0,2.66,-2.94,1.04,1.58,.11,wood);
  for(let j=0;j<6;j++)f.box(0,.18+j*.201,-3.79+j*.14,1.51,.14,.29,trim);
  f.box(0,1.43,-3.18,2.58,.15,.67,wood);
}
export function buildings(f,row){
  switch(row.id){
    case "borgund":return borgund(f);
    case "lindesnes":return light(f);
    case "framheim":return framheim(f);
    case "rosenkrantz":return rosenkrantz(f);
    case "stabbur":return stabbur(f);
  }
}
