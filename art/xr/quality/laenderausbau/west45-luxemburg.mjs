import {luxtram} from "./luxemburg-urbos.mjs";
import {luxService} from "./west45-luxemburg-dienst.mjs";
import {Color} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {hull,rails,bridge} from "../kroatien/jadran.mjs";
import {opening,gate,gable} from "../tschechien/standort.mjs";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";

const sides=[-1,1],white=0xe3e4dc,red=0xbb3c3b,navy=0x32444d,steel=0x66747a,glass=0x47626c;
function paint(f,ink){
  const color=new Color();
  for(const part of f.parts){const attr=part.attributes.color,old=color.fromBufferAttribute(attr,0).getHex();
    if(ink[old]===undefined)continue;
    color.setHex(ink[old]);for(let i=0;i<attr.count;i++)attr.setXYZ(i,color.r,color.g,color.b);}
}
function ferry(f,{size:[w,l,h]}){
  const deck=h*.239,rings=hull(f,w,l,deck,true);
  paint(f,{[0x738385]:white,[0x606e70]:0x485054});
  for(const s of sides){
    const x=s*w*.435;
    const path=[[-.40,.30],[-.34,.44],[-.25,.63],[-.14,.77],[.13,.77],[.25,.64],[.36,.40],[.40,.29]];
    for(let j=1;j<path.length;j++){
      const [z0,y0]=path[j-1],[z1,y1]=path[j];
      panel(f,[[x,h*y0,l*z0],[x,h*y1,l*z1],[x,h*y1+.43,l*z1],[x,h*y0+.43,l*z0]],white);}
    rails(f,rings.map(p=>p[s<0?0:1]),.95,.045);
    for(const t of sides){f.box(s*w*.32,deck*.87,t*l*.46,w*.29,.11,l*.135,steel,t*.085);}
    for(const z of [-.13,.13])f.rod([x,deck,l*z],[x,h*.77,l*z],.11,white);}
  f.box(w*.345,h*.45,0,w*.19,h*.40,l*.29,white);
  bridge(f,w*.31,h*.67,0,w*.30,l*.24,h*.21);
  f.box(w*.31,h*.895,0,w*.33,.14,l*.25,red);
  f.rod([w*.34,h*.88,.63],[w*.34,h,.63],.05,steel);
}
function canoe(f,{size:[w,l,h]}){
  const stations=[[-.50,.018,.96],[-.42,.267,.83],[-.22,.452,.72],[0,.5,.67],[.22,.452,.72],[.42,.267,.83],[.50,.018,.96]];
  for(let j=1;j<stations.length;j++)for(const s of sides){
    const point=([z,b,y],q)=>[s*w*b*q,h*(q>.8?y:q>.3?.25:.13),z*l];
    const a=stations[j-1],b=stations[j];for(const [lo,hi] of [[0,.65],[.65,1]])panel(f,[point(a,lo),point(b,lo),point(b,hi),point(a,hi)],red);
    seam(f,[point(a,1),point(b,1)],.020,navy);}
  f.box(0,h*.20,0,w*.47,.045,l*.56,0x975147);
  for(const z of [-.22,.22])f.box(0,h*.57,z*l,w*.81,.055,l*.076,navy);
  for(const s of sides){f.rod([s*.23,h*.64,-l*.29],[s*.12,h*.76,l*.16],.018,0xba9e72);
    f.egg(s*.11,h*.77,l*.196,.135,.035,.40,0x484a45);}
}
function freight(f,{size:[w,l,h]}){
  const d=h*.25;hull(f,w,l,d,true);paint(f,{[0x738385]:navy,[0x606e70]:0x586061});
  const zA=-l*.36,zB=l*.233;
  f.box(0,d+.08,(zA+zB)/2,w*.80,.10,zB-zA,0x75665e);
  for(const s of sides){f.box(s*w*.425,d+.58,(zA+zB)/2,.16,1.17,zB-zA,0x914a42);
    for(const z of [zA,zB])f.box(0,d+.59,z,w*.85,1.18,.16,0x914a42);
    rails(f,[[s*w*.47,d,l*.251],[s*w*.47,d,l*.44]],.83,.059);}
  f.box(0,d+.8,l*.349,w*.82,1.62,l*.18,white);bridge(f,0,d+1.60,l*.362,w*.72,l*.092,1.57);
  f.rod([0,d+3.18,l*.352],[0,h,l*.353],.075,navy);
  f.box(0,h-.35,l*.35,w*.29,.085,.10,white);
}
function locomotive(f,{size:[w,l,h]}){
  const top=h*.82,a=l*.496;
  f.box(0,h*.23,0,w*.79,h*.18,l*.91,navy);
  f.box(0,h*.53,0,w*.938,h*.58,l*.76,0xb9bec1);
  for(const s of sides){
    const face=[[0,h*.26,s*a],[0,h*.52,s*a],[0,h*.82,s*l*.416],[0,h*.81,s*l*.339],[0,h*.25,s*l*.349]];
    for(const t of sides){
      panel(f,face.map(([x,y,z])=>[t*w*.468,y,z]),red);
      panel(f,[[t*.038,h*.55,s*a],[t*w*.432,h*.55,s*(a-.055)],[t*w*.423,h*.753,s*l*.435],[t*.038,h*.76,s*l*.434]],glass);
      panel(f,[[t*w*.470,h*.55,s*l*.479],[t*w*.470,h*.55,s*l*.36],[t*w*.470,h*.743,s*l*.363],[t*w*.470,h*.743,s*l*.429]],glass);
      f.box(t*w*.352,h*.396,s*(a+.025),.265,.17,.057,white);
      for(const d of [-.061,.061])f.wheel(t*w*.362,h*.104,l*(s*.298+d),h*.104,w*.138);
    }
    f.box(0,h*.415,s*a,w*.932,h*.284,.14,red);
    f.box(0,h*.258,s*a,w*.91,h*.07,.17,navy);
    f.box(s*w*.475,h*.331,0,.062,.21,l*.738,red);
    for(let j=0;j<9;j++)f.box(s*w*.467,h*.758,l*(-.24+j*.06),.073,.189,l*.045,steel);
    const z=s*l*.245;
    for(const t of sides){f.rod([t*.27,top+.06,z-.88],[t*.27,h*.953,z+.47],.038,navy);
      f.rod([t*.27,h*.953,z+.47],[t*.27,h*.99,z-.14],.038,navy);}
    f.box(0,h*.99,z-.14,w*.66,.055,.12,navy);}
  f.box(0,top,0,w*.91,.13,l*.844,steel);
  for(const z of [-.058,.087])f.box(0,top+.105,l*z,w*.66,.13,l*.11,navy);
}
function townHouse(f,{size:[w,d,h]}){
  const e=h*.68;
  f.box(0,e*.5,0,w,e,d,0xd5c7af);gable(f,0,0,w,d,e,h-e,0x59636b,0xd5c7af);
  for(const s of sides){
    for(const z of [-.29,0,.29])for(const y of [.20,.51])opening(f,s*w*.505,h*y,d*z,1.1,2.12,-s*Math.PI/2);
    for(const x of [-.30,0,.30]){opening(f,x*w,h*.51,s*d*.503,1.15,1.98,s<0?0:Math.PI);
      if(x||s>0)opening(f,x*w,h*.196,s*d*.503,1.13,2.0,s<0?0:Math.PI);}
    for(const x of [-.132,.132])opening(f,x*w,h*.765,s*d*.503,.73,1.13,s<0?0:Math.PI);}
  gate(f,0,-d*.503,w*.16,h*.27);
  f.box(-w*.181,h*.900,d*.29,.92,h*.24,.83,0x827c70);
}
function mill(f,{size:[w,d,h]}){
  const e=h*.85;
  f.box(0,e*.5,0,w,e,d,0x764f40);gable(f,0,0,w,d,e,h-e,0x646a68,0x89594a);
  for(const s of sides)for(let j=0;j<14;j++){
    const z=d*((j+.5)/14-.5),x=s*w*.505;
    for(const y of [.23,.73])f.box(x,h*y,z,.15,h*.206,d*.062,glass);
    f.box(x+s*.10,h*.45,z-d*.033,.13,h*.83,.20,navy);
    for(const y of [.34,.625])f.box(x+s*.13,h*y,z,.14,.14,d/14,navy);
    f.rod([x+s*.11,h*.36,z-d*.027],[x+s*.11,h*.61,z+d*.025],.076,steel);}
}
function basket(f,{size:[w,l,h]}){
  const stations=[[-.50,.32],[-.43,.46],[-.32,.50],[.28,.50],[.43,.47],[.50,.34]],orange=0xd26132;
  for(const s of sides)for(let i=1;i<stations.length;i++){
    const [a,b]=stations[i-1],[c,d]=stations[i];
    const p=(x,z,y)=>[s*w*x,y,l*z];
    panel(f,[p(b*.73,a,.02),p(d*.73,c,.02),p(d,c,h*.95),p(b,a,h*.95)],orange);
    seam(f,[p(b,a,h),p(d,c,h)],.013,orange);}
  for(const t of sides){
    const z=t*l*.5;
    panel(f,[[-w*.23,.018,z],[w*.23,.018,z],[w*.33,h*.95,z],[-w*.33,h*.95,z]],orange);
    f.rod([-w*.33,h,z],[w*.33,h,z],.014,orange);}
  f.box(0,.047,0,w*.75,.07,l*.90,orange);f.box(0,.099,0,w*.66,.04,l*.73,0x303537);
  for(const z of [-.22,.14]){f.box(0,h*.81,z*l,w*.89,.022,.066,0x414647);f.box(0,h*.858,z*l,.078,.018,.069,steel);}
  for(const s of sides)for(const z of [-.34,-.105,.16,.37])f.box(s*w*.479,h*.70,z*l,.024,.028,.124,navy);
}
function divers(f){
  figure(f,{family:"pilot",headwear:"bare"});paint(f,{[0x55604c]:0xad3238});
  f.egg(0,1.625,.008,.32,.33,.30,0xc4cf51);
  f.egg(0,1.612,-.138,.236,.087,.066,navy);
  f.rod([0,1.01,.185],[0,1.38,.185],.10,navy);
  f.egg(0,1.38,.182,.20,.13,.20,navy);
  for(const s of sides){seam(f,[[s*.138,1.35,.10],[s*.164,1.34,-.085],[s*.132,1.06,-.160]],.037,navy);
    f.box(s*.13,.78,-.041,.159,.203,.098,navy);}
}
function serviceTruck(f,{id,size:[w,l,h]}){
  const fire=id==="cgdis-fire",tire=w*(fire?.19:.164),floor=tire*1.68,bodyStart=l*(fire?-.11:-.17);
  const front=-l*(fire?.489:.424),cabEnd=bodyStart-.043;
  chassis(f,w,l,tire,[-.314,.293]);
  cab(f,w*.88,front,cabEnd,floor,h*.849,fire?.27:.70,red,true);
  if(!fire){f.box(0,h*.365,-l*.441,w*.845,h*.178,l*.107,red,-.128);lamps(f,w,h*.419,-l*.493);}
  else{f.box(0,h*.337,-l*.491,w*.71,.31,.08,navy);lamps(f,w,h*.379,-l*.491);
    for(const s of sides){f.box(s*w*.449,h*.65,-l*.17,.048,h*.235,l*.076,glass);}}
  const rear=l*.486,bodyDepth=rear-bodyStart,center=(rear+bodyStart)*.5;
  f.box(0,(h*.927+floor)*.5,center,w*.961,h*.927-floor,bodyDepth,red);
  for(const s of sides){const x=s*w*.486;f.box(x,h*.39,center,.034,h*.072,bodyDepth*.985,0xe6ba4c);
    if(fire){for(let j=0;j<3;j++){
      const z=bodyStart+bodyDepth*(j+.5)/3;
      f.box(x,h*.668,z,.053,h*.367,bodyDepth*.302,0x949c96);
      for(let b=0;b<8;b++)f.box(x+s*.031,h*(.499+b*.045),z,.023,.026,bodyDepth*.30,steel);
      f.box(x+s*.043,h*.502,z,.024,.047,bodyDepth*.15,navy);}
      f.box(s*w*.33,h*.951,center,.076,.087,bodyDepth*.95,steel);
    }else{for(let j=0;j<4;j++)f.box(x,h*(.417+.077*j),center+bodyDepth*(.08+j*.045),.041,h*.063,bodyDepth*(.18+j*.037),white);
      f.box(x,h*.68,bodyStart+bodyDepth*.22,.041,h*.26,bodyDepth*.28,red);}
    f.box(s*w*.33,h*.883,-l*.233,.16,.137,.26,0x446d9f);
    // Alternating chevrons on each rear door.
    for(let j=0;j<5;j++){const y=h*(.30+j*.111);
      panel(f,[[0,y,rear+.03],[s*w*.46,y+h*.17,rear+.03],[s*w*.46,y+h*.218,rear+.03],[0,y+h*.048,rear+.03]],0xe6be4c);}
    f.box(s*w*.478,h*.635,rear+.041,.076,h*.35,.046,red);}
  f.box(0,h*.512,rear+.043,.034,h*.74,.041,navy);
}
function floodTent(f,{size:[w,l,h]}){
  const station=(z,s)=>[[s*w*.50,0,z],[s*w*.50,h*.61,z],[s*w*.38,h*.86,z],[s*w*.15,h*.984,z],[0,h,z]];
  const cloth=0xc98749,trim=0x776e5f;
  for(const s of sides){const a=station(-l*.5,s),b=station(l*.5,s);
    for(let j=1;j<a.length;j++)panel(f,[a[j-1],b[j-1],b[j],a[j]],cloth);
    for(const z of [-.48,-.18,.16,.48])seam(f,station(l*z,s),.033,trim);
    for(const z of [-l*.50,l*.50]){const q=station(z,s);panel(f,[...q,[0,h*.67,z],[s*w*.214,h*.67,z],[s*w*.214,0,z]],cloth);}
  }
}
function simpleMarker(f,{size:[w,,h]}){
  const green=0x4a8668;f.rod([0,.025*h,0],[0,.20*h,0],w*.41,green,w*.5);
  f.rod([0,.20*h,0],[0,.60*h,0],w*.50,green,w*.35);
  f.rod([0,.60*h,0],[0,.93*h,0],w*.35,green,w*.25);
  f.rod([0,.93*h,0],[0,h,0],w*.25,green,w*.25);
  for(const s of sides){f.rod([s*w*.095,h,0],[s*w*.081,h*1.04,0],.025,steel);}
}
const drawings={...luxService,luxtram,"sankta-maria-ii":ferry,mosel:freight,sauer:canoe,"cfl-4000":locomotive,altstadt:townHouse,belval:mill,"luftrettung-stretcher":basket,"cgdis-lifeguard":divers,"cgdis-fire":serviceTruck,samu:serviceTruck,bevolkerungsschutz:floodTent,"mosel-buoy":simpleMarker};
export function luxDrawing(f,row){const draw=drawings[row.id];if(draw){draw(f,row);return true;}return false;}

