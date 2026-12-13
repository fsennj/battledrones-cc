import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],blue=0x263d62,slate=0x515f66,limestone=0xd2c5a7;
function sleeve(f,x,y,z){
  [blue,"white","red"].forEach((c,i)=>f.box(x,y,z+(i-1)*.024,.023,.052,.026,c));
}
function legionnaire(f){
  // Use the same head and hand scale as the field figures; the ceremonial uniform has a tailored cut.
  figure(f,{family:"militia",headwear:"bare"});
  f.parts=f.parts.filter(part=>part.userData.joint==="head");f.joint="torso";
  const khaki=0xada58b;
  for(const s of sides){
    f.egg(s*.101,.092,-.039,.170,.179,.283,"rubber");
    f.rod([s*.102,.16,0],[s*.097,.58,0],.080,khaki,.091);
    f.rod([s*.097,.55,0],[s*.088,.97,.012],.091,khaki,.111);
    f.rod([s*.205,1.346,0],[s*.242,1.105,0],.078,khaki,.065);
    f.rod([s*.242,1.105,0],[s*.244,.979,-.020],.061,khaki,.047);
    f.egg(s*.244,.953,-.02,.088,.122,.089,"white");
  }
  f.hull([[.95,.183,0,.127],[1.07,.187,0,.13],[1.34,.225,0,.138],[1.41,.146,0,.102]],khaki,12);
  f.parts.at(-1).rotateX(-Math.PI/2);
  f.box(0,1.006,0,.393,.123,.282,blue);f.box(0,1.051,0,.401,.044,.29,"white");
  f.box(0,1.052,-.151,.067,.041,.014,"ochre");
  for(const s of sides){
    f.box(s*.208,1.367,0,.114,.068,.164,"red");f.box(s*.205,1.399,0,.115,.033,.166,0x446144);
    for(let i=0;i<5;i++)f.rod([s*.245,1.375,-.053+i*.027],[s*.254,1.317,-.053+i*.027],.009,"red");
    f.box(s*.093,1.228,-.134,.103,.091,.024,khaki);
  }
  for(const y of [1.14,1.23,1.33])f.egg(0,y,-.14,.021,.021,.014,"ochre");
  f.joint="head";
  f.egg(0,1.655,-.072,.272,.045,.248,"frame");
  f.rod([0,1.661,0],[0,1.813,.006],.135,0xece8d8,.131);
  f.rod([0,1.663,0],[0,1.685,0],.138,0xc9bf98);f.box(0,1.707,-.128,.035,.048,.014,0xb6a173);
}
export function person(f,{id}){
  if(id==="legion"){legionnaire(f);return;}
  if(id==="medical"){
    const cloth=0x586049;
    figure(f,{family:"militia",headwear:"bare",suitColour:cloth,fieldEquipment:false});
    f.parts=f.parts.filter(g=>!["armL","armR"].includes(g.userData.joint));
    f.joint="head";
    f.egg(0,1.674,.004,.269,.187,.269,0x796348);
    f.rod([0,1.639,0],[0,1.672,0],.136,0x68543e);
    panel(f,[[-.102,1.586,-.096],[0,1.596,-.150],[.102,1.586,-.096],[.077,1.500,-.098],[0,1.477,-.108],[-.077,1.501,-.098]],0xced9d4);
    for(const s of sides){
      f.rod([s*.103,1.558,-.094],[s*.119,1.588,.007],.004,0xdcded8);
      f.joint=s<0?"armL":"armR";
      const elbow=[s*.267,1.101,-.047],hand=[s*.164,1.047,-.232];
      f.rod([s*.214,1.345,0],elbow,.088,cloth,.070);
      f.rod(elbow,hand,.070,cloth,.045);
      f.egg(...hand,.094,.124,.102,0x879eb5);
    }
    f.joint="torso";f.rod([0,1.06,-.149],[0,1.367,-.142],.008,0x465047);
    return;
  }
  const role={fantassin:"militia",alpin:"alpine",parachute:"militia",medical:"medic",pilote:"pilot"}[id];
  const beret=id==="alpin"||id==="parachute";
  figure(f,{family:role,headwear:beret?"bare":"standard"});
  sleeve(f,.300,1.297,.003);
  if(id==="fantassin"){
    f.joint="head";
    f.rod([0,1.646,-.005],[0,1.685,-.005],.150,0x5b5a4c);
    const colours=[0x69705a,0x79755c,0x575c4e,0x766655];
    // Small fabric tufts break up the otherwise smooth helmet rim in the 2023 portrait.
    for(let i=0;i<17;i++){
      const a=i*2*Math.PI/17,u=Math.sin(a),v=Math.cos(a),bottom=1.618+(i%4)*.011;
      panel(f,[[.123*u-.020*v,1.738,.123*v+.020*u],[.130*u+.018*v,1.716,.130*v-.018*u],
        [.159*u+.016*v,bottom+.009,.159*v-.016*u],[.157*u-.014*v,bottom-.009,.157*v+.014*u]],colours[i%4]);
    }
    for(const s of sides)seam(f,[[s*.133,1.63,0],[s*.094,1.50,-.047],[s*.033,1.46,-.071]],.010,0x79725e);
    f.joint="torso";
    for(const s of sides){
      f.box(s*.106,1.14,-.176,.177,.153,.062,0x8b795e);
      f.box(s*.106,1.195,-.212,.178,.041,.019,0x9a8566);
    }
  }
  if(beret){
    const large=id==="alpin",ink=large?0x27303d:0x883a3d;
    f.rod([0,1.653,0],[0,1.683,0],.135,"dark");
    f.egg(0,0,0,large?.394:.321,large?.106:.121,large?.323:.287,ink);
    f.parts.at(-1).rotateZ(large?.22:.16).translate(large?-.035:-.017,1.709,0);
    f.egg(.095,1.713,-.102,.045,.053,.023,"ochre");
  }
  if(id==="pilote"){
    f.egg(0,1.563,-.135,.144,.121,.086,"dark");
    seam(f,[[.033,1.544,-.169],[.082,1.46,-.195],[.125,1.391,-.183],[.16,1.34,-.15]],.022,"metal");
    for(const s of sides)f.box(s*.11,1.285,-.149,.085,.239,.060,0x707961,0,0,-s*.18);
  }
}
function glazed(f,x,y,z,w,h,s,colour="cream"){
  f.box(x,y,z,w+.18,h+.19,.15,colour);f.box(x,y,z+s*.092,w,h,.054,"glass");
  f.box(x,y,z+s*.135,.063,h,.034,colour);f.box(x,y+h*.12,z+s*.135,w,.061,.034,colour);
  f.box(x,y-h*.53,z+s*.086,w+.24,.12,.27,"stone");
}
function hip(f,x,z,w,d,topW,topD,y,rise,ink){
  const ring=(ww,dd,yy)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([sx,sz])=>[x+sx*ww/2,yy,z+sz*dd/2]);
  const bottom=ring(w,d,y),top=ring(topW,topD,y+rise);
  for(let i=0;i<4;i++)panel(f,[bottom[i],bottom[(i+1)%4],top[(i+1)%4],top[i]],ink);
  f.box(x,y+rise,z,topW,.10,topD,ink);
}
function caserne(f){
  const w=28.6,d=11.5,y=7.49;
  f.box(0,y/2,0,w,y,d,limestone);f.box(0,.44,0,w+.16,.88,d+.16,"stone");
  f.box(0,3.82,0,w+.19,.17,d+.23,"cream");f.box(0,y,0,w+.38,.30,d+.36,"cream");
  hip(f,0,0,w+.49,d+.48,w-2.16,d-2.1,y+.12,2.54,slate);
  hip(f,0,0,w-2.10,d-2.06,w-7.8,.53,y+2.66,1.79,0x647277);
  for(const s of sides){
    for(let i=-5;i<=5;i++)for(const yy of [2.19,5.53]){
      if(!i&&s<0)continue;
      glazed(f,i*2.46,yy,s*d/2,1.11,1.73,s);
    }
    for(let i=-3;i<=3;i++){
      const x=i*3.58,z=s*(d/2-.42);
      f.box(x,y+.97,z,1.38,1.38,.83,limestone);glazed(f,x,y+1.02,z+s*.43,.74,.84,s);
      hip(f,x,z,1.66,1.22,.64,.31,y+1.67,.46,slate);
    }
    for(const zz of [-3.41,0,3.41])for(const yy of [2.19,5.53]){
      f.box(s*w/2,yy,zz,.14,1.78,1.24,"cream");f.box(s*(w/2+.080),yy,zz,.061,1.56,1.00,"glass");
    }
  }
  f.box(0,1.64,-d/2-.06,2.30,3.28,.18,"wood");
  for(const s of sides)f.box(s*1.38,1.93,-d/2-.21,.37,3.86,.56,"cream");
  f.box(0,3.96,-d/2-.21,3.35,.32,.79,"cream");glazed(f,0,5.56,-d/2,1.47,1.85,-1);
  for(let i=0;i<3;i++)f.box(0,.12+i*.18,-d/2-.70+i*.20,3.38-i*.16,.22,1.31-i*.38,"stone");
  f.rod([0,3.92,-d/2-.24],[0,5.52,-d/2-1.14],.043,"grey");
  for(let i=0;i<3;i++)f.box(.14+i*.26,5.14,-d/2-1.12,.266,.64,.03,[blue,"white","red"][i]);
  for(const x of [-7.4,7.4])f.box(x,10.44,.79,.84,2.77,1.08,0xa08c78);
}
function hangar(f){
  const w=28,d=22,eave=7.28,peak=10.6;
  f.box(0,.12,0,w,.24,d,"stone");
  for(const s of sides){
    f.box(s*w*.5,eave*.5,0,.23,eave,d,0x83918b);
    for(let i=0;i<9;i++){
      const z=(i-4)*2.48;f.box(s*(w/2+.123),eave*.77,z,.057,1.13,1.76,"glass");
      f.box(s*(w/2+.13),eave*.5,z+1.11,.12,eave,.14,"metal");
    }
    const a=Math.atan2(peak-eave,w/2);
    f.box(s*w*.25,(eave+peak)*.5,0,Math.hypot(w/2,peak-eave)+.38,.22,d+.75,0x9d5644,0,0,-s*a);
    for(let i=0;i<4;i++){
      const x=s*(4.51+i*2.62);
      f.box(x,eave*.48,-d/2-.11,2.66,eave*.96,.17,i%2?0x8c8170:0x9c9485);
      for(let j=0;j<7;j++)f.box(x+(j-3)*.335,eave*.48,-d/2-.212,.049,eave*.95,.034,0x6b6356);
      f.box(x,eave*.92,-d/2-.235,2.56,.13,.075,"metal");
    }
  }
  f.box(0,eave*.5,d/2,w,eave,.27,0x818a82);
  for(const z of [-d/2,d/2])panel(f,[[-w/2,eave,z],[0,peak,z],[w/2,eave,z]],0x929b91);
  for(const z of [-d/2-.17,-4.9,2.8,9.4]){
    f.rod([-w/2,eave,z],[w/2,eave,z],.11,"metal");
    for(let i=0;i<8;i++){
      const x=-w/2+i*w/8,upper=eave+(peak-eave)*(1-Math.abs(x+w/16)/(w/2));
      seam(f,[[x,eave,z],[x+w/16,upper,z],[x+w/8,eave,z]],.069,"metal");
    }
  }
  f.box(w*.5+3.24,2.05,2.8,6.48,4.10,15.6,limestone);
  f.box(w*.5+3.24,4.18,2.8,6.84,.20,16.0,"metal");
  glazed(f,w*.5+3.13,2.26,-5.02,2.32,1.12,-1);
}
function tower(f){
  f.box(-2.8,2.04,.78,8.44,4.08,9.1,limestone);f.box(-2.8,4.15,.78,8.66,.23,9.35,slate);
  for(const s of sides)for(const x of [-5.39,-2.85,-.29])glazed(f,x,2.18,.78+s*4.55,1.27,1.33,s);
  const x=3.05;
  f.box(x,6.86,0,4.46,13.72,4.66,"stone");
  for(let i=0;i<5;i++)glazed(f,x,1.82+i*2.31,-2.33,.79,1.05,-1);
  const ring=(r,y)=>Array.from({length:8},(_,i)=>[x+r*Math.cos(i*Math.PI/4+Math.PI/8),y,r*Math.sin(i*Math.PI/4+Math.PI/8)]);
  const floor=ring(3.55,13.69),lower=ring(2.90,14.01),upper=ring(3.78,16.48),rail=ring(3.54,14.52);
  f.slab(floor.map(([a,,b])=>[a,b]),13.43,.25,"metal");
  for(let i=0;i<8;i++){
    const j=(i+1)%8;panel(f,[lower[i],lower[j],upper[j],upper[i]],0x52727e);f.rod(lower[i],upper[i],.105,0xc5c3b9);
    f.rod(lower[i],lower[j],.12,0xc5c3b9);f.rod(upper[i],upper[j],.11,0xc5c3b9);
    f.rod(floor[i],rail[i],.048,"metal");f.rod(rail[i],rail[j],.044,"metal");
  }
  f.slab(ring(4.08,0).map(([a,,b])=>[a,b]),16.49,.29,slate);
  for(const [xx,zz,ht] of [[-.62,.35,1.55],[.55,-.34,1.13]])f.rod([x+xx,16.76,zz],[x+xx,16.76+ht,zz],.045,"metal",.023);
}
const sites={caserne,hangar,tour:tower};
export function site(f,{id}){sites[id](f);}
