import {hxDemonstrator} from "./daenemark-nacharbeit4.mjs";
import {Color} from "three";
import {lightTrailer} from "./west45-dk-hafen.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {opening,gate,gable} from "../tschechien/standort.mjs";
import {wheel,blades,fin} from "../bundesheer/luftfahrt.mjs";
import {dsbMy,rescueRaft,fynBarn,islandMill,royalYacht,gedser,sprinter,luggage,scout,cv35,centurion,ferguson} from "./west45-dk-werkstatt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {challenger,merlin} from "./west45-dk-luftfahrt.mjs";

const sides=[-1,1],blue=0x526b89,white=0xe5e2d6,red=0xa6423e,dark=0x3b4141,yellow=0xcba052,steel=0x727d7e;
function tint(f,map){
  const ink=new Color();
  for(const part of f.parts){
    const attr=part.attributes.color,value=map[ink.fromBufferAttribute(attr,0).getHex()];
    if(value===undefined)continue;
    ink.setHex(value);for(let i=0;i<attr.count;i++)attr.setXYZ(i,ink.r,ink.g,ink.b);}
}
function langskib(f){
  const stations=[[-14.65,.03,2.55],[-12.5,.48,1.99],[-10,.91,1.51],[-6.5,1.50,1.18],[0,1.90,1.15],[6,1.67,1.22],[10,.97,1.62],[12.5,.45,2.00],[14.65,.03,2.56]];
  for(const s of sides){
    const point=([z,b,h],v)=>[s*b*Math.pow(v,.71),.08+v*h,z];
    for(let j=1;j<stations.length;j++)for(let i=0;i<7;i++){
      const a=stations[j-1],b=stations[j],u=i/7,v=(i+1)/7;
      panel(f,[point(a,u),point(a,v),point(b,v),point(b,u)],[0x785640,0x726049,0x876344,0x826445,0x825746,blue,yellow][i]);
      seam(f,[point(a,v),point(b,v)],.034,i===6?red:0x695446);}
    for(const t of sides)seam(f,[[0,1.39,t*11],[0,1.88,t*13.18],[0,2.71,t*14.53],[0,3.21,t*14.53]],.094,0x855d42);}
  for(let j=0;j<24;j++){const z=-10.65+j*.915,b=1.77*(1-.70*Math.pow(Math.abs(z)/11,1.62));f.box(0,.94,z,b*1.9,.10,.26,0x97764f);}
  f.rod([0,.82,.00],[0,13.78,.22],.139,0x986d48,.075);
  const yaw=.32,width=13.45,height=8.45;
  const p=(u,t)=>{const x=(u-.5)*width*(.93+.07*t),z=(.5-u)*Math.sin(yaw)*width-1.50*Math.sin(Math.PI*t)*Math.sin(Math.PI*u);return [x*Math.cos(yaw),4.31+height*t+.25*Math.cos(Math.PI*2*u)*(1-t),z];};
  f.rod(p(0,1),p(1,1),.106,0x825e40);
  for(let col=0;col<10;col++)for(let j=0;j<4;j++){
    const u=col/10,t=j/4;panel(f,[p(u,t),p(u+.10,t),p(u+.10,t+.25),p(u,t+.25)],col%2?0xd0a24f:0xb37542);}
  for(const s of sides){seam(f,[p(s<0?0:1,0),[s*1.34,1.32,7.31]],.032,0x816948);
    seam(f,[[0,13.60,.22],[s*1.49,1.12,2.81]],.032,0x816948);}
}
function cityHouse(f,{size:[w,l,h]}){
  const e=h*.686,col=0x75879e;
  f.box(0,e*.5,0,w,e,l,col);gable(f,0,0,w,l,e,h-e,0x93654e,col);
  const front=-l*.505;
  for(const s of sides)for(const z of [-.32,0,.32])for(const y of [.20,.48])opening(f,s*w*.505,h*y,l*z,.91,1.37,-s*Math.PI/2);
  for(const x of [-.36,-.12,.12,.36])for(const y of [.161,.407,.625])opening(f,w*x,h*y,front,w*.156,h*.142);
  for(const x of [-.18,.18])opening(f,w*x,h*.765,front,w*.122,h*.111);
  opening(f,0,h*.903,front,.56,.54);
  gate(f,-w*.35,front-.030,w*.16,h*.24);
  f.box(0,.20,0,w*1.017,.39,l*1.012,0x818382);
}
function buoy(f,{size:[w,,h]}){
  const gold=0xd3ae3c;
  f.rod([0,.02,0],[0,h*.114,0],w*.45,dark,w*.50);
  f.rod([0,h*.114,0],[0,h*.18,0],w*.50,gold,w*.307);
  f.rod([0,h*.18,0],[0,h*.53,0],w*.30,gold,w*.119);
  f.rod([0,h*.53,0],[0,h*.81,0],w*.119,dark,w*.094);
  f.rod([0,h*.80,0],[0,h*.993,0],.031,dark);
  for(const y of [.835,.93])f.rod([0,h*y,0],[0,h*(y+.064),0],w*.135,dark,.013);
}
function lamp(f,{size:[w,d,h]}){
  const shaft=h*.757,r=w*.28,stone=0xb9a48b,bricks=0xaf987f,lantern=0xa85146;
  const square=(y,r)=>[[-r,y,-r],[r,y,-r],[r,y,r],[-r,y,r]];
  const bottom=square(0,r),top=square(shaft,r*.84);
  for(let j=0;j<4;j++){panel(f,[bottom[j],bottom[(j+1)%4],top[(j+1)%4],top[j]],j%2===0?stone:bricks);
    for(let k=0;k<3;k++){const y=shaft*(.23+k*.265),extent=r*(1-.16*y/shaft);
      const start=f.parts.length;opening(f,0,y,-extent,.57,1.18);for(const p of f.parts.slice(start))p.rotateY(j*Math.PI/2);}}
  f.box(0,shaft,0,r*1.87,.66,r*1.87,stone);f.box(0,shaft+.47,0,r*1.96,.27,r*1.96,bricks);
  const q=square(shaft+.66,r*.91);
  for(let j=0;j<4;j++){const a=q[j],b=q[(j+1)%4];for(let k=0;k<6;k++){
    const x=a[0]+(b[0]-a[0])*k/6,z=a[2]+(b[2]-a[2])*k/6;
    f.rod([x,a[1],z],[x,a[1]+.64,z],.039,dark);}
    f.rod([a[0],a[1]+.64,a[2]],[b[0],b[1]+.64,b[2]],.045,dark);}
  f.rod([0,shaft+.62,0],[0,h*.923,0],r*.50,lantern);
  f.rod([0,h*.922,0],[0,h*.965,0],r*.62,lantern,r*.17);
  f.rod([0,h*.963,0],[0,h,0],r*.16,dark,.052);
}
function boatHall(f,{size:[w,l,h]}){
  for(const s of sides){const ww=w*.49,x=s*w*.25,e=h*(s<0?.51:.68);
    f.box(x,e*.5,0,ww,e,l,0xa15f4c);gable(f,x,0,ww,l,e,h*.28,0x525959,0xa15f4c);
    f.box(x,e*.405,-l*.504,ww*.74,e*.79,.12,0x426453);
    f.box(x,e*.40,-l*.513,.075,e*.75,.046,0x334b43);
    for(let i=0;i<6;i++)f.box(x+ww*(i/7-.38),e*.413,-l*.513,.027,e*.75,.04,0x58735e);}
}
function netDrum(f,{size:[w,d,h]}){
  const width=w*.78,r=h*.389,y=h*.532;
  for(const s of sides){f.box(s*w*.408,.072,0,.105,.13,d*.86,0x677f82);
    for(const t of sides)f.rod([s*w*.412,.14,t*d*.354],[s*w*.415,y,0],.059,dark);
    f.rod([s*width*.49,y,0],[s*width*.55,y,0],r*1.05,blue);}
  f.rod([-width*.51,y,0],[width*.51,y,0],r*.79,0x537a64);
  const pos=(phase,x)=>[x,y+r*.813*Math.sin(phase),r*.813*Math.cos(phase)];
  for(const dir of sides)for(let j=0;j<6;j++){
    const pts=Array.from({length:35},(_,i)=>{const t=i/34;return pos(t*Math.PI*4*dir+j*Math.PI/3,width*(t-.5));});
    seam(f,pts,.012,dir<0?0x728e66:0x989d72);}
  for(const [x,a] of [[-.14,.48],[.19,.95]])f.egg(width*x,y+r*.84*Math.cos(a),r*.84*Math.sin(a),.19,.19,.19,0xc98456);
}
function supporter(f){
  const olive=0x5a604b,body=1.10;
  f.hull([[-3.29,.20,body,.23],[-3.03,.39,body,.32],[-2.24,.443,body,.366],[-1.25,.53,body,.405],[-.05,.51,body,.386],[1.26,.337,body+.037,.291],[3.36,.094,body+.24,.115]],olive,16);
  const canopy={y:1.46,z:-1.03,width:1.08,height:.84,depth:1.81};
  f.egg(0,canopy.y,canopy.z,canopy.width,canopy.height,canopy.depth,"glass");canopyFrame(f,canopy,[-.44,.64],olive);
  for(const s of sides){
    f.slab([[s*.408,-.88],[s*4.35,-1.11],[s*4.425,-.91],[s*4.29,.04],[s*.46,.515]],1.48,.083,olive);
    f.rod([s*.345,.837,-.21],[s*2.56,1.50,-.55],.037,olive);
    f.slab([[0,2.52],[s*1.29,2.56],[s*1.32,3.04],[0,3.21]],2.48,.061,olive);
    f.rod([s*.33,.86,-.49],[s*.77,.225,-.20],.055,steel);wheel(f,s*.77,.228,-.20,.221);
    f.rod([s*.522,1.094,-.55],[s*.535,1.094,-.55],.107,red);f.rod([s*.536,1.094,-.55],[s*.543,1.094,-.55],.061,white);
    f.box(s*.048,2.18,2.973,.026,.254,.30,red);f.box(s*.066,2.18,2.973,.021,.044,.301,white);
    f.box(s*.067,2.18,2.94,.020,.253,.039,white);}
  fin(f,0,1.22,2.17,1.13,1.35,olive,.55);wheel(f,0,.175,-2.48,.173);
  f.rod([0,.77,-2.43],[0,.20,-2.48],.043,steel);blades(f,0,body,-3.42,.90,2,"prop","rubber");
}
const replacements={"man-hx":hxDemonstrator,"lichtmast-der-einsatzleitung":lightTrailer,"ferguson-te20":ferguson,"challenger-cl-604":challenger,"eh101-merlin":merlin,cv9035dk:cv35,"mowag-eagle-v":scout,"centurion-mk-5":centurion,"skuldelev-2":langskib,nyhavn:cityHouse,"dsb-my":dsbMy,rettungsinsel:rescueRaft,funen:fynBarn,inselmuhle:islandMill,"kongeskibet-dannebrog":royalYacht,"gedser-rev":gedser,"gepackwagen-am-bahnsteig":luggage,"kardinaltonne-am-fahrwasser":buoy,"rubjerg-knude-fyr":lamp,"rettungsbootshaus-an-der-westkuste":boatHall,netzwinde:netDrum,falck:sprinter,"saab-t-17-supporter":supporter};
export function danishDrawing(f,r){const draw=replacements[r.id];if(draw){draw(f,r);return true;}return false;}

