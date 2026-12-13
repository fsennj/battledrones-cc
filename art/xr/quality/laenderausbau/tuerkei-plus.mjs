import {TorusGeometry} from "three";
import {sea} from "./tuerkei-marine.mjs";
import {ground} from "./tuerkei-land.mjs";
import {air} from "./tuerkei-luft.mjs";
import {architecture} from "./tuerkei-bauten.mjs";
import {person} from "../slowakei/standort.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],navy=0x344c59,red=0xab403e,gold=0xe4be57,cream=0xe5dac0,iron=0x677276;
function people(f,{id}){
  if(id==="pilot"){
    person(f,{id:"pilot"});f.egg(0,1.68,0,.32,.205,.32,cream);
    f.egg(0,1.65,-.115,.246,.108,.095,0x3b5058);
    for(const s of sides)f.rod([s*.146,1.38,-.106],[s*.073,1.12,-.144],.025,0xa19770);
    return;
  }
  const drum=id==="mehter",diver=id==="diver",medic=id==="medic";
  const cloth=drum?red:diver?0x383e41:medic?navy:0xd6ad3d;
  for(const s of sides){
    f.rod([s*.109,.12,0],[s*.105,.84,.016],.089,drum?0x78614e:diver?cloth:navy,.105);
    f.egg(s*.111,.075,-.064,.198,.145,diver?.40:.29,"rubber");
    if(medic||!drum&&!diver)f.rod([s*.109,.37,.005],[s*.109,.404,.005],.094,cream);
  }
  f.egg(0,1.074,0,.47,.65,.33,cloth);
  f.rod([0,1.32,0],[0,1.53,0],.081,drum||medic?"skin":cloth);
  f.egg(0,1.56,-.005,.264,.324,.242,diver?cloth:"skin");
  for(const s of sides){
    const elbow=[s*(drum?.26:diver?.236:.30),drum?1.05:diver?.99:medic?1.0:1.30,-.046];
    const hand=[s*(drum?.27:diver?.225:medic?.294:.49),drum?1.10:diver?.84:medic?.812:1.50,drum?-.292:-.061];
    f.rod([s*.165,1.285,0],elbow,.088,cloth,.070);f.rod(elbow,hand,.072,cloth,.054);f.egg(...hand,.11,.129,.10,diver?"rubber":"skin");
    if(!drum&&!diver&&!medic){
      const [x,y,z]=hand;f.rod([x,y,z],[x+s*.098,y+.30,z-.08],.027,"orange");
      f.egg(s*.13,1.58,0,.077,.144,.101,red);
    }
  }
  if(drum){
    f.rod([0,.41,0],[0,1.12,0],.278,red,.182);f.rod([0,.94,0],[0,.997,0],.225,gold);
    f.rod([0,1.67,0],[0,1.87,.008],.151,cream,.133);f.rod([0,1.83,.009],[0,1.98,.009],.125,red,.073);
    f.rod([-.25,.91,-.264],[.25,.91,-.264],.244,0x9b7150);for(const s of sides)f.rod([s*.245,.91,-.264],[s*.262,.91,-.264],.25,cream);
    for(let j=0;j<10;j++){const a=j*Math.PI*.2,b=(j+.5)*Math.PI*.2;
      f.rod([-.239,.91+.244*Math.cos(a),-.264+.244*Math.sin(a)],[.239,.91+.244*Math.cos(b),-.264+.244*Math.sin(b)],.009,cream);}
    for(const s of sides)f.rod([s*.27,1.10,-.292],[s*.293,1.29,-.26],.018,"wood");
  }else if(diver){
    f.egg(0,1.56,-.106,.239,.193,.119,"frame");f.egg(0,1.592,-.158,.187,.098,.036,"glass");
    for(const s of sides){
      f.egg(s*.108,1.075,.187,.169,.566,.167,0xb4a879);
      f.rod([s*.108,1.246,.188],[s*.108,1.278,.188],.079,gold);
      f.rod([s*.133,1.35,-.077],[s*.123,.94,-.145],.022,gold);
    }
    seam(f,[[.099,1.49,-.15],[.17,1.42,-.162],[.188,1.30,-.18],[.227,1.28,-.03],[.16,1.34,.14]],.015,"rubber");
  }else if(medic){
    f.egg(0,1.235,0,.46,.27,.354,red);f.box(0,1.13,-.161,.375,.038,.028,cream);
    f.egg(0,1.681,-.03,.283,.10,.289,navy);f.box(.284,.697,-.041,.229,.24,.165,red);
    f.rod([.219,.79,-.04],[.287,.853,-.04],.013,navy);f.box(-.09,1.23,-.171,.056,.109,.033,"frame");
  }else{
    f.egg(0,1.68,0,.286,.155,.274,cream);
    for(const s of sides)f.rod([s*.122,1.33,-.095],[s*.072,.978,-.151],.019,cream);
  }
}
function equipment(f,{id}){
  if(id==="bucket"){
    const segments=16;
    for(let j=0;j<segments;j++){
      const a=j*2*Math.PI/segments,x=Math.cos(a),z=Math.sin(a);
      f.rod([x*.51,.12,z*.51],[x*.90,1.39,z*.90],.026,navy);
      if(!(j%2))f.rod([x*.90,1.39,z*.90],[0,3.04,0],.017,iron);
    }
    f.rod([0,.10,0],[0,1.39,0],.52,"orange",.89);
    f.rod([0,1.383,0],[0,1.398,0],.79,0x845643);
    f.part(new TorusGeometry(.85,.052,7,32),navy,0,1.412,0,Math.PI/2);
    f.part(new TorusGeometry(.094,.023,7,18),iron,0,3.13,0);return;
  }
  if(id==="capstan"){
    for(const [y,h,r,r2,c] of [[0,.12,.57,.57,iron],[.12,.20,.46,.38,navy],[.32,.17,.43,.31,iron],[.49,.53,.31,.35,iron],[1.02,.22,.35,.47,iron],[1.24,.07,.47,.47,navy],[1.31,.035,.31,.29,iron]])f.rod([0,y,0],[0,y+h,0],r,c,r2);
    for(let j=0;j<8;j++){const a=j*Math.PI/4;f.rod([.48*Math.cos(a),.122,.48*Math.sin(a)],[.48*Math.cos(a),.16,.48*Math.sin(a)],.044,"metal");}return;
  }
  if(id==="windsock"){
    f.box(0,.075,0,.60,.15,.60,"stone");f.rod([0,.14,0],[0,5.78,0],.102,iron,.045);
    f.rod([0,5.72,0],[.40,5.71,0],.035,iron);
    for(let j=0;j<5;j++)f.rod([.40+j*.553,5.72-j*.085,0],[.40+(j+1)*.553,5.72-(j+1)*.085,0],.323-j*.045,j%2?cream:"orange",.323-(j+1)*.045);
    f.rod([.394,5.72,0],[.398,5.72,0],.263,0x855c49);return;
  }
  if(id==="hosereel"){
    for(const s of sides){f.wheel(s*.452,.238,.16,.23,.089);
      seam(f,[[s*.405,.20,-.61],[s*.405,.27,.40],[s*.405,.73,.12],[s*.405,1.25,.58]],.034,iron);
      f.rod([s*.36,.71,-.027],[s*.413,.71,-.027],.381,red);}
    for(let j=-5;j<=5;j++)f.part(new TorusGeometry(.277,.040,7,23),0x9a8869,j*.062,.71,-.027,0,Math.PI/2);
    f.rod([-.415,1.25,.58],[.415,1.25,.58],.041,"rubber");
    f.rod([-.24,.49,-.21],[-.24,.19,-.56],.044,0x9a8869);
    f.rod([-.24,.19,-.56],[-.24,.15,-.68],.061,iron);return;
  }
  for(const s of sides){for(const z of [-1.3,1.1])f.wheel(s*.61,.13,z,.13,.093);
    f.rod([s*.57,.17,-1.37],[s*.57,.17,1.35],.049,iron);
    f.rod([s*.57,.17,1.17],[s*.57,1.88,1.17],.049,iron);
    f.rod([s*.57,.24,-.33],[s*.57,1.84,1.16],.035,iron);
    f.rod([s*.57,.26,-1.48],[s*.57,1.91,.95],.055,iron);
    f.rod([s*.64,.91,-1.53],[s*.64,2.64,.98],.033,gold);
    for(const dz of [0,1.25,2.44])f.rod([s*.64,.29+dz*.68,-1.52+dz],[s*.64,.93+dz*.68,-1.52+dz],.028,gold);
    f.rod([s*.64,2.64,.97],[s*.64,2.64,1.52],.033,gold);
  }
  for(let j=0;j<9;j++)f.box(0,.26+j*.20,-1.49+j*.287,1.29,.075,.28,iron);
  f.box(0,1.91,1.22,1.40,.089,.75,iron);
}
export function build(f,row){
  switch(row.category){
    case "Wasserfahrzeuge":return sea(f,row);
    case "Kettenfahrzeuge":case "Radfahrzeuge":return ground(f,row);
    case "Flugzeuge":case "Hubschrauber":return air(f,row);
    case "Figuren":return people(f,row);
    case "Gebäude":return architecture(f,row);
    case "Geräte und Systeme":return equipment(f,row);
    default:throw Error("Unbekannte türkische Modellkategorie "+row.category);
  }
}
