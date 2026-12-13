import {CylinderGeometry} from "three";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {sides,arch,gable,light,dark,glass,wood,metal} from "./europa-klein45-form.mjs";
import {macedonianTrain} from "./europa-klein45-balkanbahn.mjs";
const stone=0xb2a18a, brick=0xac7053, tile=0xa65e44;
export function octagon(f,x,y,z,rt,rb,h,c,n=8){f.part(new CylinderGeometry(rt,rb,h,n),c,x,y+h/2,z);}
export function cupola(f,x,y,z,r,h,c,cap=tile){
  octagon(f,x,y,z,r,r,h*.56,c);for(let j=0;j<8;j++){
    const a=j*Math.PI/4+Math.PI/8,m=r*.928;
    f.box(x+m*Math.sin(a),y+h*.28,z+m*Math.cos(a),r*.235,h*.42,.099,dark,0,a);
  }
  octagon(f,x,y+h*.56,z,r*1.05,r*1.08,h*.063,brick);
  octagon(f,x,y+h*.623,z,r*.73,r*1.05,h*.208,cap);octagon(f,x,y+h*.831,z,r*.055,r*.73,h*.169,cap);
  f.rod([x,y+h,z],[x,y+h+.48,z],.039,metal);f.box(x,y+h+.35,z,.33,.06,.069,metal);
}
function kaneo(f){
  f.box(0,2.29,.04,5.95,4.58,11.24,stone);gable(f,0,4.56,.04,6.23,11.41,2.09,tile);
  f.box(0,3.08,.88,8.16,3.78,4.48,stone);
  for(const s of sides){
    const first=f.parts.length;gable(f,0,4.98,0,4.58,4.21,1.85,tile);
    for(const p of f.parts.slice(first))p.rotateY(Math.PI/2).translate(s*2.16,0,.88);
    octagon(f,s*2.57,.01,4.27,1.19,1.19,3.62,stone);octagon(f,s*2.57,3.63,4.27,.14,1.31,.67,tile);
  }
  octagon(f,0,.01,5.06,2.01,2.01,4.04,stone);octagon(f,0,4.05,5.06,.11,2.14,1.11,tile);
  for(const s of sides)for(const y of [1.73,2.16,3.42,3.74])f.box(s*3.009,y,-2.94,.09,.12,4.96,brick);
  f.box(0,6.04,.87,4.62,1.28,4.63,brick);cupola(f,0,6.65,.87,2.12,4.44,stone);
  for(const x of [-1.91,0,1.91]){f.box(x,1.23,-5.66,.61,2.15,.13,dark);arch(f,x,2.30,-5.76,.33,.15,.15,brick);}
}
function fortressGate(f){
  for(const s of sides){
    const x=s*4.65,z=-.24;
    octagon(f,x,0,z,3.52,3.93,8.72,stone,16);
    octagon(f,x,8.72,z,3.54,3.52,.73,stone,16);
    for(let j=0;j<15;j++){
      const a=2*Math.PI*j/15;
      f.box(x+3.29*Math.sin(a),9.88,z+3.29*Math.cos(a),.90,.96,.57,stone,0,a);
    }
    f.box(s*3.14,3.11,2.01,1.16,6.22,3.89,stone);
    for(let j=0;j<3;j++)f.box(x,.97+j*2.66,z-3.67+j*.10,.15,.53,.13,dark);
  }
  arch(f,0,3.76,2.01,2.72,.69,3.78,stone);f.box(0,7.41,2.01,6.66,1.61,3.87,stone);
  for(let j=-3;j<=3;j++)f.box(j*.925,8.61,.39,.52,1.01,.56,stone);
}
export function bayHouse(f,{id}){
  const tall=id==="robevci",n=tall?3:2,baseW=tall?8.41:7.51,baseL=tall?12.81:10.81;
  for(let floor=0;floor<n;floor++){
    const y=floor*2.68,w=baseW+floor*.71,l=baseL+floor*.71;
    f.box(0,y+1.34,0,w,2.68,l,floor?0xe0d9c7:stone);
    f.box(0,y+.11,0,w+.16,.22,l+.16,wood);
    for(const s of sides){
      for(let j=0;j<(floor?5:3);j++){
        const z=(j-((floor?5:3)-1)/2)*(floor?2.40:3.33);
        f.box(s*(w/2+.045),y+1.39,z,.11,1.53,1.10,wood);
        f.box(s*(w/2+.12),y+1.39,z,.047,1.32,.91,glass);f.box(s*(w/2+.15),y+1.39,z,.049,.09,.93,wood);
      }
      for(const x of [-w*.34,0,w*.34])f.box(x,y+1.47,s*(l/2+.03),1.17,1.39,.103,glass);
      for(const x of [-w*.48,w*.48])f.box(x,y+1.29,s*l*.50,.16,2.62,.17,wood);
    }
    if(floor)for(const x of [-w*.34,w*.34])f.box(x,y+1.33,-l*.52,2.44,2.58,.83,0xe4ddcb);
    if(floor)for(const x of [-w*.34,w*.34])for(const dx of [-.55,.55])f.box(x+dx,y+1.49,-l*.52-.43,.85,1.49,.095,glass);
  }
  const w=baseW+(n-1)*.71,l=baseL+(n-1)*.71;gable(f,0,n*2.68,0,w+1.18,l+1.14,1.70,tile);
}
function pileDwelling(f){
  for(const x of [-2.06,0,2.06])for(const z of [-3.17,-1.06,1.06,3.17])f.rod([x,0,z],[x,1.52,z],.105,wood);
  f.box(0,1.49,0,4.67,.25,7.17,wood);f.box(0,2.45,.24,3.86,1.75,5.9,0xc4a47c);
  for(const s of sides)for(let j=0;j<7;j++)f.box(s*1.945,2.44,-2.44+j*.87,.10,1.75,.11,wood);
  for(const s of sides)for(const z of [-1.18,1.41])f.box(s*1.958,2.54,z,.07,.49,.63,dark);
  f.box(0,2.22,-2.74,.86,1.23,.13,wood);gable(f,0,3.29,.19,4.79,6.89,1.78,0x9f8a62);
  for(let j=-10;j<=10;j++)for(const s of sides)f.rod([0,5.075,.19+j*.322],[s*2.43,3.23,.19+j*.322],.043,0xbaa177);
}
function stoneBridge(f){
  const bays=13,span=213.85/bays,w=6.33,r=span*.404;
  for(let j=0;j<bays;j++){
    const center=span*(j-(bays-1)/2),crown=7.68-.95*Math.abs(center)/(span*6);
    for(let k=0;k<12;k++){
      const a=Math.PI*k/12,b=Math.PI*(k+1)/12;
      const z0=center+r*Math.cos(a),z1=center+r*Math.cos(b),y0=.18+(crown-1.16)*Math.sin(a),y1=.18+(crown-1.16)*Math.sin(b);
      for(const s of sides)panel(f,[[s*w/2,y0,z0],[s*w/2,crown,z0],[s*w/2,crown,z1],[s*w/2,y1,z1]],stone);
      panel(f,[[-w/2,y0,z0],[w/2,y0,z0],[w/2,y1,z1],[-w/2,y1,z1]],0x877f70);
    }
    for(const s of sides){
      f.box(s*(w/2-.13),crown+.28,center,.26,.67,span,0xc5b9a3);
      f.box(0,crown/2,center+s*(span*.5+r)*.5,w,crown,span*.5-r,stone);
    }
    f.box(0,crown,center,w,.15,span,0xc6b9a1);
    if(j<bays-1){const z=center+span*.5;f.slab([[-w*.50,z-.88],[-w*.78,z],[-w*.50,z+.88]],0,crown*.59,stone);}
  }
}
function winePress(f){
  f.box(0,.09,0,.94,.18,.94,wood);for(const s of sides)f.box(s*.415,.78,0,.10,1.42,.16,wood);
  for(let j=0;j<16;j++){const a=Math.PI*j/8;f.box(.337*Math.sin(a),.52,.337*Math.cos(a),.107,.71,.072,wood,0,a);}
  for(const y of [.31,.73])octagon(f,0,y,0,.366,.367,.044,metal,20);
  octagon(f,0,.85,0,.33,.33,.061,wood,20);f.box(0,1.44,0,.94,.16,.23,wood);
  f.rod([0,.93,0],[0,1.63,0],.036,metal);f.rod([-.34,1.59,0],[.34,1.59,0],.032,metal);
}
export const ohridStudies={zel:macedonianTrain,kaneo,samuil:fortressGate,robevci:bayHouse,zaliv:pileDwelling,kameni:stoneBridge,grozje:winePress};

