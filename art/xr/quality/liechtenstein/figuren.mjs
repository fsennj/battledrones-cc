import {TorusGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

const dark=0x3a454b,navy=0x354857,red=0xbc403d,hi=0xd9d350,silver=0xb7c1bb,orange=0xda8242;
const styles={
  feuerwehr:[0xb59c73,navy,0xe0dec8],atemschutz:[navy,navy,0xd1b967],
  bergretter:[red,dark,0xe7ded1],skiretter:[red,dark,0x484e51],flugretter:[hi,0x324f70,0xe0dbbc],
  samariterin:[0x447e93,navy,0x6b5245],gemeindeschutz:[orange,0x4c5a64,0x5e615e],logistik:[orange,0x495b60,0x50585c]
};
function ring(f,x,y,z,r,t,col,axis="z"){
  f.part(new TorusGeometry(r,t,7,24),col,x,y,z,axis==="y"?Math.PI/2:0,axis==="x"?Math.PI/2:0);
}
function coat(f,colour){
  f.hull([[.906,.193,0,.131],[1.011,.207,0,.145],[1.236,.236,.006,.158],[1.363,.221,.004,.137],[1.413,.134,0,.103]],colour,16);
  f.parts.at(-1).rotateX(-Math.PI/2);
}
function band(f,y,w,depth,col){
  f.hull([[y,w,0,depth],[y+.040,w,0,depth]],col,16);f.parts.at(-1).rotateX(-Math.PI/2);
}
function bag(f,x,y,z,w,h,d,col){
  f.box(x,y,z,w,h,d,col);f.box(x,y+h*.23,z-d*.515,w*.91,h*.28,.037,col);
  f.box(x,y+h*.04,z-d*.56,w*.74,.019,.026,navy);
  seam(f,[[x-w*.22,y+h*.46,z],[x-w*.17,y+h*.70,z],[x+w*.18,y+h*.70,z],[x+w*.22,y+h*.46,z]],.014,dark);
}
function rescuePack(f){
  f.egg(0,1.221,.163,.374,.48,.26,dark);
  for(const s of [-1,1])seam(f,[[s*.153,1.07,-.118],[s*.151,1.27,-.154],[s*.134,1.393,-.062],[s*.139,1.39,.13]],.022,dark);
}
function skis(f){
  for(const s of [-1,1]){
    const x=s*.133;
    f.slab([[x-.058,.74],[x-.064,-.68],[x-.048,-.78],[x,-.83],[x+.052,-.78],[x+.067,-.68],[x+.058,.74]],.005,.032,0x546b73);
    f.box(x,.086,-.827,.118,.037,.239,red,.53);f.box(x,.069,.722,.112,.033,.14,red,-.28);
    f.rod([s*.32,.017,-.37],[s*.293,1.10,-.148],.010,"metal");
    ring(f,s*.319,.102,-.352,.037,.007,dark,"y");
  }
}
export function person(f,{id,variant}){
  const [jacket,pants,cap]=variant==="unterland"?[0xdcdf49,navy,0x6b5245]:styles[id],fire=id==="feuerwehr"||id==="atemschutz",snow=id==="skiretter",air=id==="flugretter",mountain=snow||id==="bergretter"||air;
  // Reuse faces from the catalogue's figure family, then fit civilian clothing.
  figure(f,{family:"militia",headwear:"bare"});
  f.parts=f.parts.filter(p=>p.userData.joint==="head");
  coat(f,jacket);
  for(const s of [-1,1]){
    const x=s*.118,z=s*.033;
    f.egg(x,.091,z-.050,.19,.177,.296,dark);
    f.box(x,.042,z-.047,.18,.048,.26,0x303637);
    f.rod([x,.149,z],[x*1.04,.53,z-.016],.084,pants,.10);
    f.rod([x*1.04,.515,z-.016],[s*.093,.943,z+.01],.101,pants,.124);
    if(fire||air||id==="samariterin")for(const y of [.264,.335])f.rod([x,y,z],[x,y+.030,z],.092,y>.3?silver:hi);
    f.box(s*.166,.735,z+.01,.080,.149,.139,pants);
    const carry=id==="logistik",shoulder=[s*.204,1.348,0],elbow=[s*.274,1.119,-.005];
    const hand=carry?[s*.231,1.05,-.238]:snow?[s*.293,1.085,-.15]:[s*.268,.973,-.092];
    f.rod(shoulder,elbow,.09,jacket,.070);f.egg(s*.222,1.31,-.001,.177,.184,.161,jacket);
    f.rod(elbow,hand,.074,jacket,.051);
    if(fire||air||id==="gemeindeschutz"||variant==="unterland")f.rod([s*.253,1.205,-.002],[s*.265,1.169,-.004],.080,silver);
    f.egg(...hand,.104,.132,.112,fire||mountain||carry?dark:"skin");
  }
  f.rod([0,1.38,0],[0,1.49,0],.073,"skin");
  seam(f,[[0,1.39,-.103],[0,1.24,-.162],[0,1.04,-.151],[0,.94,-.136]],.008,dark);
  for(const s of [-1,1])f.box(s*.118,1.123,-.127,.092,.044,.038,dark,0,s*.42,s*.20);
  if(fire||id==="gemeindeschutz"||id==="logistik"||id==="samariterin"){
    band(f,.987,.211,.149,silver);band(f,1.062,.218,.154,fire?hi:silver);
  }
  if(fire||air||id==="bergretter"){
    f.egg(0,1.685,.012,.319,.225,.302,cap);
    f.egg(0,1.653,-.012,.326,.046,.340,cap);
    if(fire)f.box(0,1.692,-.141,.185,.045,.025,navy);
    if(air)f.egg(0,1.631,-.113,.240,.099,.092,0x506b77);
  }else{
    f.egg(0,1.688,.016,.274,.151,.259,cap);
    if(!snow)f.egg(0,1.67,-.102,.233,.037,.188,cap);
  }
  if(mountain){
    rescuePack(f);
    for(const s of [-1,1]){
      f.box(s*.118,1.265,-.133,.110,.123,.043,dark,0,s*.32);
      seam(f,[[s*.176,.990,-.09],[s*.196,.918,-.06],[s*.134,.837,-.10],[s*.068,.895,-.123]],.017,0x69747a);
    }
    band(f,.953,.203,.145,dark);
    if(snow){skis(f);f.egg(0,1.621,-.111,.255,.095,.089,0x536b76);}
    else if(!air)for(let j=0;j<4;j++)ring(f,-.104,1.236,.292+j*.014,.126,.012,0xc49155);
    else ring(f,0,1.121,-.168,.028,.008,"metal");
  }else if(id==="atemschutz"){
    f.egg(0,1.58,-.107,.253,.230,.124,sealColour);
    f.egg(0,1.61,-.151,.222,.135,.065,"glass");f.egg(0,1.52,-.167,.103,.091,.061,graphite);
    f.rod([0,1.00,.21],[0,1.405,.21],.111,0xc6b66b);f.egg(0,1.403,.21,.223,.166,.215,0xc6b66b);
    f.rod([0,1.185,.21],[0,1.244,.21],.115,dark);
    seam(f,[[0,1.52,-.18],[.143,1.45,-.16],[.172,1.39,-.08],[.147,1.41,.126],[.082,1.389,.204]],.018,dark);
  }else if(id==="feuerwehr"){
    f.rod([.268,.89,-.095],[.268,.994,-.095],.053,metalColour);
    ring(f,.268,.892,-.095,.058,.012,metalColour,"y");
  }else if(id==="samariterin"){
    bag(f,.302,.735,-.096,.221,.267,.180,0xb7433d);
    f.box(.302,.749,-.209,.105,.027,.014,"white");
    f.box(.302,.749,-.209,.027,.105,.014,"white");
  }else if(id==="gemeindeschutz"){
    f.box(-.269,.951,-.159,.177,.25,.028,0x806b54,.28,0,-.12);
    f.box(-.269,.964,-.181,.142,.196,.014,"white",.28,0,-.12);bag(f,.20,.93,.103,.163,.212,.103,navy);
  }else{
    f.box(0,1.002,-.293,.438,.254,.287,0x7e8679);
    for(const s of [-1,1])f.box(0,1.096,-.293+s*.147,.45,.047,.023,0x586259);
  }
}
const graphite=0x526268,sealColour=0x344146,metalColour=0xb0b7b4;
