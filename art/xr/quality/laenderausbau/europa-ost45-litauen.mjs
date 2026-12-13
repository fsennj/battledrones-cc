import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {gable,opening} from "../tschechien/standort.mjs";
import {bridge,hull,rails} from "../kroatien/jadran.mjs";
import {panel,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";
import {bogies,carbody} from "./europa-ost45-nahverkehr.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
import {blades,fin,wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";

const sides=[-1,1],dark=0x354049,steel=0xa6afb0,cream=0xdedace,red=0xaf4643;
export function vilnius14tr(f,{size:[w,l,h]}){
  const zf=-l*.488, ivory=0xddd3b7,r=.458;
  for(const s of sides)for(const z of [-.285,.287])f.wheel(s*w*.426,r,l*z,r,.28);
  carbody(f,w,l,[[.24,.467,-.484,.485,red],[.60,.491,-.488,.489,red],[1.22,.495,-.488,.489,ivory],[2.66,.493,-.488,.489,ivory],[2.87,.479,-.48,.483,red]]);
  for(const s of sides){const x=s*w*.497;f.box(x,1.98,0,.038,1.04,l*.928,dark);
    for(let j=0;j<9;j++)f.box(x+s*.025,2.00,l*(-.417+j*.1025),.028,.895,l*.094,"glass");
    if(s>0)for(const zz of [-.401,-.014,.383]){const z=l*zz;f.box(x+.039,1.54,z,.031,1.93,1.12,dark);for(const dx of [-.27,.27]){f.box(x+.064,1.56,z+dx,.029,1.84,.47,ivory);f.box(x+.084,1.91,z+dx,.025,1.03,.386,"glass");}}
    f.box(s*w*.228,2.00,zf-.035,w*.413,1.035,.049,"glass");parkedWiper(f,s*w*.224,.92,1.49,()=>zf-.078);
    f.egg(s*w*.388,.94,zf-.042,.188,.188,.11,cream);
    f.rod([s*w*.147,2.94,-l*.045],[s*w*.235,h-.12,l*.477],.044,dark);
    f.rod([s*w*.235,h-.12,l*.477],[s*w*.235,h,l*.498],.052,steel);
  }
  f.box(0,2.66,zf-.038,w*.67,.183,.05,dark);f.box(0,1.95,l*.49,w*.84,.86,.063,"glass");
}
export function kursiuFerry(f,{size:[w,l,h]}){
  const col=0x3d6590,d=h*.26,r=hull(f,w,l,d,true);paint(f,{[0x738385]:col,[0x606e70]:0x929085});
  for(const s of sides){
    rails(f,r.map(q=>q[s<0?0:1]),.74,.049);
    f.box(s*w*.449,d*1.45,0,w*.10,d*.93,l*.85,col);
    for(const z of [-.246,.246])f.box(s*w*.395,d*1.92,l*z,w*.15,d*1.29,l*.082,cream);
    f.box(s*w*.399,d*2.12,0,w*.14,.22,l*.62,cream);
    for(let j=0;j<7;j++)f.box(s*w*.459,d*1.47,l*(-.272+j*.082),.04,d*.40,l*.044,"glass");
    f.egg(s*w*.37,d*2.28,l*.121,w*.073,.48,l*.208,0xc66a40);
  }
  bridge(f,0,d*2.15,l*.054,w*.56,l*.12,d*.64);paint(f,{[0x738385]:cream,[0x606e70]:cream});
  f.rod([0,d*2.84,l*.08],[0,h,l*.08],.082,steel);
  for(const s of sides){const z=s*l*.46;
    f.box(0,d*1.31,z,w*.59,d*.73,.20,0x5b735a,-s*.33);
    for(let i=1;i<8;i++)f.box((i-4)*w*.070,d*1.31,z+s*.142,.073,d*.65,.07,0x8f9e85);}
}
export function m113(f,{size:[w,l,h]}){
  running(f,w*.96,l*.89,l*.013,.303,5);
  const green=0x53624f,lo=.49,roof=h*.80,back=l*.47;
  const profile=[[-l*.50,.87],[-l*.475,.64],[-l*.32,lo],[back,lo],[back,roof],[-l*.305,roof]];
  for(const s of sides)panel(f,profile.map(([z,y])=>[s*w*.461,y,z]),green);
  for(let j=0;j<profile.length;j++){const [z,y]=profile[j],[z1,y1]=profile[(j+1)%profile.length];panel(f,[[-w*.462,y,z],[w*.462,y,z],[w*.462,y1,z1],[-w*.462,y1,z1]],green);}
  f.box(0,roof+.030,l*.19,w*.80,.06,l*.34,green);
  for(const s of sides){
    f.egg(s*w*.385,roof*.82,-l*.353,.19,.16,.14,cream);
    f.box(s*w*.414,roof*.23,l*.472,.095,.145,.041,red);
    f.rod([s*w*.448,roof*.53,l*.472],[s*w*.45,roof*.90,l*.473],.024,steel);
    f.box(s*w*.49,.945,l*.02,.117,.067,l*.86,green);
  }
  f.rod([-w*.235,roof,-l*.178],[-w*.235,roof+.17,-l*.178],w*.115,green);
  f.rod([w*.15,roof,-l*.014],[w*.15,roof+.27,-l*.014],w*.125,green);
  f.box(w*.15,roof+.32,-l*.006,w*.226,.205,.247,green);
  for(let j=0;j<10;j++)f.box(w*.228,roof+.028,l*(-.300+j*.021),.57,.04,.047,dark);
  for(const s of sides)f.box(s*w*.309,roof*.62,back+.03,.037,roof*.64,.045,dark);f.box(0,roof*.922,back+.03,w*.61,.037,.045,dark);
}
export function punt(f,{size:[w,l,h]}){
  const stations=[[-.5,.03,.88],[-.33,.67,.72],[-.06,1,.66],[.22,.93,.66],[.47,.62,.77]];
  const shell=0x7d9580;
  for(const s of sides){for(let i=1;i<stations.length;i++){const prev=stations[i-1],next=stations[i];const side=(q,lower)=>[s*q[1]*w*(lower?.33:.50),h*(lower?.14:q[2]),q[0]*l];
    panel(f,[side(prev,false),side(next,false),side(next,true),side(prev,true)],shell);
    panel(f,[side(prev,true),side(next,true),[0,.08,l*next[0]],[0,.08,l*prev[0]]],0x53695c);
    f.rod(side(prev,false),side(next,false),.03,0x9aa796);}
    // Both oars lie inside the boat as in the photographed mooring.
    f.rod([s*w*.30,h*.77,-l*.30],[s*w*.31,h*.63,l*.147],.023,0x7d7760);
    f.egg(s*w*.31,h*.64,l*.185,w*.091,.047,l*.129,0x89836c);
  }
  for(const z of [-.22,.013,.264])f.box(0,h*.61,l*z,w*(z===-.22?.76:.83),.065,l*.058,shell);
  f.box(0,h*.42,l*.469,w*.55,h*.48,.050,shell);
}
export function dreverna(f,{size:[w,l,h]}){
  const board=0x926c4c,beams=0x68503f,e=h*.442;
  f.box(0,.18,0,w*.88,.32,l*.92,0x8b8679);f.box(0,e*.51,0,w*.85,e*.98,l*.89,board);
  gable(f,0,0,w*.95,l*.953,e,h*.536,0x9a765d,board);
  for(const s of sides){
    const x=s*w*.427;
    for(let j=0;j<28;j++)f.box(x,e*.53,l*(-.432+j*.032),.036,e*.92,.034,beams);
    for(const z of [-.303,.190]){f.box(x+s*.037,e*.565,l*z,.080,e*.288,.63,beams);f.box(x+s*.079,e*.571,l*z,.036,e*.215,.47,"glass");}
    f.box(x+s*.047,e*.407,l*.019,.099,e*.78,l*.150,0xa87952);
    f.box(x+s*.096,e*.407,l*.019,.042,e*.77,.038,beams);
  }
  f.box(0,e*.37,-l*.45,w*.198,e*.71,.083,0x7c5d46);
}
export function m62(f,{size:[w,l,h]}){
  bogies(f,w,l,3,.53);
  carbody(f,w,l,[[1.02,.41,-.48,.48,red],[1.39,.49,-.488,.488,red],[2.80,.49,-.488,.488,red],[2.93,.49,-.488,.488,cream],[3.69,.484,-.475,.475,cream],[4.10,.43,-.457,.457,red],[4.32,.31,-.436,.436,red]]);
  for(const s of sides){
    for(let j=0;j<6;j++){const z=l*(-.252+j*.101);f.box(s*w*.489,3.32,z,.035,.62,l*.077,dark);
      for(let k=0;k<6;k++)f.box(s*w*.499,3.32,l*(-.284+j*.101+k*.012),.026,.57,.027,steel);}
    for(const end of sides){
      f.box(s*w*.488,3.32,end*l*.392,.042,.65,.70,"glass");
      f.box(s*w*.494,2.26,end*l*.396,.039,1.32,.035,cream);
      const front=y=>end*(l*.488-(y-2.93)*l*.013/.76+.016);
      panel(f,[[s*.035,2.98,front(2.98)],[s*w*.394,3.00,front(3.00)],[s*w*.373,3.58,front(3.58)],[s*.035,3.60,front(3.60)]],"glass");
      f.rod([s*.02,2.00,end*l*.489],[s*w*.41,2.59,end*l*.489],.044,cream);
      f.egg(s*w*.386,1.73,end*l*.489,.145,.145,.085,cream);
      if(end<0)parkedWiper(f,s*w*.18,.89,3.025,front);
    }
  }
  for(const end of sides){f.egg(0,4.00,end*l*.464,.44,.42,.25,dark);f.egg(0,4.00,end*l*.473,.29,.29,.09,cream);f.box(0,1.01,end*l*.495,.46,.35,.18,dark);}
  f.box(0,4.33,0,w*.51,.12,l*.44,steel);
}
export function ej575(f,{size:[w,l,h]}){
  bogies(f,w,l,2,.46);
  const wind=y=>-l*.485+(y-h*.34)*.37;
  carbody(f,w,l,[[.68,.40,-.477,.49,dark],[1.14,.488,-.485,.492,red],[h*.34,.496,-.485,.492,red],[h*.68,.496,wind(h*.68)/l,.492,cream],[h*.83,.486,wind(h*.83)/l,.492,red],[h*.956,.39,wind(h*.956)/l,.490,red]]);
  for(const s of sides){
    const x=s*w*.499;
    for(let i=0;i<7;i++)for(const level of [.30,.716])f.box(x,h*level,l*(-.215+i*.068),.047,h*.14,l*.058,"glass");
    for(const z of [-.31,.353]){
      f.box(x,h*.44,l*z,.059,h*.455,1.12,red);
      for(const dz of [-.28,.28])f.box(x+s*.033,h*.46,l*z+dz,.05,h*.29,.43,"glass");
    }
    f.box(x,h*.60,-l*.405,.044,h*.181,.90,"glass");
    panel(f,[[s*.013,h*.395,wind(h*.395)-.02],[s*w*.427,h*.412,wind(h*.412)-.02],[s*w*.367,h*.822,wind(h*.822)-.02],[s*.013,h*.831,wind(h*.831)-.02]],"glass");
    parkedWiper(f,s*w*.193,w*.329,h*.431,y=>wind(y)-.07);
    f.egg(s*w*.355,h*.293,-l*.487,.20,.125,.066,cream);
  }
  f.box(0,h*.443,l*.494,w*.61,h*.57,.17,dark);f.box(0,.97,-l*.496,.53,.32,.24,dark);
  f.box(0,h*.953,l*.22,w*.64,.15,l*.22,steel);
}
export function unimog(f,{size:[w,l,h]}){
  const green=0x536051;
  chassis(f,w,l,.51,[-.30,.30]);cab(f,w*.87,-l*.33,-l*.075,1.08,h*.92,.17,green);
  f.box(0,1.31,-l*.387,w*.75,.50,l*.19,green);f.box(0,1.29,-l*.481,w*.65,.38,.048,dark);
  for(let i=0;i<5;i++)f.box(0,1.14+i*.067,-l*.487,w*.56,.022,.027,green);
  f.box(0,.83,-l*.482,w*.94,.24,.16,dark);lamps(f,w,.96,-l*.494);
  f.box(0,1.95,l*.219,w*.88,1.57,l*.53,green);f.box(0,2.76,l*.219,w*.90,.095,l*.542,green);
  for(const s of sides){const x=s*w*.445;f.box(x,2.02,l*.22,.04,1.02,1.02,cream);f.box(x+s*.03,2.02,l*.22,.023,.78,.24,red);f.box(x+s*.031,2.02,l*.22,.023,.24,.78,red);
    f.box(s*w*.42,1.28,l*.238,.045,.054,l*.47,dark);f.box(s*w*.42,.79,-l*.13,.31,.106,.50,steel);}
}
export function fishHouse(f,{size:[w,l,h]}){
  const siding=0x87463d,trim=0xcad6db,shutter=0x57768a;const e=h*.565;
  f.box(0,.15,0,w*.90,.30,l*.92,0x8d8c81);f.box(0,e*.54,0,w*.875,e*.958,l*.90,siding);
  gable(f,0,0,w*.90,l*.905,e,h*.395,0x797771,siding);
  for(const end of sides){const z=end*l*.455;
    for(const s of sides){opening(f,s*w*.25,h*.32,z,w*.168,h*.237,end<0?0:Math.PI);for(const dx of [-.117,.117])f.box(s*w*.25+dx*w,h*.32,z+end*.16,w*.056,h*.260,.10,shutter);
      f.rod([s*w*.487,e-.18,z+end*.19],[0,h*.983,z+end*.19],.095,trim);}
    opening(f,0,h*.718,z,w*.119,h*.16,end<0?0:Math.PI);}
  f.box(-w*.438,h*.228,l*.006,.154,h*.416,w*.121,0x634d40);
  f.box(w*.176,h*.918,-l*.12,.28,h*.119,.39,0x967b69);
  for(const side of sides){for(let i=0;i<5;i++)if(i!==2||side>0)opening(f,side*w*.439,h*.32,l*(-.335+i*.165),w*.139,h*.233,-side*Math.PI/2);
    for(let i=0;i<30;i++)f.box(side*w*.439,e*.53,l*(-.442+i*.0304),.027,e*.91,.022,0xa05447);}
}
export function anyksciai(f,{size:[w,l,h]}){
  const yellow=0xb89c59,trim=0x925943,roof=0x677e87;
  function body(wd,dep,zc,eave,rise){f.box(0,eave/2,zc,wd,eave,dep,yellow);gable(f,0,zc,wd,dep,eave,rise,roof,yellow);for(const s of sides)for(const end of sides)f.box(s*(wd/2-.075),eave/2,zc+end*(dep/2-.075),.18,eave,.18,trim);}
  body(w*.67,l*.636,l*.169,h*.405,h*.18);body(w*.89,l*.34,-l*.302,h*.744,h*.242);
  f.box(0,h*.95,-l*.255,w*.079,h*.10,w*.07,cream);
  for(const s of sides){for(const y of [.215,.546])for(const zz of [-.402,-.264])opening(f,s*w*.449,h*y,l*zz,w*.107,h*.237,-s*Math.PI/2);
    for(let j=0;j<5;j++)opening(f,s*w*.339,h*.21,l*(-.08+j*.12),w*.105,h*.22,-s*Math.PI/2);}
  for(const y of [.22,.557])for(const s of sides)opening(f,s*w*.19,h*y,-l*.474,w*.114,h*.23);
  opening(f,0,h*.803,-l*.474,w*.10,h*.12);
  f.box(w*.342,h*.146,l*.064,.10,h*.29,.90,trim);
  for(const s of sides)f.rod([w*.34,h*.363,l*.064+s*.93],[w*.34,h*.422,l*.064],.095,trim);
}
export function dubingiai(f,{size:[w,l,h]}){
  const d=h*.273,r=hull(f,w,l,d);paint(f,{[0x738385]:0xb96150,[0x606e70]:0xb7b3a3});
  // Upper painted strake follows both the sheer and the stem rake.
  for(const s of sides){const upper=r.map(q=>q[s<0?0:1]);const lower=r.map(q=>{const a=q[s<0?0:1],b=q[s<0?5:2];return a.map((v,i)=>v+(b[i]-v)*.63+(i===0?s*.016:0));});
    for(let i=1;i<r.length;i++)panel(f,[upper[i-1],upper[i],lower[i],lower[i-1]],cream);
    rails(f,upper,.64,.042);}
  f.box(0,d+.61,l*.13,w*.64,1.45,l*.39,cream);bridge(f,0,d+1.30,l*.143,w*.65,l*.185,1.40);
  paint(f,{[0x738385]:cream,[0x606e70]:0x636666});
  f.rod([0,d,l*.29],[0,h*.61,l*.32],w*.071,dark,w*.059);
  for(const [z,top]of [[-.235,h],[.345,h*.822]]){
    f.rod([0,d,l*z],[0,top,l*z+.30],w*.020,0xcebb86,w*.011);
    f.rod([-w*.27,top*.79,l*z+.21],[w*.27,top*.79,l*z+.21],.043,0xcebb86);
    for(const s of sides)f.rod([s*w*.40,d+.45,l*(z+.12)],[0,top*.93,l*z+.30],.025,dark);
  }
  for(const z of [-.135,-.029])f.box(0,d+.08,l*z,w*.50,.22,l*.072,0x9a8c78);
}

export function dange(f,{size:[w,l,h]}){
  const orange=0xd8753f,d=h*.313,r=hull(f,w,l,d);paint(f,{[0x738385]:orange,[0x606e70]:0xac6b47});
  for(const s of sides){
    const pts=r.map(q=>q[s<0?0:1]);rails(f,pts,.60,.038);
    for(let i=1;i<pts.length;i++)f.rod(pts[i-1],pts[i],.103,dark);
    for(let j=0;j<5;j++){const x=s*w*(.36+.12*Math.sin((j+.5)*Math.PI/5));f.egg(x,d-.24,l*(-.314+j*.15),.22,.48,.38,dark);}
  }
  bridge(f,0,d+.08,-.19,w*.72,l*.45,h*.35);paint(f,{[0x738385]:orange,[0x606e70]:orange});
  f.box(0,d+.16,l*.045,w*.79,.28,l*.50,orange);
  for(const s of sides){const x=s*w*.355;for(let j=0;j<4;j++)f.box(x,d+h*.205,l*(-.191+j*.087),.052,h*.128,l*.067,"glass");}
  for(const s of sides)f.rod([s*.52,h*.697,l*.10],[s*.09,h*.945,l*.105],.048,dark);
  f.rod([0,h*.68,l*.105],[0,h,l*.105],.043,steel);f.box(0,h*.89,l*.105,1.39,.084,.11,cream);
}
export function lietuvosAircraft(f,row){
  const [w,l,h]=row.size,an=row.id==="studie-biplane",yak=row.id==="studie-trainer",bell=!an&&!yak;
  const skin=bell?0xd77c3b:an?0x4a594b:0x69765a,light=0x939c83;
  const y=h*(an?.47:yak?.46:.52),r=h*(an?.216:yak?.19:.199);
  const cockpit=an?-.224:yak?-.086:-.162;
  f.hull([[-.429,.72,1],[-.364,.94,1.1],[-.198,1,1.23],[.043,.97,1.11],[.294,.45,.59],[.477,.115,.16]].map(([z,x,dy])=>[z*l,r*x,y+(z>.12?h*.045:0),r*dy]),skin,an?14:12);
  const noseZ=bell?-.414:-.42;
  f.rod([0,y,l*noseZ],[0,y,-l*.473],r*(yak?.94:1.08),bell?steel:skin);
  f.rod([0,y,-l*.476],[0,y,-l*.480],r*.815,dark);
  for(let j=0;j<9;j++){const a=j*2*Math.PI/9;f.rod([r*.35*Math.sin(a),y+r*.35*Math.cos(a),-l*.484],[r*.72*Math.sin(a),y+r*.72*Math.cos(a),-l*.484],r*.083,steel);}
  blades(f,0,y,-l*.497,an?h*.317:h*.412,an?4:2,"prop",dark);
  if(yak){f.egg(0,y+r*.94,cockpit*l,r*1.48,r*.96,l*.349,"glass");canopyFrame(f,{y:y+r*.94,z:cockpit*l,width:r*1.48,height:r*.96,depth:l*.349},[.25,.53,.79],skin);}
  else {
    const zw=an?.105:.097;
    for(const s of sides){
      panel(f,[[s*r*.046,y+r*.62,l*(cockpit-.079)],[s*r*.78,y+r*.64,l*(cockpit-.063)],[s*r*.64,y+r*1.50,l*(cockpit-.022)],[s*r*.046,y+r*1.54,l*(cockpit-.032)]],"glass");
      f.box(s*r*.871,y+r*1.06,l*cockpit,.075,r*.84,zw*l, "glass");
      if(an)for(let j=0;j<4;j++)f.rod([s*r*.956,y+.04,l*(-.127+j*.092)],[s*r*1.035,y+.04,l*(-.127+j*.092)],r*.259,"glass");
    }
    f.box(0,y+r*1.48,l*(cockpit+.015),r*1.45,.095,l*.108,skin);
  }
  for(const s of sides){
    for(const [level,reach]of an?[[y-.22*r,.435],[y+1.67*r,.5]]:[[yak?y-r*.64:y+r*1.32,.50]]){
      f.slab([[0,-l*.231],[s*w*reach*.80,-l*.224],[s*w*reach*.98,-l*.177],[s*w*reach,-l*.102],[s*w*reach*.91,-l*.035],[0,l*.048]],level,w*.007,skin);
    }
    if(an){for(const z of [-.158,-.050])f.rod([s*w*.288,y-r*.22,l*z],[s*w*.30,y+r*1.67,l*(z-.009)],w*.005,skin);}
    if(bell)for(const z of [-.175,-.042])f.rod([s*r*.72,y-r*.68,l*.007],[s*w*.32,y+r*1.34,l*z],w*.0035,skin);
    f.slab([[0,l*.284],[s*w*.139,l*.318],[s*w*.175,l*.397],[s*w*.156,l*.442],[0,l*.446]],y+r*.11,.074,skin);
    const zMain=l*(yak?.053:-.204);f.rod([s*r*.69,y-r*.47,l*(yak?.019:-.129)],[s*w*.105,h*.108,zMain],.059,steel);
    wheel(f,s*w*.105,h*.10,zMain,h*.10);
    if(bell)f.egg(s*w*.105,h*.149,zMain,.39,.48,l*.110,skin);
    if(yak)f.egg(s*w*.393,y-r*.64+w*.01,-l*.095,w*.11,.04,l*.07,light);
  }
  fin(f,0,y+r*.09,l*.272,l*.21,h*(an?.50:.42),skin,.42);
  const zTail=l*(yak?-.304:.382);wheel(f,0,h*.044,zTail,h*.044);
  f.rod([0,y-r*.58,zTail+(yak?.18:-.15)],[0,h*.044,zTail],.04,dark);
}
