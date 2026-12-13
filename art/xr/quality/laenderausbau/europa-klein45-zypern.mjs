import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {Color} from "three";
import {gable,sides,arch,glass,light,dark,wood,metal,tint} from "./europa-klein45-form.mjs";
import {transitBus} from "./europa-klein45-bergbetrieb.mjs";
import {malteseWorkshop} from "./europa-klein45-malta-werkstatt.mjs";
const stone=0xb6a485,tile=0x945f46;
function asinou(f){
  // Single steep protective roof; the projecting apse and porch remain visible.
  f.box(0,2.09,0,6.42,4.18,13.74,stone);
  gable(f,0,4.15,0,8.72,15.66,3.29,tile);
  f.rod([0,.04,6.62],[0,3.85,6.62],2.28,stone);
  f.rod([0,3.85,6.62],[0,4.45,6.62],2.49,tile,.09);
  for(const a of [-.49,0,.49]){const x=2.28*Math.sin(a),z=6.62+2.28*Math.cos(a);f.box(x,2.35,z,.27,1.01,.08,dark,0,a);}
  for(const end of sides)for(const s of sides)f.rod([0,7.40,end*7.82],[s*4.37,4.14,end*7.82],.093,wood);
  for(const z of [-5.66,-1.69,2.60])for(const s of sides){f.box(s*3.23,2.28,z,.064,.99,.51,dark);f.box(s*3.24,1.72,z,.077,.078,.65,stone);}
  f.box(0,1.18,-6.90,1.20,2.35,.13,dark);arch(f,0,2.22,-6.99,.61,.19,.22,stone);
  for(const s of sides)for(let j=0;j<18;j++){const z=-7.66+j*.89;f.rod([0,7.43,z],[s*4.34,4.16,z],.041,tile);}
}
function theatre(f){
  // Radial aisles interrupt each concentric row; the orchestra stays unbuilt.
  const radius=26.5,inside=7.1,rows=16,step=(radius-inside)/rows,sectors=7;
  for(let i=0;i<rows;i++){
    const inner=inside+i*step,outer=inner+step,top=.70+i*.55;
    for(let j=0;j<sectors;j++){
      const lo=j*Math.PI/sectors+.014,hi=(j+1)*Math.PI/sectors-.014,n=6;
      const pt=(r,a,y)=>[r*Math.cos(a),y,r*Math.sin(a)];
      for(let k=0;k<n;k++){
        const a=lo+(hi-lo)*k/n,b=lo+(hi-lo)*(k+1)/n;
        panel(f,[pt(inner,a,top),pt(inner,b,top),pt(outer,b,top),pt(outer,a,top)],i%3?0xc3b08f:0xb7a181);
        panel(f,[pt(inner,a,top-.55),pt(inner,b,top-.55),pt(inner,b,top),pt(inner,a,top)],stone);
        if(i===rows-1)panel(f,[pt(outer,a,0),pt(outer,b,0),pt(outer,b,top),pt(outer,a,top)],stone);
      }
      for(const a of [lo,hi])panel(f,[pt(inner,a,0),pt(outer,a,0),pt(outer,a,top),pt(inner,a,top)],stone);
    }
  }
  f.rod([0,.03,0],[0,.15,0],inside+.2,0xb89e7b);
  f.box(0,.14,-4.29,42.39,.27,5.62,0xb2a38c);
  for(const s of sides)f.box(s*21.3,.39,-3.89,3.09,.74,7.14,stone);
}
function house(f){
  const blue=0x4c7584;
  f.box(0,2.80,2.85,8.44,5.6,7.04,stone);gable(f,0,5.58,2.85,8.65,7.42,1.49,tile);
  f.box(-3.17,1.29,-2.73,2.15,2.58,5.04,stone);gable(f,-3.17,2.57,-2.73,2.31,5.30,.70,tile);
  f.box(0,.12,-3.09,8.31,.24,6.61,0xb4a68c);
  f.box(.52,3.19,-1.16,6.48,.24,2.03,wood);
  for(const s of sides)f.box(.52+s*3.02,1.62,-1.98,.32,3.22,.35,stone);
  f.box(.52,4.18,-2.11,6.35,.11,.105,blue);
  for(let j=0;j<15;j++)f.box(-2.54+j*.44,3.70,-2.11,.065,.99,.075,blue);
  for(const x of [-2.57,.04,2.62])for(const y of [1.14,4.39]){f.box(x,y,-.71,1.1,1.58,.14,blue);f.box(x,y+.13,-.8,.78,1.13,.072,glass);}
}
function coach(f){
  transitBus(f,{id:"ktel"});tint(f,[0xeab630],0x55a343);
  for(const s of sides)for(let i=0;i<3;i++)f.box(s*1.244,.79,-2.24+i*1.59,.049,.55,1.53,0x60ab4b);
}
function kyrenia(f){
  const rings=[[-7.0,.035,2.21],[-6.44,.67,1.70],[-4.87,1.50,1.45],[-2.39,2.05,1.32],[.5,2.10,1.34],[3.85,1.77,1.45],[6.23,.81,1.76],[7,.05,2.24]];
  const point=([z,b,h],s,k)=>[s*b*Math.sin(k*Math.PI*.49),.09+(h-.09)*k,z];
  for(let j=1;j<rings.length;j++)for(const s of sides)for(let i=0;i<7;i++){const a=i/7,b=(i+1)/7;panel(f,[point(rings[j-1],s,a),point(rings[j],s,a),point(rings[j],s,b),point(rings[j-1],s,b)],i%2?0x886849:0x957356);}
  for(const s of sides)for(let j=1;j<rings.length;j++)f.rod(point(rings[j-1],s,1),point(rings[j],s,1),.068,wood);
  for(const [z,b,h] of rings.slice(1,-1))f.box(0,h-.22,z,b*1.84,.11,.27,wood);
  const y=9.2,z=-.48;f.rod([0,.40,z],[0,y+.84,z],.116,wood,.060);f.rod([-3.79,y,z],[3.79,y,z],.078,wood,.061);
  for(let j=0;j<12;j++){const a=-1+j/6,b=a+1/6,pt=(u,t)=>[u*(t?3.76:3.24),t?y-.09:3.02+.6*u*u,z-(1-u*u)*(t?.04:1.05)];
    panel(f,[pt(a,0),pt(b,0),pt(b,1),pt(a,1)],j%3?0xe0d2ac:0xd9cba5);}
  for(const s of sides){f.rod([0,y+.49,z],[s*1.83,1.41,1.46],.027,dark);f.rod([s*3.55,y,z],[s*.70,1.70,5.49],.020,wood);
    f.rod([s*1.39,2.04,4.59],[s*2.01,.32,5.31],.092,wood);f.box(s*2.0,.39,5.31,.27,.80,.13,wood,.27);}
  f.rod([0,1.71,-6.58],[0,2.62,-7.0],.090,wood);f.rod([0,1.86,6.57],[0,3.20,6.81],.13,wood,.087);
}
export const cypriotStudies={asinou,kourion:theatre,lefkara:house,ktel:coach,kyrenia,limani:malteseWorkshop.moll};

