import {Color,TorusGeometry} from "three";
import {panel} from "../bundesheer/modelloberflaechen.mjs";

export const sides=[-1,1];
export const palette={red:0xb8443a,blue:0x35628a,green:0x536a4e,yellow:0xdfae41,orange:0xd17437,white:0xdcded7,grey:0x838b8b,navy:0x35455a,cream:0xd9c7a1,sand:0xab9b70,wood:0x99724d,brown:0x755440,stone:0xb2a58f,gold:0xc39c58,clay:0xaa6a4f,black:0x393c3c,maroon:0x85454b};
export const glass="glass",metal=0x596367,light=0xe4ddc8,dark=0x353c40,wood=0x95734f,roof=0x955d49;
export function ring(f,x,y,z,r,t,c,axis="z"){
  f.part(new TorusGeometry(r,t,6,20),c,x,y,z,axis==="y"?Math.PI/2:0,axis==="x"?Math.PI/2:0);
}
export function tint(f,original,replacement){
  const a=new Color(),b=new Color(replacement);
  for(const part of f.parts){
    const colors=part.getAttribute("color"); if(!original.includes(a.fromBufferAttribute(colors,0).getHex()))continue;
    for(let i=0;i<colors.count;i++)colors.setXYZ(i,b.r,b.g,b.b);
  }
}
export function arch(f,x,y,z,r,thick,depth,ink){
  const steps=11;
  for(let i=0;i<steps;i++){
    const angle=Math.PI*(i+.5)/steps;
    f.box(x+r*Math.cos(angle),y+r*Math.sin(angle),z,2*r*Math.sin(Math.PI/(steps*2))*1.06,thick,depth,ink,0,0,angle-Math.PI/2);
  }
}
export function gable(f,x,y,z,w,l,h,c){
  for(const s of sides){
    panel(f,[[x,y+h,z-l/2],[x+s*w/2,y,z-l/2],[x+s*w/2,y,z+l/2],[x,y+h,z+l/2]],c);
    for(const e of sides)panel(f,[[x,y+h,z+e*l/2],[x+s*w/2,y,z+e*l/2],[x,y,z+e*l/2]],c);
  }
}
export function wheels(f,x,y,z,r,thick,hub=metal){
  for(const s of sides){f.wheel(s*x,y,z,r,thick);f.rod([s*(x+thick*.51),y,z],[s*(x+thick*.57),y,z],r*.47,hub);}
}
export function stripeWindows(f,x,y,z,length,count,height,depth=.035){
  for(const s of sides)for(let i=0;i<count;i++)f.box(s*x,y,z+length*((i+.5)/count-.5),depth,height,length/count*.78,glass);
}

