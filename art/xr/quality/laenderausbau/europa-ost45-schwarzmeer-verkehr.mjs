import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {fin,wheel} from "../bundesheer/luftfahrt.mjs";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {hull,bridge,mast} from "../kroatien/jadran.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
import {rigaT3} from "./europa-ost45-baltikum-verkehr.mjs";
import {metro717} from "./europa-ost45-belarussischer-verkehr.mjs";
import {aircraft} from "./europa-ost45-verkehr.mjs";
import {dange} from "./europa-ost45-litauen.mjs";

const sides=[-1,1],cream=0xdedbc9,navy=0x3b6892,red=0xa54b41,steel=0x788386,iron=0x414a4a;
export function riverFoil(f,{country,size:[w,l,h]}){
  const meteor=country==="UA",r=w*.344,body=meteor?cream:0xd5bb85;
  const rings=[[-.50,.018,.39,.018],[-.439,.48,.39,.090],[-.346,.82,.387,.125],[-.167,.985,.393,.149],[.193,1,.398,.150],[.421,.88,.400,.126],[.492,.67,.409,.099]];
  f.hull(rings.map(([z,a,y,b])=>[z*l,a*r,h*y,h*b]),body,16);
  f.hull([[-.414,.05,.501,.014],[-.334,.677,.531,.086],[-.217,.949,.58,.135],[-.109,.98,.608,.157],[.24,.98,.603,.160],[.377,.83,.557,.118],[.456,.143,.494,.036]].map(([z,a,y,b])=>[z*l,a*r,h*y,h*b]),meteor?cream:red,16);
  for(const s of sides){
    for(let i=0;i<13;i++){const p=-.24+i*.046,xx=r*(.947-Math.max(0,.10-p-.22)*.50-Math.max(0,p-.225)*1.57);
      f.box(s*xx,h*.613,p*l,.056,h*.116,l*.038,"glass");}
    panel(f,[[s*r*.650,h*.552,-l*.344],[s*r*.193,h*.571,-l*.352],[s*r*.178,h*.649,-l*.277],[s*r*.791,h*.642,-l*.264]],"glass");
    for(const z of [-.307,.306]){f.rod([s*r*.71,h*.363,z*l],[s*w*.443,h*.061,(z+.012)*l],w*.011,steel);
      f.slab([[s*.005,l*(z-.012)],[s*w*.499,l*(z-.013)],[s*w*.497,l*(z+.014)],[0,l*(z+.023)]],h*.051,h*.033,steel);}
  }
  const z=meteor?-.06:.11;
  bridge(f,0,h*.734,l*z,w*.271,l*.091,h*.155);
  f.rod([0,h*.838,l*z],[0,h*.991,l*z],.052,iron);
}
export function adzhigol(f,{size:[w,l,h]}){
  const d=h*.266;hull(f,w,l,d);
  paint(f,{[0x738385]:red,[0x606e70]:0x736656});
  f.box(0,d+h*.055,-l*.118,w*.73,h*.15,l*.394,cream);
  const start=f.parts.length;bridge(f,0,d+h*.129,-l*.184,w*.672,l*.225,h*.232);
  paint({parts:f.parts.slice(start)},{[0x738385]:cream,[0x606e70]:0x8b8271});
  mast(f,0,h*.634,-l*.121,h*.344);
  for(const s of sides)for(let i=0;i<7;i++){
    const x=w*(.478-Math.max(0,2-i)*.039),z=l*(-.31+i*.115);
    f.rod([s*x,h*.222,z],[s*(x+.105),h*.222,z],h*.074,iron);
    f.rod([s*(x+.101),h*.222,z],[s*(x+.141),h*.222,z],h*.033,red);
  }
}
export function chaika(f,{size:[w,l,h]}){
  const d=h*.140,hullWidth=w*.55;
  hull(f,hullWidth,l,d);paint(f,{[0x738385]:0x685440,[0x606e70]:0x88715a});
  for(const s of sides){for(let j=0;j<9;j++){let z=l*(-.298+j*.078);
    f.rod([s*hullWidth*.194,d+.03,z],[s*hullWidth*.78,d-.27,z+l*.033],.056,0x987c59);}
    f.rod([s*w*.46,h*.883,-l*.017],[s*w*.183,d,l*.177],.023,iron);
  }
  f.rod([0,d,-l*.025],[0,h*.994,-l*.025],.095,0x806543);
  f.rod([-w*.495,h*.914,-l*.025],[w*.495,h*.914,-l*.025],.081,0x806543);
  const points=[[-w*.477,h*.894,-l*.025],[w*.477,h*.894,-l*.025],[w*.375,h*.324,-l*.061],[-w*.375,h*.324,-l*.061]],mid=[0,h*.583,-l*.095];
  for(let j=0;j<4;j++)panel(f,[points[j],points[(j+1)%4],mid],cream);
}
export function ruslan(f,{country,size:[w,l,h]}){
  const b=w*.046,y=h*.38,band=country==="UA"?0x4074a0:0x4f7093;
  f.hull([[-.499,.024,.334,.018],[-.481,.538,.349,.088],[-.448,.828,.385,.126],[-.381,.968,.405,.173],[-.279,1,.405,.176],[.181,1,.405,.174],[.285,.877,.428,.139],[.427,.371,.485,.073],[.492,.036,.521,.016]].map(([p,a,q,r])=>[p*l,a*b,q*h,r*h]),cream,24);
  for(const s of sides){
    panel(f,[[s*b*.06,h*.509,-l*.425],[s*b*.74,h*.491,-l*.412],[s*b*.69,h*.536,-l*.383],[s*b*.05,h*.554,-l*.397]],"glass");
    f.slab([[s*b*.63,-l*.122],[s*w*.478,l*.127],[s*w*.50,l*.165],[s*w*.412,l*.174],[s*b*.71,l*.104]],h*.524,w*.012,0xb4bfc2);
    f.slab([[s*b*.16,l*.28],[s*w*.165,l*.416],[s*w*.169,l*.462],[s*b*.19,l*.410]],h*.478,w*.006,steel);
    for(const [a,z] of [[.144,-.083],[.312,.021]]){
      const x=s*a*w,ey=h*.382;f.box(x,h*.456,l*(z+.038),w*.012,h*.173,l*.077,steel);
      f.egg(x,ey,l*z,w*.054,h*.185,l*.118,cream);f.rod([x,ey,l*(z-.049)],[x,ey,l*(z-.058)],w*.018,iron);
    }
    f.egg(s*b*.931,h*.247,l*.030,w*.044,h*.101,l*.259,band);
    for(let j=0;j<5;j++){const z=l*(-.036+j*.036);
      f.rod([s*b*.979,h*.243,z],[s*b*1.072,h*.085,z],w*.0048,steel);wheel(f,s*b*1.13,h*.052,z,h*.052);}
    wheel(f,s*b*.263,h*.043,-l*.335,h*.043);f.rod([s*b*.263,h*.043,-l*.335],[s*b*.263,h*.298,-l*.335],.14,steel);
  }
  fin(f,0,h*.498,l*.241,l*.244,h*.498,band,.57);
}
export function bonnetTruck(f,{country,id,size:[w,l,h]}){
  const tip=id.endsWith("tipper"),zil=country==="RU",skin=zil?0x839697:tip?0xbaaa80:0x758265,bed=tip?0x827f73:0x756c58;
  const rr=w*(zil?.193:.214);chassis(f,w,l,rr,zil?[-.301,.280]:[-.309,.207,.369]);
  cab(f,w*.792,-l*.22,l*.004,h*.319,h*.972,.139,skin);
  f.box(0,h*.531,-l*.328,w*.629,h*.270,l*.219,skin);
  f.box(0,h*.493,-l*.443,w*.636,h*.282,.095,iron);
  for(let i=-5;i<=5;i++)f.box(w*i*.053,h*.507,-l*.452,.032,h*.233,.049,skin);
  for(const s of sides){f.box(s*w*.401,h*.517,-l*.306,w*.194,.112,l*.309,skin);
    f.box(s*w*.421,h*.328,-l*.094,w*.153,.073,l*.183,iron);}
  lamps(f,w*.90,h*.465,-l*.437);f.box(0,h*.288,-l*.452,w*.928,.125,.187,iron);
  f.box(0,h*.415,l*.244,w*.881,.132,l*.473,bed);
  for(const s of sides){const x=s*w*.450;f.box(x,h*.574,l*.246,.081,h*.303,l*.472,bed);
    for(let j=0;j<5;j++)f.box(x+s*.05,h*.571,l*(.045+j*.098),.043,h*.291,.051,iron);}
  for(const p of [.016,.476])f.box(0,h*.574,p*l,w*.920,h*.310,.086,bed);
  if(tip)f.box(0,h*.747,l*.014,w*.909,.12,l*.131,bed);
}
export function redTatra(f,row){rigaT3(f,row);paint(f,{[0x384c92]:red});}
export function pilotLaunch(f,row){
  dange(f,row);const [w,l,h]=row.size,d=h*.313;
  paint(f,{[0xd8753f]:cream,[0xac6b47]:0xc4b596});
  for(const s of sides){
    const edge=[[-.50,.009,1.30],[-.39,.315,1.19],[-.23,.46,1.06],[0,.50,1],[.33,.489,.93],[.49,.42,.91]]
      .map(([p,b,a])=>[s*b*w,d*a-.091,p*l]);
    for(let j=1;j<edge.length;j++)f.rod(edge[j-1],edge[j],.118,0xe4ac39);
  }
}
export function an72(f,row,k){
  aircraft(f,row,k);const [w,l,h]=row.size;
  for(const s of sides){const x=s*w*.105,y=h*.666,z=-l*.086;
    f.egg(x,y,z,w*.080,h*.241,l*.274,cream);
    f.rod([x,y,z-l*.122],[x,y,z-l*.137],w*.033,iron);
  }
}
export function kyivMetro(f,row){metro717(f,row,0x436c91);const [w,l,h]=row.size;
  for(const s of sides)f.box(s*w*.521,h*.434,0,.027,.084,l*.961,0xd9b950);}
