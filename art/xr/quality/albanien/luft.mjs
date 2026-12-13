import {TessellateModifier} from "three/addons/modifiers/TessellateModifier.js";
import {Color,TorusGeometry} from "three";
import {fin,blades,wheel,helicopter} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {helicopter as puma} from "../schweiz/luft.mjs";
import {rotary as airbus} from "../ungarn/luft.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],silver=0xaeb8bb,red=0xb4403c,olive=0x788268;
function disc(f,x,y,z,r){
  f.rod([x,y,z],[x,y+.018,z],r,red);
  f.rod([x,y+.018,z],[x,y+.027,z],r*.66,0x313637);
  f.rod([x,y+.027,z],[x,y+.033,z],r*.34,red);
}
function sideDisc(f,x,y,z,r){
  const first=f.parts.length;disc(f,0,0,0,r);
  for(const piece of f.parts.slice(first))piece.rotateZ(-Math.sign(x)*Math.PI/2).translate(x,y,z);
}
function canopy(f,y,z,width,height,depth,frames,paint){
  f.egg(0,y,z,width,height,depth,"glass");
  canopyFrame(f,{y,z,width,height,depth},frames,paint);
}
function yak(f){
  f.hull([[-3.19,.53,1.28,.53],[-2.76,.58,1.31,.55],[-1.67,.53,1.31,.54],[.31,.47,1.35,.51],[1.44,.36,1.39,.38],[3.48,.091,1.44,.14]],olive,18);
  f.rod([0,1.29,-3.27],[0,1.29,-2.94],.54,0x909684);f.rod([0,1.29,-3.30],[0,1.29,-3.27],.44,"frame");
  for(let i=0;i<9;i++){const a=i*Math.PI*2/9;f.rod([.21*Math.sin(a),1.29+.21*Math.cos(a),-3.33],[.39*Math.sin(a),1.29+.39*Math.cos(a),-3.32],.059,"metal");}
  blades(f,0,1.29,-3.42,1.14,2,"prop","rubber");f.egg(0,1.29,-3.45,.31,.31,.37,silver);
  canopy(f,1.74,-.35,.93,.99,2.48,[-.68,-.19,.32,.74],olive);
  for(const s of sides){
    f.slab([[0,-1.56],[s*2.0,-1.48],[s*4.99,-.88],[s*5.28,-.57],[s*5.20,.11],[s*4.96,.31],[0,.70]],.98,.14,olive);
    f.slab([[0,2.42],[s*1.41,2.55],[s*1.79,2.98],[s*1.68,3.25],[0,3.38]],1.46,.085,olive);
    seam(f,[[s*2.54,1.129,.093],[s*4.85,1.129,-.12]],.018,"dark");
    f.rod([s*.95,1.07,-1.12],[s*1.18,.28,-1.23],.085,"metal");wheel(f,s*1.18,.25,-1.23,.25);
  }
  fin(f,0,1.45,2.03,1.53,1.10,olive,.52);wheel(f,0,.14,3.02,.14);
}
function mig(f){
  f.hull([[-4.69,.47,1.54,.48],[-4.22,.65,1.54,.65],[-2.92,.78,1.58,.77],[-1.11,.84,1.61,.86],[1.03,.77,1.59,.77],[3.17,.62,1.60,.61],[4.52,.44,1.62,.47]],silver,24);
  for(const [z,r] of [[-4.71,.463],[4.55,.433]]){
    f.part(new TorusGeometry(r,.043,8,32),0x929fa3,0,z<0?1.54:1.62,z);
    const dir=Math.sign(z);f.rod([0,z<0?1.54:1.62,z],[0,z<0?1.54:1.62,z+dir*.012],r*.94,"rubber");
  }
  f.box(0,1.55,-4.738,.062,.82,.057,silver);
  canopy(f,2.20,-1.85,1.05,1.01,2.08,[-.55,.63],silver);
  for(const s of sides){
    f.slab([[0,-1.68],[s*4.93,1.52],[s*5.04,1.72],[s*4.86,2.51],[s*.61,.90]],1.32,.15,silver);
    for(const x of [2.22,3.18])f.box(s*x,1.54,-.78+x*.52,.045,.18,1.26,silver,0,0,-s*.06);
    f.slab([[0,2.94],[s*1.76,3.86],[s*1.75,4.29],[0,3.87]],2.43,.085,silver);
    f.rod([s*1.63,1.34,.04],[s*1.86,.26,-.17],.065,"metal");wheel(f,s*1.86,.26,-.17,.26);
  }
  fin(f,0,1.83,1.52,3.07,1.94,silver,.72);wheel(f,0,.24,-2.93,.24);
}
function tb2(f){
  const shell=0xbdc2bf;
  f.hull([[-2.87,.08,.89,.12],[-2.38,.39,.96,.37],[-1.42,.49,1.10,.51],[.13,.48,1.16,.49],[1.41,.31,1.13,.32],[1.77,.16,1.14,.16]],shell,16);
  for(const s of sides){
    f.slab([[0,-.47],[s*2.86,-.39],[s*5.99,-.09],[s*5.99,.25],[s*3.09,.61],[s*.34,.95]],1.35,.088,shell);
    const x=s*1.21;
    f.hull([[-.24,.12,1.31,.14],[.54,.13,1.31,.15],[3.36,.057,1.39,.07]],shell,10);f.parts.at(-1).translate(x,0,0);
    panel(f,[[x,1.39,2.42],[0,2.22,2.97],[0,2.22,3.53],[x,1.39,3.46]],shell);
    f.rod([s*.31,.91,.40],[s*.81,.18,.59],.045,steel);wheel(f,s*.81,.16,.59,.16);
  }
  f.rod([0,.80,-1.59],[0,.17,-1.72],.038,steel);wheel(f,0,.14,-1.72,.14);
  f.egg(0,.58,-1.81,.44,.41,.44,0x828c89);f.egg(0,.52,-2.00,.24,.16,.08,"glass");
  blades(f,0,1.16,1.85,.79,2,"prop","dark");
}
const steel=0x627175;
function cougarLivery(f){
  const subdivide=new TessellateModifier(.35,8);
  const green=new Color(0x77855b),brown=new Color(0x826448),sample=new Color();
  for(const [i,part] of f.parts.entries()){
    if(sample.fromBufferAttribute(part.attributes.color,0).getHex()!==0x626f60)continue;
    const geom=subdivide.modify(part),pos=geom.attributes.position,rgb=geom.attributes.color;
    for(let j=0;j<pos.count;j++){
      const z=pos.getZ(j)+.46*pos.getY(j)+.27*Math.cos(pos.getX(j)*2.1+pos.getY(j));
      const paint=Math.cos((z+4.79)*1.36)>.39?brown:green;
      rgb.setXYZ(j,paint.r,paint.g,paint.b);
    }
    f.parts[i]=geom;
  }
}
export function air(f,row){
  if(row.id==="blackhawk"){
    helicopter(f,{...row,family:"hawk"});
    const charcoal=new Color(0x424a48);
    for(const part of f.parts){
      const rgb=part.attributes.color;
      if(new Color().fromBufferAttribute(rgb,0).getHex()!==0x586158)continue;
      for(let i=0;i<rgb.count;i++)rgb.setXYZ(i,charcoal.r,charcoal.g,charcoal.b);
    }
    for(const s of sides)sideDisc(f,s*1.20,1.72,.97,.14);
  }else if(row.id==="cougar"){
    puma(f,row,sideDisc);cougarLivery(f);
  }
  else if(row.id==="ec145"){
    airbus(f,{...row,id:"h145"},disc);
    f.box(.97,2.11,-.47,.45,.20,.59,"metal");f.rod([1.11,2.05,-.47],[1.11,1.75,-.47],.026,"dark");
  }else ({yak18:yak,mig15:mig,tb2})[row.id](f);
}
