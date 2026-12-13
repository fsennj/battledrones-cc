import {romanianPiranha} from "./rumaenien-fahrzeugsilhouetten5.mjs";
import {ferdinand} from "./rumaenien-schiffsprofile.mjs";
import {rescuePuma} from "./rumaenien-puma.mjs";
import {academy} from "./rumaenien-akademie.mjs";
import {mircea} from "./rumaenien-mircea.mjs";
import {anadolu} from "./anadolu.mjs";
import {man4620,clipper} from "./estland-nacharbeit5.mjs";
import {pileHouse,workshopSteps} from "./estland-hafen5.mjs";
import {cowan} from "./estland-schiffsstudien5.mjs";
import {pasi188} from "./estland-fahrzeugstudien5.mjs";
import {Color} from "three";
import {blades,fin,helicopter,plane,wheel} from "../bundesheer/luftfahrt.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {chassis,cab} from "../bundeswehr/land.mjs";
import {wheeled as utility} from "../tschechien/land.mjs";
import {wheeled as montenegrin} from "../montenegro/vozila.mjs";
import {commuter,jet,rotor,trainer} from "../tschechien/luft.mjs";
import {mig,spartan,rotary} from "../slowakei/luft.mjs";
import {helicopter as puma} from "../schweiz/luft.mjs";
import {air as drone} from "../albanien/luft.mjs";
import {hull,bridge,mast,rails} from "../kroatien/jadran.mjs";
import {person as field} from "../slowakei/standort.mjs";
import {person as naval} from "../serbien/ljudi.mjs";
import {person as rescue} from "../liechtenstein/figuren.mjs";
import {building} from "../griechenland/bauten.mjs";
import {equipment} from "../griechenland/ausruestung.mjs";

