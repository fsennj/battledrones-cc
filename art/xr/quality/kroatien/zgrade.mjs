import {gable,gate,shell,opening,crossSection} from "../tschechien/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const stone=0xc4bba5,cream=0xe2d7be,terra=0xa65f45,shutter=0x54736a,steel=0x647778,iron=0x49565c,sides=[-1,1];
function course(f,w,z,y){
  f.box(0,y,z,w,.17,.18,stone);
}
function shutters(f,x,y,z,w,h){
  opening(f,x,y,z,w,h);
  for(const s of sides){
    const xx=x+s*w*.76;
    f.box(xx,y,z-.12,w*.43,h,.09,shutter);
    for(let j=1;j<7;j++)f.box(xx,y+h*(j/7-.5),z-.175,w*.38,.040,.047,0x677d6f,.16);
  }
}
function quarters(f){
  const w=29,d=10.1;
  shell(f,w,d,7.43,cream);gable(f,0,0,w,d,7.43,2.77,terra,cream);
  for(const s of sides){
    for(let j=-5;j<=5;j++)for(const y of [1.69,5.20]){
      if(s<0&&Math.abs(j)<=1)continue;
      opening(f,j*2.52,y,s*5.10,1.16,1.61,s<0?0:Math.PI);
    }
    for(const z of [-3.15,0,3.15])for(const y of [1.69,5.20])opening(f,s*w*.502,y,z,1.21,1.61,-s*Math.PI/2);
    course(f,w,s*5.10,3.78);
  }
  f.box(0,3.68,-5.05,6.62,7.36,2.26,stone);gable(f,0,-5.03,6.67,2.36,7.43,1.42,terra,stone);
  gate(f,0,-6.26,2.43,3.12);for(const x of [-1.64,0,1.64])opening(f,x,5.42,-6.28,.89,1.46);
  for(let j=0;j<3;j++)f.box(0,.08+j*.10,-6.88+j*.29,3.77,.16+j*.20,.43,stone);
}
function workshop(f){
  shell(f,24,14,4.75,0xa7aca0);
  for(let j=-1;j<=1;j++){
    const x=j*8;crossSection(f,[[-4,4.75],[4,6.88],[4,4.75]],x,0,14,cream);
    f.box(x,5.84,0,8.54,.15,14.6,steel,0,0,.26);
    for(let k=-2;k<=2;k++)f.box(x+4.02,5.73,k*2.68,.063,1.48,2.48,"glass");
    gate(f,x,-7.08,5.15,3.85,true);
  }
  for(const s of sides)for(const z of [-4.30,0,4.30])opening(f,s*12.08,2.84,z,2.69,1.13,-s*Math.PI/2);
}
function hangar(f){
  const w=36,d=26,base=6.48;
  shell(f,w,d,base,0xaeb8b4);
  const arc=Array.from({length:25},(_,i)=>{const x=w*(i/24-.5);return [x,base+4.39*(1-(2*x/w)**2)];});
  crossSection(f,arc,0,0,d,steel);
  for(let j=-4;j<=4;j++)seam(f,arc.map(([x,y])=>[x,y+.073,j*3.13]),.063,iron);
  for(let j=0;j<10;j++){
    const x=(j-4.5)*3.36;
    f.box(x,3.10,-13.10,3.27,6.12,.11,0x7c9291);
    for(let k=0;k<3;k++)f.box(x,3.34+k*.86,-13.18,2.97,.69,.053,"glass");
    f.box(x+1.58,3.10,-13.17,.076,6.09,.09,iron);
  }
  for(const s of sides)for(let j=-3;j<=3;j++)opening(f,s*18.04,4.47,j*3.63,2.63,.96,-s*Math.PI/2);
}
function firehouse(f){
  f.box(-3.25,2.82,0,16.9,5.64,13.3,cream);f.box(-3.25,5.76,0,17.31,.31,13.7,steel);
  f.box(8.15,1.89,.47,5.81,3.78,12.33,stone);f.box(8.15,3.90,.47,6.12,.27,12.66,steel);
  for(const x of [-8.67,-3.20,2.23]){
    gate(f,x,-6.69,4.55,4.38,true);
    for(let j=0;j<3;j++)f.box(x+(j-1)*1.25,2.68,-6.915,1.10,.82,.075,"glass");
  }
  gate(f,8.15,-5.76,1.71,2.51);
  f.box(8.15,2.96,-6.34,5.65,.17,1.40,0xb0473f);
  for(let j=0;j<4;j++)opening(f,11.10,2.15,-3.68+j*2.64,1.42,1.18,-Math.PI/2);
}
function harbour(f){
  shell(f,12,8,5.86,cream);gable(f,0,0,12,8,5.86,2.18,terra,stone);
  for(const s of sides)for(let j=-1;j<=1;j++)for(const y of [1.53,4.42])opening(f,s*6.05,y,j*2.51,1.09,1.35,-s*Math.PI/2);
  for(const x of [-4.16,0,4.16]){shutters(f,x,4.39,-4.06,1.21,1.47);if(x)shutters(f,x,1.49,-4.06,1.17,1.31);}
  gate(f,0,-4.07,1.53,2.37);
  f.box(0,2.98,-4.95,10.11,.24,2.11,stone);
  for(const x of [-4.72,0,4.72])f.box(x,1.49,-5.82,.26,2.98,.26,stone);
  for(let j=0;j<16;j++)f.rod([-4.94+j*.655,3.05,-5.94],[-4.94+j*.655,3.82,-5.94],.036,shutter);
  f.box(0,3.82,-5.94,10,.079,.084,shutter);
}
function boatshed(f){
  shell(f,15.30,14.31,4.48,stone);gable(f,0,0,15.31,14.32,4.48,2.12,terra,cream);
  gate(f,0,-7.22,7.64,3.68);
  for(const s of sides)for(const z of [-4.57,0,4.57])opening(f,s*7.70,2.56,z,1.58,1.12,-s*Math.PI/2);
  f.box(0,.32,-10.44,8.74,.22,7.38,stone,-.066);
  for(const s of sides)f.box(s*2.58,.47,-10.44,.14,.16,7.38,iron,-.066);
}
function clinic(f){
  shell(f,15,8.90,3.46,cream);gable(f,0,0,15,8.90,3.46,1.84,terra,cream);
  gate(f,.30,-4.52,1.72,2.43);for(const x of [-5.72,-3.21,3.61,5.87])opening(f,x,1.79,-4.51,1.33,1.46);
  f.box(.41,2.89,-5.47,5.66,.19,2.43,shutter);for(const x of [-2.12,2.94])f.box(x,1.42,-6.44,.15,2.84,.15,iron);
  f.box(.52,.24,-5.74,5.92,.43,2.55,stone);
  f.box(4.84,.15,-5.77,3.14,.19,1.67,stone,0,0,-.10);
  f.box(.30,4.06,-4.52,1.31,1.29,.14,cream);f.box(.30,4.06,-4.60,.21,.87,.05,"red");f.box(.30,4.06,-4.61,.84,.22,.05,"red");
}
function arcade(f){
  shell(f,20,8.84,6.31,cream);gable(f,0,0,20,8.90,6.31,1.85,terra,cream);
  for(let j=-2;j<=2;j++){const x=j*3.67;shutters(f,x,4.88,-4.48,1.06,1.36);if(j)opening(f,x,1.69,-4.50,1.04,1.37);}
  gate(f,0,-4.52,1.62,2.49);
  f.box(0,.10,-5.34,19.08,.20,2.49,stone);f.box(0,3.50,-5.34,19.31,.15,2.73,terra,-.08);
  for(let j=0;j<=5;j++)f.box((j-2.5)*3.61,1.57,-6.37,.39,3.14,.46,stone);
  for(let j=-2;j<=2;j++){
    const x=j*3.61;
    const arch=Array.from({length:15},(_,k)=>{const a=Math.PI*k/14;return [x-1.70*Math.cos(a),1.85+1.36*Math.sin(a),-6.37];});
    for(let k=1;k<arch.length;k++){const [a,b]=[arch[k-1],arch[k]];panel(f,[a,b,[b[0],3.43,b[2]],[a[0],3.43,a[2]]],cream);}
    seam(f,arch,.105,stone);
  }
}
export function building(f,row){
  ({vojarna:quarters,radionica:workshop,hangar,vatrogasci:firehouse,luka:harbour,camci:boatshed,ambulanta:clinic,skola:arcade})[row.id](f);
}
