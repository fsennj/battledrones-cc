import {Shape,ExtrudeGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],plaster=0xd3c0a0,brick=0x9a6955,trim=0xe4d7b9,tile=0x9e614b,steel=0x556665,wood=0x785e47;
function crossSection(f,points,x,z,d,c){
  const shape=new Shape();
  points.forEach(([xx,y],i)=>i?shape.lineTo(xx,y):shape.moveTo(xx,y));shape.closePath();
  f.part(new ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}),c,x,0,z-d/2);
}
function gable(f,x,z,w,d,eave,rise,paint=tile,wall=plaster){
  crossSection(f,[[-w/2,eave],[0,eave+rise],[w/2,eave]],x,z,d,wall);
  const a=Math.atan2(rise,w/2);
  for(const s of sides){
    f.box(x+s*w*.25,eave+rise*.5,z,Math.hypot(w/2,rise)+.58,.15,d+.78,paint,0,0,-s*a);
    f.rod([x+s*(w*.5+.24),eave-.08,z-d*.5-.3],[x+s*(w*.5+.24),eave-.08,z+d*.5+.3],.082,"metal");
  }
}
function opening(f,x,y,z,w,h,angle=0,arch=false){
  const start=f.parts.length;
  f.box(0,0,0,w+.18,h+.16,.16,trim);f.box(0,0,-.10,w,h,.08,"glass");
  f.box(0,0,-.16,.062,h,.036,wood);f.box(0,.13*h,-.16,w,.059,.035,wood);
  f.box(0,-h*.527,-.055,w+.29,.115,.27,"stone");
  if(arch){
    for(const [width,depth,ink] of [[w+.18,-.08,trim],[w,-.145,"glass"]]){
      const shape=[[-width/2,0]];
      for(let j=0;j<=12;j++){const a=Math.PI*j/12;shape.push([-Math.cos(a)*width/2,Math.sin(a)*width/2]);}
      crossSection(f,shape,0,depth,.08,ink);f.parts.at(-1).translate(0,h/2,0);
    }
    for(const dx of [-.29,0,.29])f.rod([0,h/2,-.205],[dx*w,h/2+Math.sqrt(.25-dx*dx)*w,-.205],.031,wood);
  }
  for(const p of f.parts.slice(start))p.rotateY(angle).translate(x,y,z);
}
function gate(f,x,z,w,h,roller=false,base=0){
  f.box(x,base+h/2,z,w+.28,h+.22,.16,trim);
  f.box(x,base+h/2,z-.113,w,h,.105,roller?steel:wood);
  if(roller){
    for(let i=1;i<10;i++)f.box(x,base+i*h/10,z-.177,w,.038,.035,"frame");
    for(let j=0;j<4;j++)f.box(x+w*(j-1.5)*.225,base+h*.70,z-.19,w*.197,h*.105,.04,"glass");
  }else{
    for(let j=1;j<9;j++)f.box(x+w*(j/9-.5),base+h/2,z-.176,.024,h,.036,"dark");
    for(const s of sides)f.box(x+s*.095,base+h*.49,z-.20,.073,.19,.050,"metal");
  }
}
function shell(f,w,d,eave,colour){
  f.box(0,eave/2,0,w,eave,d,colour);
  f.box(0,.285,0,w+.17,.57,d+.17,"stone");
  f.box(0,eave-.13,0,w+.22,.24,d+.22,trim);
}
export {crossSection, gable, opening, gate, shell};