export function bogdan(f,{size:[w,l,h]}){
  const yellow=0xc9aa40,top=h*.804;
  for(const z of [-.323,.069,.365])for(const s of sides)f.wheel(s*w*.427,.479,z*l,.479,.242);
  for(const [p,e] of [[-.494,.167],[.204,.494]]){
    const z=l*(p+e)*.5,len=l*(e-p);
    f.box(0,(top+.40)/2,z,w*.976,top-.40,len,yellow);
    for(const s of sides){for(let i=0,n=Math.round(len/1.42);i<n;i++)f.box(s*w*.494,top*.694,l*p+(i+.5)*len/n,.038,top*.319,len/n*.902,"glass");}
  }
  for(let j=0;j<7;j++)f.box(0,h*.433,l*(.168+j*.0055),w*(j%2?.892:.943),h*.713,l*.006,iron);
  f.box(0,top*.675,-l*.496,w*.879,top*.41,.068,"glass");f.box(0,top*.897,-l*.496,w*.817,.189,.061,iron);
  for(const s of sides){f.rod([s*w*.136,top+.095,-l*.055],[s*w*.205,h-.031,l*.442],.036,iron);
    f.box(s*w*.350,.66,-l*.497,.30,.163,.057,cream);}
  for(const p of [-.416,-.034,.272,.427])f.box(w*.501,h*.393,p*l,.048,h*.566,l*.052,"glass");
}
