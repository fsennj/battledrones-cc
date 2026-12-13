import {Color} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {fin,blades} from "../bundesheer/luftfahrt.mjs";
import {chassis,cab,lamps} from "../bundeswehr/land.mjs";
import {wheeled as montenegrin} from "../montenegro/vozila.mjs";
import {wheeled as us} from "../usa/land.mjs";
import {rotary as bell} from "../slowenien/luft.mjs";
import {trainer,rotor} from "../tschechien/luft.mjs";
import {air as unmanned} from "../albanien/luft.mjs";
import {equipment as rescueGear} from "../albanien/personal.mjs";
import {equipment as relief} from "../liechtenstein/geraete.mjs";
import {person as field} from "../slowakei/standort.mjs";
import {person as rescue} from "../liechtenstein/figuren.mjs";
import {person as formal} from "../serbien/ljudi.mjs";
import {building as coastal} from "../griechenland/bauten.mjs";
import {building as school} from "../kroatien/zgrade.mjs";

const sides=[-1,1],red=0xa93a3e,gold=0xe8bd50,blue=0x315391,olive=0x63705a;

function repaint(f,palette){
  const c=new Color();
  for(const part of f.parts){
    const attr=part.getAttribute("color"),ink=palette[c.fromBufferAttribute(attr,0).getHex()];
    if(ink===undefined)continue;
    c.setHex(ink);for(let i=0;i<attr.count;i++)attr.setXYZ(i,c.r,c.g,c.b);
  }
}
function roundel(f,x,y,z,r){
  f.rod([x,y,z],[x,y+.012,z],r,red);
  f.rod([x,y+.012,z],[x,y+.024,z],r*.42,gold);
}
function badge(f,country){
  const x=.26;
  f.box(x,1.304,.008,.022,.062,.09,country==="MK"?red:blue);
  if(country==="MK")f.egg(x+.014,1.304,.008,.012,.033,.033,gold);
  else{
    f.egg(x+.015,1.296,.009,.013,.028,.031,gold);
    for(let j=0;j<5;j++)f.box(x+.015,1.32,.007+(j-2)*.012,.009,.005,.006,"white");
  }
}
function logistics(f,row){
  const [w,l,h]=row.size,small=row.id==="unimog",ink=small?0x687764:0x58674f;
  chassis(f,w,l,small?.51:.56,small?[-.31,.31]:[-.34,-.16,.21,.36]);
  const nose=small?-l*.345:-l*.475,back=-l*(small?.116:.263);
  cab(f,w*.94,nose,back,1.06,small?2.45:2.75,.20,ink);lamps(f,w*.91,1.12,-l*.466);
  if(small){
    f.box(0,1.45,-l*.398,w*.83,.57,l*.13,ink,-.049);
    for(let j=-3;j<=3;j++)f.box(j*.135,1.46,-l*.468,.071,.213,.044,"frame");
    for(const s of sides)f.box(s*w*.454,1.19,-l*.343,.225,.16,l*.238,ink);
  }
  const start=back+.27,end=l*.474,d=end-start,mid=(start+end)/2,base=1.26;
  f.box(0,base,mid,w*.95,.18,d,0x536054);
  for(const s of sides){
    f.box(s*w*.473,base+.34,mid,.10,.73,d,ink);
    for(let i=0;i<8;i++)f.box(s*w*.493,base+.34,start+d*(i+.5)/8,.06,.70,.08,0x4e594b);
    f.box(0,base+.34,s<0?start:end,w*.94,.73,.09,ink);
  }
  if(small){for(let j=-3;j<=3;j++)f.box(j*.283,base+.12,mid,.258,.049,d*.96,"wood");}
  else{
    f.box(0,(base+h)*.5,mid,w*.91,h-base-.1,d*.985,0x767b64);
    for(let i=0;i<7;i++)for(const s of sides)f.rod([s*w*.465,base+.49,start+(i+.14)*d/7],[s*w*.465,h-.14,start+(i+.55)*d/7],.027,0x565d4e);
    f.box(0,h-.05,mid,w*.936,.13,d,0x747a64);
  }
}
function fireBoss(f){
  const ink=0xe2ac32,trim=0xb74736;
  f.hull([[-5.11,.32,2.44,.32],[-4.72,.43,2.42,.43],[-3.30,.51,2.42,.56],[-1.79,.70,2.38,.69],[-.31,.72,2.39,.74],[1.13,.64,2.42,.66],[3.95,.20,2.65,.24],[4.94,.083,2.71,.12]],ink,16);
  f.egg(0,3.0,.32,1.24,1.05,1.42,"glass");
  for(const s of sides){
    seam(f,[[s*.49,2.98,-.31],[s*.38,3.47,.12],[s*.37,3.46,.64],[s*.51,2.99,.95]],.057,ink);
    f.slab([[s*.42,-1.36],[s*8.81,-1.10],[s*9.02,-.66],[s*8.92,.24],[s*.42,.60]],2.01,.16,ink);
    f.slab([[s*8.25,-1.13],[s*8.81,-1.10],[s*9.02,-.66],[s*8.92,.24],[s*8.25,.28]],2.176,.014,trim);
    f.slab([[s*.08,3.42],[s*2.77,3.81],[s*2.56,4.49],[s*.08,4.54]],2.73,.095,ink);
    const x=s*1.57;
    for(const z of [-1.68,.78])f.rod([s*.53,1.97,z],[x,.90,z+.19],.092,"metal");
    f.hull([[-4.05,.039,.64,.081],[-3.24,.36,.50,.36],[-1.86,.48,.51,.46],[.50,.47,.48,.43],[.61,.46,.58,.32],[2.64,.35,.63,.25],[3.42,.085,.78,.102]],ink,10);f.parts.at(-1).translate(x,0,0);
    seam(f,[[x+s*.36,.52,-3.18],[x+s*.47,.52,-1.76],[x+s*.46,.52,.46],[x+s*.33,.62,2.59]],.068,trim);
  }
  fin(f,0,2.64,2.83,2.13,1.64,trim,.46);blades(f,0,2.44,-5.14,1.54,5,"prop","dark");f.egg(0,2.44,-5.25,.49,.49,.52,ink);
}
function trainingTower(f){
  const concrete=0xb7bab0,metal=0x566569;
  for(const x of [-3.68,0,3.68])for(const z of [-3.04,3.04])f.box(x,6.61,z,.47,13.22,.49,concrete);
  for(let i=0;i<=3;i++){
    const y=i*4.21;
    f.box(0,y+.20,0,7.89,.40,6.76,concrete);
    for(const s of sides){
      f.box(s*3.73,y+.83,0,.25,1.26,6.53,0xadb5b2);
      f.box(s*2.71,y+.93,-3.27,2.01,1.47,.23,concrete);
      f.box(s*2.3,y+.87,3.29,2.70,1.33,.19,concrete);
    }
    if(i<3){
      const z=-2.41+i*.12;
      for(const s of sides)f.rod([s*.38,y+.32,z],[s*.38,y+4.61,z+.43],.041,metal);
      for(let j=0;j<12;j++)f.box(0,y+.56+j*.34,z+.028+j*.034,.83,.049,.06,metal);
    }
  }
}
export function build(f,row){
  const {id,country}=row;
  switch(id){
    case "unimog":case "logtruck":return logistics(f,row);
    case "medicalvan":return montenegrin(f,{...row,id:"vmc"});
    case "jltv":return montenegrin(f,row);
    case "stryker":return us(f,row);
    case "tb2":unmanned(f,row);f.box(3.22,1.453,.041,.43,.013,.22,blue);return;
    case "zlin":return trainer(f,row,roundel,3);
    case "bell206":return bell(f,row,roundel);
    case "mi17":return rotor(f,{...row,id:"mi171"},roundel);
    case "fireboss":return fireBoss(f);
    case "bandsman":case "guard":
      formal(f,{id:id==="guard"?"garda":"muzika"});
      if(country==="MK"&&id==="guard"){
        repaint(f,{[0x578ba2]:0x414c5a,[0x30445b]:0x414957});
        f.egg(0,1.734,.004,.286,.128,.289,red);f.egg(0,1.774,.026,.063,.047,.064,gold);
      }else repaint(f,{[0x578ba2]:0x505e52,[0x3f5e79]:0x40564e});
      badge(f,country);return;
    case "rescuer":rescue(f,{id:"bergretter"});badge(f,country);return;
    case "mechanic":field(f,{id:"mechanik"});badge(f,country);return;
    case "litter":return rescueGear(f,row);
    case "floodlight":return relief(f,{id:"licht"});
    case "trainingtower":return trainingTower(f);
    case "academy":return school(f,{id:"skola"});
    case "hangar":case "workshop":case "barracks":case "depot":return coastal(f,row);
    default:throw Error("Unbekanntes Außenmodell "+country+"/"+id);
  }
}
