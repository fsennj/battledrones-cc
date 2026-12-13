import {Color} from "three";
import {dutchDrawing,dutchFinish} from "./west45-nederland.mjs";
import {danishLegacy} from "./west45-dk-hafen.mjs";
import {c130,danishServiceExterior} from "./west45-dk-dienst.mjs";
import {road,tracked} from "../bundesheer/fahrzeuge.mjs";
import {plane,helicopter,blades,fin,wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {chassis,boxer,lamps} from "../bundeswehr/land.mjs";
import {atlas} from "../bundeswehr/luft.mjs";
import {wheeled as piranha,tracked as leopard} from "../schweiz/land.mjs";
import {aircraft as hornet} from "../schweiz/luft.mjs";
import {jets} from "../polen/luft.mjs";
import {jet} from "../tschechien/luft.mjs";
import {aircraft as lightning,rotorcraft} from "../italien/luft.mjs";
import {hull,bridge,rails,mast} from "../kroatien/jadran.mjs";
import {vessel as tender} from "../albanien/schiffe.mjs";
import {person as staff} from "../slowakei/standort.mjs";
import {person as sailor} from "../serbien/ljudi.mjs";
import {gable,opening} from "../tschechien/standort.mjs";
import {equipment} from "../griechenland/ausruestung.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";

const sides=[-1,1],sea=0x828d91,deck=0x535f60,ivory=0xe3ded0;
const colours={BE:[0x59624a,0x9c6652,0x4a657a],DK:[0x56634e,0xa15c4f,0x647070],FI:[0x52664c,0x825046,0x556257],IE:[0x62705a,0xa9a89a,0x586765],NL:[0x5f6854,0x9f604d,0x4a6472],SE:[0x535f47,0x914a41,0x687467]};
function recolour(f,from,to){
  const sample=new Color(),ink=new Color(to);
  for(const p of f.parts){const colors=p.attributes.color;if(!from.includes(sample.fromBufferAttribute(colors,0).getHex()))continue;
    for(let i=0;i<colors.count;i++)colors.setXYZ(i,ink.r,ink.g,ink.b);}
}
function mark(country){return (f,x,y,z,r)=>{
  const disc=(ratio,up,c)=>f.rod([x,y+up,z],[x,y+up+.01,z],r*ratio,c);
  if(country==="SE"){
    disc(1,0,0x3c5e81);
    for(const [a,b] of [[-.39,-.22],[.39,-.22],[0,.43]]){
      const p=[[-.25,-.17],[-.15,.05],[0,-.18],[.15,.05],[.25,-.17],[.20,.16],[-.20,.16]];
      f.slab(p.map(([u,v])=>[x+(a+u)*r,z+(b+v)*r]),y+.017,.01,0xd8b34e);}
  }else if(country==="NL"||country==="IE"){
    const colors=country==="NL"?[0xc45f56,ivory,0x506583]:[0x59836b,ivory,0xd48e53];
    for(let j=0;j<3;j++){const p=[[x,z]];for(let i=0;i<=9;i++){const a=(j+i/9)*Math.PI*2/3;p.push([x+r*Math.cos(a),z+r*Math.sin(a)]);}f.slab(p,y,.012,colors[j]);}
    if(country==="NL")disc(.24,.019,0xd49357);
  }else{
    const inks=country==="BE"?[0xaf534e,0xc6a955,0x31342e]:country==="DK"?[0xaa4948,ivory]:[0x566d80,ivory,0x566d80];
    inks.forEach((ink,i)=>disc(1-i*(inks.length===2?.50:.31),i*.014,ink));
  }
};}
function airport(f,row){
  const {id,country,size:[w,l,h]}=row,m=mark(country);
  switch(id){
    case "atlas":return atlas(f,row,m);
    case "falcon":return jets(f,{...row,id:"f16"},m,false);
    case "f35":return lightning(f,{...row,id:"f35"},m);
    case "gripen":return jet(f,{...row,id:"gripenc"},m);
    case "hawk":jet(f,{...row,id:"albatros"},m);recolour(f,[0xa4aa9d],0x707d73);return;
    case "hornet":hornet(f,{...row,id:"hornetc"});f.parts.splice(-3);m(f,-w*.31,h*.402+.067,l*.146,w*.028);return;
    case "hercules":return plane(f,{...row,family:"fourprop"},m,country==="DK"?6:4,country==="DK"?0x818b8b:0x878e88);
    case "c295":return plane(f,{...row,family:"fourprop"},m,6,0x89969b,[.205]);
    case "pc9":{
      const body=0x8a969b, y=h*.44;
      f.hull([[-l*.48,.08,y,.11],[-l*.36,.35,y,.34],[-l*.18,.51,y,.55],[l*.08,.50,y,.51],[l*.39,.19,y+.11,.22],[l*.47,.11,y+.2,.12]],body,16);
      f.egg(0,y+.45,-l*.049,.79,.78,l*.32,"glass");canopyFrame(f,{y:y+.45,z:-l*.049,width:.79,height:.78,depth:l*.32},[-.1,.63],body);
      for(const s of sides){f.slab([[0,-l*.12],[s*w*.43,-l*.045],[s*w*.499,.01*l],[s*w*.48,.09*l],[0,.16*l]],y-.27,.10,body);
        f.slab([[0,l*.28],[s*w*.19,l*.36],[s*w*.17,l*.43],[0,l*.40]],y+.18,.074,body);wheel(f,s*w*.14,.22,.23,.22);}
      blades(f,0,y,-l*.46,w*.108,4,"prop","rubber");fin(f,0,y+.11,l*.28,l*.18,h*.42,body,.46);
      wheel(f,0,.15,-l*.28,.15);m(f,w*.33,y-.16,.035*l,.27);return;
    }
    case "blackhawk":case "seahawk":helicopter(f,{...row,family:"hawk"});
      if(id==="seahawk"){recolour(f,[0x586158],0x929c9f);f.egg(0,1.04,-2.31,1.55,.65,1.28,sea);}
      return;
    default:{
      rotorcraft(f,{...row,id:id==="aw139"?"hh139":id==="chinook"?"chinook":"nh90"});
      const c=id==="aw139"?0x737c73:id==="nh90"&&country!=="FI"?0x99a2a3:colours[country][0];
      recolour(f,[0x626851,0x586b67],c);
      if(id==="nh90"&&country!=="FI")f.egg(0,h*.256,-3.02,1.32,.61,1.34,sea);
    }
  }
}
function land(f,row){
  const {id,country,size:[w,l,h]}=row,c=colours[country][0];
  switch(id){
    case "dingo":return road(f,{...row,family:"dingo"});
    case "piranha":piranha(f,row);if(country==="DK")for(const s of sides)for(let j=0;j<5;j++)f.box(s*w*.458,1.51,l*(-.28+j*.136),.10,.57,l*.12,c);return;
    case "leopard":case "leo6":leopard(f,{...row,id:"leo"});for(const s of sides){
      panel(f,[[s*.38,1.95,-2.40],[s*1.38,2.1,-1.61],[s*1.48,2.67,-.78],[s*.64,2.64,-1.68]],c);
      seam(f,[[s*.38,1.96,-2.40],[s*1.38,2.12,-1.61],[s*1.52,2.48,-.53]],.04,0x475044);}
      return;
    case "boxer":return boxer(f,{...row,id:"boxer-san"});
    case "bv410":return tracked(f,{...row,family:"tandem"});
    case "cv90":{
      running(f,w*.93,l*.89,0,.36,7);panelBody(f,w*.95,-l*.48,l*.47,.63,1.56,1.79,1.28,.12,c);
      panelBody(f,w*.61,-1.45,1.22,1.67,2.56,2.61,.42,.20,0x626e54);f.parts.at(-1).translate(.18,0,0);
      f.rod([.15,2.28,-1.1],[.15,2.28,-3.57],.081,"metal");for(const s of sides)for(let j=0;j<6;j++)f.box(s*w*.47,1.17,l*(-.37+j*.143),.12,.55,.85,c);return;
    }
    default:{
      const pasi=id==="pasi",low=id==="fennek",base=pasi?.91:low?.61:.76;
      chassis(f,w,l,pasi?.53:low?.47:.49,pasi?[-.32,.055,.34]:[-.32,.32]);
      panelBody(f,w*.93,-l*.48,l*.47,base,base+.35,base+.54,.32,.11,c);
      const front=-l*(pasi?.426:low?.352:.225),rear=l*(low?.18:.397),top=h*.89,bot=base+.17;
      panelBody(f,w*.82,front,rear,bot,top,top,low?.71:.41,.14,c);
      for(const s of sides){
        const x=s*w*.194,z=front+(low?.71:.41)*.73-.032;f.box(x,bot+(top-bot)*.73,z,w*.346,(top-bot)*.38,.065,"glass",-.37);
        const xx=s*w*.41;for(let j=0;j<(pasi?1:2);j++)f.box(xx,top-.22,front+(low?.80:.65)+j*.70,.07,.32,.60,"glass");
        f.rod([xx,top-.19,front+.58],[xx+s*.2,top-.08,front+.49],.02,"metal");f.box(xx+s*.205,top-.07,front+.49,.06,.21,.15,"dark");
        if(pasi)for(let j=0;j<4;j++)f.box(s*w*.462,top-.40,-.36+j*.68,.09,.32,.55,c);
        if(!pasi)for(const z of [-l*.32,l*.32])f.box(s*w*.435,base+.17,z,w*.16,.105,l*.225,c);}
      f.box(0,top+.038,(rear+front)/2,w*.73,.085,rear-front-.37,c);
      if(low)f.box(.42,top+.15,.89,.48,.26,.47,0x485757);
      lamps(f,w,base+.13,-l*.48);
    }
  }
}
function ship(f,row){
  const {id,country,size:[w,l,h]}=row;
  if(id==="boot"){tender(f,{...row,id:"rescue-boat"});recolour(f,[0x586049,0x626851],colours[country][0]);return;}
  const small=id==="jehu"||id==="cb90",green=small?colours[country][0]:sea,free=h*(small?.28:.23),rings=hull(f,w,l,free);
  for(const s of sides){const lip=rings.map(r=>r[s<0?0:1]);if(small)seam(f,lip,.095,"rubber");else rails(f,lip,.93,.075);}
  if(small){
    const z=id==="jehu"?-.03*l:-.19*l,block=id==="jehu"?.57:.28;
    bridge(f,0,free+.04,z,w*.76,l*block,h*.39);
    if(id==="cb90")f.box(0,free+.24,l*.14,w*.76,.54,l*.43,green);
    f.box(0,free+.075,-l*.366,w*.45,.17,l*.17,deck,-.095);
    for(const x of [-.47,.47])f.rod([x,free+.13,-l*.41],[x,free+.35,-l*.28],.047,green);
    mast(f,0,free+h*.42,z+.6,h*.25);recolour(f,[0x738385,0x777e7c],green);return;
  }
  const tall=id==="holland",polar=id==="thetis",z=l*(id==="pollux"?-.13:-.07);
  f.box(0,free+h*.064,z,w*.78,h*.128,l*.42,sea);
  bridge(f,0,free+h*.13,z-l*.063,w*.81,l*.24,h*.116);
  for(const s of sides)for(let j=0;j<7;j++)f.box(s*w*.395,free+h*.066,z+l*(-.166+j*.05),.10,h*.030,l*.018,"glass");
  const my=free+h*.247,mz=z+.021*l;
  if(tall){f.hull([[my,w*.20,0,w*.20],[my+h*.24,w*.115,0,w*.115]],sea,4);f.parts.at(-1).rotateX(-Math.PI/2).translate(0,0,mz);
    f.egg(0,my+h*.255,mz,w*.177,h*.082,w*.177,0xc6cbca);}
  else mast(f,0,my,mz,h*(polar?.39:.33));
  if(polar||tall){f.box(0,free+h*.084,l*.136,w*.65,h*.168,l*.20,sea);f.box(0,free+h*.076,l*.239,w*.55,h*.13,.17,deck);
    for(const x of [-.23,.23])f.box(x*w,free+.15,l*.34,.13,.055,l*.13,ivory);}
  else{for(const s of sides){const x=s*w*.30;f.egg(x,free+.68,l*.15,w*.19,.98,l*.091,deck);f.rod([x,free,l*.18],[x,free+h*.088,l*.18],.08,sea);}
    for(let j=0;j<3;j++)f.box(0,free+.09,l*(.245+j*.058),w*.64,.09,.13,deck);}
  f.rod([0,free*.99,-l*.296],[0,free+1.04,-l*.296],w*.093,sea,w*.072);
}
function architecture(f,{id,country,size:[w,d,h]}){
  const [,wall,trim]=colours[country],wood=country==="FI"||country==="SE",shed=id==="halle",arched=shed&&(country==="DK"||country==="IE");
  const eave=h*(arched?.45:shed?.74:.65),rise=h-eave;
  f.box(0,eave/2,0,w,eave,d,wall);
  if(arched){
    for(let j=0;j<18;j++){
      const a=Math.PI*j/18,b=Math.PI*(j+1)/18;
      const x1=Math.cos(a)*w*.51,y1=eave+Math.sin(a)*rise,x2=Math.cos(b)*w*.51,y2=eave+Math.sin(b)*rise;
      panel(f,[[x1,y1,-d*.51],[x1,y1,d*.51],[x2,y2,d*.51],[x2,y2,-d*.51]],trim);
      for(const z of [-d*.50,d*.50])panel(f,[[x1,eave,z],[x1,y1,z],[x2,y2,z],[x2,eave,z]],wall);
    }
    for(let j=0;j<10;j++){const z=(j/9-.5)*d;seam(f,Array.from({length:19},(_,i)=>[Math.cos(i*Math.PI/18)*w*.51,eave+Math.sin(i*Math.PI/18)*rise+.03,z]),.046,0x929a99);}
  }else gable(f,0,0,w,d,eave,rise,wood?0x535d60:country==="IE"?0x566069:trim,wall);
  if(shed){
    const n=country==="FI"||country==="SE"?2:4;
    for(let j=0;j<n;j++){
      const x=w*((j+.5)/n-.5)*.84;
      f.box(x,eave*.49,-d*.504,w*.82/n,eave*.94,.15,trim);
      for(let k=0;k<4;k++)f.box(x+w*.82/n*(k-1.5)/4,eave*.73,-d*.516,w*.82/n*.206,eave*.14,.07,"glass");
      f.box(x-w*.37/n,eave*.49,-d*.518,.059,eave*.86,.057,"metal");
    }
  }else{
    for(const x of [-w*.30,w*.30])opening(f,x,eave*.53,-d*.506,w*.12,eave*.37);
    f.box(0,eave*.32,-d*.51,w*.16,eave*.62,.17,trim);f.box(.51,eave*.33,-d*.523,.065,.061,.07,"metal");
    opening(f,0,eave+rise*.31,-d*.509,w*.11,eave*.22);
    if(country==="NL"){for(let j=0;j<7;j++){const width=w*(1-j/8),y=eave+rise*j/7;f.box(0,y+rise/14,-d*.511,width,rise/7,.35,wall);f.box(0,y+rise/7,-d*.512,width+.16,.10,.42,ivory);}}
    if(country==="BE"){f.box(0,eave*.86,-d*.56,w*.50,1.57,d*.16,ivory);for(let j=-2;j<=2;j++)f.box(j*w*.09,eave*.87,-d*.648,w*.081,1.08,.055,"glass");}
    if(country==="DK")for(const x of [-.26,.26])f.box(x*w,h*.92,0,.64,h*.31,.69,wall);
    if(country==="SE"){f.box(0,eave*.53,-d*.57,w*.28,eave*.13,d*.19,trim);for(const s of sides)f.box(s*w*.118,eave*.252,-d*.642,.17,eave*.50,.17,ivory);}
  }
  for(const s of sides){
    if(wood||shed)for(let j=0;j<19;j++)f.box(s*(w/2+.014),eave*.5,d*(j/19-.47),.055,eave,.051,wood?wall:trim);
    for(let j=0;j<(shed?5:4);j++)opening(f,s*w*.505,eave*(shed?.71:.53),d*((j+.5)/(shed?5:4)-.5),shed?1.83:1.05,eave*(shed?.20:.33),-s*Math.PI/2);
    if(wood)for(const z of [-d*.496,d*.496])f.box(s*w*.493,eave*.5,z,.22,eave,.22,ivory);
  }
}
function person(f,{id,country}){
  if(id==="deck"){
    sailor(f,{id:"mornar"});recolour(f,[0x30445b],0x3d515d);
    f.egg(0,1.725,.001,.29,.13,.28,0x4d5963);
  }else staff(f,{id:"mechanik"});
  const c=id==="deck"?0xc77545:country==="FI"||country==="SE"?0xd4b645:0xcfc057;
  for(const s of sides){
    f.box(s*.107,1.205,-.151,.108,.35,.079,c,0,0,s*.10);
    f.box(s*.101,1.19,-.197,.105,.033,.016,ivory);
    f.box(s*.111,1.219,.142,.081,.35,.048,c);
  }
}
import {finnishDrawing,finnishFinish} from "./west45-suomi.mjs";
import {belgianDrawing,belgianFinish} from "./west45-belgie.mjs";
import {irishDrawing,irishFinish} from "./west45-irland.mjs";
import {swedishDrawing,swedishFinish} from "./west45-sverige.mjs";
export function build(f,row){
  if(row.country==="SE"){if(swedishDrawing(f,row))return;baseModel(f,row);return swedishFinish(f,row);}
  if(row.country==="IE"){if(irishDrawing(f,row))return;baseModel(f,row);return irishFinish(f,row);}
  if(row.country==="BE"){if(belgianDrawing(f,row))return;baseModel(f,row);return belgianFinish(f,row);}
  if(row.country==="FI"){if(finnishDrawing(f,row))return;baseModel(f,row);return finnishFinish(f,row);}
  if(row.country==="NL"){if(dutchDrawing(f,row))return;baseModel(f,row);return dutchFinish(f,row);}
  if(row.country==="DK"){
    if(danishLegacy(f,row))return;
    if(row.id==="hercules")return c130(f,row);
    if(["thetis","leopard","seahawk","piranha","f35"].includes(row.id)){
      baseModel(f,row);return danishServiceExterior(f,row);
    }
  }
  return baseModel(f,row);
}
function baseModel(f,row){
  switch(row.category){
    case "Wasserfahrzeuge":return ship(f,row);
    case "Kettenfahrzeuge":case "Radfahrzeuge":return land(f,row);
    case "Flugzeuge":case "Hubschrauber":return airport(f,row);
    case "Figuren":return person(f,row);
    case "Gebäude":return architecture(f,row);
    case "Geräte und Systeme":equipment(f,{id:"powercart"});recolour(f,[0x697a64],colours[row.country][2]);return;
    default:throw Error("Unknown category "+row.category);
  }
}