const sides=[-1,1], steel=0x78868b, dark=0x434e50;
const white=0xe4dfd0, red=0xb84941, blue=0x355981, green=0x426f54, gold=0xd9b252;
const palettes={
  BG:{flag:[white,green,red],body:0x74805b,roof:0xa75f49},
  EE:{flag:[blue,0x292f33,white],body:0x626e55,roof:0x697575},
  LV:{flag:[0x8b4149,white,0x8b4149],body:0x6b7152,roof:0x7c6160},
  LT:{flag:[gold,green,red],body:0x606f4f,roof:0x625e53},
  RO:{flag:[blue,gold,red],body:0x68704f,roof:0x994d3e},
  TR:{flag:[red,white,red],body:0x969071,roof:0xb57d58}
};
function repaint(f,table){
  const sample=new Color();
  for(const part of f.parts){
    const rgb=part.attributes.color,first=sample.fromBufferAttribute(rgb,0).getHex();
    if(!Object.hasOwn(table,first))continue;
    const ink=sample.setHex(table[first]);
    for(let j=0;j<rgb.count;j++)rgb.setXYZ(j,ink.r,ink.g,ink.b);
  }
}
function patch(f,row){
  const p=palettes[row.country],w=.074;
  if(row.country==="TR"){
    f.box(.276,1.286,0,.017,.057,w,red);
    f.rod([.285,1.287,-.007],[.293,1.287,-.007],.017,white);
    f.rod([.294,1.290,-.002],[.296,1.29,-.002],.014,red);return;
  }
  p.flag.forEach((c,j)=>{const vertical=row.country==="RO";
    f.box(.276,vertical?1.286:1.305-j*.018,vertical?(j-1)*w/3:0,.017,vertical?.055:.018,vertical?w/3:w,c);});
}
function wingMark(row){
  return (f,x,y,z,r)=>{
    const inks=palettes[row.country].flag;
    if(row.country==="EE"){
      for(let j=0;j<3;j++){const a=r*(1-j*.23);f.slab([[x-a,z+a*.65],[x+a,z+a*.65],[x,z-a]],y+j*.006,.008,[blue,0x282c30,white][j]);}
    }else if(row.country==="LT"){
      for(const [dy,width,ink] of [[.008,.32,dark],[.018,.19,white]]){
        f.box(x,y+dy,z,r*width,.008,r*1.82,ink);
        for(const offset of [-.43,.12])f.box(x,y+dy,z+offset*r,r*(1+width),.008,r*width,ink);
      }
    }else{
      for(let j=0;j<3;j++)f.rod([x,y+j*.009,z],[x,y+.009+j*.009,z],r*(1-j*.32),inks[row.country==="RO"?2-j:j]);
    }
  };
}
function ship(f,row){
  const {id,size:[w,l,h]}=row;
  if(id==="anadolu")return anadolu(f,row);
  if(id==="cesis"){
    for(const s of sides){
      const x=s*w*.35, start=f.parts.length;const rings=hull(f,w*.145,l,.95);
      for(const g of f.parts.slice(start))g.translate(x,0,0);
      f.egg(x,1.19,.10,w*.203,2.31,l*.965,steel);
      f.box(x,2.32,-.1,w*.107,2.01,l*.78,steel);
      rails(f,rings.slice(2).map(r=>[x+s*w*.13,3.38,r[0][2]*.90]),.63,.049);
    }
    f.box(0,3.27,.30,w*.92,.43,l*.82,steel);
    bridge(f,0,3.51,-.7,w*.62,l*.42,2.48);
    mast(f,0,6.07,.85,5.86);
    for(const s of sides)f.box(s*w*.24,3.56,l*.31,w*.18,.16,l*.18,dark);
    return;
  }
  if(id==="mircea")return mircea(f);
  if(id==="ferdinand")return ferdinand(f);
  const base=w*.43,rings=hull(f,w,l,base);
  for(const s of sides)rails(f,rings.map(v=>v[s<0?0:1]),w*.08,w*.007);
  const mine=id==="cowan",frig=id==="drazki",z=mine?-.14*l:-.10*l;
  f.box(0,base*1.25,z+.03*l,w*.81,base*.76,l*(frig?.48:.43),steel);
  bridge(f,0,base*1.65,z,w*.77,l*.16,base*.51);
  mast(f,0,base*2.16,z+l*.08,h*(mine?.43:.48));
  f.box(0,base*2.03,z+l*.19,w*.35,base*.81,l*.061,steel);
  f.box(0,base*2.47,z+l*.19,w*.36,base*.12,l*.058,dark);
  if(frig)f.box(0,base*1.22,l*.21,w*.66,base*.78,l*.18,steel);
  else{f.rod([w*.30,base,l*.21],[w*.30,base+2.6,l*.21],.16,steel);
    f.rod([w*.30,base+2.60,l*.21],[w*.38,base+2.90,l*.32],.10,steel);}
  for(const s of sides){
    f.egg(s*w*.35,base*1.75,l*.079,w*.17,base*.21,l*.083,0x74776b);
    for(let j=0;j<7;j++)f.rod([s*w*.404,base*1.48,z+l*(j-2)*.041],[s*w*.417,base*1.48,z+l*(j-2)*.041],w*.018,dark);
  }
}
// The bonnet and passenger cell have separate rooflines on the four-wheel Cobra.
function cobra(f,row){
  const [w,l,h]=row.size,ink=palettes.TR.body,trim=0x615f50;
  const nose=-l*.48,tail=l*.47,bonnet=h*.51,roof=h*.95;
  chassis(f,w,l,.535,[-.311,.315]);
  panelBody(f,w*.87,nose,tail,.62,bonnet,h*.63,.115,.11,ink);
  panelBody(f,w*.81,nose+.095,-l*.145,bonnet-.055,bonnet+.08,h*.652,.055,.025,ink);
  cab(f,w*.89,-l*.18,tail-.085,h*.594,roof,.43,ink);
  const z=nose+.005;
  f.box(0,1.012,z,w*.51,.344,.13,trim);
  for(let j=-4;j<=4;j++)f.box(j*.117,1.015,z-.081,.071,.233,.042,"frame");
  f.box(0,.766,z-.064,w*.831,.197,.208,trim);
  for(const side of sides){
    f.box(side*w*.337,1.12,z,.315,.207,.153,trim);
    f.box(side*w*.327,1.12,z-.088,.183,.127,.038,"cream");
    f.box(side*w*.392,1.121,z-.084,.06,.092,.035,"orange");
    for(const axle of [-.311,.315]){
      const x=side*w*.437,zz=axle*l;
      f.box(x,1.296,zz,.337,.112,.79,ink);
      for(const end of sides)f.box(x,1.17,zz+end*.479,.327,.099,.38,ink,end*.68);
    }
    for(const dz of [.005,.184,.328]){
      f.box(side*w*.456,roof*.87,l*dz,.042,(roof-h*.594)*.47,.102,ink);
      f.box(side*w*.457,roof*.67,l*(dz+.02),.05,.061,.177,trim);
    }
    f.box(side*w*.472,.815,l*.014,.156,.097,l*.39,trim);
    f.rod([side*w*.458,1.33,.41],[side*w*.458,1.33,.74],.026,"metal");
  }
  f.box(0,roof+.03,.50,w*.42,.083,.93,trim);
  for(const x of [-.43,.43])f.box(x,1.43,tail-.01,.82,1.25,.115,ink);
}
function carrier(f,row){
  const {id,size:[w,l,h]}=row,ink=palettes[row.country].body;
  const track=id==="cvr",six=id==="patria"||id==="pasi",roof=h*(six||track?.91:.75);
  if(track)running(f,w*.98,l*.89,.08,.37,5);
  else chassis(f,w,l,.53,six?[-.33,.015,.31]:[-.35,-.15,.12,.33]);
  panelBody(f,w*.94,-l*.49,l*.48,.64,roof*.82,roof,l*(six?.09:.16),.13,ink);
  if(six){
    const start=-l*.39;
    cab(f,w*.87,start,-l*.06,roof*.72,roof,.28,ink);
  }else{
    f.rod([0,roof-.04,0],[0,roof+.13,0],w*.24,0x515948);
    const z=track?-.43:.12;
    panelBody(f,w*(track?.41:.45),z-l*.085,z+l*.09,roof+.07,h-.10,h-.05,.15,.08,ink);
    if(!track)f.rod([0,h*.9,z-l*.075],[0,h*.9,z-l*.30],.077,dark,.054);
  }
  for(const s of sides){
    const x=s*w*.459;
    for(let j=0;j<4;j++){
      const z=l*(.01+j*.101);f.box(x,roof*.72,z,.071,.31,l*.08,ink);
      f.box(x+s*.046,roof*.76,z,.034,.052,.15,"metal");
    }
    const lampY=roof*.65,lampZ=-l*.49+l*(six?.09:.16)*(lampY-.64)/(roof*.82-.64);
    f.box(s*w*.35,lampY,lampZ,.206,.139,.141,dark);
    f.box(s*w*.35,lampY,lampZ-.073,.151,.092,.035,white);
  }
  for(const x of [-w*.22,w*.22])f.box(x,roof*.69,l*.473,w*.4,roof*.55,.088,ink);
}
function truck(f,{size:[w,l,h],country}){
  const ink=palettes[country].body;chassis(f,w,l,.48,[-.30,.31]);cab(f,w*.86,-l*.48,-l*.13,1.01,h,.26,ink);
  f.box(0,1.43,l*.17,w*.92,.15,l*.54,dark);
  for(const s of sides){
    f.box(s*w*.448,1.86,l*.17,.08,.77,l*.53,ink);
    for(let j=0;j<4;j++)f.box(s*w*.47,1.88,l*(-.074+j*.16),.055,.78,.069,dark);
  }
  f.box(0,1.88,l*.436,w*.91,.77,.09,ink);
}
function biplane(f,row){
  const [w,l]=row.size,ink=palettes[row.country].body,h=2.14;
  f.hull([[-l*.42,.715,h,.78],[-l*.35,.87,h,.96],[-l*.23,.94,h,1.10],[l*.13,.90,h,.97],[l*.40,.24,h+.12,.36],[l*.48,.12,h+.24,.20]],ink,16);
  f.rod([0,h,-l*.47],[0,h,-l*.38],.79,"metal",.87);
  blades(f,0,h,-l*.485,1.63,4,"prop","dark");
  f.egg(0,2.99,-l*.237,1.65,.76,1.57,"glass");
  f.box(0,3.22,-l*.293,.06,.45,.08,ink,-.19);
  for(const s of sides){
    for(const [y,span,z] of [[1.67,w*.424,.43],[3.77,w*.5,-.28]]){
      f.slab([[0,z-1.11],[s*span*.94,z-1.02],[s*span,z-.66],[s*span,z+.78],[s*span*.94,z+1.12],[0,z+1.25]],y,.112,ink);
    }
    for(const z of [-.33,.95])f.rod([s*w*.31,1.77,z+.27],[s*w*.34,3.77,z-.32],.075,ink);
    seam(f,[[s*w*.31,1.77,.95],[s*.80,3.80,-.31]],.023,"metal");
    for(let i=0;i<4;i++)f.rod([s*.89,h+.15,-1.18+i*.72],[s*.956,h+.15,-1.18+i*.72],.23,"glass");
    f.rod([s*.63,1.57,-1.62],[s*1.67,.46,-1.95],.086,ink);
    wheel(f,s*1.67,.44,-1.95,.43);
    f.slab([[0,4.11],[s*3.23,4.58],[s*3.12,5.34],[0,5.42]],2.34,.10,ink);
  }
  fin(f,0,h+.09,l*.290,l*.202,1.34,ink,.55);wheel(f,0,.21,l*.393,.20);
  wingMark(row)(f,w*.35,3.90,-.28,.40);
}
function cabinRotor(f,row){
  const light=row.id==="r44",[diam,l,h]=row.size,wide=light?.67:1.21,body=light?1.41:2.03,nose=light?-1.83:-3.91,ink=light?0x516757:0x9ca6a4;
  f.hull([[nose,.09,body-.11,.20],[nose*.78,wide*.86,body,.64],[nose*.39,wide,body,.91],[.65,wide,body,.88],[light?1.34:2.72,wide*.64,body+.10,.58],[l*.44,wide*.095,body+.64,.12]],ink,16);
  for(const s of sides){
    panel(f,[[s*.04,body-.23,nose+.06],[s*wide*.83,body-.13,nose*.76],[s*wide*.63,body+.70,nose*.49],[s*.03,body+.71,nose*.61]],"glass");
    for(let i=0;i<(light?2:4);i++){const z=nose*.42+i*(light?.56:.82);
      f.box(s*wide*.982,body+.17,z,.075,light?.66:.74,light?.51:.74,"glass");}
    if(light){
      seam(f,[[s*.67,.20,-1.83],[s*.81,.114,-1.52],[s*.81,.114,1.45]],.063,"metal");
      for(const z of [-.79,.73])f.rod([s*.47,.93,z],[s*.81,.14,z],.057,ink);
    }else wheel(f,s*1.21,.32,.96,.30);
  }
  if(!light)wheel(f,0,.26,nose*.65,.25);
  const tail=l-diam*.5-.38,ry=h-.33;
  f.hull([[.85,wide*.53,body+.24,.38],[tail*.48,.27,body+.45,.29],[tail,.098,body+.79,.115]],ink,12);
  fin(f,0,body+.65,tail-.81,1.21,light?.82:1.42,ink,.44);
  blades(f,.15,body+.95,tail,.76,light?2:4,"tail","dark");
  f.rod([0,body+.76,0],[0,ry,0],light?.066:.16,"metal");blades(f,0,ry,0,diam/2,light?2:5,"main","rubber");
}
function aircraft(f,row){
  const mark=wingMark(row);
  switch(row.id){
    case "spartan":return spartan(f,row,mark);
    case "mig29":return mig(f,row,mark,false);
    case "l410":return commuter(f,row,mark,3);
    case "hercules":return plane(f,{...row,family:"fourprop"},mark,4,0x7d8582);
    case "hurkus":return trainer(f,row,mark,5);
    case "l39":return jet(f,{...row,id:"albatros"},mark);
    case "tb2":return drone(f,row);
    case "an2":return biplane(f,row);
    case "r44":case "gokbey":return cabinRotor(f,row);
    case "mi17":case "mi8":return rotor(f,{...row,id:"mi171"},()=>{});
    case "mi2":return rotary(f,row);
    case "hawk":return helicopter(f,{...row,family:"hawk"});
    case "puma":return rescuePuma(f);
    case "cougar":return puma(f,row,()=>{});
    default:throw Error("Unknown aircraft "+row.id);
  }
}
function person(f,row){
  const id=row.id;
  if(id==="sailor")naval(f,{id:"mornar"});
  else if(id==="rescuer")rescue(f,{id:"flugretter"});
  else field(f,{id:({crew:"pilot",technician:"mechanik",medic:"zdravotnik",infantry:"strelec"})[id]});
  if(id==="rescuer")for(const s of sides)f.egg(s*.12,1.23,-.13,.12,.31,.095,0xca7645);
  patch(f,row);
}
export function build(f,row){
  const {category,id}=row,scheme=palettes[row.country];
  if(row.country==="EE"){
    const local={truck:man4620,r44:clipper,boathouse:pileHouse,stairs:workshopSteps,cowan,pasi:pasi188}[id];
    if(local)return local(f,row);
  }
  if(category==="Wasserfahrzeuge")return ship(f,row);
  if(["Flugzeuge","Drohnen","Hubschrauber"].includes(category))return aircraft(f,row);
  if(category==="Figuren")return person(f,row);
  if(category==="Gebäude"){
    if(row.country==="RO"&&id==="school")return academy(f);
    building(f,{id:id==="school"?"academy":id});repaint(f,{[0xa56449]:scheme.roof,[0x985e45]:scheme.roof,[0x466a7f]:scheme.body});
    return;
  }
  if(category==="Geräte und Systeme")return equipment(f,{id:id==="light"?"floodlight":id});
  if(id==="ranger"||id==="pickup"){
    utility(f,{...row,id:"hilux"});repaint(f,{[0x616e52]:scheme.body});return;
  }
  if(row.country==="RO"&&id==="piranha")return romanianPiranha(f,row);
  if(id==="truck")return truck(f,row);
  if(id==="cobra")return cobra(f,row);
  if(id==="jltv")return montenegrin(f,row);
  return carrier(f,row);
}
