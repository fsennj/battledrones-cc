import {panel,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";
import {blades,wheel} from "../bundesheer/luftfahrt.mjs";
import {chassis,cab} from "../bundeswehr/land.mjs";
import {carbody,bogies} from "./europa-ost45-nahverkehr.mjs";

const sides=[-1,1], dark=0x373e42,metal=0x96999b,cream=0xe7e2d3,blue=0x34588c,red=0xc0443b;
function pantograph(f,z,base,h,w,span){
  for(const s of sides){
    const x=s*w*.146;
    f.box(x,base,z,.19,.148,span*1.25,dark);
    for(const t of sides){
      f.rod([x,base+.08,z+t*span*.28],[x+.02,h-(h-base)*.48,z+t*span*.50],.038,dark);
      f.rod([x+.02,h-(h-base)*.48,z+t*span*.50],[x,h,z],.034,dark);
    }
  }
  f.box(0,h,z,w*.62,.045,.082,metal);
}
export function cfr060(f,{size:[w,l,h]}){
  bogies(f,w,l,3,.625);
  carbody(f,w,l,[[.96,.438,-.475,.475,blue],[1.38,.492,-.49,.49,blue],
    [2.08,.497,-.492,.492,blue],[2.15,.497,-.492,.492,cream],[3.32,.493,-.484,.484,0xa3b1bf],
    [3.76,.452,-.476,.476,0xa3b1bf],[3.92,.375,-.469,.469,0x83929e]]);
  for(const end of sides){
    const face=y=>end*l*(.491-.012*(y-2.2)/1.51)+end*.035;
    for(const s of sides){
      panel(f,[[s*.033,2.85,face(2.85)],[s*w*.392,2.85,face(2.85)],[s*w*.371,3.53,face(3.53)],[s*.033,3.59,face(3.59)]],"glass");
      parkedWiper(f,s*w*.19,w*.34,2.86,face);
      f.egg(s*w*.38,2.02,end*l*.493,.23,.23,.085,cream);
      f.box(s*w*.328,1.19,end*l*.497,.29,.23,.23,dark);
      f.box(s*w*.494,3.14,end*l*.436,.05,.53,.65,"glass");
    }
    f.box(0,1.42,end*l*.491,w*.65,.47,.126,0xb85d4d);
    f.egg(0,3.76,end*l*.472,.21,.20,.093,cream);
    pantograph(f,end*l*.283,3.98,h,w,1.93);
  }
  for(const s of sides)for(let i=-2;i<=2;i++){
    const z=l*i*.124;f.rod([s*w*.486,3.08,z],[s*w*.505,3.08,z],.248,metal);
    f.rod([s*w*.502,3.08,z],[s*w*.513,3.08,z],.202,dark);
    for(let j=0;j<4;j++)f.box(s*w*.499,2.42+j*.085,z,.024,.028,l*.074,0x697c8a);
  }
}
export function bucharestTram(f,{size:[w,l,h]}){
  const yellow=0xc79246,n=3,unit=l/n,top=h*.865, deck=.76,r=.335;
  for(const az of [-.414,-1/6,1/6,.414]){
    f.box(0,.51,l*az,w*.64,.48,1.49,dark);
    for(const s of sides)for(const t of sides)f.wheel(s*.75,r,l*az+t*.83,r,.17);
  }
  for(let i=0;i<n;i++){const zc=(i-1)*unit,length=unit*(i===1?.951:.967);
    const first=f.parts.length;
    carbody(f,w,length,[[deck,.446,-.486,.486,dark],[.92,.483,-.493,.493,cream],[1.09,.495,-.493,.493,yellow],[1.37,.495,-.493,.493,cream],[top-.21,.49,-.488,.488,cream],[top,.456,-.477,.477,cream]]);
    for(const g of f.parts.slice(first))g.translate(0,0,zc);
    for(const s of sides){const x=s*w*.493;f.box(x,2.15,zc,.043,.88,length*.941,dark);
      for(let j=0;j<7;j++)f.box(x+s*.029,2.14,zc+length*(j-3)*.132,.025,.74,length*.118,"glass");
      if(s===1)for(const frac of (i===1?[.28]:[-.36,.35])){
        const z=zc+length*frac;
        f.box(x+.049,1.69,z,.044,1.75,.94,dark);
        for(const t of sides){f.box(x+.076,1.69,z+t*.226,.032,1.65,.41,cream);f.box(x+.096,1.95,z+t*.226,.019,.70,.309,"glass");}
      }
    }
    if(i<n-1)for(let j=-3;j<=3;j++)f.box(0,(top+deck)/2,zc+unit*.5+j*.067,w*(.878+Math.abs(j)%2*.055),top-deck-.12,.067,dark);
  }
  for(const end of sides){
    const z=end*l*.491;
    f.box(0,2.09,z,w*.83,.86,.05,"glass");
    f.box(0,2.71,z,w*.67,.28,.05,dark);
    for(const s of sides){f.egg(s*w*.365,1.14,z+end*.018,.17,.13,.065,cream);if(end<0)parkedWiper(f,s*w*.19,w*.35,1.69,()=>z-.053);}
  }
  pantograph(f,-l*.329,top+.035,h,w,1.78);
}
export function aro240(f,{size:[w,l,h]}){
  const ochre=0xc5aa77, canvas=0xc1ad88,r=w*.196;
  chassis(f,w,l,r,[-.303,.286]);
  f.box(0,.77,0,w*.91,.47,l*.94,ochre);
  f.box(0,1.044,-l*.318,w*.79,.185,l*.334,ochre);
  f.box(0,.845,-l*.483,w*.83,.29,.073,dark);
  for(let i=-3;i<=3;i++)f.box(i*w*.084,.857,-l*.497,.031,.226,.03,0x716d5b);
  for(const s of sides){
    f.egg(s*w*.349,.851,-l*.496,.198,.198,.055,cream);
    f.box(s*w*.438,.97,-l*.309,w*.13,.13,l*.335,ochre);
    f.box(s*w*.437,.95,l*.27,w*.135,.16,l*.265,ochre);
    f.box(s*w*.451,1.24,l*.155,.052,.44,l*.60,ochre);
    f.box(s*w*.446,1.58,l*.178,.041,.416,l*.55,canvas);
    f.box(s*w*.466,1.605,l*.282,.024,.232,l*.136,dark);
    f.box(s*w*.463,1.567,-l*.040,.028,.414,l*.218,"glass");
    f.rod([s*w*.40,1.17,-l*.167],[s*w*.392,1.81,-l*.113],.036,ochre);
    f.rod([s*w*.416,1.82,-l*.121],[s*w*.429,1.82,l*.454],.030,canvas);
  }
  const face=y=>-l*.167+(y-1.16)*.30;
  panel(f,[[-w*.4,1.17,face(1.17)],[w*.4,1.17,face(1.17)],[w*.394,1.79,face(1.79)],[-w*.394,1.79,face(1.79)]],"glass");
  for(const s of sides)parkedWiper(f,s*w*.18,w*.343,1.18,face);
  f.box(0,1.846,l*.165,w*.88,.11,l*.59,canvas);
  f.box(0,1.61,l*.456,w*.87,.48,.081,canvas);
  f.box(0,1.64,l*.471,w*.47,.264,.039,dark);
  f.box(0,.595,-l*.498,w*.96,.137,.13,dark);
}
export function dac665(f,{size:[w,l,h]}){
  const olive=0x575c47,cloth=0x6f7357,r=w*.186,z0=-l*.165,z1=l*.475,mid=(z0+z1)/2;
  chassis(f,w,l,r,[-.316,.161,.341]);cab(f,w*.91,-l*.491,-l*.185,h*.296,h*.942,.19,olive);
  f.box(0,h*.444,-l*.493,w*.76,h*.165,.08,dark);
  for(let i=0;i<4;i++)f.box(0,h*(.381+i*.037),-l*.502,w*.67,.030,.035,olive);
  f.box(0,h*.31,-l*.491,w*.94,.19,.16,dark);
  f.box(0,h*.465,mid,w*.94,h*.243,z1-z0,olive);
  const arc=(s,t,y)=>[s*w*t,h*y];
  const arch=[arc(-1,.458,.56),arc(-1,.458,.81),arc(-1,.383,.924),arc(-1,.211,.976),[0,h],arc(1,.211,.976),arc(1,.383,.924),arc(1,.458,.81),arc(1,.458,.56)];
  for(let i=1;i<arch.length;i++){
    const [a,b]=arch[i-1],[x,y]=arch[i];panel(f,[[a,b,z0],[x,y,z0],[x,y,z1],[a,b,z1]],cloth);}
  for(const end of [z0,z1])panel(f,arch.map(([x,y])=>[x,y,end]),cloth);
  for(const s of sides){
    f.egg(s*w*.398,h*.378,-l*.497,.21,.17,.064,cream);
    for(let i=0;i<=4;i++)f.rod([s*w*.467,h*.468,z0+(z1-z0)*i/4],[s*w*.466,h*.666,z0+(z1-z0)*i/4],.019,0x989785);
  }
}
export function smurd(f,{size:[w,l,h]}){
  const body=0xc7443b,stripe=0xf1d33b,r=.362;
  const profile=[[-.49,.76,.54,.393],[-.46,1.08,.48,.453],[-.32,1.25,.45,.468],
    [-.194,2.01,.42,.454],[-.129,2.48,.42,.448],[-.047,2.66,.42,.436],[.40,2.66,.42,.437],[.48,2.44,.45,.455]];
  const pt=(q,s,t)=>[s*w*q[3]*(t===0?.992:1),t===0?q[2]:q[1],q[0]*l];
  for(let i=1;i<profile.length;i++){
    const a=profile[i-1],b=profile[i];panel(f,[pt(a,-1,1),pt(a,1,1),pt(b,1,1),pt(b,-1,1)],body);
    for(const s of sides)panel(f,[pt(a,s,0),pt(b,s,0),pt(b,s,1),pt(a,s,1)],body);
  }
  for(const a of [profile[0],profile.at(-1)])panel(f,[pt(a,-1,0),pt(a,1,0),pt(a,1,1),pt(a,-1,1)],body);
  const wind=y=>-l*.318+(y-1.255)*(.126*l/.76)-.026;
  panel(f,[[-w*.423,1.30,wind(1.30)],[w*.423,1.30,wind(1.30)],[w*.39,1.97,wind(1.97)],[-w*.39,1.97,wind(1.97)]],"glass");
  f.box(0,.675,-l*.491,w*.79,.217,.06,dark);
  f.box(0,.94,-l*.475,w*.73,.18,.055,dark,-.44);
  for(let i=0;i<3;i++)f.box(0,.883+i*.043,-l*.481+i*.011,w*.622,.017,.04,metal);
  for(const s of sides){
    for(const az of [-.302,.310])f.wheel(s*w*.434,r,l*az,r,.208);
    parkedWiper(f,s*w*.19,w*.37,1.31,wind);
    const x=s*w*.462;
    panel(f,[[x,1.27,-l*.313],[x,1.3,-l*.118],[x,1.97,-l*.121],[x,1.94,-l*.190]],"glass");
    f.box(s*w*.461,1.19,l*.085,.028,.098,l*.71,stripe);
    f.box(s*w*.461,1.02,l*.085,.029,.085,l*.71,cream);
    f.box(s*w*.451,2.38,l*.159,.032,.076,l*.543,cream);
    f.egg(s*w*.382,.97,-l*.478,.28,.14,.088,cream);
    for(const az of [-.045,.353])f.egg(s*w*.353,h*.965,l*az,.218,.13,.39,0x507aa6);
    f.box(s*w*.463,1.65,l*.034,.037,.375,.105,blue);
    for(const a of [-1,1])f.box(s*w*.466,1.65,l*.034,.038,.375,.104,blue,a*Math.PI/3);
    f.box(s*w*.457,1.62,l*.468,.055,.413,.078,red);
  }
}
function horizontal(f,w,z,y,length,ink){
  for(const s of sides)f.slab([[0,z-length*.56],[s*w*.47,z-length*.17],[s*w*.5,z+length*.22],[s*w*.42,z+length*.38],[0,z+length*.50]],y,.067,ink);
}
export function tarom(f,{size:[w,l,h]}){
  const mid=h*.407,r=1.34,b=1.43;
  f.hull([[-.50,.038,.46,.037],[-.483,.39,.46,.42],[-.444,.77,.53,.79],[-.385,.95,.58,.97],[-.28,1,.58,1],[.20,1,.58,1],[.34,.81,.64,.85],[.42,.46,.79,.53],[.487,.077,.95,.087]].map(([z,x,y,a])=>[z*l,x*b,mid+(y-.58)*b,a*r]),cream,16);
  // Rear fuselage livery follows its elliptical taper, including the white sweep.
  const tail=[[.10,1,.58,1,-1.04],[.20,1,.58,1,.05],[.34,.81,.64,.85,.94],[.42,.46,.79,.53,1.37],[.487,.077,.95,.087,1.37]];
  const coat=(q,s,a)=>[s*(b*q[1]+.015)*Math.cos(a),mid+(q[2]-.58)*b+(r*q[3]+.015)*Math.sin(a),q[0]*l];
  for(const s of sides)for(let i=1;i<tail.length;i++){
    const a=tail[i-1],c=tail[i];
    for(let j=1;j<=10;j++){const ang=(q,t)=>-Math.PI/2+(q[4]+Math.PI/2)*t/10;
      panel(f,[coat(a,s,ang(a,j-1)),coat(c,s,ang(c,j-1)),coat(c,s,ang(c,j)),coat(a,s,ang(a,j))],blue);}
  }
  for(const s of sides){
    const x=s*w*.173;
    f.slab([[0,-l*.139],[s*w*.488,-l*.082],[s*w*.5,-l*.034],[s*w*.495,l*.015],[s*w*.222,l*.038],[0,l*.093]],mid+1.13,.19,cream);
    f.egg(x,mid+.68,-l*.067,1.44,1.64,4.68,blue);blades(f,x,mid+.65,-l*.153,1.88,6,"prop",dark);
    for(let i=0;i<15;i++){const z=l*(-.307+i*.0349);f.egg(s*b*.987,mid+.18,z,.069,.377,.269,"glass");}
    panel(f,[[s*.08,mid+.70,-l*.454],[s*.79,mid+.63,-l*.440],[s*1.10,mid+.53,-l*.409],[s*1.06,mid+.85,-l*.398],[s*.56,mid+.94,-l*.426],[s*.08,mid+.91,-l*.438]],"glass");
    f.egg(s*1.49,mid-.63,l*.045,.496,.70,2.93,cream);wheel(f,s*1.72,.40,l*.014,.40);
  }
  // ATR tailplane rests on the very top of the blue vertical stabilizer.
  for(const s of sides){
    const x=s*.078;panel(f,[[x,mid+.37,l*.25],[x,h*.91,l*.406],[x,h*.996,l*.46],[x,h*.96,l*.484],[x,mid+.64,l*.468]],blue);
    panel(f,[[x+s*.005,mid+.80,l*.33],[x+s*.005,h*.862,l*.415],[x+s*.005,h*.922,l*.452]],cream);
  }
  horizontal(f,8.5,l*.425,h*.969,2.05,cream);wheel(f,0,.32,-l*.332,.32);
}
export function is28(f,{size:[w,l,h]}){
  const zt=l*.427,body=0xf1ece0;
  f.hull([[-.50,.024,.53,.04],[-.46,.263,.52,.20],[-.37,.462,.52,.31],[-.23,.55,.51,.352],[-.12,.482,.53,.30],[.08,.217,.57,.163],[.35,.10,.63,.093],[.485,.054,.69,.063]].map(([z,x,y,d])=>[z*l,x,h*y,d]),body,14);
  f.egg(0,h*.654,-l*.256,1.02,.49,2.36,"glass");
  for(const s of sides){
    f.slab([[0,-l*.104],[s*w*.20,-l*.114],[s*w*.484,-l*.120],[s*w*.50,-l*.097],[s*w*.496,-l*.046],[s*w*.12,l*.073],[0,l*.101]],h*.622,.084,body);
    f.slab([[s*w*.456,-l*.119],[s*w*.485,-l*.12],[s*w*.5,-l*.097],[s*w*.497,-l*.047],[s*w*.456,-l*.040]],h*.624+.086,.012,red);
    f.rod([s*.47,h*.65,-l*.226],[s*.53,h*.64,-l*.224],.028,body);
    f.rod([s*.50,h*.477,-l*.293],[s*.38,h*.472,-l*.11],.036,red);
    const x=s*.047;panel(f,[[x,h*.59,l*.315],[x,h*.925,l*.383],[x,h*.992,l*.433],[x,h*.96,l*.48],[x,h*.65,l*.474]],red);}
  horizontal(f,w*.195,zt,h*.965,l*.116,body);wheel(f,0,.195,-l*.170,.195);
}
