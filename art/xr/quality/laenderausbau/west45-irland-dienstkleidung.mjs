import {CylinderGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1], night=0x2c353a, silver=0xc3c7b5, lemon=0xd7dc48;
function base(f,colour){figure(f,{family:"pilot",headwear:"bare",suitColour:colour,fieldEquipment:false});}
function hair(f){f.egg(0,1.683,.015,.248,.12,.236,0x55473b);}
function straps(f,colour,r=.027){
  for(const s of sides)seam(f,[[s*.120,1.045,-.146],[s*.150,1.28,-.144],[s*.135,1.393,-.079],[s*.135,1.388,.080],[s*.127,1.08,.151]],r,colour);
}
function piper(f){
  base(f,0x34493f);
  f.parts=f.parts.filter(g=>!["armL","armR"].includes(g.userData.joint));
  for(const s of sides){const shoulder=[s*.219,1.35,.006],elbow=[s*.292,1.139,-.047],hand=[s*.046,s<0?1.123:1.017,-.211];
    f.rod(shoulder,elbow,.088,0x34493f,.075);f.rod(elbow,hand,.073,0x34493f,.054);f.egg(...hand,.088,.092,.101,"skin");}
  const cloth=0xb7642e;
  f.part(new CylinderGeometry(.210,.285,.365,20),cloth,0,.797,.002);
  for(let i=0;i<24;i++){const a=Math.PI*i/12;
    f.rod([.215*Math.sin(a),.965,.215*Math.cos(a)],[.281*Math.sin(a),.62,.281*Math.cos(a)],.009,i%3===0?0x98532a:0xc57737);}
  for(const s of sides){f.rod([s*.12,.17,s*.04],[s*.116,.575,s*.04],.092,0x696e55);f.rod([s*.116,.487,s*.04],[s*.116,.550,s*.04],.097,0x828970);}
  f.box(.139,1.15,.13,.21,.49,.065,cloth);f.box(.158,.648,.169,.202,.64,.056,cloth);
  for(const x of [.089,.119,.159,.2])f.box(x,.646,.20,.012,.629,.012,0xc67538);
  f.egg(0,1.698,.016,.271,.147,.273,night);f.egg(0,1.659,-.070,.246,.046,.185,night);
  f.egg(-.094,1.701,-.082,.043,.042,.020,0xb59b69);
  f.egg(-.20,1.172,-.112,.224,.263,.213,night);
  for(let i=0;i<3;i++){
    const a=[-.194+i*.044,1.26,-.083],b=[-.326+i*.079,1.685+i*.098,.079+i*.029];f.rod(a,b,.020,night);
    for(const t of [.24,.60,.89]){const p=a.map((v,j)=>v+(b[j]-v)*t);f.egg(...p,.045,.057,.045,silver);}f.egg(...b,.073,.045,.073,night);}
  f.rod([-.188,1.21,-.169],[-.078,.882,-.238],.018,night);f.rod([-.17,1.279,-.121],[-.039,1.529,-.148],.014,night);
}
function coast(f){
  base(f,0x394859);hair(f);straps(f,night,.051);
  for(const s of sides){f.egg(s*.13,1.253,-.137,.131,.373,.129,0xbe3e49);f.egg(s*.122,1.388,.02,.136,.115,.233,0xc13c48);
    f.box(s*.13,1.321,-.201,.077,.085,.015,silver);
    f.egg(s*.123,.11,s*.041-.047,.206,.216,.30,0xdfb329);}
  f.egg(0,1.301,.143,.311,.25,.106,0xa23741);
  f.egg(-.264,.896,-.103,.243,.175,.238,0xe4be2e);f.egg(-.261,.881,-.204,.175,.099,.078,night);
}
function flight(f){
  base(f,0x626f5e);hair(f);
  seam(f,[[.017,1.386,-.112],[.013,1.25,-.168],[.012,1.017,-.156]],.008,0x454f44);
  for(const s of sides){f.box(s*.118,1.279,-.157,.115,.090,.016,0x697664);f.box(s*.119,1.302,-.169,.106,.013,.012,0x4b574e);}
  f.box(-.117,1.336,-.13,.095,.033,.019,0x46514d);f.egg(.251,1.319,0,.024,.080,.077,0x638497);
}
function fire(f){
  base(f,0x9c845c);straps(f,night);
  f.egg(0,1.692,.015,.304,.22,.302,0xe4bd30);f.egg(0,1.655,-.019,.324,.045,.351,0xd1ac27);
  f.egg(0,1.588,-.111,.217,.197,.123,night);f.egg(0,1.609,-.167,.171,.100,.053,0x677980);
  f.rod([0,1.555,-.164],[0,1.543,-.218],.045,night);
  seam(f,[[0,1.539,-.217],[.103,1.465,-.178],[.167,1.376,-.113]],.017,night);
  f.rod([0,.959,.223],[0,1.358,.223],.090,0xa4aaa3);f.egg(0,1.356,.223,.180,.122,.180,0xa4aaa3);
  for(const h of [1.04,1.31])f.rod([0,h,.224],[0,h+.031,.224],.094,night);
  for(const s of sides){for(const h of [.289,.346])f.rod([s*.117,h,s*.037],[s*.117,h+.026,s*.037],.097,lemon);
    f.rod([s*.273,1.142,0],[s*.28,1.181,0],.084,lemon);}
  for(const x of [-.108,.108])f.box(x,1.087,-.155,.180,.042,.036,lemon);
}
function apron(f){
  base(f,0x272d32);hair(f);
  for(const s of sides){
    f.egg(s*.116,1.201,-.124,.195,.351,.109,0xd4df52);
    seam(f,[[s*.18,1.39,.082],[s*.15,1.384,-.07],[s*.087,1.21,-.176],[s*.085,1.05,-.161]],.024,silver);
    f.egg(s*.131,1.611,-.007,.087,.128,.103,0x91a18a);}
  f.hull([[1.017,.224,0,.174],[1.25,.256,.001,.185],[1.35,.254,.004,.173],[1.395,.168,.001,.134]],0xc9d347,12);f.parts.at(-1).rotateX(-Math.PI/2);
  for(const s of sides){
    seam(f,[[s*.174,1.389,.072],[s*.14,1.358,-.100],[s*.06,1.224,-.175],[s*.036,1.049,-.164]],.020,silver);
    seam(f,[[s*.202,1.144,.078],[s*.215,1.144,-.082],[s*.153,1.144,-.136],[s*.044,1.144,-.163]],.020,silver);
    f.egg(s*.132,1.605,0,.091,.153,.115,0x9ba291);}
  f.box(0,1.345,-.135,.069,.089,.023,night,0,0,.34);
  seam(f,[[-.145,1.642,0],[-.109,1.71,.008],[0,1.739,.013],[.108,1.71,.008],[.14,1.642,.007]],.014,night);
  f.box(0,1.60,-.113,.212,.042,.021,night);f.rod([-.126,1.578,-.008],[-.043,1.52,-.148],.009,night);
}
export const irishUniforms={militarkapelle:piper,"irish-coast-guard":coast,"air-corps":flight,"county-fire-service-fireman":fire,crew:apron};
