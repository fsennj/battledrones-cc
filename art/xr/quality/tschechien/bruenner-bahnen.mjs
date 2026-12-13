import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {CylinderGeometry} from "three";
const sides=[-1,1],ink=0x363b38,green=0x7fa952,cream=0xead9ae,red=0xb53d36;
function wheels(f,z,r,x){
  for(const side of sides){f.rod([side*(x-.12),r,z],[side*x,r,z],r,ink);
    f.rod([side*x,r,z],[side*(x+.027),r,z],r*.72,0x5b615c);}
}
function caroline(f){
  for(const z of [-.65,0,.65])wheels(f,z,.35,.59);
  f.box(0,.615,0,1.93,.28,4.59,ink);
  for(const s of sides){
    f.box(s*.895,.657,0,.105,.53,4.34,0x444b43);
    f.rod([s*.64,.35,-.65],[s*.64,.35,.65],.046,"metal");
    f.box(s*.952,1.38,.08,.092,.945,3.89,green);
    for(const y of [.918,1.85])f.box(s*.974,y,.08,.058,.046,3.98,0x555d45);
    for(const z of [-1.91,-.61,.69,1.99])f.box(s*.922,2.09,z,.078,.98,.077,0x4a503f);
    for(const z of [-1.95,2.01])f.box(s*.77,1.36,z,.38,.91,.08,green);
    f.rod([s*.21,1.88,.77],[s*.21,2.45,.77],.032,0xa98e54);
  }
  f.rod([0,1.46,-2.16],[0,1.46,.89],.56,ink);
  for(const z of [-1.61,-.95,-.25])f.rod([0,1.46,z],[0,1.46,z+.034],.572,0x75775c);
  f.rod([0,1.96,-1.50],[0,3.003,-1.50],.132,ink,.162);
  f.part(new CylinderGeometry(.214,.17,.14,20,1,true),ink,0,3.063,-1.50);
  for(let j=0;j<20;j++){
    const point=(i,r,y)=>[r*Math.sin(i*Math.PI/10),y,-1.50+r*Math.cos(i*Math.PI/10)];
    panel(f,[point(j,.214,3.133),point(j+1,.214,3.133),point(j+1,.167,3.133),point(j,.167,3.133)],0x68695c);
    panel(f,[point(j,.167,3.133),point(j+1,.167,3.133),point(j+1,.149,3.004),point(j,.149,3.004)],0x2a2d2a);
  }
  f.egg(0,2.04,.34,.46,.64,.47,0xa8955a);
  for(let j=0;j<6;j++){
    const x0=-1.02+j*.34,x1=x0+.34,y=x=>2.72-.14*(x/1.02)**2;
    panel(f,[[x0,y(x0),-2.24],[x1,y(x1),-2.24],[x1,y(x1),2.23],[x0,y(x0),2.23]],0x646258);
  }
  for(const z of [-2.28,2.28]){
    f.rod([0,.65,z],[0,.65,z*1.088],.11,ink,.135);
    for(const x of [-.65,.65])f.rod([x,.67,z],[x,.67,z*1.084],.081,ink,.139);
  }
}
const plan=[[-.84,-6.46],[-.5,-6.71],[0,-6.78],[.50,-6.71],[.84,-6.46],[1.15,-5.97],[1.23,-5.48],[1.23,5.49],[1.12,6.12],[.78,6.54],[0,6.76],[-.78,6.54],[-1.12,6.12],[-1.23,5.49],[-1.23,-5.48],[-1.15,-5.97]];
function tram(f){
  for(const z of [-4.48,-2.65,2.65,4.48])wheels(f,z,.364,.87);
  f.box(0,.67,0,1.62,.34,9.81,ink);
  f.slab(plan,.64,.98,red);f.slab(plan,1.62,1.34,cream);f.slab(plan.map(([x,z])=>[x*.98,z*.993]),2.96,.19,0xb8b6a7);
  for(const s of sides){
    for(let j=0;j<10;j++){
      const z=-5.10+j*1.129;
      if(s===1&&[0,4,9].includes(j)){
        for(const t of sides){f.box(s*1.245,1.81,z+t*.23,.033,2.15,.434,cream);
          f.box(s*1.267,2.14,z+t*.23,.02,.83,.341,"glass");
          f.box(s*1.26,1.11,z+t*.23,.025,.51,.388,red);}
      }else{f.box(s*1.244,2.265,z,.034,1.034,.975,ink);
        f.box(s*1.268,2.272,z,.018,.938,.901,"glass");
        f.box(s*1.279,2.47,z,.016,.034,.90,"metal");}}
    const corners=[[0,-6.795],[s*.50,-6.733],[s*.842,-6.488],[s*1.15,-6.00],[s*1.22,-5.64]];
    for(let j=0;j<corners.length-1;j++){const [x,z]=corners[j],[xx,zz]=corners[j+1];
      panel(f,[[x,1.87,z],[xx,1.87,zz],[xx,2.67,zz],[x,2.67,z]],"glass");}
    f.rod([0,1.87,-6.80],[0,2.67,-6.80],.025,0x404844);
    f.rod([s*.83,1.86,-6.49],[s*.83,2.70,-6.49],.037,cream);
    f.rod([s*.63,1.17,-6.61],[s*.63,1.17,-6.74],.114,cream);
    f.box(s*.58,2.27,6.59,.56,.81,.08,"glass",0,s*.31);
    seam(f,[[s*.28,3.20,-3.62],[s*.31,3.92,-4.54],[s*.31,4.75,-3.56],[s*.31,3.92,-2.57],[s*.28,3.20,-3.62]],.042,0x83514b);
  }
  f.box(0,2.84,-6.759,.68,.255,.042,ink);f.box(0,2.84,-6.786,.58,.18,.018,0xd4cbb3);
  f.rod([-.59,4.75,-3.56],[.59,4.75,-3.56],.038,"metal");
}
export function railModel(f,row){(row.id==="t3"?tram:caroline)(f);}

