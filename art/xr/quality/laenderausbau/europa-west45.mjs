import {Color,TorusGeometry} from "three";
import {water} from "./west45-water.mjs";
import {land} from "./west45-land.mjs";
import {air} from "./west45-air.mjs";
import {architecture} from "./west45-architecture.mjs";
import {equipment as groundEquipment} from "../griechenland/ausruestung.mjs";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {person} from "../liechtenstein/figuren.mjs";
import {build as winterStudy} from "./norwegen-plus.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],brass=0xb99958,linen=0xdfdbc8,navy=0x354961,steel=0x677579,orange=0xc67842;
const colours={BE:[0x524f47,0xa44e43],DK:[0x455673,0x9c4e42],FI:[0x65746d,0x637e93],IE:[0x466350,0x52866a],LU:[0x475f73,0x5692a1],NL:[0x334d67,0xcb8149],SE:[0x576b84,0xb39a4e],ES:[0x63735d,0xb3a05c],PT:[0x4d6658,0xa54d43]};
function tint(f,table){const color=new Color();for(const g of f.parts){const a=g.attributes.color,ink=table[color.fromBufferAttribute(a,0).getHex()];if(ink===undefined)continue;
  color.setHex(ink);for(let j=0;j<a.count;j++)a.setXYZ(j,color.r,color.g,color.b);}}
