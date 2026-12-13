import {Color} from "three";
import {TessellateModifier} from "three/addons/modifiers/TessellateModifier.js";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";
import {crossSection,gable,opening,gate,shell} from "../tschechien/standort.mjs";

const sides=[-1,1],plaster=0xd8c69f,render=0xe6ddc5,brick=0x9e705c,wood=0x795b47,iron=0x60716d,slate=0x5e6263,tile=0x925c48;
function placed(f,x,z,turn,build){
  const start=f.parts.length;build();
  for(const part of f.parts.slice(start))part.rotateY(turn).translate(x,0,z);
}
function steps(f,x,z,w,number){
  for(let i=0;i<number;i++)f.box(x,.074*(i+1),z+.27*i,w,.148*(i+1),.31,"stone");
}
function quarters(f){
  shell(f,29,11.32,8.85,plaster);
  placed(f,0,0,Math.PI/2,()=>gable(f,0,0,11.35,29,8.86,3.14,tile,plaster));
  for(const s of sides){
    for(let j=-5;j<=5;j++)for(const y of [1.93,4.55,7.24]){
      if(s<0&&Math.abs(j)<=1)continue;
      opening(f,j*2.49,y,s*5.69,1.12,1.56,s<0?0:Math.PI);
    }
    for(const z of [-3.16,0,3.16])for(const y of [1.93,4.55,7.24])opening(f,s*14.53,y,z,1.12,1.56,-s*Math.PI/2);
    f.box(s*8.10,10.63,1.12,.87,2.96,1.20,brick);
    f.box(s*8.10,12.04,1.12,1.02,.14,1.33,"stone");
  }
  f.box(0,4.46,-5.85,7.69,8.92,1.12,plaster);
  gable(f,0,-5.86,7.75,1.28,8.93,2.29,tile,render);
  gate(f,0,-6.44,1.88,2.67,false,.42);steps(f,0,-7.10,2.46,3);
  for(const x of [-2.47,0,2.47])for(const y of [4.55,7.24])opening(f,x,y,-6.44,1.19,1.60);
  for(const x of [-3.52,3.52])f.box(x,4.52,-6.44,.30,8.73,.21,render);
  f.rod([0,9.31,-6.59],[0,9.31,-6.67],.49,slate);
}
function flightHall(f){
  const d=23,w=31,eave=6.27;
  shell(f,w,d,eave,0x9baba6);
  const arc=Array.from({length:17},(_,j)=>{const x=j*w/16-w/2;return [x,eave+4.50*(1-(x/(w/2))**2)];});
  crossSection(f,arc,0,0,d,iron);
  for(let i=-4;i<=4;i++)seam(f,arc.map(([x,y])=>[x,y+.045,i*2.72]),.067,slate);
  for(let j=0;j<10;j++){
    const x=(j-4.5)*2.86,angle=(j%2?1:-1)*.16;
    f.box(x,3.10,-11.59,2.91,5.91,.18,iron,0,angle);
    for(const y of [1.36,3.15,4.83])f.box(x,y,-11.74,2.58,.10,.08,slate,0,angle);
    const hh=3.96*(1-((Math.abs(x)+1.27)/15.5)**2);
    f.box(x,6.44+hh/2,-11.57,2.69,hh,.09,"glass");
  }
  for(const s of sides)for(let j=-3;j<=3;j++)opening(f,s*15.53,4.13,j*3.02,2.29,.88,-s*Math.PI/2);
}
function motorShed(f){
  shell(f,24,11.8,5.17,brick);f.box(0,5.35,0,24.55,.29,12.38,slate);
  for(let j=0;j<4;j++){
    const x=(j-1.5)*5.85;
    gate(f,x,-5.94,4.84,3.89,true);opening(f,x,4.63,-5.96,4.84,.51);
  }
  for(const s of sides)for(const z of [-3.52,0,3.52])opening(f,s*12.02,3.02,z,1.77,1.36,-s*Math.PI/2);
  for(const x of [-6.55,6.55])f.box(x,5.65,.39,2.43,.45,1.12,"metal");
}
function shop(f){
  shell(f,17.8,13.7,3.81,plaster);
  f.box(0,4.82,0,8.32,2.18,13.7,render);gable(f,0,0,8.44,13.74,5.9,1.30,iron,render);
  for(const s of sides){
    f.box(s*6.52,4.18,0,5.14,.18,14.14,iron,0,0,-s*.18);
    for(const z of [-4.73,-1.52,1.69,4.90])opening(f,s*4.18,5.15,z,2.39,.60,-s*Math.PI/2);
    gate(f,s*6.58,-6.89,3.38,2.76,true);
  }
  gate(f,0,-6.90,5.11,4.73,true);opening(f,0,5.46,-6.89,3.83,.56);
}
function depot(f){
  shell(f,10.13,22.7,4.93,brick);gable(f,0,0,10.13,22.7,4.93,2.53,tile,brick);
  f.box(-6.02,.54,0,2.29,1.08,23.13,"stone");
  f.box(-6.18,4.29,0,2.84,.165,23.47,slate,0,0,.12);
  for(const z of [-8.35,-2.79,2.79,8.35]){
    placed(f,-5.08,z,Math.PI/2,()=>gate(f,0,0,3.25,2.73,false,1.12));
    f.rod([-5.12,2.95,z+2.16],[-7.25,4.11,z+2.16],.098,wood);
    opening(f,5.09,3.14,z,1.62,.92,-Math.PI/2);
  }
  opening(f,0,5.49,-11.38,1.47,.76);
  placed(f,0,11.38,Math.PI,()=>gate(f,0,0,2.68,3.05));
  // Face the side-loading platform towards the initial catalogue camera.
  for(const p of f.parts)p.rotateY(Math.PI);
}
function lodge(f){
  const w=8.64,d=9.18;
  f.box(0,.43,0,w+.35,.86,d+.35,"stone");f.box(0,2.27,0,w,3.04,d,wood);
  for(const s of sides)for(let i=0;i<10;i++){
    const y=.95+i*.29;
    f.box(s*w/2,y,0,.145,.085,d+.30,0x634d40);
    f.box(0,y,s*d/2,w+.33,.091,.15,0x634d40);
  }
  gable(f,0,0,w,d,3.78,3.95,slate,wood);
  for(const s of sides){
    for(const z of [-2.51,.11,2.76])opening(f,s*(w/2+.08),2.34,z,1.13,1.27,-s*Math.PI/2);
    opening(f,s*2.53,2.43,-4.67,1.10,1.20);
    f.box(s*1.54,1.94,-6.27,.19,2.69,.19,wood);
    f.rod([s*1.54,2.49,-6.27],[s*.96,3.21,-6.27],.072,wood);
  }
  opening(f,0,4.87,-4.66,1.02,1.13);gate(f,0,-4.67,1.28,2.21,false,.61);
  f.box(0,.32,-5.62,3.98,.64,2.33,"stone");gable(f,0,-5.42,3.79,2.53,3.25,1.39,slate,wood);
  steps(f,0,-7.27,2.43,4);f.box(2.62,5.29,.65,.74,3.07,.87,"stone");
}
function gatehouse(f){
  for(const s of sides){
    placed(f,s*4.16,0,0,()=>shell(f,3.68,7.25,3.48,plaster));
    opening(f,s*4.16,1.92,-3.65,1.55,1.37);
    opening(f,s*6.01,1.95,.82,1.20,1.28,-s*Math.PI/2);
    f.box(s*2.23,1.71,-3.43,.18,3.42,.28,render);
  }
  placed(f,0,0,Math.PI/2,()=>gable(f,0,0,7.34,12.20,3.55,1.94,tile,render));
  f.box(0,3.51,-3.59,5.14,.23,.28,wood);
}
function clinic(f){
  shell(f,15.7,9.1,4.32,render);
  placed(f,0,0,Math.PI/2,()=>gable(f,0,0,9.18,15.81,4.33,2.48,tile,render));
  for(const s of sides){
    for(const x of [2.92,5.80])opening(f,s*x,2.31,-4.60,1.33,1.46);
    opening(f,s*7.87,2.31,.65,1.47,1.46,-s*Math.PI/2);
    f.box(s*3.48,1.42,-6.15,.31,2.83,.31,plaster);
  }
  f.box(0,2.97,-5.46,8.22,.22,2.39,iron,-.10);gate(f,0,-4.60,1.69,2.32,false,.30);
  steps(f,0,-6.42,2.76,2);
  f.box(0,3.84,-4.63,1.20,.91,.09,"white");
  f.box(0,3.84,-4.70,.21,.64,.043,"red");f.box(0,3.84,-4.71,.68,.21,.041,"red");
}
// Only the two Slovak catalogue studies take these regional exterior references.
export function catalogueSite(f,row){
  if(row.id==="dielna"){
    const w=17.2,d=13.5,eave=3.68,rise=3.20;
    shell(f,w,d,eave,0xb8b7a9);
    const arc=Array.from({length:25},(_,j)=>{
      const x=w*(j/24-.5);
      return [x,eave+rise*(1-(2*x/w)**2)];
    });
    crossSection(f,arc,0,0,d,0x8a8e86);
    for(let j=-4;j<=4;j++){
      const x=j*1.77,h=rise*(1-((Math.abs(x)+.73)*2/w)**2)-.16;
      if(h<.32)continue;
      f.box(x,eave+h/2,-d/2-.045,1.52,h,.11,"glass");
      f.box(x,eave+h/2,-d/2-.12,.075,h,.06,render);
      for(let k=1;k<=3;k++)f.box(x,eave+k*h/4,-d/2-.12,1.52,.06,.06,render);
    }
    for(const x of [-5.44,0,5.44]){
      gate(f,x,-d/2-.04,4.78,3.28,false);
      f.box(x,1.69,-d/2-.25,4.68,3.17,.13,0x777e76);
      f.box(x,1.69,-d/2-.34,.065,3.15,.05,iron);
    }
    for(const s of sides)for(const z of [-4.39,0,4.39])opening(f,s*w*.502,2.41,z,2.09,1.43,-s*Math.PI/2);
    return;
  }
  if(row.id==="osetrovna"){
    const w=10.44,d=16.50,h=3.82;
    shell(f,w,d,h,0xce9477);gable(f,0,0,w,d,h,3.34,0x9f5548,0xdca583);
    f.box(-2.74,1.73,-d/2-.06,4.96,3.45,.15,0xc07a59);
    opening(f,0,4.92,-d/2-.09,.80,1.08);
    for(const x of [-2.92,.44])opening(f,x,1.79,-d/2-.165,.84,.58);
    f.box(-1.11,2.86,-d/2-.176,3.99,.25,.075,0x45554e);
    for(const s of sides){
      for(const z of [-4.67,-.77,3.26,6.28])opening(f,s*w*.501,1.98,z,1.33,1.27,-s*Math.PI/2);
    }
    placed(f,w/2+.03,-6.75,-Math.PI/2,()=>gate(f,0,0,1.32,2.20));
    // Present the gable towards the street, along the short dimension.
    for(const p of f.parts)p.rotateY(-Math.PI/2);
    return;
  }
  site(f,row);
}

