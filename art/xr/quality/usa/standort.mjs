import {Shape,ExtrudeGeometry,TorusGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],ivory=0xd2cbb8,trim=0xe1dcc8,slate=0x575e5d,wood=0x8a8066;
function profile(f,points,x,z,depth,ink){
  const shape=new Shape();points.forEach(([xx,y],i)=>i?shape.lineTo(xx,y):shape.moveTo(xx,y));shape.closePath();
  f.part(new ExtrudeGeometry(shape,{depth,bevelEnabled:false}),ink,x,0,z-depth/2);
}
function window(f,x,y,z,w,h,side=false){
  const start=f.parts.length;
  f.box(0,0,0,w+.12,h+.15,.105,trim);f.box(0,0,-.065,w,h,.039,"glass");
  f.box(0,0,-.095,.054,h,.035,ivory);f.box(0,.01,-.094,w,.055,.033,ivory);
  f.box(0,-h/2-.025,-.055,w+.18,.09,.19,wood);
  const angle=side?(x<0?Math.PI/2:-Math.PI/2):z>0?Math.PI:0;
  for(const g of f.parts.slice(start))g.rotateY(angle).translate(x,y,z);
}
function door(f,x,y,z,w,h){
  const s=Math.sign(z);f.box(x,y,z,w+.19,h+.13,.12,ivory);
  f.box(x,y,z+s*.081,w,h,.062,0x717967);f.box(x,y+h*.185,z+s*.123,w*.57,h*.31,.037,"glass");
  f.box(x+w*.35,y-.07,z+s*.13,.087,.05,.056,"metal");
}
function gable(f,x,z,w,d,y,rise,ink){
  profile(f,[[-w/2,y],[0,y+rise],[w/2,y]],x,z,d,ivory);
  const a=Math.atan2(rise,w/2);
  for(const s of sides)f.box(x+s*w/4,y+rise/2,z,Math.hypot(w/2,rise)+.26,.155,d+.43,ink,0,0,-s*a);
}
function barracks(f){
  const w=10.6,d=23.2;
  f.box(0,.225,0,w+.06,.45,d+.06,"stone");f.box(0,3.18,0,w,5.91,d,ivory);
  for(const s of sides){
    for(let j=0;j<21;j++){
      const y=.51+j*.269;
      f.box(s*w*.502,y,0,.047,.046,d,0xb7b09d);
      f.box(0,y,s*d*.501,w,.044,.044,0xb7b09d);
    }
    for(let j=0;j<8;j++)for(const y of [1.93,4.75])window(f,s*w*.505,y,-9.8+j*2.80,1.14,1.39,true);
    for(const x of [-3.58,3.58])for(const y of [1.91,4.74])window(f,x,y,s*d*.504,1.10,1.34);
    door(f,.06,1.42,s*d*.506,.98,2.13);
  }
  gable(f,0,0,w+.09,d+.15,6.18,1.85,slate);
  f.box(4.82,5.17,3.14,.69,6.17,.79,0xa1735b);f.box(4.82,8.23,3.14,.86,.18,.96,0x9b7763);
  const z=-d/2-1.08;
  door(f,.03,4.39,-d*.507,1.03,2.13);f.box(.09,3.24,z,2.14,.18,1.83,wood);
  for(const xx of [-.86,.99])f.box(xx,1.64,z-.75,.12,3.23,.13,wood);
  for(let j=0;j<16;j++){
    const x=-4.99+j*.267,y=.21+j*.193;
    f.box(x,y,z,.30,.14,1.12,wood);
    if(j%3===0)for(const s of sides)f.box(x,y+.46,z+s*.52,.064,.94,.065,trim);
  }
  for(const s of sides)f.rod([-4.98,1.12,z+s*.52],[-.87,4.13,z+s*.52],.048,trim);
  const inner=-w/2,outer=inner-1.7;
  f.box((inner+outer)/2,3.23,0,1.7,.18,d,wood);
  f.box((inner+outer)/2,6.05,0,1.99,.15,d+.45,slate,0,0,.10);
  for(let j=0;j<=8;j++){
    const zz=d*(j/8-.5);
    f.box(outer+.08,3.04,zz,.14,6.08,.14,trim);
    if(j<8)for(let i=1;i<7;i++)f.box(outer+.08,3.77,zz+d*i/56,.045,.86,.045,trim);
  }
  for(const y of [3.43,4.22])f.box(outer+.08,y,0,.095,.11,d,trim);
}
function quonset(f){
  const r=3.03,base=.19,d=14.23;
  const curve=Array.from({length:29},(_,i)=>{const a=i*Math.PI/28;return [r*Math.cos(a),base+r*Math.sin(a)];});
  profile(f,[[r,0],...curve,[-r,0]],0,0,d,0x849189);
  // Each corrugation is one continuous half-ring along the roof profile.
  for(let j=0;j<68;j++){
    const structural=j%12===0;
    const rib=new TorusGeometry(r,structural?.043:.022,6,curve.length-1,Math.PI);
    f.part(rib,structural?slate:0x9aa399,0,base,(j+.5)*d/68-d/2);
  }
  for(const s of sides){
    const z=s*(d/2+.015);
    profile(f,[[r,0],...curve,[-r,0]],0,z,.101,0xa1a18a);
    for(let i=-12;i<=12;i++){
      const x=i*.23,h=Math.sqrt(r*r-x*x)+base;
      f.box(x,h/2,z+s*.056,.024,h,.025,wood);
    }
    window(f,-1.69,1.42,z+s*.076,.73,.84);window(f,1.69,1.42,z+s*.076,.73,.84);door(f,0,1.02,z+s*.082,.98,2.04);
    f.box(0,.087,z+s*.18,1.39,.174,.47,"stone");
  }
  f.rod([1.77,2.61,3.09],[1.77,3.46,3.09],.099,"metal");f.rod([1.77,3.46,3.09],[1.77,3.56,3.09],.147,slate,.045);
}
function loft(f){
  f.box(-1.83,1.90,0,8.94,3.80,9.86,0xb6af9c);gable(f,-1.83,0,9.04,9.93,3.82,1.61,slate);
  const x=4.02,z=1.41,w=4.69,d=5.79;
  f.box(x,7.17,z,w,14.34,d,0xb2afa2);f.box(x,.24,z,w+.29,.48,d+.28,"stone");
  for(const s of sides){
    f.box(x+s*w*.48,7.19,z-d*.485,.14,14.31,.17,ivory);
    f.box(x+s*w*.48,7.19,z+d*.48,.14,14.31,.17,ivory);
    const front=z+s*(d/2+.006);
    f.box(x,12.51,front,2.94,2.04,.13,"frame");
    for(let j=0;j<9;j++)f.box(x,11.68+j*.213,front+s*.095,2.83,.112,.19,slate,s*.22);
    const side=x+s*(w/2+.019);
    f.box(side,12.51,z,.13,2.04,3.09,"frame");
    for(let j=0;j<9;j++)f.box(side+s*.09,11.68+j*.213,z,.17,.114,2.94,slate);
    for(const wx of [-4.94,-3.10,.53])window(f,wx,2.13,s*4.96,1.13,1.21);
  }
  for(const y of [4.72,7.41,10.06])window(f,x,y,z-d*.504,.71,.94);
  door(f,-1.29,1.14,-4.98,1.37,2.23);gable(f,x,z,w+.23,d+.19,14.34,.99,slate);
}
export function site(f,row){({barracks,quonset,loft})[row.id](f);}
const gold=0xbca36e,navy=0x283448,blue=0x45577a;
function dressMarine(f){
  figure(f,{family:"militia",headwear:"bare"});f.parts=f.parts.filter(p=>p.userData.joint==="head");
  for(const s of sides){
    const x=s*.106;
    f.egg(x,.082,-.044,.173,.164,.294,"rubber");f.rod([x,.129,0],[x,.56,.006],.079,blue,.096);f.rod([x,.54,.006],[s*.083,.95,0],.098,blue,.110);
    seam(f,[[s*.185,.135,0],[s*.202,.55,.006],[s*.194,.89,0]],.012,0x9c4143);
    f.rod([s*.201,1.34,.007],[s*.239,1.12,0],.081,navy,.069);f.rod([s*.239,1.12,0],[s*.249,.945,-.032],.070,navy,.055);
    f.egg(s*.249,.92,-.030,.094,.134,.097,"white");
    f.box(s*.182,1.381,0,.096,.034,.138,0xa34a49);
  }
  f.hull([[.91,.213,0,.144],[1.043,.180,0,.137],[1.31,.231,0,.15],[1.405,.131,0,.10]],navy,12);
  f.parts.at(-1).rotateX(-Math.PI/2);
  f.rod([0,1.382,0],[0,1.441,0],.110,0xa34243);f.rod([0,1.388,0],[0,1.433,0],.114,navy);
  f.box(0,1.02,0,.393,.065,.294,"white");f.box(0,1.02,-.157,.058,.044,.029,gold);
  for(let i=0;i<6;i++)f.egg(0,1.071+i*.052,-.145,.023,.023,.022,gold);
  f.rod([0,1.653,0],[0,1.71,0],.139,navy);f.rod([0,1.708,0],[0,1.77,.011],.144,"white",.166);
  f.egg(0,1.676,-.102,.268,.039,.203,"rubber");f.egg(0,1.709,-.143,.044,.046,.017,gold);
}
function campaignHat(f){
  f.egg(0,1.682,0,.405,.035,.413,0x87795c);
  f.rod([0,1.68,0],[0,1.753,.006],.134,0x8a7b60,.123);
  for(const s of sides)for(const t of sides)f.egg(s*.041,1.748,t*.050,.143,.113,.144,0x8a7b60);
  f.rod([0,1.690,0],[0,1.716,0],.136,0x554837);
  seam(f,[[-.092,1.716,-.092],[0,1.701,-.140],[.092,1.716,-.092]],.009,gold);
}
function deckCrew(f){
  figure(f,{family:"pilot",headwear:"bare"});
  const yellow=0xc3a44e;
  f.hull([[1.019,.195,0,.151],[1.304,.245,0,.167],[1.391,.171,0,.139]],yellow,12);f.parts.at(-1).rotateX(-Math.PI/2);
  for(const s of sides){
    f.rod([s*.22,1.343,.006],[s*.294,1.107,0],.086,yellow,.075);
    f.rod([s*.288,1.116,0],[s*.246,1.04,-.114],.073,yellow,.059);
    f.rod([s*.120,1.58,.002],[s*.166,1.58,.002],.074,0x4d5750);
  }
  f.egg(0,1.687,0,.273,.194,.289,yellow);f.box(0,1.592,-.117,.225,.077,.059,"frame");
  f.box(0,1.217,-.163,.369,.040,.034,0xcec9aa);f.box(0,1.077,-.15,.351,.052,.033,slate);
}
export function person(f,{id}){
  if(id==="marine")return dressMarine(f);
  if(id==="crew")return deckCrew(f);
  figure(f,{family:id==="pilot"?"pilot":id==="medic"?"medic":"militia",headwear:id==="drill"?"bare":"standard",fieldEquipment:id!=="drill"});
  if(id==="drill"){
    campaignHat(f);
    for(const s of sides)f.box(s*.104,1.254,-.148,.12,.092,.029,0x747963,0,0,s*.11);
  }
  if(id==="pilot"){
    f.egg(0,1.55,-.13,.156,.138,.101,"frame");
    seam(f,[[.043,1.539,-.171],[.065,1.449,-.201],[.104,1.391,-.188],[.143,1.33,-.163]],.023,"rubber");
  }else{
    for(const s of sides)f.box(s*.099,1.30,-.146,.113,.029,.025,0x95896b);
    for(let i=0;i<5;i++)f.box(.322,1.319-i*.009,-.004,.014,.008,.082,i%2?0x9a9678:0x75694f);
    f.box(.332,1.310,-.025,.009,.026,.037,0x50574a);
  }
}
