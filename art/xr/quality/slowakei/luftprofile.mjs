import {Color} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {dutchTint} from "../laenderausbau/west45-nl-lucht.mjs";
import {jets} from "../polen/luft.mjs";
import {aircraft,rotary,spartan,shield} from "./luft.mjs";
import {commuter,rotor} from "../tschechien/luft.mjs";

const sides=[-1,1];
function primer(f,row) {
  jets(f,{...row,id:"f16"},()=>{},false,true);
  const old=new Color(),ink=new Color(),body=0x78848a;
  for(const g of f.parts){
    const c=g.attributes.color,p=g.attributes.position;
    if(old.fromBufferAttribute(c,0).getHex()!==body)continue;
    for(let i=0;i<p.count;i+=3){
      const z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3,y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3;
      const paint=z< -5.95?0x959b91:y<1.50?0xba855c:z>2.65||z< -1.42?0xb7bd7b:0xa7ba92;ink.setHex(paint);
      for(let j=i;j<i+3;j++)c.setXYZ(j,ink.r,ink.g,ink.b);
    }
  }
  for(const s of sides)f.box(s*.062,3.54,4.36,.018,.14,.56,0x5a7568);
}
function transport(f,row) {
  const {size:[w,l]}=row;
  spartan(f,row,shield,true);
  for(const s of sides){
    const x=s*w*.181;
    f.rod([x,3.91,-3.04],[x,3.91,-3.38],.29,0x545e61,.24);
    f.egg(s*1.52,1.58,.81,1.45,1.37,5.9,0x959ba0);
    for(const z of [-l*.205,-l*.139])f.rod([s*1.64,3.41,z],[s*1.705,3.41,z],.245,0x424e55);
  }
}
function turbolet(f,row){
  const [w,l]=row.size;commuter(f,row,shield,5,0x8e969c);
  f.hull([[-l*.517,.11,1.54,.14],[-l*.480,.45,1.60,.38],[-l*.435,.66,1.64,.52],[-l*.409,.70,1.69,.55]],0x586579,16);
  for(const s of sides){
    const x=s*w*.176;
    f.egg(x,2.77,-2.05,.72,.72,.77,0x727d84);
    f.box(x,2.30,-1.35,.42,.12,.87,0x47545e);
    const pane=[[s*.048,2.16,-l*.418],[s*.661,2.12,-l*.392],[s*.847,2.64,-l*.315],[s*.046,2.82,-l*.321]];
    panel(f,pane,0x545f6a);seam(f,[...pane,pane[0]],.04,0xc3c6c1);
  }
}
function miTwo(f,row){
  rotary(f,row);dutchTint(f,{[0x84917e]:0x52654d,[0x697880]:0x56594c});
  for(const s of sides){
    f.egg(s*.47,2.45,-.40,1.01,1.04,2.75,0x514b43);
    f.rod([s*.47,2.46,.60],[s*.47,2.51,.99],.24,"metal",.206);
    f.egg(s*.99,1.03,-.08,.56,.58,2.31,0x698060);
    f.box(s*.923,1.62,-.54,.068,.59,.79,0x39464a);
  }
}
function hip(f,row){
  rotor(f,{...row,id:"mi171",catalogueProfile:true},shield);
  const dark=0x4e5e43;
  for(const s of sides){
    const p=(a,y,z)=>[s*a,y,z];
    const pane=[p(.03,1.95,-5.95),p(.90,1.98,-5.40),p(.85,3.08,-5.05),p(.04,3.24,-5.49)];
    panel(f,pane,0x6a8083);seam(f,[...pane,pane[0]],.055,dark);
    for(const [x,y,z] of [[.62,3.95,-2.42],[.67,4.09,-2.05]])f.egg(s*x,y,z,.74,.72,.43,dark);
    f.rod([s*.61,4.04,-2.21],[s*.61,4.04,-2.53],.285,0x4c4940);
    f.rod([s*.61,4.04,-2.53],[s*.61,4.04,-2.56],.232,0x2d3536);
  }
}
function albatros(f,row){
  aircraft(f,row);dutchTint(f,{[0xa4aa9d]:0x778497,[0xb2afa1]:0x79849b,[0x69777c]:0x495661});
  for(const s of sides){
    const x=s*.618;
    f.egg(x,1.69,-.70,.57,.73,.38,0x667587);f.egg(x,1.69,-.85,.46,.61,.15,0x343e45);
    f.box(s*.079,3.31,row.size[1]*.374,.012,.27,.25,0x69778c);
  }
}
function migPaint(f,row){
  aircraft(f,row);dutchTint(f,{[0x8d979c]:0x758377,[0x697880]:0x505c52});
  f.hull([[-row.size[1]*.5,.05,1.64,.06],[-row.size[1]*.395,.50,1.74,.424]],0x47524e,16);
  for(const s of sides){
    const xx=s*.84;f.rod([xx,1.68,6.20],[xx,1.68,6.52],.53,0x515254,.50);
    f.rod([xx,1.68,6.52],[xx,1.68,6.541],.426,0x31383b);
    const start=f.parts.length;shield(f,0,0,0,.22);
    for(const g of f.parts.slice(start))g.rotateZ(-s*Math.PI/2).translate(s*1.17,3.71,4.20);
  }
}
function blackHawk(f,row){
  rotary(f,row);dutchTint(f,{[0x586158]:0x45473c,[0x586049]:0x4d5043});
  const h=row.size[2],mid=h*.40;
  for(const s of sides){
    f.box(s*1.22,mid+.32,-.07,.064,.73,.72,0x414c4c);
    seam(f,[[s*1.25,mid-.60,-.81],[s*1.25,mid+.83,-.81],[s*1.25,mid+.83,.55],[s*1.25,mid-.60,.55],[s*1.25,mid-.60,-.81]],.029,0x697066);
    f.egg(s*.61,mid+h*.22,.68,.99,h*.22,2.78,0x4d5147);
    f.rod([s*.64,mid+h*.23,1.76],[s*.69,mid+h*.26,2.04],.23,0x66685e);
  }
}
export const revisedAircraft={f16d:primer,spartan:transport,l410:turbolet,l39:albatros,mig29:migPaint,hawk:blackHawk,mi17:hip,mi2:miTwo};
