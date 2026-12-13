import {CylinderGeometry} from "three";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {gable,opening,gate} from "../tschechien/standort.mjs";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],iron=0x454c4b,steel=0x939a97,white=0xe3e3d9;
function pickup(f,{size:[w,l,h]}){
  const paint=0x3c4546,r=w*.189;
  chassis(f,w,l,r,[-.312,.295]);cab(f,w*.881,-l*.263,l*.134,r*1.64,h*.98,.406,paint,true);
  f.box(0,h*.486,-l*.363,w*.845,h*.25,l*.236,paint,-.075);lamps(f,w,h*.519,-l*.481);
  f.box(0,h*.483,-l*.477,w*.37,h*.147,.046,iron);
  f.box(0,h*.419,l*.305,w*.88,h*.102,l*.338,paint);
  for(const s of sides){const x=s*w*.447;
    f.box(x,h*.566,l*.305,.084,h*.224,l*.335,paint);
    f.box(x,h*.773,-l*.027,.061,h*.258,.062,paint);
    f.box(x,h*.537,l*.068,.054,.037,.138,steel);
    f.box(x,h*.533,-l*.112,.054,.037,.138,steel);
    f.rod([x,h*.342,-l*.18],[x,h*.342,l*.157],.037,iron);}
  f.box(0,h*.560,l*.472,w*.907,h*.241,.084,paint);
}
function ambulance(f,{size:[w,l,h]}){
  const green=0x4b5b4c,body=0x526354,r=w*.223;
  chassis(f,w,l,r,[-.318,.142,.342]);cab(f,w*.871,-l*.259,l*.042,r*1.68,h*.83,.432,green,true);
  f.box(0,h*.485,-l*.352,w*.78,h*.206,l*.244,green,-.105);
  f.box(0,h*.43,-l*.477,w*.63,h*.252,.091,iron);
  for(let i=0;i<5;i++)f.box(0,h*(.391+.042*i),-l*.486,w*(.54-.021*i),.036,.054,green);
  lamps(f,w,h*.402,-l*.483);
  for(const s of sides){
    const x=s*w*.485;panel(f,[[s*w*.290,h*.58,-l*.455],[s*w*.353,h*.66,-l*.24],[x,h*.56,-l*.214],[x,h*.51,-l*.428]],body);
    panel(f,[[x,h*.56,-l*.214],[x,h*.51,-l*.428],[x,h*.425,-l*.428],[x,h*.425,-l*.214]],green);
    f.box(x,h*.478,-l*.379,.047,h*.106,l*.179,iron);
    f.rod([s*w*.389,h*.33,-l*.169],[s*w*.389,h*.33,l*.039],.055,iron);
    for(const zz of [-.124,-.056])f.box(x,h*.61,l*zz,.044,h*.12,.039,green);}
  const d=l*.456,z=l*.256;f.box(0,h*.634,z,w*.925,h*.63,d,body);
  for(const s of sides){const x=s*w*.468;panel(f,[[x,h*.891,z-d*.499],[x,h*.891,z+d*.499],[s*w*.393,h*.998,z+d*.499],[s*w*.393,h*.998,z-d*.499]],body);
    f.rod([x,h*.367,z-d*.478],[x,h*.367,z+d*.478],.048,iron);
    f.egg(x+s*.017,h*.697,l*.241,.038,h*.263,h*.263,white);
    f.box(x+s*.045,h*.697,l*.241,.025,h*.182,h*.061,0xaf3938);
    f.box(x+s*.047,h*.697,l*.241,.025,h*.061,h*.182,0xaf3938);}
  f.box(0,h*.947,z,w*.789,h*.104,d,body);f.box(0,h*.855,-l*.116,w*.664,.077,.175,0x5479a4);
  f.box(0,h*.651,l*.487,.045,h*.55,.055,iron);
}
function tech(f){
  const night=0x303948,orange=0xee782b,reflective=0xc3c6be;
  figure(f,{family:"pilot",headwear:"bare",fieldEquipment:false,suitColour:night});
  const shell=f.parts.length;
  f.hull([[.949,.205,0,.154],[1.06,.228,0,.171],[1.28,.253,0,.178],[1.395,.225,0,.128]],orange,14);
  f.parts[shell].rotateX(-Math.PI/2);
  for(const s of sides){
    const a=[s*.22,1.346,.002],b=[s*.29,1.112,.001],c=s===1?[.217,1.103,-.212]:[-.265,.98,-.110];
    f.rod(a,b,.097,orange,.084);f.rod(b,c,.084,orange,.062);
    const along=t=>b.map((v,i)=>v+(c[i]-v)*t);f.rod(along(.36),along(.53),.080,reflective);
    seam(f,[[s*.231,1.367,.064],[s*.195,1.377,-.067],[s*.158,1.349,-.134]],.018,reflective);}
  seam(f,[[.006,1.39,-.122],[.013,1.27,-.176],[.013,.959,-.158]],.010,night);
  f.box(.098,1.032,-.257,.265,.291,.021,0x344c65,-.56,.06,-.12);
  f.box(.090,1.147,-.317,.104,.023,.013,steel,-.56);
  f.egg(0,1.677,.019,.233,.078,.219,0x705a49);
}
function quarters(f,{size:[w,l,h]}){
  const e=h*.713,base=h*.173,plaster=0xd7d4c6;
  f.box(0,base/2,0,w,base,l,0xb5b8b2);f.box(0,(e+base)/2,0,w,e-base,l,plaster);
  const start=f.parts.length;gable(f,0,0,l,w,e,h-e,0x5b6266,plaster);
  for(const p of f.parts.slice(start))p.rotateY(Math.PI/2);
  for(const s of sides){for(let i=0;i<8;i++){const x=w*(-.414+i*.118);
    for(const y of [.335,.582])opening(f,x,h*y,s*l*.504,1.05,1.43,s===-1?0:Math.PI);
    if(i!==2)f.box(x,h*.099,s*l*.505,.79,.62,.081,0x586269);}
    for(const zz of [-.25,.25])for(const y of [.332,.577,.769])opening(f,s*w*.502,h*y,zz*l,.98,1.34,-s*Math.PI/2);}
}
function workshop(f,{size:[w,l,h]}){
  const e=h*.694;f.box(0,e*.50,0,w,e,l,0x777c79);const start=f.parts.length;gable(f,0,0,l,w,e,h-e,0x525e66,0x808481);
  for(const p of f.parts.slice(start))p.rotateY(Math.PI/2);
  for(let i=0;i<6;i++){const x=w*(-.416+i*.166);
    gate(f,x,-l*.505,w*.148,h*.562,true);
    for(let j=0;j<4;j++)f.box(x+w*.034*(j-1.5),h*.279,-l*.505-.205,w*.032,h*.106,.032,0x414e51);}
  for(let j=0;j<5;j++)f.box(w*(-.332+j*.166),h*.295,-l*.505,.155,h*.588,.140,0x8d8e82);
  const a=Math.atan2(h-e,l*.5);
  for(let i=0;i<55;i++)for(const s of sides)f.box(w*(-.49+i*.01815),e+(h-e)*.515,s*l*.246,.039,.077,Math.hypot(l*.51,h-e),0x6b767c,s*a);
}
function trolley(f,{size:[w,l,h]}){
  const rust=0x8c6850,deck=h*.539,back=l*.464,front=-l*.194;
  for(const s of sides){f.box(s*w*.348,deck-.050,(front+back)/2,.061,.105,back-front,rust);
    for(const q of [-.145,.344]){f.wheel(s*w*.402,h*.188,q*l,h*.18,.076);f.rod([-w*.405,h*.19,q*l],[w*.405,h*.19,q*l],.049,iron);}}
  for(let i=0;i<8;i++)f.box(w*(-.430+i*.123),deck,(front+back)/2,w*.119,.054,back-front, i%2?0x998576:0xa89482);
  for(const s of sides){const x=s*w*.445;
    seam(f,[[x,deck,front+.07],[x,h*.911,front+.07],[s*w*.389,h*.979,front+.07],[0,h*.979,front+.07]],.019,rust);
    f.rod([s*w*.292,h*.238,front],[0,h*.179,-l*.347],.023,rust);}
  f.rod([0,deck,front+.07],[0,h*.979,front+.07],.016,rust);
  f.rod([0,h*.179,-l*.347],[0,h*.16,-l*.495],.024,rust);
}
function lockOffice(f,{size:[w,l,h]}){
  const cream=0xc7ad81,band=0x4e5557;
  f.box(0,h*.32,l*.055,w*.59,h*.64,l*.73,cream);
  f.box(0,h*.717,0,w*.89,h*.195,l*.936,0xb3a17f);
  for(const s of sides){f.box(s*w*.449,h*.778,0,.075,h*.197,l*.922,band);
    f.box(0,h*.778,s*l*.470,w*.895,h*.197,.085,band);
    for(let i=0;i<7;i++)f.box(s*w*.455,h*.778,l*(-.44+i*.145),.072,h*.201,.073,steel);}
  f.box(0,h*.913,0,w*.993,h*.128,l,0xaf9266);f.box(0,h*.989,0,w,.022*h,l,iron);
}
function trailer(f,{size:[w,l,h]}){
  const red=0xae373a,y=h*.073;
  for(const s of sides){f.wheel(s*w*.445,y,l*.133,y,w*.105);
    f.rod([s*w*.345,y*1.27,-l*.233],[0,y,-l*.497],.033,steel);
    for(const z of [-.23,.32]){f.rod([s*w*.31,y*1.43,z*l],[s*w*.49,.055,z*l],.024,steel);f.box(s*w*.49,.031,z*l,.102,.038,.120,iron);}}
  f.box(0,y*1.23,l*.073,w*.87,.141,l*.74,iron);
  f.box(0,y*2.10,l*.116,w*.783,y*1.55,l*.65,red);
  for(const s of sides){f.box(s*w*.398,y*2.1,l*.116,.025,y*1.13,l*.497,red);
    f.box(s*w*.416,y*2.18,l*.109,.025,.039,l*.248,0xcfaa43);}
  for(const [lo,hi,r] of [[.08,.46,.048],[.46,.73,.040],[.73,.932,.031]])f.rod([0,h*lo,-l*.211],[0,h*hi,-l*.211],r,steel);
  for(const s of sides){f.rod([0,h*.917,-l*.211],[s*w*.297,h*.933,-l*.211],.031,iron);
    for(const t of sides){f.box(s*w*.246,h*(.937+t*.030),-l*.211,w*.293,h*.055,.097,iron,0,s*.275);
      f.box(s*w*.247,h*(.937+t*.030),-l*.211-.057,w*.257,h*.044,.027,0xe4e0c6,0,s*.275);}}
}
function mooring(f,{size:[w,l,h]}){
  const r=Math.min(w,l)*.477,body=0xa7aaa4;
  const profile=[[0,.84],[.042,1],[.081,.99],[.115,.79],[.202,.713],[.458,.585],[.72,.620],[.855,.744],[.888,.885],[.921,.88],[.941,.685],[.969,.679],[.982,.906],[1,.903]];
  for(let i=1;i<profile.length;i++){const [a,u]=profile[i-1],[b,v]=profile[i];f.part(new CylinderGeometry(r*v,r*u,h*(b-a),36),i<3?iron:body,0,h*(a+b)/2,0);}
  for(let i=0;i<8;i++){const a=Math.PI*i/4;
    seam(f,[[.797,.107],[.725,.24],[.643,.46],[.657,.72],[.754,.862]].map(([v,y])=>[r*v*Math.sin(a),h*y,r*v*Math.cos(a)]),.025,body);}
}
export const luxService={pav:ambulance,technician:tech,barracks:quarters,workshop,forstverwaltung:pickup,cfl:trolley,"mosel-lock":lockOffice,"mobiler-beleuchtungsmast":trailer,moselkai:mooring};