export function policeLivery(f,id){
  const bell=id==="bell412",original=bell?0x667559:0xe1e7e4;
  const ochre=new Color(0xd9a83e),blue=new Color(bell?0x427e99:0x394e68),white=new Color(0xe4e3d9);
  const read=new Color();
  for(const part of f.parts){
    const rgb=part.getAttribute("color"),pos=part.getAttribute("position");
    if(read.fromBufferAttribute(rgb,0).getHex()!==original)continue;
    for(let i=0;i<rgb.count;i++){
      const y=pos.getY(i),z=pos.getZ(i);
      const ink=bell?(y<1.13?white:y>2.23&&z>1.30?blue:ochre):(z>3.8||y<1.38?blue:white);
      rgb.setXYZ(i,ink.r,ink.g,ink.b);
    }
  }
  for(const s of sides){
    if(bell){
      f.box(s*1.075,1.255,-.12,.049,.085,3.18,0x387896);
      f.box(s*1.075,1.354,-.12,.046,.075,3.18,ochre.getHex());
    }else{
      panel(f,[[s*1.093,1.46,-2.69],[s*1.097,1.51,-.13],[s*1.041,1.88,1.67],[s*1.065,1.73,1.60],[s*1.10,1.33,-.18]],0x394e68);
      f.box(s*.995,.89,.99,.41,.25,1.04,white.getHex());
    }
  }
}

