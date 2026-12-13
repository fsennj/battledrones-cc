import {Color} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";
import {person} from "./standort.mjs";
const sides=[-1,1];
function bend(parts,axis,angle,pivot){
  const [x,y,z]=pivot;
  for(const g of parts)g.translate(-x,-y,-z)[axis](angle).translate(x,y,z);
}
function landing(f){
  figure(f,{family:"militia",headwear:"bare",suitColour:0x5b6652,fieldEquipment:false});
  f.egg(0,1.687,-.012,.309,.229,.307,0x9d9474);
  f.egg(0,1.66,-.021,.319,.060,.335,0xaaa183);
  f.egg(0,1.27,.214,.409,.49,.30,0x586348);
  f.egg(.108,1.09,-.228,.36,.25,.23,0x7d8260);
  for(const s of sides){
    seam(f,[[s*.122,1.38,.162],[s*.165,1.41,.016],[s*.128,1.24,-.168],[s*.055,1.08,-.212]],.028,0xa0a080);
    f.rod([s*.104,1.51,-.08],[s*.076,1.46,-.105],.010,0x585443);
  }
  const upper=f.parts.filter(g=>!/^shin|^thigh/.test(g.userData.joint));
  bend(upper,"rotateX",-.19,[0,.94,0]);
}
function medic(f){
  figure(f,{family:"militia",headwear:"bare",suitColour:0x697661,fieldEquipment:false});
  f.egg(0,1.67,.008,.308,.231,.304,0x77836d);
  f.egg(0,1.638,-.020,.321,.059,.334,0x6e795f);
  f.hull([[1.029,.19,.01,.154],[1.235,.242,.0,.205],[1.365,.218,0,.166]],0x94947b,12);f.parts.at(-1).rotateX(-Math.PI/2);
  for(const y of [1.12,1.22,1.31])f.box(0,y,-.185,.385,.026,.046,0x686f62);
  for(const s of sides){
    f.egg(s*.268,.98,-.11,.117,.148,.125,0x51564a);
    f.rod([s*.18,1.33,-.125],[s*.16,1.40,.07],.035,0x9b9983);
  }
  bend(f.parts.filter(g=>g.userData.joint==="armL"),"rotateX",.46,[-.22,1.35,0]);
}
function mechanic(f){
  figure(f,{family:"uniform",headwear:"bare",suitColour:0x4c554a,fieldEquipment:false});
  f.egg(.011,1.680,.036,.254,.123,.241,0x403e36);
  f.box(0,1.343,-.117,.204,.059,.025,0xb1a33f);
  for(const s of sides)f.egg(s*.265,.98,-.111,.124,.15,.13,0x706f5f);
  bend(f.parts.filter(g=>g.userData.joint==="armL"),"rotateX",1.58,[-.219,1.35,.006]);
  const top=f.parts.filter(g=>!/^shin|^thigh/.test(g.userData.joint));bend(top,"rotateX",-.49,[0,.93,0]);
}
function honour(f){
  person(f,{id:"gardist"});
  // Replace the dark shako and the thin plume by the white ceremonial helmet.
  f.parts=f.parts.filter(g=>{g.computeBoundingBox();return g.boundingBox.min.y<1.676;});
  f.egg(0,1.722,.013,.32,.256,.32,0xd4d3c5);
  f.egg(0,1.65,-.016,.364,.051,.365,0xe3e1cf);
  f.rod([0,1.80,.002],[0,1.88,.008],.075,0xb0aaa1,.035);
  const c=new Color(),newC=new Color(0xc3bca7);
  for(const p of f.parts){const rgb=p.attributes.color;if(c.fromBufferAttribute(rgb,0).getHex()!==0x85878a)continue;
    for(let i=0;i<rgb.count;i++)rgb.setXYZ(i,newC.r,newC.g,newC.b);}
  for(let i=0;i<6;i++)for(const s of sides){
    const y=1.09+i*.051;f.rod([s*.033,y,-.167],[s*.16,y+.024,-.127],.012,0xbb9860);
  }
}
export const revisedFigures={vysadkar:landing,zdravotnik:medic,mechanik:mechanic,gardist:honour};