function barracks(f){
  shell(f,12,31,8.65,plaster);gable(f,0,0,12,31,8.65,3.35);
  for(const s of sides){
    for(const y of [2.09,4.78,7.49]){
      for(let j=-4;j<=4;j++)if(j||y>3)opening(f,s*6.04,y,j*3.12,1.16,1.65,-s*Math.PI/2);
      for(const x of [-3.78,0,3.78])opening(f,x,y,s*15.54,1.24,1.66,s<0?0:Math.PI);
    }

    f.box(0,9.34,s*9.08,.91,2.5,1.06,brick);
  }
  f.box(0,5.90,0,12.16,.16,31.16,trim);
  const start=f.parts.length;
  shellBay(f);for(const p of f.parts.slice(start))p.rotateY(-Math.PI/2).translate(6.05,0,0);
  // Orient the long street front across the catalogue footprint.
  for(const p of f.parts)p.rotateY(Math.PI/2);
}
function shellBay(f){
  f.box(0,4.38,-.08,5.74,8.76,1.1,plaster);
  gable(f,0,0,5.80,1.03,8.72,1.53,tile,trim);gate(f,0,-.67,1.80,2.75);
  for(const x of [-1.37,1.37])for(const y of [4.78,7.49])opening(f,x,y,-.67,1.11,1.53);
}
function ridingHall(f){
  shell(f,18,34,6.59,brick);gable(f,0,0,18,34,6.59,3.41,0x716a60,brick);
  for(const s of sides)for(let j=-3;j<=3;j++){
    opening(f,s*9.01,3.61,j*4.55,1.85,2.5,-s*Math.PI/2,true);
    f.box(s*9.12,3.34,j*4.55+1.68,.37,6.12,.59,brick);
  }
  gate(f,0,-17.05,4.7,4.12);opening(f,0,7.08,-17.03,2.2,.76,0,true);
}
function hangar(f){
  const w=32,d=24,eave=5.75,curve=x=>eave+4.25*Math.sqrt(Math.max(0,1-(x/16)**2));
  shell(f,w,d,eave,0xb4b5a8);
  const arc=Array.from({length:25},(_,i)=>{const a=i*Math.PI/24;return [-16*Math.cos(a),eave+4.25*Math.sin(a)];});
  crossSection(f,arc,0,0,d,steel);
  for(let j=0;j<8;j++)gate(f,(j-3.5)*3.71,-12.03,3.69,5.54,true);
  for(let j=-6;j<=6;j++){const x=j*2.11,hh=curve(Math.abs(x)+1)-eave-.48;
    f.box(x,eave+.17+hh/2,-12.055,1.90,hh,.08,"glass");}
  for(let j=-4;j<=4;j++)seam(f,arc.map(([x,y])=>[x,y+.035,j*2.88]),.052,0x849190);
}
function garage(f){
  shell(f,27,12,5.42,brick);f.box(0,5.55,0,27.68,.33,12.64,steel);
  for(let j=0;j<4;j++)gate(f,(j-1.5)*6.44,-6.06,5.42,4.41,true);
  for(const s of sides)for(const z of [-3.66,0,3.66])opening(f,s*13.53,3.39,z,1.65,1.08,-s*Math.PI/2);
  for(const x of [-8,7])f.box(x,5.87,1.7,2.12,.63,1.02,"metal");
}
function shop(f){
  shell(f,18,13,4.88,plaster);
  for(let i=0;i<3;i++){
    const x=-9+6*i;
    crossSection(f,[[0,4.87],[5.79,7.40],[6,7.40],[6,4.87]],x,0,13,steel);
    f.box(x+6,6.02,0,.12,2.07,12.84,"glass");
    for(let j=-3;j<=3;j++)f.box(x+6.08,6.01,j*1.80,.085,2.22,.083,trim);
    gate(f,x+3,-6.54,4.6,3.8,true);
  }
  for(const s of sides){
    for(let j=0;j<25;j++)f.box(s*9.08,2.55,-6.12+j*.51,.09,4.24,.036,0xa99983);
    for(const z of [-3.72,1.10,4.32])opening(f,s*9.15,3.25,z,1.78,.91,-s*Math.PI/2);
  }
  const doorStart=f.parts.length;
  gate(f,0,0,1.12,2.23);
  for(const part of f.parts.slice(doorStart))part.rotateY(Math.PI).translate(-6,0,6.55);
}
function lodge(f){
  shell(f,6,5,3.30,0xcfc7b5);
  f.box(0,3.37,0,6.24,.20,5.22,steel);
  for(const z of [-1.33,.95])opening(f,-3.05,1.97,z,1.45,.92,Math.PI/2);
  gate(f,-1.26,-2.53,1.09,2.23);opening(f,1.11,2.02,-2.53,1.22,1.29);
  f.box(-1.33,2.67,-3.01,2.48,.15,1.29,steel,-.09);
  for(const x of [-2.42,-.24])f.rod([x,0,-3.55],[x,2.61,-3.55],.054,steel);
  f.box(4.09,1.04,-1.59,1.02,2.08,.98,0x547997);
  f.box(4.09,1.09,-2.094,.66,1.78,.045,"frame");
  for(const x of [3.65,4.53])for(let j=0;j<5;j++)f.box(x,.21+j*.41,-2.10,.13,.18,.04,j%2?"red":"white");
  gable(f,4.09,-1.59,1.14,1.02,2.09,.38,steel,trim);
}
function infirmary(f){
  shell(f,16,9,4.56,trim);gable(f,0,0,16,9,4.56,2.76,tile,trim);
  for(const x of [-5.8,-2.87,2.87,5.8])opening(f,x,2.39,-4.56,1.34,1.53);
  gate(f,0,-4.56,1.67,2.72);f.box(0,3.16,-5.55,14.5,.21,2.39,steel,-.08);
  for(const x of [-6.56,-2.22,2.22,6.56])f.box(x,1.57,-6.54,.15,3.13,.15,trim);
  for(let i=0;i<3;i++)f.box(0,.08*(i+1),-6.78+i*.32,3.27,.16*(i+1),.40,"stone");
  f.box(0,4,-4.58,1.17,1.02,.09,"white");
  f.box(0,4,-4.64,.22,.78,.06,"red");f.box(0,4,-4.645,.76,.23,.06,"red");
}
function store(f){
  shell(f,12,22,5.06,brick);gable(f,0,0,12,22,5.06,2.81,0x79736a,brick);
  f.box(0,.62,-11.94,13.33,1.24,2.31,"stone");
  for(const x of [-3.43,0,3.43])gate(f,x,-11.10,2.73,2.96,false,1.26);
  f.box(0,4.55,-12.17,13.6,.18,2.83,steel,-.10);
  for(const x of [-5,0,5])f.rod([x,3.30,-11.02],[x,4.49,-13.34],.081,wood);
  for(const s of sides)for(let j=-2;j<=2;j++)opening(f,s*6.04,3.59,j*3.82,1.37,.89,-s*Math.PI/2);
}
export function building(f,{id}){
  ({kasarna:barracks,jizdarna:ridingHall,hangar,garaz:garage,dilna:shop,ostraha:lodge,osetrovna:infirmary,sklad:store})[id](f);
}
function castleGuard(f){
  const blue=0x809fb6,pants=0x405975,gold=0xc3a25a;
  for(const s of sides){
    const x=s*.106;
    f.egg(x,.086,-.043,.168,.145,.29,"rubber");
    f.rod([x,.13,0],[x*.84,.91,.018],.076,pants,.106);
    f.rod([s*.192,1.40,0],[s*.241,1.06,-.015],.078,blue,.060);
    f.egg(s*.244,.99,-.021,.105,.156,.096,"white");
    f.box(x,1.47,0,.105,.033,.108,gold);
  }
  f.hull([[-.136,.18,1.17,.248],[-.07,.228,1.18,.276],[.08,.209,1.18,.272],[.135,.165,1.18,.23]],blue,8);
  f.box(0,1.02,-.009,.381,.060,.263,pants);f.box(0,1.02,-.149,.068,.040,.019,gold);
  f.egg(0,1.59,0,.235,.286,.216,"skin");f.egg(0,1.565,-.107,.054,.075,.060,"skin");
  f.egg(0,1.727,.01,.303,.131,.293,blue);f.egg(0,1.694,-.064,.291,.045,.29,pants);
  for(let j=0;j<5;j++)f.egg(.012,1.12+j*.059,-.144,.019,.019,.015,gold);
  seam(f,[[.123,1.44,-.058],[.192,1.354,-.122],[.200,1.28,-.116],[.158,1.29,-.14],[.108,1.41,-.12]],.013,gold);
}
export function person(f,{id}){
  if(id==="straz")return castleGuard(f);
  const family={pesak:"militia",vysadkar:"militia",zdrav:"medic",pilot:"pilot",technik:"engineer"}[id];
  figure(f,{family,headwear:["vysadkar","technik"].includes(id)?"bare":"standard"});
  if(id==="vysadkar"){
    f.rod([-.20,1.42,.242],[.20,1.42,.242],.082,"canvas");
    for(const x of [-.13,.13])f.rod([x-.014,1.42,.242],[x+.014,1.42,.242],.087,"dark");
    f.egg(-.027,1.699,.005,.322,.123,.279,0x7b3947);
    f.box(.055,1.68,-.129,.046,.045,.017,"metal");
  }else if(id==="technik"){
    seam(f,[[-.131,1.62,.012],[-.113,1.74,.012],[.113,1.74,.012],[.131,1.62,.012]],.021,"rubber");
    for(const s of sides)f.egg(s*.137,1.612,.008,.083,.145,.124,"ochre");
  }else if(id==="pilot"){
    f.egg(0,1.552,-.118,.154,.111,.11,"frame");
    seam(f,[[.03,1.53,-.157],[.092,1.47,-.17],[.112,1.38,-.19],[.087,1.31,-.173]],.022,"rubber");
    for(let i=0;i<5;i++)f.egg(.099+i*.003,1.45-i*.016,-.179,.052,.018,.049,"metal");
  }
  if(["pesak","zdrav","vysadkar"].includes(id))threeTone(f,new Set([0x586049]),14);
}
