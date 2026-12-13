import {batteryCart} from "./nordische-bodentechnik.mjs";
import {gable,opening} from "../tschechien/standort.mjs";
import {coastalRaft,heritageBuoy,ridgeTent,woodenSkis} from "./west45-sverige-friluft.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {dutchTint} from "./west45-nl-lucht.mjs";
import {electricLocomotive} from "./west45-railcar.mjs";
import {nilsson,sanmit,gripenCrew} from "./west45-sverige-raddning.mjs";
import {c130} from "./west45-dk-dienst.mjs";
const side=[-1,1],red=0x873f35,green=0x476c5a,cream=0xe1dbca,slate=0x657071;
function skerry(f,{size:[w,l,h]},station=false){
  const stone=0x94968f,e=station?.405:.223,top=station?.854:.771,wallH=h*(top-e),c=station?.782:1;
  if(station){f.box(0,h*e*.5,0,w*c,h*e,l*.86,stone);for(let j=1;j<5;j++)f.box(0,h*e*j/5,0,w*c+.04,.025,l*.86+.04,0x82867e);}
  else for(const s of side)for(const t of [-.422,-.18,.16,.418])f.box(s*w*.366,h*e*.5,l*t,.447,h*e,.49,0x695d50);
  f.box(0,h*(e+top)/2,0,w*c,wallH,l*.89,red);
  for(const s of side){for(let j=0;j<39;j++)f.box(s*w*c*.505,h*(e+top)*.5,l*(-.435+j*.0229),.034,wallH,l*.003,0xa15142);
    for(const z of station?[0]:[-.272,.04,.304])opening(f,s*w*c*.51,h*(e+top)*.516,z*l,w*(station?.32:.174),wallH*.49,-s*Math.PI/2,false);}
  gable(f,0,0,w*c*1.06,l*.938,h*top,h*(1-top),slate,red);
  if(station){for(let j=0;j<9;j++)f.box(w*(.331+j*.014),h*(.405-j*.045),-l*.397,.43,.087,.18,slate);
    for(const s of side)f.rod([w*.331,h*.57,-l*.397+s*.208],[w*.447,h*.16,-l*.397+s*.208],.033,cream);}
}
function roundhouse(f,{size:[w,l,h]}){
  const bays=7;for(let i=0;i<bays;i++){const a=(i-3)*.115,start=f.parts.length;
    const width=w*.154,d=l*.466,front=-d*.507;
    f.box(0,h*.398,0,width,h*.796,d,0x877b67);
    gable(f,0,0,width,d,h*.796,h*.146,slate,0x8d806b);
    f.box(0,h*.355,front,width*.91,h*.675,.107,green);
    for(const s of side){f.box(s*width*.225,h*.509,front-.078,width*.354,h*.208,.049,0x73827b);
      for(let j=0;j<5;j++)f.box(s*width*.225+width*(-.142+j*.071),h*.334,front-.09,.03,h*.611,.038,0x4a6856);}
    for(const part of f.parts.slice(start))part.translate(0,0,l*.74).rotateY(a).translate(0,0,-l*.76);
  }
}
function granary(f,{size:[w,l,h]}){
  const base=h*.144,e=h*.736;for(const s of side)for(const z of [-.37,.33])f.box(s*w*.375,base*.5,z*l,.98,base,1.14,0x8b8a7f);
  f.box(0,(e+base)*.5,0,w,e-base,l,red);gable(f,0,0,w*1.066,l*1.033,e,h-e,0x755d4c,red);
  for(const s of side){for(let i=0;i<20;i++)f.box(s*w*.5,base+(i+.5)*(e-base)/20,0,.057,.046,l*1.001,0xa45141);
   for(const z of [-.269,.186])f.box(s*w*.506,h*.371,z*l,.055,h*.344,l*.141,0x4b4540);}
}
export function swedishDrawing(f,row){
  const rescue={wagen:batteryCart,"volvo-rescue":nilsson,waldbrand:sanmit,flygvapnet:gripenCrew}[row.id];
  if(rescue){rescue(f,row);return true;}
  if(row.id==="scharen"||row.id==="station"){skerry(f,row,row.id==="station");return true;}
  if(row.id==="hercules"){c130(f,row,"SE");return true;}
  const draw={"sj-rc":electricLocomotive,"falunroter-speicher":granary,lokschuppen:roundhouse,
    kustenrettung:coastalRaft,scharengarten:heritageBuoy,fjall:ridgeTent,fjallraddning:woodenSkis}[row.id];
  if(!draw)return false;draw(f,row);return true;
}
export function swedishFinish(f,{id,size:[w,l,h]}){
  const tint=p=>dutchTint(f,p);
  if(id==="hogvakten"){f.egg(0,1.843,-.049,.101,.40,.166,cream);tint({[0x576b84]:0x3e4c64});}
  if(id==="fjallraddare"){f.box(0,1.236,-.124,.381,.263,.074,0xc2be49);f.egg(0,1.675,-.068,.295,.129,.229,0x455b73);}
  if(id==="waldarbeiter"){tint({[0x576b84]:0xbf733c});for(const s of side)f.box(s*.091,1.239,-.149,.042,.286,.024,cream);}
  if(id==="volvo"){tint({[0x4b5d4c]:0xae4a41});const x=w*.261,z=l*.098;f.box(x,h*.424,z,w*.33,h*.239,l*.076,0xb15447);
    seam(f,[[x,h*.42,z],[x,h*.816,z+l*.134],[x,h*.957,z+l*.031],[x,h*.637,z-l*.088]],.099,0xbd5c46);}
  if(id==="sk-61-bulldog")for(const s of side)f.box(s*.151,h*.587,l*.302,.032,h*.168,l*.207,0xc46e42);
  if(id==="saab-j-35-draken"||id==="saab-ja-37-viggen")tint({[0x8a979a]:id==="saab-j-35-draken"?0x697260:0x596350});
  if(id==="sj-rc"||id==="kiruna-kyrka")return;
  if(id==="hms-visby"){const y=h*.269;for(const s of side)panel(f,[[s*w*.446,y,-l*.049],[s*w*.229,h*.586,-l*.016],[s*w*.191,h*.611,l*.064],[s*w*.441,y,l*.139]],0x778487);}
}