export function danishFinish(f,{id,size:[w,l,h]}){
  if(id==="kz-iii"){
    tint(f,{[0x586049]:0xe4ddc8,[0x667064]:0xe4ddc8,[0x64705b]:0xd7d1c0,[0x62654c]:0xdad3c2,[0x50595a]:0xc6c2b4});
    f.egg(0,h*.696,l*.385,.083,h*.54,l*.145,0xe4ddc8);
    for(const s of sides){
      f.box(s*.051,h*.758,l*.401,.019,h*.168,l*.089,red);
      f.box(s*.063,h*.759,l*.401,.012,.036,l*.091,white);
      f.box(s*.063,h*.759,l*.397,.012,h*.168,.037,white);
      f.rod([s*w*.048,h*.547,l*.009],[s*w*.053,h*.546,l*.009],.148,red);
      f.box(s*w*.054,h*.545,l*.009,.031,.079,.215,white);
      f.box(s*w*.054,h*.545,l*.009,.031,.215,.079,white);
    }}
  if(id==="hochwasserpumpe-auf-tragrahmen"){
    f.box(0,h*.706,l*.046,w*.69,h*.34,l*.49,0xd78037);
    f.box(0,h*.846,-l*.174,w*.42,h*.093,.125,dark,-.35);
    for(const s of sides){f.box(s*w*.412,h*.795,0,.042,.045,l*.86,steel);
      f.rod([s*w*.412,h*.37,l*.42],[s*w*.412,h*.795,l*.42],.026,steel);}}
  if(id==="f361-iver-huitfeldt"){
    const banks=[[-.313,.399,.299,.28],[-.259,.467,.382,.453],[-.10,.469,.355,.516],[.031,.464,.343,.465],[.119,.443,.325,.417],[.239,.401,.306,.387]];
    for(const sign of sides){
      const shell=([z,foot,top,rise])=>[[sign*foot*w,h*.210,z*l],[sign*top*w,h*rise,z*l]];
      const rings=banks.map(shell);
      for(let j=1;j<rings.length;j++){const a=rings[j-1],b=rings[j];panel(f,[a[0],b[0],b[1],a[1]],0x7f898b);}}
    f.hull([[-l*.298,w*.285,h*.372,h*.084],[-l*.207,w*.41,h*.393,h*.113],[-l*.053,w*.36,h*.409,h*.117]],0x7d898c,4);
    f.hull([[-l*.181,w*.108,h*.572,h*.135],[-l*.140,w*.146,h*.588,h*.183],[-l*.092,w*.107,h*.563,h*.151]],0x78878a,4);
    f.box(0,h*.502,l*.084,w*.55,h*.13,l*.123,0x768488);
    for(const s of sides){f.egg(s*w*.221,h*.566,l*.033,w*.129,h*.090,w*.129,0xb4b8b0);
      for(let j=0;j<7;j++)f.box(s*w*.334,h*.462,l*(-.271+j*.027),.061,h*.045,l*.020,0x495e68);}}
  if(id==="den-kongelige-livgarde"){
    seam(f,[[.176,1.367,-.112],[0,1.17,-.186],[-.177,1.011,-.152]],.031,white);
    f.box(0,.989,-.163,.38,.073,.05,white);tint(f,{[0x455673]:0x273b50});}
  if(id==="beredskabsstyrelsen")tint(f,{[0xd1b967]:0xd65b38,[0xc6b66b]:0x687175});
  if(id==="merlin")tint(f,{[0x455673]:0xcf6f39});
  if(id==="falck-medic")tint(f,{[0x447e93]:0xc0d456});
  if(id==="fischerei"){tint(f,{[0xc9a957]:0x42494d});
    for(const s of sides){f.rod([s*.255,1.272,-.025],[s*.305,.999,-.055],.078,0xc66f3b,.065);}}
}