// Luxembourg-specific surface details on shared base geometry.
export function luxFinish(f,{id,size:[w,l,h]}){
  if(id==="cgdis"){paint(f,{[0x373f41]:0xb43e3c,[0x475d63]:0xa03c36,[0xd7d2b7]:0xa74841});
    for(const s of sides)for(let j=0;j<3;j++)seam(f,[[s*w*.42,h*.475,l*(-.20+j*.15)],[s*w*.49,h*.443,l*(-.17+j*.15)],[s*w*.48,h*.45,l*(-.11+j*.15)]],.016,navy);}
  if(id==="cgdis-fireman"){paint(f,{[0xd1b967]:0xbec6c6,[0xc6b66b]:0x515558});
    for(const s of sides)f.egg(s*.138,1.605,-.01,.055,.097,.089,red);}
  if(id==="luftrettung")paint(f,{[0x475f73]:0x374f82});
  if(id==="naturverwaltung")paint(f,{[0x475f73]:0x576653,[0xc67842]:0x657150});
  if(id==="mosel-tractor"){
    paint(f,{[0x56745b]:0x3b6a91});
    for(const s of sides){for(const z of [.014,.293])f.rod([s*w*.304,h*.60,l*z],[s*w*.299,h*1.11,l*z],.029,navy);
      panel(f,[[s*w*.299,h*.69,l*.027],[s*w*.299,h*1.08,l*.027],[s*w*.299,h*1.08,l*.282],[s*w*.299,h*.69,l*.282]],glass);}
    f.box(0,h*.884,l*.022,w*.58,h*.403,.026,glass,-.07);f.box(0,h*1.122,l*.16,w*.73,.09,l*.323,0x356389);}
  if(id==="luxembourg-air-rescue"||id==="luxair-boeing-737-800"){
    const small=id==="luxembourg-air-rescue",b=w*(small?.068:.054),deep=h*(small?.18:.159),body=h*.37;
    if(small){
      const attr=f.parts[0].attributes,ink=new Color(0x304878);
      for(let j=0;j<attr.position.count;j+=3){
        const z=(attr.position.getZ(j)+attr.position.getZ(j+1)+attr.position.getZ(j+2))/(3*l);
        const y=(attr.position.getY(j)+attr.position.getY(j+1)+attr.position.getY(j+2))/3;
        if(z<-.38||z<.01&&y>body+deep*(.11+(z+.38)*1.36))for(let k=j;k<j+3;k++)attr.color.setXYZ(k,ink.r,ink.g,ink.b);}
    }
    for(const s of sides){
      if(small){paint(f,{[0x508c9f]:white});
        f.egg(s*w*.088,body+deep*.21,l*.237,w*.088,deep*.95,l*.182,red);
        f.box(s*.122,h*.865,l*.427,.041,.091,l*.061,red);}
      else{
        const pos=(z,t)=>[s*.124,h*t,l*z];
        panel(f,[pos(.354,.759),pos(.391,.883),pos(.445,.890),pos(.442,.763)],0xe8e7e0);
        panel(f,[pos(.389,.885),pos(.420,.977),pos(.458,.96),pos(.449,.89)],0xb5464d);
      }
      const zn=-l*.441;panel(f,[[s*b*.04,body+deep*.448,zn],[s*b*.63,body+deep*.41,zn+l*.02],[s*b*.781,body+deep*.757,zn+l*.058],[s*b*.13,body+deep*.812,zn+l*.031]],0x334c59);}}
  if(id==="luxair-dhc-8-q400"){
    const y=h*.42,deep=h*.205,b=w*.072;
    for(const s of sides){for(let j=0;j<16;j++){
      const q=-.283+j*.032,r=q<-.02?.932+.068*(q+.285)/.265:1-.12*(q+.02)/.24;
      f.egg(s*b*r*.978,y+deep*.188,l*q,.091,.265,.287,0x476572);}
      const pts=(zs,heights)=>zs.map((z,i)=>[s*.13,h*heights[i],l*z]);
      panel(f,pts([.252,.454,.462,.366],[.555,.559,.67,.789]),0x56a6ad);
      panel(f,pts([.361,.460,.468,.406],[.785,.69,.741,.90]),0xe7e8df);
      panel(f,pts([.398,.468,.483,.437],[.899,.773,.899,.984]),red);}
  }
  if(id==="cgdis-pump"){
    f.box(0,h*.83,l*.102,w*.64,h*.246,l*.50,0x3c4246);
    for(const s of sides){f.rod([s*w*.18,h*.407,-l*.32],[s*w*.20,h*.422,-l*.50],.083,0xc4c6bf);
      f.rod([s*w*.19,h*.44,-l*.32],[s*w*.19,h*.45,-l*.33],.114,steel);}}
  if(id==="a400"){
    f.parts.shift();const grey=0x7c8689;
    f.hull([[-22.49,.27,4.56,.30],[-22.27,.86,4.56,.85],[-21.78,1.40,4.66,1.31],[-20.9,1.82,4.72,1.68],[-19.1,2.15,4.83,1.94],[-16.25,2.63,4.80,2.39],[-12.2,2.84,4.69,2.76],[6.5,2.84,4.69,2.79],[11.9,2.34,5.05,2.32],[17.1,1.04,6.16,1.10],[20.4,.28,6.78,.31]],grey,24);
    f.hull([[-22.52,.29,4.55,.31],[-22.30,.86,4.56,.85],[-21.80,1.412,4.66,1.318],[-21.35,1.65,4.70,1.52]],0x515c60,24);
    for(const s of sides){f.egg(s*2.58,2.65,1.91,2.36,2.10,12.85,grey);
      const corners=[[.05,6.40,-20.03],[1.11,6.23,-19.61],[1.72,6.12,-18.96],[2.14,5.94,-18.02],[2.38,5.88,-16.97]];
      const tops=[[.05,6.99,-18.11],[1.13,6.87,-17.94],[1.71,6.68,-17.47],[2.13,6.57,-16.79],[2.38,6.45,-15.96]];
      for(let i=1;i<corners.length;i++){const p=[corners[i-1],corners[i],tops[i],tops[i-1]].map(([x,y,z])=>[s*x,y,z]);panel(f,p,0x314955);seam(f,[...p,p[0]],.054,grey);}}}
}


