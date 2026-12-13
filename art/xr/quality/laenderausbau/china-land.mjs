import {Color,TorusGeometry} from "three";
import {wheeled} from "../usa/land.mjs";
import {chassis,cab,lamps} from "../bundeswehr/land.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {panel,seam,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],green=0x61724e,trim=0x43543e,sand=0x87906b,seal=0x394449,steel=0x707879,blue=0x587f94,white=0xdce0d5,yellow=0xc9a245;
function marking(f,x,y,z,r){
  for(const s of sides){f.box(s*x,y,z,.035,r,r*1.53,0xa7443d);f.box(s*(x+.021),y+r*.16,z-r*.37,.021,r*.29,r*.28,0xe0b94a);}
}
function shade(f,targets,ink){
  const sample=new Color(),c=new Color(ink);
  for(const p of f.parts){const rgb=p.attributes.color;if(!targets.includes(sample.fromBufferAttribute(rgb,0).getHex()))continue;
    for(let i=0;i<rgb.count;i++)rgb.setXYZ(i,c.r,c.g,c.b);}
}
function armour(f,row){
  const {id,size:[w,l,h]}=row,swim=id==="zbd05",deck=swim?1.8:2.1;
  if(swim)running(f,w*.93,l*.77,.06,.40,6);else chassis(f,w,l,.55,[-.34,-.121,.119,.329]);
  panelBody(f,w*.97,-l*.475,l*.47,.74,deck-.09,deck,swim?1.65:1.28,.20,green);
  for(const s of sides){
    const x=s*w*.459;
    for(let i=0;i<6;i++){
      const z=l*(-.332+i*.133);f.box(x,deck-.30,z,.14,.45,l*.129,i%3===1?sand:green);
      if(swim)f.box(s*w*.486,1.22,z,.09,.34,l*.121,trim);}
    f.box(s*w*.184,deck+.09,l*.286,w*.24,.06,1.01,trim);
    for(let j=0;j<9;j++)f.box(s*w*.184,deck+.132,l*.232+j*.105,w*.20,.041,.043,green);
    seam(f,[[s*w*.45,deck-.23,-l*.285],[s*w*.475,deck-.225,.11*l],[s*w*.44,deck-.225,.337*l]],.033,trim);
    for(const z of [-.307,-.242])f.box(s*w*.316,deck+.055,z*l,.18,.12,.18,"glass");}
  if(swim){
    panel(f,[[-w*.436,.72,-l*.487],[w*.436,.72,-l*.487],[w*.414,1.61,-l*.392],[-w*.414,1.61,-l*.392]],sand);
    for(const s of sides){f.box(s*w*.32,1.27,l*.468,w*.25,.54,.15,trim);f.box(s*w*.32,1.27,l*.482,w*.19,.31,.09,seal);}
  }else{f.box(0,1.43,l*.474,w*.56,1.37,.13,trim);f.box(0,1.43,l*.485,w*.52,1.27,.09,green);}
  const z=swim?-.20:.14;panelBody(f,w*.54,z-.91,z+.91,deck,deck+.59,deck+.66,.30,.22,trim);
  f.rod([0,deck+.47,z-.77],[0,deck+.52,z-2.38],.076,steel,.062);
  for(const s of sides){f.rod([s*.38,deck+.61,z+.095],[s*.38,deck+.70,z+.095],.28,green);f.box(s*.37,deck+.81,z-.28,.18,.21,.21,seal);}
}
function bj(f,{size:[w,l]}){
  const paint=0x596244,edge=0x454d38,seat=0x373830,chrome=0x949c92;
  chassis(f,w,l,.363,[-.305,.296]);f.box(0,.61,.17,w*.78,.115,l*.77,edge);
  // On the open museum car, low pressed-steel doors expose both seat rows.
  for(const s of sides){
    const x=s*w*.421;
    const outline=[[-.62,.66],[-.62,1.18],[-.39,1.22],[-.30,1.08],[.23,1.05],[.33,1.15],[.46,1.12],[.55,1.04],[.97,1.04],[1.12,1.17],[1.60,1.15],[1.60,.67]];
    panel(f,outline.map(([z,y])=>[x,y,z]),paint);
    seam(f,outline.slice(1,-1).map(([z,y])=>[x,y,z]),.018,edge);
    for(const z of [-.34,.54]){seam(f,[[x+s*.01,1.01,z],[x+s*.01,.69,z-.025]],.009,edge);f.box(x+s*.024,1.013,z+.39,.026,.027,.107,chrome);}
    f.box(s*.327,.786,-.04,.51,.128,.47,seat);f.box(s*.327,.983,.159,.50,.38,.11,seat,-.13);
    f.box(x,.567,-.01,.25,.055,1.04,edge);f.box(x,1.004,-1.27,.29,.092,.79,paint);
    seam(f,[[x,.77,-1.72],[x,1.02,-1.63],[x,1.045,-1.00],[x,.80,-.73]],.042,paint);
    for(const z of [-1.28,1.09]){
      const arch=[];for(let j=0;j<=10;j++){const a=Math.PI*j/10;arch.push([x,.468+Math.sin(a)*.467,z+Math.cos(a)*.45]);}
      seam(f,arch,.035,edge);
    }
    f.rod([x,1.13,-.445],[s*.894,1.48,-.544],.013,edge);
    f.rod([s*.894,1.48,-.54],[s*.894,1.48,-.51],.068,chrome);
  }
  f.box(0,.964,1.554,w*.83,.382,.092,paint);f.box(0,.798,.953,w*.67,.13,.461,seat);
  f.box(0,1.0,1.181,w*.67,.37,.101,seat,-.11);f.box(0,.991,-.67,w*.78,.41,.35,paint);
  f.slab([[-.49,-1.705],[.49,-1.705],[.61,-1.52],[.68,-.61],[-.68,-.61],[-.61,-1.52]],1.138,.098,paint);
  f.box(0,.989,-1.684,1.39,.391,.10,paint);
  f.box(0,1.175,-1.707,.857,.080,.046,0x30342e);
  for(let i=-7;i<=7;i++)f.box(i*.052,1.176,-1.733,.012,.066,.012,edge);
  // The radiator ribs sit behind the three horizontal grille bars.
  for(const s of sides){
    seam(f,[[s*.488,1.227,-1.695],[s*.57,1.245,-1.465],[s*.662,1.245,-.65]],.017,paint);
    panel(f,[[s*.841,.833,-1.72],[s*.841,1.077,-1.72],[s*.841,1.077,-.95],[s*.841,.936,-.95],[s*.841,1.001,-1.51]],paint);
    f.box(s*.768,.978,-1.721,.074,.048,.049,0xca9b37);
  }
  for(let i=0;i<3;i++){const y=.899+i*.083;f.box(0,y,-1.741,.683,.050,.026,0x30342e);
    for(let j=-5;j<=5;j++)f.box(j*.055,y,-1.757,.012,.043,.009,chrome);
    for(const s of sides)f.rod([s*.341,y,-1.746],[s*.341,y,-1.762],.025,0x30342e);}
  for(const s of sides){const x=s*.552;
    f.rod([x,1.016,-1.72],[x,1.016,-1.76],.143,0x313632);f.rod([x,1.016,-1.756],[x,1.016,-1.771],.126,chrome);
    f.rod([x,1.016,-1.77],[x,1.016,-1.784],.105,ivory);
    f.box(s*.635,.875,-1.747,.075,.045,.039,0xe2ac5e);}
  f.box(0,.643,-1.79,w*.97,.142,.153,0x333636);f.box(0,1.146,-.444,1.31,.238,.162,paint);
  const face=y=>-.50+(y-1.235)*.169;
  for(const s of sides){const x=s*.338;f.box(x,1.491,face(1.491),.635,.471,.028,0x90a8a6,.167);
    parkedWiper(f,x,.52,1.257,y=>face(y)-.018);}
  for(const x of [-.686,0,.686])f.rod([x,1.224,face(1.224)],[x,1.759,face(1.759)],x===0?.018:.031,edge);
  for(const y of [1.230,1.756])f.box(0,y,face(y),1.405,.055,.058,edge);
  f.rod([.335,1.054,-.422],[.335,1.151,-.20],.027,edge);
  f.part(new TorusGeometry(.154,.014,6,20),seat,.335,1.152,-.20,.63);
  f.rod([.17,1.085,1.596],[.17,1.085,1.819],.345,"rubber");f.rod([.17,1.085,1.81],[.17,1.085,1.844],.198,paint);
}
const ivory=0xe5dec6;
function bus(f,row){
  const [w,l,h]=row.size;chassis(f,w,l,.48,[-.289,.247]);const skin=0xdbddd5,band=0x37696d;
  panelBody(f,w*.96,-l*.495,l*.49,.47,2.86,2.89,.135,.10,skin);
  f.box(0,1.95,-l*.493,w*.86,1.36,.078,"glass",-.051);f.box(0,2.69,-l*.493,w*.84,.32,.084,seal,-.04);
  for(const s of sides){
    for(let j=0;j<9;j++){const z=(-.411+j*.102)*l;f.box(s*w*.485,2.04,z,.039,1.13,l*.096,"glass");
      f.box(s*w*.494,1.24,z,.026,.133,l*.103,band);}
    for(const z of [-.28*l,.294*l]){f.box(s*w*.483,.831,z,.076,.109,1.35,band);}
    f.box(s*.79,1.01,-l*.502,.48,.14,.065,ivory);
    f.rod([s*w*.43,2.63,-l*.471],[s*w*.594,2.58,-l*.49],.037,seal);f.box(s*w*.59,2.47,-l*.49,.13,.27,.124,seal);}
  for(const p of [-.419,-.017,.349]){
    const z=p*l,x=w*.499;f.box(x,1.54,z,.058,2.10,1.05,seal);
    for(const s of sides)f.box(x+.039,1.62,z+s*.25,.035,1.87,.435,"glass");}
  for(const z of [-2.25,1.64]){f.box(0,2.985,z,w*.75,.26,3.2,skin);
    for(let i=0;i<8;i++)f.box(0,3.128,z-1.12+i*.31,w*.58,.03,.094,steel);}
  for(const s of sides)parkedWiper(f,s*.49,.66,1.37,()=>-l*.499,false);
}
function crane(f,row){
  const [w,l]=row.size,boomRed=0xbe3235;
  // The nose of the stowed boom projects well beyond the three-axle carrier.
  chassis(f,w,l*.82,.64,[-.24,.06,.227]);panelBody(f,w*.96,-l*.352,l*.462,.75,1.14,1.29,.22,.06,seal);
  cab(f,w*.92,-l*.368,-l*.193,.90,2.55,.42,yellow);lamps(f,w,1.16,-l*.368);
  f.rod([0,1.26,.83],[0,1.60,.83],1.06,seal);
  f.box(0,1.90,1.46,w*.82,.68,3.62,yellow);f.box(.59,2.27,2.72,.83,1.37,1.15,yellow);
  f.box(.59,2.38,2.117,.73,.85,.058,"glass");f.box(1.023,2.42,2.74,.061,.77,.89,"glass");
  for(let j=0;j<3;j++){const end=4.71-j*.34,front=-5.18-j*.21,z=(end+front)/2;
    f.box(-.27,2.71+j*.094,z,.76-j*.083,.74-j*.079,end-front,boomRed,-.026);}
  for(const s of sides){for(const z of [-.84,3.74]){f.box(s*w*.416,1.28,z,.52,.31,.64,0xbfa765);f.rod([s*w*.45,.74,z],[s*w*.45,1.54,z],.099,steel);}}
  f.rod([-.27,2.61,-5.51],[-.26,2.25,-5.51],.045,seal);f.egg(-.26,2.12,-5.51,.24,.30,.22,boomRed);
}
export function land(f,row){
  switch(row.id){
    case "k9":return bus(f,row);
    case "sac600":return crane(f,row);
    case "bj212":return bj(f,row);
    case "mengshi":
      wheeled(f,{...row,id:"humvee"});shade(f,[0x6b7253,0x7c8164,0x9a9271,0x66725a],green);
      for(const s of sides){f.box(s*.799,1.398,-1.43,.31,.15,.18,green);f.egg(s*.791,1.403,-1.53,.18,.104,.06,ivory);}
      marking(f,.936,1.34,.12,.12);return;
    default:return armour(f,row);
  }
}
