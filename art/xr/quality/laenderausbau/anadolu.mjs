import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {bridge,mast,rails} from "../kroatien/jadran.mjs";
import {hullLabel} from "./schiffskennungen.mjs";

const hullGrey=0x879397,lightGrey=0xa2aba9,deckGrey=0x565c60;
const recess=0x424c50,chalk=0xd8d9c9,ochre=0xc3ab70;
const profile=[
  [-.5,.024,1.13],[-.455,.39,1.09],[-.38,.76,1.02],[-.28,.92,1.00],
  [-.11,.98,1.00],[.25,1,1.00],[.422,.98,1.00],[.486,.85,.98]
];

export function anadolu(f,{size:[w,l]}){
  const deck=18.9;
  const rings=profile.map(([station,beam,sheer])=>{
    const z=station*l,x=beam*w*.5,top=deck*sheer;
    return [[-x,top,z],[x,top,z],[x*.94,deck*.37,z],[x*.73,0,z],[-x*.73,0,z],[-x*.94,deck*.37,z]];
  });
  for(let j=1;j<rings.length;j++)for(let i=0;i<6;i++){
    const k=(i+1)%6,a=rings[j-1],b=rings[j];
    panel(f,[a[i],a[k],b[k],b[i]],i===0?deckGrey:i===3?recess:hullGrey);
  }
  panel(f,rings[0],hullGrey);panel(f,rings.at(-1),hullGrey);
  hullLabel(f,rings,"L400",-l*.288,deck*.52,2.47,chalk);

  // Flat afterdeck and a curved ski-jump, with a narrow shadow line under the projecting edge.
  const outline=[[-.497,-.315],[.36,-.315],[.485,-.251],[.497,.407],[.402,.48],[-.474,.48],[-.497,.448]];
  f.slab(outline.map(([x,z])=>[x*w,z*l]),deck,.27,deckGrey);
  const ramp=[[-.315,.27],[-.36,.41],[-.398,.94],[-.438,1.91],[-.475,3.23]];
  for(let j=1;j<ramp.length;j++){
    const [a,b]=ramp.slice(j-1,j+1);
    panel(f,[[-w*.497,deck+a[1],l*a[0]],[w*.145,deck+a[1],l*a[0]],[w*.145,deck+b[1],l*b[0]],[-w*.497,deck+b[1],l*b[0]]],deckGrey);
    for(const x of [-w*.497,w*.145])panel(f,[[x,deck+a[1],l*a[0]],[x,deck+b[1],l*b[0]],[x,deck-.77,l*b[0]],[x,deck-.77,l*a[0]]],hullGrey);
  }
  for(const sign of [-1,1]){
    for(const z of [-.16,-.028,.112,.285]){
      const x=sign*w*.492,zz=z*l,y=deck-3.21;
      // Recessed boat gallery with sill, a davit and an orange rescue craft.
      f.box(x,y,zz,.21,2.17,6.24,recess);f.box(x+sign*.092,y-1.10,zz,.48,.19,6.33,lightGrey);
      f.egg(x+sign*.153,y-.26,zz,.74,.57,4.43,0xa86640);
      for(const pos of [-1,1])f.rod([x+sign*.18,y+.69,zz+pos*1.99],[x+sign*.46,y+.09,zz+pos*1.79],.06,lightGrey);
    }
    const walkway=Array.from({length:30},(_,i)=>[sign*w*.497,deck-.53,l*(-.238+i*.0218)]);
    rails(f,walkway,.71,.05);
    for(let i=0;i<11;i++)f.box(sign*w*.491,deck-5.61,l*(-.072+i*.029),.085,.54,.81,recess);
  }
  // One connected starboard island with two distinct bridge faces and paired uptakes.
  const x=w*.285;
  f.box(x,deck+2.58,l*.028,w*.286,4.96,l*.42,hullGrey);
  for(const [z,size] of [[-.107,1],[.162,.79]]){
    const zz=l*z,y=deck+5.06;
    f.box(x,y+1.28,zz,w*.225,2.56,l*.089*size,hullGrey);
    bridge(f,x,y+2.57,zz-l*.006,w*.293,l*.111*size,2.76);
    f.box(x,y+5.42,zz-l*.006,w*.31,.27,l*.117*size,lightGrey);
    f.rod([x,y+5.55,zz+.91],[x,y+7.87,zz+1.16],1.04,lightGrey,.74);
    f.egg(x,y+8.15,zz+1.16,1.63,1.35,1.63,lightGrey);
  }
  for(const [z,height] of [[-.039,7.21],[.091,8.34]]){
    const zz=l*z;
    f.box(x,deck+5.41,zz,w*.193,6.08,l*.046,hullGrey);
    for(const dx of [-1,1]){
      f.rod([x+dx*.83,deck+7.73,zz],[x+dx*.83,deck+height+2.10,zz+.48],.69,hullGrey);
      f.rod([x+dx*.83,deck+height+2.05,zz+.48],[x+dx*.83,deck+height+2.30,zz+.49],.69,recess);
    }
  }
  mast(f,x,deck+9.70,-l*.076,12.41);
  mast(f,x,deck+9.32,l*.116,10.73);
  const laneX=-w*.21,mark=deck+.295;
  for(let i=0;i<6;i++){
    const z=l*(-.198+i*.115);
    f.box(laneX,mark,z,.21,.034,8.8,chalk);
    for(const sign of [-1,1]){
      const cx=laneX+sign*3.7;
      seam(f,[[cx,mark,z-2.62],[cx,mark,z+2.62],[cx-sign*1.23,mark,z+2.62]],.105,chalk);
    }
  }
  f.box(w*.058,mark+.008,l*.047,.165,.027,l*.73,ochre);
}
