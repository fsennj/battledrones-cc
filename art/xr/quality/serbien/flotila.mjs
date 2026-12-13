import {TorusGeometry} from "three";
import {hull,rails,bridge,mast} from "../kroatien/jadran.mjs";
import {vessel as workboat} from "../bosnien-herzegowina/podrska.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {Color} from "three";

const sides=[-1,1],olive=0x778260,steel=0x505b50,deck=0x777f70;
function finish(f){
  const palette=new Map([[0x738385,olive],[0x606e70,deck],[0x526066,steel]]),sample=new Color();
  for(const p of f.parts){
    const c=p.getAttribute("color"),ink=palette.get(sample.fromBufferAttribute(c,0).getHex());
    if(ink===undefined)continue;
    sample.setHex(ink);for(let i=0;i<c.count;i++)c.setXYZ(i,sample.r,sample.g,sample.b);
  }
  threeTone(f,new Set([olive]),.34);
}
function fittings(f,x,y,z){
  f.rod([x,y,z-.15],[x,y+.23,z-.15],.084,steel);f.rod([x,y,z+.15],[x,y+.23,z+.15],.084,steel);
  f.rod([x,y+.20,z-.27],[x,y+.20,z+.27],.066,steel);
}
function nestin(f,[w,l]){
  const base=1.80,rings=hull(f,w,l,base);
  for(const s of sides){
    rails(f,rings.map(r=>r[s<0?0:1]),.65,.039);
    for(const zz of [-.28,.33])fittings(f,s*w*.355,base+.06,l*zz);
  }
  f.box(0,base+.56,.07*l,w*.66,1.28,l*.41,olive);
  bridge(f,0,base+1.19,-l*.055,w*.64,l*.203,1.56);
  mast(f,0,base+2.81,l*.006,3.62);
  for(const s of sides){
    const x=s*w*.337;
    for(let i=0;i<5;i++)f.rod([x,base+.71,-l*.079+i*.97],[x+s*.054,base+.71,-l*.079+i*.97],.143,"frame");
    f.part(new TorusGeometry(.29,.073,8,20),0xac6841,s*w*.344,base+.79,l*.164,0,Math.PI/2);
  }
  for(const z of [-l*.305,l*.352]){
    f.rod([0,base,z],[0,base+.33,z],.63,steel);
    f.box(0,base+.58,z,.98,.54,1.0,olive);
    for(const s of sides)f.rod([s*.18,base+.72,z],[s*.18,base+.94,z+Math.sign(z)*1.37],.054,steel);
  }
}
function landing(f,[w,l]){
  const front=-l*.483,stern=l*.47,b=w*.48,bottom=.63;
  const line=[[front,b*.82,1.42],[front+1.89,b*.97,1.55],[l*.105,b,1.45],[l*.215,b,2.24],[stern,b*.81,2.23]];
  f.slab([...line.map(([z,x])=>[-x,z]),...[...line].reverse().map(([z,x])=>[x,z])],.19,.46,deck);
  for(const s of sides){
    for(let j=1;j<line.length;j++){
      const [z,x,y]=line[j-1],[zz,xx,yy]=line[j];
      panel(f,[[s*x*.85,.21,z],[s*xx*.85,.21,zz],[s*xx,yy,zz],[s*x,y,z]],olive);
      panel(f,[[s*(x-.21),bottom,z],[s*(xx-.21),bottom,zz],[s*xx,yy,zz],[s*x,y,z]],steel);
    }
    seam(f,line.map(([z,x,y])=>[s*x,y,z]),.071,steel);
    for(let j=0;j<9;j++)f.box(s*w*.284,.67,front+.65+j*1.51,.060,.043,.83,steel);
  }
  panel(f,[[-b*.86,.20,front+.17],[b*.86,.20,front+.17],[b*.83,1.47,front],[-b*.83,1.47,front]],olive);
  for(let j=-3;j<=3;j++)f.rod([j*.45,.37,front+.12],[j*.45,1.46,front-.04],.034,steel);
  f.box(0,1.38,l*.32,w*.81,1.51,l*.27,olive);
  bridge(f,0,2.15,l*.31,w*.64,l*.143,1.15);
  mast(f,0,3.37,l*.36,2.77);
  for(const s of sides)fittings(f,s*w*.357,2.17,l*.41);
}
export function vessel(f,row){
  if(row.id==="camac"){
    workboat(f,{...row,id:"radni"});
    const sample=new Color(),coating=new Color(0x607253);
    for(const p of f.parts){
      const colors=p.getAttribute("color");
      if(sample.fromBufferAttribute(colors,0).getHex()!==0x8a9999)continue;
      for(let j=0;j<colors.count;j++)colors.setXYZ(j,coating.r,coating.g,coating.b);
    }
    return;
  }
  if(row.id==="rvb")nestin(f,row.size);else landing(f,row.size);
  finish(f);
}