function ring(f,x,y,z,r,t,c,flat=false){f.part(new TorusGeometry(r,t,7,24),c,x,y,z,flat?Math.PI/2:0);}
function uniform(f,row){
  const {recipe:k,country:c}=row,[cloth,trim]=colours[c];
  if(k==="fireman"||k==="climber"||k==="ski"||k==="medic"){
    person(f,{id:({fireman:"atemschutz",climber:"bergretter",ski:"skiretter",medic:"samariterin"})[k]});
    if(k==="ski"&&c==="FI")tint(f,{[0xbc403d]:0xd9dcd3,[0x3a454b]:0xb9c4b7,[0x484e51]:0xe2e3d9});
    if(k==="climber"){for(let j=0;j<4;j++)ring(f,.19,1.05+j*.012,-.147,.089,.013,0xa98050);f.box(0,.985,-.15,.075,.052,.024,steel);}
    if(k==="medic"){f.egg(0,1.19,.188,.34,.45,.19,trim);f.box(0,1.22,.281,.19,.11,.017,linen);}
  }else if(k==="pilot"){figure(f,{family:"pilot"});tint(f,{[0x55604c]:cloth});
    f.egg(0,1.535,-.132,.15,.10,.063,0x485658);seam(f,[[.06,1.52,-.151],[.101,1.45,-.174],[.127,1.36,-.179],[.14,1.29,-.164]],.014,0x41474a);
  }else{
    figure(f,{family:"pilot",headwear:"bare"});tint(f,{[0x55604c]:k==="fisher"?0xc69b4d:k==="lifeguard"?orange:cloth});
    if(k==="guard"||k==="piper"){
      if(c==="DK")f.egg(0,1.83,.007,.349,.44,.32,0x363736);
      else if(c==="SE"){f.egg(0,1.69,.004,.30,.21,.30,0x878c88);f.rod([0,1.756,.006],[0,1.92,.006],.031,brass,.008);}
      else{f.rod([0,1.64,0],[0,1.735,.012],.145,cloth,.159);f.egg(0,1.648,-.078,.303,.032,.21,0x32383b);}
      seam(f,[[-.17,1.36,-.112],[0,1.17,-.179],[.177,1.011,-.144]],.031,linen);
      for(const s of sides)f.box(s*.201,1.374,-.006,.115,.032,.15,brass);
      for(let j=0;j<5;j++)f.egg(0,1.33-j*.066,-.161,.021,.024,.012,brass);
      if(k==="piper"){
        f.egg(-.217,1.14,-.118,.25,.29,.27,0x806549);
        for(let j=0;j<3;j++)f.rod([-.24+j*.038,1.2,-.065],[-.36+j*.046,1.68+j*.072,-.015],.026,wood);
        f.rod([-.21,1.13,-.17],[-.06,.91,-.23],.018,wood);
        f.rod([0,.76,0],[0,.99,0],.22,0x52604b,.186);}
    }else{
      const hat=k==="forester"?orange:k==="fisher"?0xc9a957:cloth;
      f.egg(0,1.703,.008,.296,.176,.30,hat);f.egg(0,1.652,-.045,.318,.036,.307,hat);
      if(k==="forester"){for(const s of sides)f.egg(s*.138,1.607,0,.072,.14,.126,0x4c5450);f.box(.2,1.0,.042,.10,.22,.14,wood);}
      else if(k==="fisher")for(let j=0;j<5;j++)ring(f,-.25,1.033,.018+j*.016,.106,.012,wood);
      else for(const s of sides){f.egg(s*.099,1.225,-.126,.145,.34,.117,orange);f.box(s*.10,1.30,-.180,.087,.057,.022,linen);}
    }
  }
  f.box(.274,1.285,-.004,.013,.050,.081,trim);
}
const wood=0x896b4f;
function props(f,row){
  const {recipe:k,country:c}=row,accent=colours[c][1];
  if(["buoy","stairs","pump","stretcher","beacon"].includes(k)){
    if(k==="stretcher"&&c==="FI"){f.hull([[-1.06,.096,.13,.080],[-.89,.25,.11,.10],[-.39,.315,.10,.11],[.73,.31,.12,.13],[1.03,.24,.16,.13]],orange,10);
      f.box(0,.221,.02,.49,.049,1.45,0x737971);for(const z of [-.46,.07,.56])f.box(0,.25,z,.53,.035,.057,"dark");return;}
    groundEquipment(f,{id:({buoy:"buoy",stairs:"stairs",pump:"pump",stretcher:"litter",beacon:"floodlight"})[k]});
    if(k==="buoy"){const striped=c==="BE"||c==="ES"||c==="NL";
      tint(f,{[0xdbad40]:striped?0xa85246:0x56806a});if(striped)f.rod([0,.68,0],[0,.82,0],.82,linen,.814);}
    if(k==="stairs")tint(f,{[0xdbad40]:accent});
    if(k==="pump")f.box(.18,.46,-.39,.21,.105,.027,accent);
    return;
  }
  if(k==="sled"||k==="skis")return winterStudy(f,{category:"Geräte und Systeme",id:k==="sled"?"slede":"ski"});
  if(k==="trolley"){f.box(0,.35,0,1.02,.17,2.21,steel);
    for(let i=0;i<10;i++)f.box(0,.45,(i/10-.45)*2.19,1.02,.08,.195,wood);
    for(const s of sides){for(const z of [-.76,.76])f.wheel(s*.48,.164,z,.163,.105);
      for(const z of [-.98,.98])f.rod([s*.47,.45,z],[s*.47,.92,z],.037,steel);
      f.rod([s*.47,.91,-.98],[s*.47,.91,.98],.037,steel);f.rod([s*.36,.33,-.99],[0,.26,-1.49],.027,steel);}
    ring(f,0,.27,-1.52,.082,.018,steel,true);return;}
  if(k==="winch"){f.box(0,.07,0,1.10,.14,1.16,steel);f.rod([0,.11,0],[0,.27,0],.47,0x465451,.38);
    f.rod([0,.23,0],[0,1.1,0],.29,0x777d72,.30);for(const y of [.27,.96,1.1])f.rod([0,y,0],[0,y+.06,0],.44,steel);
    for(let i=0;i<6;i++)ring(f,0,.39+i*.069,0,.304,.034,wood,true);
    f.box(0,1.16,0,.94,.068,.11,accent);return;}
  if(k==="raft"){
    for(let i=0;i<8;i++){const a=i*Math.PI/4,b=(i+1)*Math.PI/4;
      const p=(t,y)=>[Math.sin(t)*1.27,y,Math.cos(t)*1.47];for(const y of [.17,.36])f.rod(p(a,y),p(b,y),.14,0xbc6b3d);
      if(i!==3&&i!==4){panel(f,[p(a,.48),p(b,.48),[0,1.46,0]],i%2?0xe28d47:0xc97b41);seam(f,[p(a,.48),[0,1.46,0]],.022,linen);}}
    f.slab(Array.from({length:8},(_,i)=>[Math.sin(i*Math.PI/4)*1.23,Math.cos(i*Math.PI/4)*1.42]),.17,.04,0x515c5b);return;}
  if(k==="tent"){const ridge=1.98,width=1.64,depth=1.95,col=c==="IE"||c==="LU"?linen:0x7d876b;
    for(const s of sides){panel(f,[[s*width,.05,-depth],[s*width,.05,depth],[0,ridge,depth],[0,ridge,-depth]],col);
      for(const z of [-depth,0,depth]){f.rod([s*width,.12,z],[s*width*1.21,.02,z+.15],.011,wood);
        seam(f,[[s*width,.05,z],[0,ridge,z]],.02,0x686d56);}
      panel(f,[[s*width,.05,-depth],[s*.61,.05,-depth],[0,ridge,-depth]],col);}
    panel(f,[[-width,.05,depth],[width,.05,depth],[0,ridge,depth]],col);return;}
  throw Error("Unknown equipment design "+k);
}
import {luxDrawing,luxFinish} from "./west45-luxemburg.mjs";
import {danishDrawing,danishFinish} from "./west45-daenemark.mjs";
import {dutchDrawing,dutchFinish} from "./west45-nederland.mjs";
import {finnishDrawing,finnishFinish} from "./west45-suomi.mjs";
import {belgianDrawing,belgianFinish} from "./west45-belgie.mjs";
import {irishDrawing,irishFinish} from "./west45-irland.mjs";
import {swedishDrawing,swedishFinish} from "./west45-sverige.mjs";
import {spanishDrawing,spanishFinish} from "./west45-espana.mjs";
import {portugueseDrawing,portugueseFinish} from "./west45-portugal.mjs";
export function build(f,row){
  if(row.country==="PT"){if(portugueseDrawing(f,row))return;buildBase(f,row);return portugueseFinish(f,row);}
  if(row.country==="ES"){if(spanishDrawing(f,row))return;buildBase(f,row);return spanishFinish(f,row);}
  if(row.country==="SE"){if(swedishDrawing(f,row))return;buildBase(f,row);return swedishFinish(f,row);}
  if(row.country==="IE"){if(irishDrawing(f,row))return;buildBase(f,row);return irishFinish(f,row);}
  if(row.country==="BE"){if(belgianDrawing(f,row))return;buildBase(f,row);return belgianFinish(f,row);}
  if(row.country==="FI"){if(finnishDrawing(f,row))return;buildBase(f,row);return finnishFinish(f,row);}
  if(row.country==="LU"&&luxDrawing(f,row))return;
  if(row.country==="DK"&&danishDrawing(f,row))return;
  if(row.country==="NL"&&dutchDrawing(f,row))return;
  buildBase(f,row);
  if(row.country==="NL")dutchFinish(f,row);
  if(row.country==="DK")danishFinish(f,row);
  if(row.country==="LU")luxFinish(f,row);
}
function buildBase(f,row){
  switch(row.category){
    case "Wasserfahrzeuge":return water(f,row);
    case "Radfahrzeuge":case "Kettenfahrzeuge":return land(f,row);
    case "Flugzeuge":case "Hubschrauber":return air(f,row);
    case "Gebäude":return architecture(f,row);
    case "Figuren":return uniform(f,row);
    case "Geräte und Systeme":return props(f,row);
    default:throw Error("Unknown model category: "+row.category);
  }
}