export function site(f,{id}){
  ({kasaren:quarters,hangar:flightHall,remiza:motorShed,dielna:shop,sklad:depot,chata:lodge,straznica:gatehouse,osetrovna:clinic})[id](f);
}

function dressGuard(f){
  figure(f,{family:"militia",headwear:"bare"});f.parts=f.parts.filter(p=>p.userData.joint==="head");
  const coat=0x35496a,thread=0xa0413e,grey=0x85878a;
  for(const s of sides){
    const x=s*.104;
    f.egg(x,.078,-.048,.188,.154,.304,"rubber");f.rod([x,.10,.02],[x,.46,.01],.080,"rubber",.094);
    f.rod([x,.44,.014],[s*.093,.94,0],.096,grey,.129);
    f.rod([s*.194,1.38,.02],[s*.236,1.09,.004],.079,coat,.065);
    f.rod([s*.236,1.10,.004],[s*.245,.995,-.019],.067,thread,.061);f.egg(s*.245,.957,-.030,.108,.137,.103,"white");
  }
  f.hull([[.87,.219,.005,.148],[1.05,.182,.007,.142],[1.32,.238,.006,.154],[1.43,.133,.008,.107]],coat,12);
  f.parts.at(-1).rotateX(-Math.PI/2);
  f.rod([0,1.403,0],[0,1.461,0],.105,thread);
  for(let j=0;j<5;j++){
    const y=1.095+j*.056,w=.12+j*.007;
    seam(f,[[-w,y+.020,-.116],[-w*.52,y-.012,-.149],[0,y,-.156],[w*.52,y-.012,-.149],[w,y+.020,-.116]],.009,thread);
    f.egg(0,y,-.164,.018,.018,.017,0xc3ae71);
  }
  f.egg(0,1.708,0,.389,.044,.348,"dark");f.rod([0,1.71,0],[0,1.84,.013],.142,"dark",.103);
  f.rod([0,1.742,0],[0,1.768,.004],.145,thread,.139);
  f.rod([.102,1.773,.005],[.154,1.973,.018],.018,"white",.007);
  f.egg(.143,1.918,.016,.060,.177,.045,"white");
}
function pixelCloth(f){
  const fabric=new Set([0x586049,0x6c7056]),swatches=[0x657056,0x71765a,0x505f46,0x485340,0x867d64].map(n=>new Color(n));
  const colour=new Color(),subdivide=new TessellateModifier(.041,6);
  for(const [i,part] of f.parts.entries()){
    if(!fabric.has(colour.fromBufferAttribute(part.getAttribute("color"),0).getHex()))continue;
    const piece=subdivide.modify(part),pos=piece.getAttribute("position"),rgb=piece.getAttribute("color");
    for(let j=0;j<pos.count;j+=3){
      const cell=axis=>Math.floor((pos[axis](j)+pos[axis](j+1)+pos[axis](j+2))*9);
      const hash=Math.imul(cell("getX"),73)^Math.imul(cell("getY"),29)^Math.imul(cell("getZ"),11);
      const c=swatches[(hash>>>0)%swatches.length];
      for(let k=0;k<3;k++)rgb.setXYZ(j+k,c.r,c.g,c.b);
    }
    f.parts[i]=piece;
  }
}
export function person(f,{id}){
  if(id==="gardist")return dressGuard(f);
  const family={strelec:"militia",vysadkar:"militia",zdravotnik:"medic",pilot:"pilot",mechanik:"engineer"}[id];
  figure(f,{family,headwear:["vysadkar","mechanik"].includes(id)?"bare":"standard"});
  if(id==="mechanik"){
    const base=new Color(),work=new Color(0x455953);
    for(const p of f.parts){const rgb=p.getAttribute("color");if(base.fromBufferAttribute(rgb,0).getHex()!==0x818368)continue;
      for(let i=0;i<rgb.count;i++)rgb.setXYZ(i,work.r,work.g,work.b);}
    seam(f,[[-.14,1.61,0],[-.11,1.74,0],[.11,1.74,0],[.14,1.61,0]],.020,"rubber");
    for(const s of sides)f.egg(s*.14,1.61,0,.082,.14,.123,0xa99250);
  }else if(id==="pilot"){
    f.egg(0,1.55,-.124,.161,.108,.12,"frame");
    seam(f,[[.05,1.53,-.164],[.105,1.46,-.182],[.113,1.39,-.187],[.081,1.30,-.174]],.024,"rubber");
    for(let j=0;j<5;j++)f.egg(.106,1.45-j*.017,-.182,.054,.022,.052,"metal");
  }else{
    pixelCloth(f);
    if(id==="vysadkar"){
      f.egg(-.026,1.704,.017,.326,.119,.286,0x793f4b);f.box(.057,1.681,-.121,.044,.046,.018,"metal");
      f.box(0,1.28,.254,.37,.40,.18,"canvas");
      for(const x of [-.119,.119])f.box(x,1.28,.350,.038,.34,.023,"dark");
    }
  }
}
