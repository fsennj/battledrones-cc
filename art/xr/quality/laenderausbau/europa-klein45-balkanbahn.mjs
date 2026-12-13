import {sides,metal,dark,light,glass} from "./europa-klein45-form.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
const yellow=0xe6b742, red=0xb74b41, silver=0xc7c9be;
function bogie(f,z,offsets){
  f.box(0,.54,z,1.42,.32,offsets.at(-1)-offsets[0]+.56,dark);
  for(const dz of offsets)for(const s of sides)f.rod([s*.64,.40,z+dz],[s*.83,.40,z+dz],.398,metal);
}
function sideWindows(f,z,length,count,ink=glass){
  for(const side of sides)for(let j=0;j<count;j++){
    const wz=z+((j+.5)/count-.5)*length;
    f.box(side*1.382,2.20,wz,.058,.88,length/count*.82,ink);
  }
}
export function macedonianTrain(f){
  const spans=[[-27.52,-9.68],[-9.21,9.21],[9.68,27.52]];
  for(const [start,end] of spans){const z=(start+end)/2,l=end-start;
    f.box(0,1.81,z,2.74,2.26,l,silver);f.box(0,3.05,z,2.76,.27,l,red);
    f.box(0,3.27,z,2.43,.23,l-.09,metal);sideWindows(f,z,l,9);
    for(const s of sides){f.box(s*1.382,1.41,z,.044,.16,l,red);f.box(s*1.403,1.66,z+l*.30,.056,1.75,.88,0x7c8481);f.box(s*1.441,2.13,z+l*.30,.023,.77,.69,glass);}
  }
  for(const s of sides){
    const front=f.parts.length;f.hull([[27.48,1.36,2.04,1.34],[28.38,1.33,1.94,1.28],[29.58,1.16,1.69,1.07],[30.40,.96,1.34,.69]],yellow,10);
    f.box(0,2.55,29.55,2.19,1.47,.19,dark,-.68);
    f.box(0,2.55,29.66,2.00,1.24,.10,glass,-.68);
    f.box(0,3.05,29.14,.92,.15,.11,dark,-.68);
    for(const t of sides){panel(f,[[t*1.22,2.19,29.81],[t*1.35,2.05,28.51],[t*1.34,3.11,27.46],[t*1.15,3.13,28.43]],red);f.box(t*.78,1.58,30.27,.24,.12,.09,light);}
    if(s<0)for(const p of f.parts.slice(front))p.rotateY(Math.PI);
  }
  for(const z of [-9.445,9.445])for(let j=-2;j<=2;j++)f.box(0,1.98,z+j*.077,2.49,2.23,.049,dark);
  for(const z of [-25.39,-9.445,9.445,25.39])bogie(f,z,[-1.15,1.15]);
}
export function railcarY1(f){
  f.box(0,1.80,0,2.74,2.19,23.28,red);f.box(0,3.02,0,2.66,.27,23.41,metal);
  for(const s of sides){
    f.box(s*1.39,1.32,0,.055,.17,23.2,yellow);
    for(let j=0;j<10;j++)f.box(s*1.392,2.18,(j-4.5)*1.84,.065,.85,1.47,glass);
    const z=s*11.72;f.box(0,2.19,z,2.53,1.74,.22,yellow);
    for(const x of [-.71,0,.71])f.box(x,2.31,z+s*.13,.614,.76,.031,glass);
    f.box(0,1.25,z+s*.13,2.50,.21,.04,red);
    for(const x of [-.94,.94])f.box(x,1.55,z+s*.14,.16,.13,.05,light);
    for(const x of [-1.396,1.396]){f.box(x,1.94,s*10.49,.06,1.72,1.02,yellow);f.box(x*1.033,2.27,s*10.49,.041,.76,.78,glass);}
  }
  for(const z of [-8.39,8.39])bogie(f,z,[-1.06,1.06]);
}
export function nohab(f){
  f.box(0,.79,0,2.83,.59,16.78,dark);f.box(0,2.16,0,2.98,2.36,11.98,red);
  f.hull([[-6.14,1.47,3.31,.54],[0,1.49,3.32,.57],[6.14,1.47,3.31,.54]],metal,12);
  for(const s of sides){
    const before=f.parts.length;
    f.hull([[5.73,1.46,2.20,1.67],[6.47,1.47,2.16,1.64],[7.20,1.41,2.11,1.40],[7.91,1.30,1.92,1.22],[8.76,1.18,1.81,.99],[9.20,.81,1.75,.79],[9.38,.40,1.69,.56]],red,14);
    for(const t of sides){
      f.box(t*.58,3.23,7.37,1.14,.74,.22,dark,-.48,t*.17);
      f.box(t*.58,3.24,7.51,1.00,.59,.16,glass,-.48,t*.17);
      panel(f,[[t*1.18,2.69,6.97],[t*1.46,2.69,6.11],[t*1.42,3.29,5.84],[t*1.04,3.41,6.54]],glass);
      for(let j=0;j<3;j++){
        const z=6+j*1.06,x=[1.46,1.39,1.14,.53][j],end=[1.39,1.14,.53][j];
        panel(f,[[t*x,1.49,z],[t*end,1.67,z+1.07],[t*end,1.96,z+1.07],[t*x,1.77,z]],yellow);
      }
    }
    f.box(0,1.78,9.26,1.45,.30,.17,yellow);
    for(const t of sides)f.box(t*.59,1.36,9.22,.22,.15,.16,light);
    f.rod([0,2.78,7.96],[0,2.78,8.97],.151,yellow);f.rod([0,2.77,8.97],[0,2.77,9.03],.105,light);
    f.box(0,1.02,9.04,2.41,.31,.54,dark);
    if(s<0)for(const p of f.parts.slice(before))p.rotateY(Math.PI);
    for(let j=0;j<14;j++)f.box(s*1.51,2.66,-5.41+j*.84,.034,.61,.46,metal);
    f.box(s*1.51,1.625,0,.052,.29,11.89,yellow);bogie(f,s*5.68,[-1.65,0,1.65]);
  }
}

