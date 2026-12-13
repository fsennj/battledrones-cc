import {Color,TorusGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";
import {person as rescue} from "../liechtenstein/figuren.mjs";
import {vehicle} from "../liechtenstein/fahrzeuge.mjs";
import {equipment as tools} from "../liechtenstein/geraete.mjs";
import {equipment} from "../griechenland/ausruestung.mjs";
import {building} from "./kleinstaaten-bauten.mjs";
import {build as maritime} from "./polarkueste.mjs";
import {build as historicTransport} from "./hof-und-bahn.mjs";
import {bombersVehicles} from "./europa-klein45-bombers.mjs";
import {vaticanFire} from "./europa-klein45-ambulanzwache.mjs";

const sides=[-1,1],red=0xb33d40,blue=0x2b4261,ochre=0xd5a545,linen=0xe4e2d5,black=0x303239;
function repaint(f,oldInk,newInk){
  const old=new Color(),ink=new Color(newInk);
  for(const part of f.parts){
    const col=part.getAttribute("color");
    if(old.fromBufferAttribute(col,0).getHex()!==oldInk)continue;
    for(let i=0;i<col.count;i++)col.setXYZ(i,ink.r,ink.g,ink.b);
  }
}
function ceremonial(f,{country,id}){
  const gala=id==="gala",monaco=country==="MC",norway=country==="NO",sanMarino=country==="SM"&&id!=="signal";
  const coat=monaco?linen:sanMarino?0x436048:gala?blue:norway?0x29323d:0x283950;
  const trousers=sanMarino?red:coat;
  figure(f,{family:"militia",headwear:"bare"});
  f.parts=f.parts.filter(p=>p.userData.joint==="head");
  for(const s of sides){
    const x=s*.115;
    f.egg(x,.087,-.045,.19,.15,.29,black);
    f.rod([x,.127,.008],[x,.51,0],.077,trousers,.097);
    f.rod([x,.51,0],[x*.93,.92,.014],.097,trousers,.113);
    const shoulder=[s*.188,1.352,.002],elbow=[s*.245,1.158,.006],hand=[s*.247,.972,-.041];
    f.rod(shoulder,elbow,gala?.106:.079,coat,gala?.108:.068);
    f.rod(elbow,hand,.069,coat,.051);f.egg(...hand,.105,.114,.102,monaco||norway?linen:"skin");
    if(gala){
      f.egg(x,.746,.004,.264,.41,.28,blue);
      for(const offset of [-.07,0,.07]){
        seam(f,[[x+offset*.61,.902,-.071],[x+offset,.762,-.133],[x+offset*.73,.59,-.099]],.022,offset===0?red:ochre);
        seam(f,[[s*.178+offset*.45,1.344,-.064],[s*.213+offset*.60,1.268,-.102],[s*.244+offset*.58,1.16,-.067]],.018,offset===0?red:ochre);
      }
      f.rod([x,.13,.009],[x,.548,0],.08,0xceb269,.089);
    }
  }
  f.hull([[.856,.193,0,.142],[1.035,.18,.002,.128],[1.314,.22,0,.145],[1.411,.132,0,.105]],coat,16);
  f.parts.at(-1).rotateX(-Math.PI/2);
  f.box(0,1.002,-.012,.375,.060,.265,monaco||id==="duty"?black:linen);
  for(let i=0;i<5;i++)f.egg(0,1.056+i*.068,-.139,.026,.026,.017,ochre);
  if(gala){
    for(const s of sides)for(const x of [.052,.119,.163])f.rod([s*x,.981,-.13],[s*(x+.014),1.334,-.13],.016,x===.119?red:ochre);
    f.egg(0,1.679,0,.343,.107,.33,0x777e85);f.egg(0,1.737,0,.238,.198,.296,0x858c91);
    for(let i=0;i<6;i++)f.egg(.008,1.84+i*.025,.025+i*.022,.093,.093,.126,red);
  }else if(norway){
    f.egg(0,1.671,0,.35,.053,.34,black);f.rod([0,1.675,0],[0,1.798,.019],.125,black,.106);
    for(let i=0;i<6;i++)f.egg(-.117-i*.005,1.75+i*.026,.026+i*.018,.072,.092,.094,0x3e473e);
    f.box(-.172,1.37,.003,.087,.032,.103,0x47745c);
  }else{
    const cap=id==="duty"?black:monaco?linen:0x333b43;
    f.egg(0,1.697,.007,.30,monaco?.164:.105,.292,cap);
    if(id!=="duty")f.egg(0,1.665,-.073,.28,.039,.247,cap);
    else f.rod([0,1.365,0],[0,1.399,0],.135,linen,.126);
  }
  if(id==="drum"){
    seam(f,[[-.178,1.37,-.096],[-.009,1.17,-.157],[.136,.996,-.19]],.031,linen);
    f.rod([0,.83,-.277],[0,1.071,-.277],.198,monaco?red:ochre);
    for(const y of [.83,1.072])f.rod([0,y-.009,-.277],[0,y+.009,-.277],.209,linen);
    for(let i=0;i<10;i++){const a=i*Math.PI/5;f.rod([.2*Math.cos(a),.845,-.277+.2*Math.sin(a)],[.2*Math.cos(a+.16),1.058,-.277+.2*Math.sin(a+.16)],.007,linen);}
    for(const s of sides)f.rod([s*.238,1.002,-.09],[s*.063,1.096,-.283],.012,timber);
  }
  if(id==="signal"){
    f.rod([.243,.98,-.066],[.279,1.09,-.158],.015,timber);
    f.egg(.281,1.129,-.165,.117,.122,.023,0x4c856c);
  }
}
const timber=0x82654b;
function person(f,row){
  const {id,country}=row;
  if(["gala","duty","guard","gardist","drum","signal"].includes(id))return ceremonial(f,row);
  rescue(f,{id:({pilot:"flugretter",winter:"skiretter",firefighter:"feuerwehr",rescuer:country==="AD"?"bergretter":"flugretter"})[id]});
  if(id==="winter"){repaint(f,0xbc403d,linen);repaint(f,0x3a454b,0xb5bab0);}
  else if(country==="IS"){
    const air=id==="pilot";
    repaint(f,0xd9d350,air?0xcf5b33:0xb64539);
    repaint(f,0x324f70,air?0xbe532e:0x3f464a);
    if(air){
      for(const s of sides){
        f.egg(s*.134,1.611,.003,.078,.138,.126,0xc4c7c1);
        f.rod([s*.145,1.622,-.026],[s*.081,1.551,-.144],.010,black);
      }
    }
    for(const s of sides)f.egg(s*.112,1.263,-.133,.123,.29,.097,air?0x464d4e:0xcc7038);
    f.box(0,1.083,-.148,.322,.036,.044,black);
  }
  else if(country==="AD"&&id==="firefighter"){repaint(f,0x354857,0xb49d73);repaint(f,0xd6be72,0xb93e39);}
  else if(id==="firefighter")repaint(f,0xd6be72,country==="MC"?0xa5aab0:0xb69a68);
}
function rack(f){
  for(let i=-2;i<=2;i++)for(const s of sides)f.rod([s*2.54,.06,i*2.1],[s*.17,4.42,i*2.1],.102,timber);
  for(const s of sides)for(let j=0;j<4;j++){
    const t=(j+1)/5,x=s*(2.54-2.37*t),y=.06+4.36*t;
    f.rod([x,y,-4.5],[x,y,4.5],.079,0x997b58);
  }
  f.rod([0,4.46,-4.5],[0,4.46,4.5],.102,timber);
}
function plankton(f){
  for(let i=0;i<=8;i++){
    const t=i/8,r=.095+t*.54,y=.33+t*1.68;
    f.part(new TorusGeometry(r,i===8?.032:.013,6,30),i===8?"metal":0xadac95,0,y,0,Math.PI/2);
  }
  for(let j=0;j<16;j++){
    const a=j*Math.PI/8;f.rod([.095*Math.cos(a),.33,.095*Math.sin(a)],[.635*Math.cos(a),2.01,.635*Math.sin(a)],.012,0x9a9c8a);
    if(j%4===0)f.rod([.635*Math.cos(a),2.01,.635*Math.sin(a)],[0,2.89,0],.013,"metal");
  }
  f.rod([0,.035,0],[0,.34,0],.105,0x98ada0);
}
export function build(f,row){
  if(row.country==="VA"&&row.id==="fire")return vaticanFire(f);
  if(["Wasserfahrzeuge","Flugzeuge","Hubschrauber","Kettenfahrzeuge"].includes(row.category))return maritime(f,row);
  if(["popecar","campagnola","berlin","chair","ab03","cable","cart","bench","bell"].includes(row.id))return historicTransport(f,row);
  if(row.category==="Gebäude")return building(f,row);
  if(row.category==="Figuren")return person(f,row);
  if(row.category==="Radfahrzeuge"){
    if(row.country==="AD"&&bombersVehicles[row.id])return bombersVehicles[row.id](f,row);
    vehicle(f,{...row,id:({fire:"tlf",ladder:"hubretter",ambulance:"sanbus",pickup:"jeep"})[row.id]});
    if(row.country==="MC")repaint(f,0xe6d649,linen);
    if(row.country==="VA")repaint(f,0xb92e32,0xa23437);
    return;
  }
  if(row.id==="rack")return rack(f);
  if(row.id==="net")return plankton(f);
  if(row.id==="akja"||row.id==="pump")return tools(f,{id:row.id==="pump"?"pumpe":"akja"});
  return equipment(f,row);
}
