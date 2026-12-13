import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {modelSpace,sides} from "./irland-aussenformen6.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";
const night=0x323a3d,red=0xb93d37;
function upper(f,colour){
  f.hull([[.944,.180,.006,.144],[1.035,.211,.002,.159],[1.233,.247,.006,.174],[1.349,.242,0,.158],[1.418,.134,0,.106]],colour,12);f.parts.at(-1).rotateX(-Math.PI/2);
}
function climber(f){
  figure(f,{family:"pilot",headwear:"bare",suitColour:night,fieldEquipment:false});upper(f,red);
  for(const s of sides){f.rod([s*.22,1.34,0],[s*.287,1.117,.002],.085,red,.076);
    f.rod([s*.287,1.117,.002],[s*(s>0?.217:.265),s>0?1.104:.984,s>0?-.21:-.11],.072,red,.058);
    seam(f,[[s*.184,1.383,-.063],[s*.191,1.28,-.120],[s*.187,1.14,-.122]],.025,night);}
  f.egg(0,1.426,0,.257,.153,.238,night);f.egg(0,1.69,.011,.261,.180,.253,0x9a9962);
  f.rod([0,1.637,.007],[0,1.675,.007],.131,0x858653);
  for(let j=0;j<24;j++){const a=j*Math.PI/12;seam(f,[[.131*Math.sin(a),1.647,.008+.131*Math.cos(a)],[.118*Math.sin(a),1.70,.008+.118*Math.cos(a)]],.003,0xafa571);}
  f.egg(.109,1.225,-.145,.089,.098,.019,0xcdaf5a);f.egg(.109,1.225,-.159,.063,.071,.011,0x506b86);
  seam(f,[[0,.987,-.158],[0,1.23,-.172],[0,1.383,-.124]],.008,night);
}
function deck(f){
  figure(f,{family:"pilot",headwear:"bare",suitColour:0x47525c,fieldEquipment:false});upper(f,0x858e96);
  for(const s of sides){
    f.rod([s*.218,1.347,0],[s*.267,1.192,0],.085,0x818c97,.08);
    f.rod([s*.267,1.201,0],[s*.29,1.117,.005],.075,"skin",.068);
    f.rod([s*.29,1.117,.005],[s*(s>0?.217:.265),s>0?1.103:.98,s>0?-.212:-.110],.072,"skin",.053);
    f.box(s*.108,1.265,-.146,.12,.080,.020,0x939ca3);
    for(let j=0;j<17;j++){const x=s*(.031+(j*37%95)/95*.142),y=1.049+(j*23%43)/43*.288,z=-.166+Math.pow(x/.24,2)*.058;
      f.box(x,y,z,.035+(j%3)*.013,.016+(j%4)*.007,.019,j%3?0x626d78:0xa5a9a7);}
    f.egg(s*.249,1.276,.002,.061,.075,.080,0x66758a);}
  f.egg(0,1.676,.019,.251,.110,.243,0x615043);f.egg(0,1.598,.127,.171,.164,.127,0x655448);
}
function raft(f,{size}){
  const m=modelSpace(f,size),point=(i,r,y)=>[Math.sin(i*Math.PI/16)*r,y,Math.cos(i*Math.PI/16)*r];
  const levels=[[.01,.382],[.079,.429],[.098,.471],[.19,.493],[.274,.469],[.29,.474],[.377,.495],[.466,.473],[.475,.445]];
  for(let j=1;j<levels.length;j++)for(let i=0;i<32;i++){
    const [a,r]=levels[j-1],[b,rr]=levels[j];m.face([point(i,r,a),point(i+1,r,a),point(i+1,rr,b),point(i,rr,b)],j<3?0xb59a49:j===5?0x75746b:0x3d4141);}
  for(let i=0;i<32;i++){
    const front=(i>=13&&i<19),lower=point(i,.451,.46),next=point(i+1,.451,.46),cap=point(i,.082,.957),nextCap=point(i+1,.082,.957);
    if(front){const a=point(i,.275,.69),b=point(i+1,.275,.69);m.face([a,b,nextCap,cap],0xde773e);}
    else m.face([lower,next,nextCap,cap],i%8<4?0xe37c43:0xd9713b);
    m.face([cap,nextCap,[0,.993,0]],0xe58b4e);
    if(i%4===0)m.line([point(i,.473,.13),point(i,.476,.452),cap],.012,0xe6d5ac);}
  for(let i=0;i<32;i+=2){const a=point(i,.495,.21),b=point(i+1,.500,.164),c=point(i+2,.495,.21);m.line([a,b,c],.014,0xd1c69d);}
}
export const irishPeople6={"mountain-rescue":climber,deck,"seenotrettungsinsel-mit-verdeck":raft};
