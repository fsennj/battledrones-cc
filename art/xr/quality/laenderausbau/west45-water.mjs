import {bridge,hull,mast,rails} from "../kroatien/jadran.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {Color} from "three";
const sides=[-1,1],steel=0x76868b,deck=0x586869,wood=0x8e6e4e,linen=0xd7d2b7,glass=0x526d77;
function hullInk(f,start,ink,top){
  const colour=new Color();
  for(const part of f.parts.slice(start)){const a=part.attributes.color,original=colour.fromBufferAttribute(a,0).getHex();
    if(original!==0x738385&&original!==0x606e70)continue;
    colour.setHex(original===0x738385?ink:top);for(let j=0;j<a.count;j++)a.setXYZ(j,colour.r,colour.g,colour.b);}
}
function rig(f,x,y,z,height,width,ink,hasYards){
  f.rod([x,y,z],[x,y+height,z+height*.055],width*.024,wood,width*.011);
  for(const s of sides){
    seam(f,[[s*width*.41,y,z+width*.41],[x,y+height*.78,z+height*.045],[s*width*.40,y,z-width*.34]],width*.008,0x53574e);
    for(let j=1;j<=7;j++){const t=j/10;f.rod([s*width*.41*(1-t),y+height*.78*t,z+width*.4*(1-t)+height*.045*t],[s*width*.40*(1-t),y+height*.78*t,z-width*.34*(1-t)+height*.045*t],width*.005,wood);}
  }
  if(hasYards)for(const [level,span] of [[.48,.99],[.68,.78],[.85,.54]]){
    const cy=y+height*level,cz=z+height*.055*level;
    f.rod([-width*span*.5,cy,cz],[width*span*.5,cy,cz],width*.017,wood);
    const low=cy-height*.12;
    panel(f,[[-width*span*.49,cy-.04,cz],[0,cy-.04,cz],[0,low,cz-width*.07],[-width*span*.42,low+.10,cz]],ink);
    panel(f,[[0,cy-.04,cz],[width*span*.49,cy-.04,cz],[width*span*.42,low+.10,cz],[0,low,cz-width*.07]],ink);
  }
}
function rabelo(f){
  // Loaded river passage with the square sail taken down, as in the Douro archive.
  const stations=[[-10.25,.03,1.67],[-9.4,.68,1.39],[-7.9,1.36,1.10],[-5,1.96,.96],
    [-1.4,2.15,.96],[2.8,2.04,1.05],[5.5,1.77,1.35],[7.35,1.23,1.65],[9.23,.59,2.08],[10.25,.07,2.37]];
  const section=([z,b,y])=>[[-b,y,z],[b,y,z],[b*.76,.15,z],[-b*.76,.15,z]];
  for(let i=1;i<stations.length;i++){
    const a=section(stations[i-1]),b=section(stations[i]);
    for(let j=0;j<4;j++)panel(f,[a[j],a[(j+1)%4],b[(j+1)%4],b[j]],j===0?0x786348:0x5a4a3c);
    for(const s of sides)for(const v of [.16,.46,.73,1]){
      const point=([z,b,y])=>[s*b*(.76+.24*v),.15+(y-.15)*v,z];seam(f,[point(stations[i-1]),point(stations[i])],.032,0x8a7356);}
  }
  function cask(x,y,z){
    const start=f.parts.length;
    f.hull([[-.63,.39,0,.39],[-.48,.49,0,.49],[0,.55,0,.55],[.48,.49,0,.49],[.63,.39,0,.39]],wood,16);
    for(const [ax,rad] of [[-.48,.496],[-.19,.543],[.19,.543],[.48,.496]])
      f.rod([0,0,ax-.026],[0,0,ax+.026],rad,0x575854);
    for(const g of f.parts.slice(start))g.rotateY(Math.PI/2).translate(x,y,z);
  }
  for(const s of sides){
    for(let j=0;j<10;j++)cask(s*.72,1.49,-5.55+j*1.04);
    for(let j=0;j<8;j++)cask(s*.72,2.40,-4.94+j*1.04);
  }
  const deckY=3.25;
  for(const s of sides){
    for(const z of [4.42,6.56])f.rod([s*.92,1.28,z],[s*1.03,deckY,z],.083,wood);
    seam(f,[[s*.92,1.32,4.44],[s*1.03,deckY,6.56]],.071,wood);}
  for(let j=0;j<8;j++)f.box(0,deckY,4.40+j*.31,2.28,.12,.29,wood);
  f.rod([0,2.91,8.15],[0,3.63,8.15],.13,wood);
  f.rod([0,3.77,3.00],[0,.63,16.20],.135,wood,.18);
  panel(f,[[-.15,.81,15.45],[.15,.81,15.45],[.34,.40,17.30],[-.34,.40,17.30]],0x69533c);
}
function sailing(f,r){
  const {recipe:k,country,size:[w,l,h]}=r,open=k==="longboat"||k==="lug"||k==="canoe",viking=k==="longboat",tall=!open,galleon=k==="galleon";
  const free=h*(k==="canoe"?.73:viking?.072:k==="lug"?.102:galleon?.135:.112);
  const rings=hull(f,w,l,free);hullInk(f,0,tall&&!galleon?(country==="IE"?0x333834:0xdbdacf):0x5b4b3e,wood);
  for(const s of sides){const lip=rings.map(r=>r[s<0?0:1]);seam(f,lip,w*.015,wood);
    if(open)for(let j=1;j<4;j++)seam(f,lip.map(([x,y,z])=>[x*(1-.064*j),y*(1-j*.16),z]),w*.009,0xa08666);
    else rails(f,lip,.74,.047);}
  if(open){const count=viking?15:k==="canoe"?3:5;
    for(let j=0;j<count;j++){const z=(j/(count-1)-.5)*l*.67;f.box(0,free+.015,z,w*(.85-Math.abs(z/l)*.8),free*.11,l*.018,0xa78a68);}
    if(k==="canoe"){for(const s of sides){f.rod([s*w*.14,free+.12,-l*.34],[s*w*.21,free+.15,l*.19],w*.014,wood);
      f.egg(s*w*.21,free+.15,l*.23,w*.13,w*.035,l*.12,wood);}return;}
    if(viking)for(const s of sides)seam(f,[[0,free*.75,s*l*.41],[0,free*1.09,s*l*.49],[0,free*1.75,s*l*.51],[0,free*1.93,s*l*.495]],w*.04,wood);
    if(country==="PT"){
      for(const x of [-w*.19,w*.19])for(let i=0;i<3;i++){
        const z=l*(-.12+i*.089),y=free+w*.101;
        f.hull([[z-.49,.32,y,.32],[z-.35,.39,y,.39],[z+.35,.39,y,.39],[z+.49,.32,y,.32]],wood,12);
        f.parts.at(-1).translate(x,0,0);for(const zz of [z-.36,z+.36])f.rod([x,y,zz-.038],[x,y,zz+.038],.39,0x53544b);}
      f.box(0,free+h*.185,l*.34,w*.73,.13,l*.15,wood);
      for(const s of sides)for(const zz of [.27,.39])f.rod([s*w*.29,free,l*zz],[s*w*.29,free+h*.185,l*zz],w*.021,wood);
      f.rod([0,free+h*.23,l*.22],[0,free*.65,l*.55],w*.029,wood);
    }
    const cy=h*.91,z=-l*.10;f.rod([0,free,z],[0,cy,z+l*.02],w*.021,wood);
    if(viking||country==="PT"){f.rod([-w*.88,cy,z],[w*.88,cy,z],w*.022,wood);
      for(let j=0;j<7;j++){const a=(j/7-.5)*w*1.64,b=((j+1)/7-.5)*w*1.64;
        panel(f,[[a,cy,z],[b,cy,z],[b*.9,free+h*.22,z-l*.025],[a*.9,free+h*.22,z-l*.025]],viking&&j%2?0xae6552:linen);}}
    else{panel(f,[[0,cy,z],[.03,free+h*.14,z],[.12,free+h*.22,l*.33]],0x9e523c);
      panel(f,[[0,cy*.84,z-.01],[0,free+h*.16,z-.12],[0,free+h*.11,-l*.43]],0x9e523c);}
    return;
  }
  const count=k==="sail4"?4:3;
  f.box(0,free*1.12,l*.32,w*.78,free*.37,l*.23,galleon?0x81583e:linen);
  for(const s of sides)for(let i=0;i<(galleon?13:9);i++)f.box(s*w*(.456-.07*Math.abs(i/12-.5)),free*.79,l*(-.31+i*(galleon?.052:.077)),.06,free*.13,l*.025,0x344240);
  if(galleon){for(let j=0;j<3;j++){f.box(0,free*(1.3+.21*j),l*.42,w*(.80-j*.07),free*.23,l*.12,wood);
    for(let i=-2;i<=2;i++)f.box(i*w*.115,free*(1.33+.21*j),l*.485,w*.075,free*.094,.06,country==="SE"?0xb28d50:0x547d72);}}
  for(let i=0;i<count;i++){
    const z=l*(-.30+i*(count===4?.178:.25)),height=h*(.77-Math.abs(i-1)*.075),bottom=free*1.1;
    const square=country==="BE"||country==="ES"?i===0:i<count-1||country==="FI";
    rig(f,0,bottom,z,height,w*1.23,linen,square);
    if(!square||country==="ES"){
      const foot=bottom+height*.17,reach=l*(count===4?.146:.188),top=bottom+height*.59;
      f.rod([0,top,z],[.15,top+height*.14,z+reach*.67],w*.014,wood);
      f.rod([0,foot,z],[.17,foot,z+reach],w*.017,wood);
      panel(f,[[0,foot+.04,z],[.17,foot+.04,z+reach],[.15,top+height*.14,z+reach*.67],[0,top,z]],linen);
    }
    if(country==="PT"&&square){
      const y=bottom+height*.405,zz=z-w*.072;
      f.box(0,y,zz,w*.20,w*.041,.036,0xa44e42);f.box(0,y,zz,w*.041,w*.20,.038,0xa44e42);}
  }
  seam(f,[[0,free,-l*.38],[0,free*1.9,-l*.57],[0,h*.82,-l*.28]],w*.014,0x67614c);
}
function cabin(f,x,y,z,w,l,h,ink){
  f.box(x,y+h*.49,z,w,h,l,ink);f.box(x,y+h,z,w*1.025,h*.07,l*1.019,deck);
  for(const s of sides)for(let i=0;i<Math.max(3,Math.min(14,Math.round(l/2)));i++){
    const n=Math.max(3,Math.min(14,Math.round(l/2)));f.box(x+s*w*.502,y+h*.61,z+l*((i+.5)/n-.5),.045,h*.40,l*.69/n,glass);}
}
export function water(f,row){
  const {recipe:k,country,size:[w,l,h]}=row;
  if(row.id==="barco-rabelo")return rabelo(f);
  if(["sail3","sail4","galleon","longboat","lug","canoe"].includes(k))return sailing(f,row);
  if(k==="sub"){f.hull([[-l*.5,.01,h*.30,.05],[-l*.46,w*.31,h*.30,h*.20],[-l*.32,w*.5,h*.31,h*.29],[l*.20,w*.50,h*.31,h*.31],[l*.39,w*.32,h*.32,h*.20],[l*.48,.09,h*.32,.07]],0x444f50,20);
    f.hull([[-l*.15,.1,h*.57,.1],[-l*.11,w*.123,h*.66,h*.19],[l*.005,w*.14,h*.65,h*.18],[l*.035,.12,h*.65,.11]],0x4a5557);
    for(const [i,m] of [0,.028,.061].entries())f.rod([0,h*.75,l*(-.117+m)],[0,h*(1-i*.06),l*(-.117+m)],w*.013,steel);
    for(const s of sides){
      f.slab([[0,-l*.1],[s*w*.47,-l*.08],[s*w*.47,-l*.05],[0,-l*.055]],h*.63,.08,deck);
      if(country==="ES")f.slab([[0,l*.32],[s*w*.68,l*.38],[s*w*.62,l*.43],[0,l*.405]],h*.31,.09,deck);
      else for(const lean of [-1,1]){f.slab([[0,l*.32],[s*w*.63,l*.38],[s*w*.57,l*.43],[0,l*.405]],0,.09,deck);f.parts.at(-1).rotateZ(lean*Math.PI/4).translate(0,h*.31,0);}
    }
    if(country==="ES")f.box(0,h*.35,l*.382,.10,h*.57,l*.068,deck,-.2);return;}
  if(k==="solar"){
    for(const s of sides){f.egg(s*w*.37,h*.17,0,w*.24,h*.28,l*.99,0xe1e0d6);
      for(let j=0;j<4;j++)f.rod([s*w*.42,h*.30,(j/3-.5)*l*.80],[s*w*.42,h*.90,(j/3-.5)*l*.80],.055,steel);}
    f.box(0,h*.31,0,w*.98,.17,l*.94,wood);
    if(country==="LU"){
      for(const end of sides){
        f.box(0,h*.91,end*l*.233,w,.13,l*.431,0xe3e3dd);
        for(let j=0;j<4;j++)for(const s of sides)
          f.box(s*w*.236,h*.925+.07,l*(end*.233+(j-1.5)*.103),w*.448,.040,l*.095,0x465c69);}
    }else{
      f.box(0,h*.91,0,w,.13,l*.91,linen);
      for(let j=0;j<8;j++)for(const s of sides)f.box(s*w*.239,h*.945,(j/8-.436)*l*.89,w*.455,.040,l*.1,0x3d5262);
      for(let j=0;j<5;j++)f.box(0,h*.47,(j/5-.40)*l*.75,w*.77,.16,.53,wood);
    }
    if(country==="LU"){
      const hullWhite=0xe8e9df,navy=0x3d525f;
      const fore=[[-.49,-.37],[-.48,-.435],[-.39,-.482],[-.24,-.49],[.24,-.49],[.39,-.482],[.48,-.435],[.49,-.37]];
      f.slab(fore.map(([x,z])=>[x*w,z*l]),h*.32,h*.13,hullWhite);
      f.slab(fore.map(([x,z])=>[x*w*.995,z*l]),h*.45,.047,0xc5cecb);
      for(const s of sides){
        f.hull([[-l*.49,.075,h*.31,.13],[-l*.43,w*.092,h*.28,h*.18],[-l*.34,w*.106,h*.26,h*.20],[l*.44,w*.106,h*.26,h*.20],[l*.49,w*.093,h*.26,h*.18]],hullWhite,12);
        f.parts.at(-1).translate(s*w*.385,0,0);
        seam(f,[[s*w*.395,h*.37,-l*.49],[s*w*.479,h*.37,-l*.43],[s*w*.491,h*.37,l*.47]],.062,navy);
        f.box(s*w*.469,h*.46,0,.10,h*.29,l*.86,hullWhite);
        for(let i=0;i<6;i++){
          const zz=l*(-.365+.132*i);
          f.rod([s*w*.468,h*.52,zz],[s*w*.468,h*.70,zz],.039,steel);
          f.rod([s*w*.46,h*.573,zz],[s*w*.46,h*.573,zz+.130*l],.021,steel);}
        seam(f,[[s*w*.462,h*.695,-l*.39],[s*w*.462,h*.695,l*.426]],.044,steel);
        panel(f,[[s*w*.442,h*.58,-l*.345],[s*w*.442,h*.89,-l*.29],[s*w*.44,h*.89,-l*.018],[s*w*.44,h*.58,-l*.018]],0x7b9294);
        for(const zz of [-.29,-.16,-.018])f.rod([s*w*.444,h*.58,l*zz],[s*w*.444,h*.884,l*zz],.052,hullWhite);
        for(let j=0;j<3;j++){
          const z=l*(.09+j*.105);f.box(s*w*.245,h*.505,z,w*.28,.10,.35,0x9c624b);
          f.box(s*w*.245,h*.58,z+.14,w*.28,.44,.07,0xa66a51,-.10);}
        f.box(s*w*.43,h*.70,-l*.017,.14,h*.44,.19,hullWhite);
        for(const dz of [-.245,.22])f.box(s*w*.486,h*.917,dz*l,.095,.12,l*.414,navy);
      }
      for(const s of sides)panel(f,[[0,h*.58,-l*.36],[s*w*.44,h*.58,-l*.344],[s*w*.44,h*.888,-l*.291],[0,h*.889,-l*.303]],0x617d85);
      f.rod([0,h*.58,-l*.36],[0,h*.889,-l*.303],.036,hullWhite);
    }
    return;}
  const barge=["barge","ferry"].includes(k),free=h*(barge?.27:k==="rib"?.38:k==="landing"?.34:.265);
  const rings=hull(f,w,l,free,barge);hullInk(f,0,k==="lightship"?0x9d4439:k==="icebreaker"||k==="trawler"?0x3c4441:k==="survey"||k==="river"||k==="yacht"?0xd8ddd4:k==="rib"?0x475d63:steel,deck);
  for(const s of sides){const lip=rings.map(r=>r[s<0?0:1]);if(k==="rib")seam(f,lip,w*.078,0x373f41);else if(k!=="stealth")rails(f,lip,Math.min(.96,h*.10),Math.min(.061,w*.009));}
  if(k==="rib"){f.box(0,free*1.3,-l*.09,w*.36,free*.63,l*.25,linen);f.box(0,free*1.75,-l*.17,w*.37,h*.15,.08,glass,-.2);
    f.egg(0,free*1.17,l*.12,w*.46,.2,l*.20,deck);f.box(0,free*.94,l*.49,w*.27,h*.48,l*.12,0x40484a);return;}
  if(k==="ferry"){for(const s of sides){f.box(0,free*.94,s*l*.46,w*.78,.15,l*.15,steel,s*.11);
    for(let i=-2;i<=2;i++)f.box(i*w*.14,free*1.11,s*l*.43,.06,.02,l*.14,linen);}
    cabin(f,w*.34,free,.04*l,w*.26,l*.34,h*.34,linen);bridge(f,w*.34,h*.61,.04*l,w*.28,l*.20,h*.29);return;}
  if(k==="barge"){for(let j=0;j<9;j++)f.box(0,free*1.08,l*(-.35+j*.073),w*.84,free*.28,l*.07,0x8b8c81);
    cabin(f,0,free,l*.36,w*.83,l*.20,h*.23,linen);bridge(f,0,h*.50,l*.37,w*.69,l*.11,h*.32);return;}
  if(k==="river"&&country==="LU"){
    // The rounded forward part of each saloon wraps a continuous bank of panorama glass.
    for(const [level,span,front,back] of [[free,.965,-.399,.392],[free+2.58,.94,-.346,.384]]){
      const skin=level===free?2.42:2.16,b=w*span*.5,zFront=l*front,zBack=l*back;
      const outline=[[-b,zBack],[-b,zFront+b*.85]];
      for(let i=0;i<=12;i++){const a=Math.PI+i*Math.PI/12;outline.push([b*Math.cos(a),zFront+b*.86+b*.86*Math.sin(a)]);}
      outline.push([b,zBack]);
      f.slab(outline,level,.29,0xe8e8df);f.slab(outline,level+.26,skin-.41,0x52636b);
      f.slab(outline,level+skin-.18,.26,0xefede5);
      for(const s of sides)for(let j=0;j<15;j++)f.box(s*b,level+skin*.50,zFront+b*.86+(zBack-zFront-b*.86)*j/14,.072,skin*.80,.16,0xccd0c9);
      for(let i=0;i<=10;i++){const a=Math.PI+i*Math.PI/10;
        f.rod([b*Math.cos(a),level+.28,zFront+b*.86*(1+Math.sin(a))],[b*Math.cos(a),level+skin-.16,zFront+b*.86*(1+Math.sin(a))],.07,0xd1d3cf);}
      if(level>free)rails(f,[...outline.map(([x,z])=>[x,level+skin+.1,z]),[outline[0][0],level+skin+.1,outline[0][1]]],.75,.043);
    }
    const roof=free+4.94;
    bridge(f,0,roof,-l*.19,w*.60,l*.125,.96);
    for(let j=0;j<8;j++)for(const s of sides){
      f.box(s*w*.235,roof+.25,l*(-.054+j*.045),w*.21,.105,.49,0x9a8061);
      f.box(s*w*.235,roof+.40,l*(-.054+j*.045)+.20,w*.21,.38,.08,0xc5beb0);}
    for(const s of sides){f.rod([s*w*.393,free+.34,-l*.284],[s*w*.393,free+.34,l*.334],.075,0x375b70);}
    return;
  }
  if(k==="river"){cabin(f,0,free,l*.025,w*.90,l*.78,h*.29,linen);cabin(f,0,h*.55,l*.05,w*.84,l*.63,h*.21,linen);
    bridge(f,0,h*.72,-l*.22,w*.51,l*.12,h*.17);for(let j=0;j<7;j++)f.box(0,h*.80,l*(-.02+j*.048),w*.38,.12,.54,wood);return;}
  if(k==="stealth"){for(const [z,b,d,y,rw] of [[-.11,.79,.37,.34,.49],[.14,.72,.26,.23,.52]]){
    f.hull([[(z-d/2)*l,w*b*.39,free+y*h*.40,h*y*.43],[(z-d*.22)*l,w*b*.52,free+y*h*.42,h*y*.53],[(z+d*.5)*l,w*rw,free+y*h*.44,h*y*.46]],steel,4);}
    bridge(f,0,h*.53,-l*.13,w*.49,l*.12,h*.12);f.rod([0,h*.57,-l*.01],[0,h*.86,-l*.01],w*.16,steel,w*.08);
    f.rod([0,h*.85,-l*.01],[0,h*.98,-l*.01],w*.02,deck);
    if(country==="SE"){f.hull([[-l*.37,.10,free+.52,.3],[-l*.32,w*.074,free+.53,.53],[-l*.285,w*.072,free+.55,.49]],steel,4);
      f.slab([[-w*.39,l*.24],[w*.39,l*.24],[w*.38,l*.45],[-w*.38,l*.45]],free*.99,.095,deck);
      for(const s of sides)f.box(s*w*.31,free+.13,l*.35,.10,.04,l*.145,linen);}
    else{for(const s of sides){f.box(s*w*.29,free+h*.15,l*.139,w*.12,h*.081,l*.19,steel,-.12);
      f.box(s*w*.29,free+h*.15,l*.24,w*.103,h*.063,.11,deck);}
      f.rod([0,free,-l*.307],[0,free+h*.088,-l*.307],w*.092,steel,w*.064);}
    return;}
  const historic=["trawler","lightship","icebreaker","yacht"].includes(k), working=["survey","mine","trawler"].includes(k),large=["frigate","landing","supply"].includes(k),front=k==="icebreaker"?-.015:k==="yacht"?-.075:k==="lightship"?.10:large?-.12:-.14;
  const house=historic?linen:steel;
  cabin(f,0,free,l*front,w*(large?.80:.73),l*(large?.38:.32),h*(k==="yacht"?.12:.14),house);
  bridge(f,0,free+h*(k==="yacht"?.13:.14),l*(front-.052),w*.76,l*.14,h*.113);
  if(k==="supply"||k==="landing"){cabin(f,0,free,l*.075,w*.82,l*.24,h*.175,steel);
    f.box(0,free*1.01,l*.34,w*.91,.18,l*.24,deck);for(const s of sides)f.box(s*w*.37,free*1.02+.11,l*.34,.12,.045,l*.2,linen);}
  if(k==="icebreaker"||k==="yacht"||k==="trawler"){f.rod([0,free+h*.12,l*.08],[0,h*(k==="icebreaker"?.80:.73),l*.10],w*.098,k==="yacht"?0xc8a770:0xa18a64,w*.085);
    f.rod([0,h*(k==="icebreaker"?.77:.70),l*.097],[0,h*(k==="icebreaker"?.83:.76),l*.104],w*.088,0x3f4542);}
  if(k==="lightship"){f.rod([0,free,-l*.20],[0,h*.71,-l*.20],w*.07,wood,w*.04);f.rod([0,h*.70,-l*.20],[0,h*.85,-l*.20],w*.125,glass);
    f.rod([0,h*.85,-l*.20],[0,h*.91,-l*.20],w*.15,deck,w*.025);}
  else mast(f,0,free+h*.25,l*(front+.017),h*(historic?.40:.46));
  if(working||k==="supply"){const z=(k==="mine"?.30:.35)*l;for(const s of sides){f.rod([s*w*.34,free,z],[s*w*.29,free+h*.29,z+.03*l],w*.019,k==="survey"?0xb67243:steel);}
    f.rod([-w*.29,free+h*.29,z+.03*l],[w*.29,free+h*.29,z+.03*l],w*.019,steel);f.rod([-w*.12,free+.12*w,z-.04*l],[w*.12,free+.12*w,z-.04*l],w*.075,deck);}
  if(k==="frigate"||k==="patrol"){f.rod([0,free*1.13,-l*.31],[0,free*1.13+h*.055,-l*.31],w*.094,steel,w*.073);
    f.rod([0,free*1.13+h*.040,-l*.31],[0,free*1.13+h*.069,-l*.365],w*.011,deck);
    if(k==="frigate"){f.rod([0,free,l*.088],[0,h*.58,l*.105],w*.11,steel,w*.078);f.box(0,free+h*.052,l*.17,w*.73,h*.12,l*.12,steel);}}
}
