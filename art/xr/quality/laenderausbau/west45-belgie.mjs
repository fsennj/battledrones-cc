import {lynx,tiltUnimog,leopardOne,staff} from "./west45-belgie-landstudies.mjs";
import {meteor,trainer,seaKingRescue,aircraftLivery} from "./west45-belgie-luchtstudies.mjs";
import {belgianProfile} from "./west45-belgie-profielen.mjs";
import {CylinderGeometry,Color} from "three";
import {quayCapstan,flemishPilot,scheldtBuoy,portablePump} from "./west45-belgie-werkmateriaal.mjs";
import {rescueLions,spencerShell} from "./west45-belgie-redding.mjs";
import {belgianVessel} from "./west45-belgie-kust.mjs";
import {brugesHouse,depot,forklift,apronLight,frontStairs,groundPower,coastTram,waterTender} from "./west45-belgie-verkeer.mjs";
import {gable,opening} from "../tschechien/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {dutchTint} from "./west45-nl-lucht.mjs";
import {c130} from "./west45-dk-dienst.mjs";
const sgn=[-1,1],stone=0xb5aa95,iron=0x495158,white=0xe0ded2,brick=0xa36f56;
function cone(f,x,z,lo,hi,a,b,c,n=24){f.part(new CylinderGeometry(b,a,hi-lo,n),c,x,(lo+hi)/2,z);}
function knokke(f,{size:[w,l,h]}){
 const r=Math.min(w,l)*.39,xx=w*.103;
 cone(f,-w*.048,0,0,h*.282,r*1.15,r*1.15,0xc8ac44,40);cone(f,-w*.048,0,h*.281,h*.306,r*1.19,r*1.19,white,40);
 cone(f,xx,0,h*.302,h*.559,r*.418,r*.381,0x959995);
 cone(f,xx,0,h*.55,h*.588,r*.686,r*.700,iron,32);cone(f,xx,0,h*.584,h*.775,r*.666,r*.678,0x69818d,32);
 cone(f,xx,0,h*.773,h*.801,r*.716,r*.714,iron,32);
 for(let j=0;j<19;j++){const a=j*Math.PI*2/19;f.rod([xx+Math.sin(a)*r*.66,h*.586,Math.cos(a)*r*.66],[xx+Math.sin(a)*r*.68,h*.779,Math.cos(a)*r*.68],.044,0xa2a4a1);}
 for(const v of [.625,.720])cone(f,xx,0,h*v,h*v+.055,r*.681,r*.681,iron,32);
 f.rod([xx,h*.80,0],[xx+.081,h*.999,0],.044,iron);f.box(-w*.11,h*.136,-r*1.13,w*.25,h*.234,.16,0x55646a);
}
function storehouse(f,{id,size:[w,l,h]}){
 const port=id==="antwerpener-hafenschuppen",fire=id==="hilfeleistungszone",plant=id==="halle";
 const paint=port?0x4f819a:fire?0x919b9d:plant?brick:0x827c73,e=h*(fire?.608:plant?.971:.851);
 f.box(0,e*.5,0,w,e,l,paint);if(!plant)gable(f,0,0,w,l,e,h*(fire?.187:.108),fire?0x788488:0x727b7d,paint);
 if(plant){f.box(0,h*.489,-l*.503,w,h*.965,.207,0xaeb4b0);
  for(const side of sgn)for(let j=0;j<11;j++){const z=l*(-.45+j*.09);f.box(side*w*.504,e*.499,z,.22,e,l*.014,0x9b684f);
    for(let k=0;k<3;k++)opening(f,side*w*.51,e*(.19+k*.31),z+l*.045,l*.056,e*.231,-side*Math.PI/2);}return;}
 for(const side of sgn){for(let j=0;j<7;j++){const z=l*(-.409+j*.136);
  f.box(side*w*.503,e*.317,z,.14,e*(fire?.574:.422),l*.079,fire?0x964d43:0x475059);
  for(let k=0;k<5;k++)f.box(side*w*.512,e*(.147+k*.079),z,.036,.037,l*.073,fire?0x794b45:0x626c70);}
  if(port)f.box(side*w*.522,e*.617,0,w*.091,.105,l*.968,0x687a7e);}
 if(fire){f.box(w*.301,h*.782,l*.253,w*.118,h*.395,l*.105,0x716d62);f.rod([w*.301,h*.975,l*.253],[w*.301,h*1.027,l*.253],.044,iron);}
}
function belfry(f,{size:[w,l,h]}){
 const side=Math.min(w,l);
 for(const [a,b,factor] of [[0,.364,.98],[.364,.589,.92],[.589,.711,.82],[.711,.773,.73]]){f.box(0,h*(a+b)/2,0,w*factor,h*(b-a),l*factor,stone);
 f.box(0,h*b,0,w*(factor+.043),.33,l*(factor+.043),0x9c947e);}
 for(const sx of sgn)for(const sz of sgn){const x=sx*w*.407,z=sz*l*.407;cone(f,x,z,h*.34,h*.71,side*.079,side*.071,stone,8);cone(f,x,z,h*.708,h*.771,side*.081,.037,0x797a6f,8);}
 cone(f,0,0,h*.773,h*.842,side*.389,side*.268,0x646a65,8);cone(f,0,0,h*.842,h*.915,side*.197,side*.145,stone,8);cone(f,0,0,h*.915,h,side*.177,.044,0x6a7067,8);
 for(const s of sgn){const z=s*l*.466;f.rod([0,h*.482,z],[0,h*.482,z+s*.135],side*.181,0x4c514e);
 f.rod([0,h*.482,z+s*.138],[0,h*.482,z+s*.203],side*.149,0xb29452);
 f.rod([0,h*.482,z+s*.23],[-side*.051,h*.525,z+s*.23],.095,iron);
 for(const x of [-.246,0,.246]){opening(f,w*x,h*.247,s*l*.498,w*.137,h*.116,s<0?0:Math.PI,true);
 opening(f,w*x,h*.658,s*l*.412,w*.114,h*.091,s<0?0:Math.PI,true);}}
}
const models={"westland-sea-king-mk-48":seaKingRescue,"iveco-lmv-lynx":lynx,"leopard-1be":leopardOne,"unimog-1-9-t":tiltUnimog,"gloster-meteor-f-8":meteor,"siai-marchetti-sf-260":trainer,palastwache:staff,"sea-king-flugbesatzung":staff,deck:staff,kaispill:quayCapstan,schelde:scheldtBuoy,boot:rescueLions,"hafenlotse-von-der-schelde":flemishPilot,"tragkraftspritze-der-feuerwehr":portablePump,"korbtrage-der-seenotrettung":spencerShell,"tankloschfahrzeug-der-hilfeleistungszone":waterTender,station:knokke,"antwerpener-hafenschuppen":storehouse,"kusttram-depot":depot,"flamisches-treppengiebelhaus":brugesHouse,hafenstapler:forklift,kusttram:coastTram,wagen:groundPower,"rollbarer-vorfeldstrahler":apronLight,"rv-belgica":belgianVessel,"o-129-amandine":belgianVessel,hilfeleistungszone:storehouse,halle:storehouse,"flamischer-belfried":belfry};
export function belgianDrawing(f,row){if(row.id==="c-130h"){c130(f,row,"BE");return true;}if(!models[row.id])return false;models[row.id](f,row);return true;}
export function belgianFinish(f,{id,size:[w,l,h]}){
 if(["f930-leopold-i","pollux","piranha"].includes(id))belgianProfile(f,{id,size:[w,l,h]});
 if(id==="rolltreppe-fur-das-vorfeld")frontStairs(f);
 if(id==="crew"){
   const chartreuse=new Color(0xc2ca43),blackCuff=0x354044;
   for(const part of f.parts){
     if(!["armL","armR","torso"].includes(part.userData.joint))continue;
     const attr=part.attributes.color,colour=new Color().fromBufferAttribute(attr,0),hex=colour.getHex();
     if([0x55604c,0x586049,0x424844,0x49514a,0x697250,0x626d55,0x777a5e].includes(hex)){
       for(let j=0;j<attr.count;j++)attr.setXYZ(j,chartreuse.r,chartreuse.g,chartreuse.b);}
   }
   f.hull([[.949,.182,0,.139],[1.045,.214,0,.165],[1.25,.24,0,.18],[1.366,.217,0,.14]],0xc2ca43,16);
   f.parts.at(-1).rotateX(-Math.PI/2);
   for(const s of sgn){f.rod([s*.21,1.325,0],[s*.269,1.099,-.018],.097,0xc2ca43,.082);f.rod([s*.269,1.099,-.018],[s*.274,.978,-.05],.081,0xc2ca43,.070);
     f.rod([s*.265,1.159,-.014],[s*.27,1.124,-.017],.087,0xc4c6bd);f.rod([s*.274,1.004,-.041],[s*.275,.969,-.052],.074,blackCuff);}
   f.box(0,1.054,-.177,.395,.04,.046,0xc2c4bc);
 }
 if(id==="minerva-tt"||id==="unimog-1-9-t"){const jeep=id==="minerva-tt",front=l*(jeep?-.153:-.073),rear=l*.438,b=w*(jeep?.465:.440),low=h*(jeep?.571:.502),top=h*.931;
 const shape=z=>[[-b,low,z],[-b,top-h*.118,z],[-b*.65,top,z],[b*.63,top,z],[b,top-h*.118,z],[b,low,z]];
 const a=shape(front),c=shape(rear);panel(f,c,0x6a6f5d);for(let j=0;j<5;j++)if(!jeep||j!==0&&j!==4)panel(f,[a[j],c[j],c[j+1],a[j+1]],0x757966);
 if(jeep)for(const s of sgn)f.box(s*b,h*.710,l*.234,.079,h*.319,l*.412,0x747967);
 else{f.box(0,h*.465,-l*.464,w*.589,h*.155,.105,0x454d4e);for(let j=0;j<5;j++)f.box(0,h*(.419+j*.024),-l*.476,w*.57,.026,.043,0x828575);}}
 if(id==="feuerwehr")dutchTint(f,{[0xd1b967]:0xc54840,[0x354857]:0x395f7c,[0xd9d350]:0xd6d752});
 if(id==="sanitatsdienst")dutchTint(f,{[0x447e93]:0xbdce45,[0x354857]:0x435e68});
 if(id==="stampe-sv-4")dutchTint(f,{[0xccbd83]:0xc4774e});
 if(id==="siai-marchetti-sf-260"){for(const s of sgn)f.egg(s*w*.472,h*.401,l*.016,w*.056,h*.111,l*.243,0xbd4a41);}
 if(["falcon","nh90"].includes(id))aircraftLivery(f,{id,size:[w,l,h]});
 if(id==="f930-leopold-i"||id==="pollux"){const z=-l*.102;
 for(const s of sgn){f.rod([s*w*.142,h*.406,z-l*.021],[s*w*.056,h*.897,z+.329],w*.012,iron);f.rod([s*w*.15,h*.412,z+l*.055],[s*w*.055,h*.897,z+.379],w*.011,iron);
 for(let k=0;k<4;k++)f.rod([s*w*.128*(1-k*.12),h*(.515+k*.086),z],[s*w*.098*(1-k*.12),h*(.578+k*.087),z+l*.042],.062,iron);}
 f.box(0,h*.86,z+.32,w*.199,h*.047,.265,0x707e83);f.egg(w*.138,h*.723,z+l*.037,w*.091,h*.062,w*.091,white);
 }
}
